"""Temporary App Store signing for CI, using only the App Store Connect API key.

setup   creates a private key, an Apple Distribution certificate and an App Store
        provisioning profile, writes signing.p12 and the profile to OUT_DIR and
        appends PROFILE_NAME, PROFILE_UUID, CERT_ID, PROFILE_ID to $GITHUB_ENV.
cleanup deletes the profile and revokes the certificate again (apps already
        uploaded to TestFlight or the App Store are not affected by a revoke).

Environment: ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8, BUNDLE_ID, P12_PASSWORD, OUT_DIR.
Requires the "cryptography" package.
"""
import base64, json, os, sys, time, urllib.error, urllib.parse, urllib.request
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec, rsa
from cryptography.hazmat.primitives.asymmetric.utils import decode_dss_signature
from cryptography.hazmat.primitives.serialization import pkcs12
from cryptography.x509.oid import NameOID

API = 'https://api.appstoreconnect.apple.com/v1'
PROFILE_PREFIX = 'Haufenalarm CI '


def b64url(data):
    return base64.urlsafe_b64encode(data).rstrip(b'=').decode()


def token():
    key = serialization.load_pem_private_key(os.environ['ASC_KEY_P8'].strip().encode(), None)
    head = b64url(json.dumps({'alg': 'ES256', 'kid': os.environ['ASC_KEY_ID'], 'typ': 'JWT'}).encode())
    now = int(time.time())
    body = b64url(json.dumps({'iss': os.environ['ASC_ISSUER_ID'], 'iat': now, 'exp': now + 1100,
                              'aud': 'appstoreconnect-v1'}).encode())
    der = key.sign(f'{head}.{body}'.encode(), ec.ECDSA(hashes.SHA256()))
    r, s = decode_dss_signature(der)
    return f'{head}.{body}.{b64url(r.to_bytes(32, "big") + s.to_bytes(32, "big"))}'


def call(method, path, body=None):
    req = urllib.request.Request(API + path, method=method,
                                 data=json.dumps(body).encode() if body is not None else None,
                                 headers={'Authorization': 'Bearer ' + token(), 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=60) as res:
            raw = res.read()
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        detail = e.read().decode(errors='replace')
        hint = ''
        if e.code == 409 and path == '/certificates':
            hint = ' Hinweis: Das Limit für Verteilungszertifikate ist erreicht. Unter developer.apple.com > Certificates ein ungenutztes Zertifikat (z. B. Haufenalarm CI) widerrufen.'
        sys.exit(f'::error::App Store Connect {method} {path}: HTTP {e.code} {detail}{hint}')


def env_out(**values):
    target = os.environ.get('GITHUB_ENV')
    for k, v in values.items():
        print(f'{k}={v}')
        if target:
            with open(target, 'a') as f:
                f.write(f'{k}={v}\n')



def existing_certificate():
    """Uses the distribution certificate from the DIST_P12_BASE64 / DIST_P12_PASSWORD secrets."""
    text = ''.join(l for l in os.environ['DIST_P12_BASE64'].splitlines() if not l.startswith('-----'))
    data = base64.b64decode(''.join(text.split()))
    try:
        key, cert, _ = pkcs12.load_key_and_certificates(data, os.environ.get('DIST_P12_PASSWORD', '').encode() or None)
    except ValueError as e:
        sys.exit(f'::error::Die .p12-Datei aus DIST_P12_BASE64 lässt sich nicht öffnen (Passwort in DIST_P12_PASSWORD prüfen): {e}')
    if key is None or cert is None:
        sys.exit('::error::Die .p12-Datei enthält kein Zertifikat mit privatem Schlüssel.')
    print('Zertifikat aus Secret:', cert.subject.rfc4514_string(), 'gültig bis', cert.not_valid_after_utc.date())
    for ctype in ('DISTRIBUTION', 'IOS_DISTRIBUTION'):
        res = call('GET', '/certificates?' + urllib.parse.urlencode({'filter[certificateType]': ctype, 'limit': 200}))
        for c in res.get('data', []):
            try:
                if int(c['attributes'].get('serialNumber', ''), 16) == cert.serial_number:
                    return key, cert, c['id']
            except ValueError:
                pass
    sys.exit('::error::Das Zertifikat aus DIST_P12_BASE64 ist kein gültiges Distribution-Zertifikat dieses Teams (abgelaufen oder widerrufen?).')

def setup():
    out = os.environ['OUT_DIR']
    bundle = os.environ['BUNDLE_ID']
    os.makedirs(out, exist_ok=True)

    found = call('GET', '/bundleIds?' + urllib.parse.urlencode({'filter[identifier]': bundle, 'limit': 200}))
    ids = [d['id'] for d in found.get('data', []) if d['attributes']['identifier'] == bundle]
    if not ids:
        sys.exit(f'::error::Bundle-ID {bundle} ist unter developer.apple.com > Identifiers nicht registriert.')

    # Remove profiles left over from an interrupted earlier run
    old = call('GET', '/profiles?' + urllib.parse.urlencode({'filter[profileType]': 'IOS_APP_STORE', 'limit': 200}))
    for p in old.get('data', []):
        if p['attributes']['name'].startswith(PROFILE_PREFIX):
            call('DELETE', f'/profiles/{p["id"]}')

    if os.environ.get('DIST_P12_BASE64', '').strip():
        key, cert, cert_id = existing_certificate()
    else:
        key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
        csr = (x509.CertificateSigningRequestBuilder()
               .subject_name(x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, 'Haufenalarm CI')]))
               .sign(key, hashes.SHA256()))
        csr_pem = csr.public_bytes(serialization.Encoding.PEM).decode()
        cert_res = call('POST', '/certificates', {'data': {'type': 'certificates', 'attributes': {
            'certificateType': 'DISTRIBUTION', 'csrContent': csr_pem}}})
        cert_id = cert_res['data']['id']
        env_out(CERT_ID=cert_id)  # only certificates created here are revoked in cleanup
        cert = x509.load_der_x509_certificate(base64.b64decode(cert_res['data']['attributes']['certificateContent']))

    name = PROFILE_PREFIX + time.strftime('%Y%m%d%H%M%S')
    prof_res = call('POST', '/profiles', {'data': {'type': 'profiles',
        'attributes': {'name': name, 'profileType': 'IOS_APP_STORE'},
        'relationships': {'bundleId': {'data': {'type': 'bundleIds', 'id': ids[0]}},
                          'certificates': {'data': [{'type': 'certificates', 'id': cert_id}]}}}})
    attrs = prof_res['data']['attributes']
    with open(os.path.join(out, 'profile.mobileprovision'), 'wb') as f:
        f.write(base64.b64decode(attrs['profileContent']))

    # Legacy PKCS#12 encryption, which the macOS keychain imports reliably
    enc = (serialization.PrivateFormat.PKCS12.encryption_builder().kdf_rounds(50000)
           .key_cert_algorithm(pkcs12.PBES.PBESv1SHA1And3KeyTripleDESCBC).hmac_hash(hashes.SHA1())
           .build(os.environ['P12_PASSWORD'].encode()))
    with open(os.path.join(out, 'signing.p12'), 'wb') as f:
        f.write(pkcs12.serialize_key_and_certificates(b'Haufenalarm CI', key, cert, None, enc))
    env_out(PROFILE_ID=prof_res['data']['id'], PROFILE_NAME=name, PROFILE_UUID=attrs['uuid'])


def cleanup():
    if os.environ.get('PROFILE_ID'):
        call('DELETE', f'/profiles/{os.environ["PROFILE_ID"]}')
        print('Profil gelöscht')
    if os.environ.get('CERT_ID'):
        call('DELETE', f'/certificates/{os.environ["CERT_ID"]}')
        print('Zertifikat widerrufen')


if __name__ == '__main__':
    {'setup': setup, 'cleanup': cleanup}[sys.argv[1]]()
