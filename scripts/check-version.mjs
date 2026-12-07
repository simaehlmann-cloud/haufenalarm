import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const {version}=JSON.parse(read('package.json'));
assert.ok(read('www/index.html').includes('© Wisdompeak Apps · v'+version+'</p>'),'HTML version mismatch');
assert.ok(read('www/sw.js').includes("PREFIX+'v"+version+"'"),'Cache version mismatch');
assert.ok(read('www/index.html').includes('id="faceIcon"'),'Restart icon missing');
console.log('Verified deployment version: '+version);
