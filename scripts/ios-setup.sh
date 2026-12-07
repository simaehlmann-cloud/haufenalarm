#!/bin/sh
# Prepares the native iOS project for TestFlight. Run on a Mac from the repository root:
#   sh scripts/ios-setup.sh [build number]
# Safe to run again after every change to www/: it only syncs, regenerates icons and raises the build number.
set -eu

BUILD="${1:-$(date +%Y%m%d%H%M)}"
# App Store version: 1.0.0 in package.json becomes 1.0, matching the version prepared in App Store Connect
VERSION="$(node -p "require('./package.json').version.replace(/\\.0$/, '')")"
PLIST="ios/App/App/Info.plist"
PBX="ios/App/App.xcodeproj/project.pbxproj"

echo "Haufenalarm $VERSION (Build $BUILD)"
npm install
npm test
node scripts/check-version.mjs

if [ ! -d ios ]; then
  # Swift Package Manager: no CocoaPods needed. A "pod install" warning here is harmless.
  npx cap add ios --packagemanager SPM || true
  [ -d ios/App/CapApp-SPM ] || { echo "iOS-Projekt konnte nicht erstellt werden."; exit 1; }
fi

# App icon (1024 px, no transparency) and launch screen from resources/
npx capacitor-assets generate --ios --iconBackgroundColor '#245b43' --splashBackgroundColor '#f4f3e8' --splashBackgroundColorDark '#14231d'

# No custom encryption: answers the export compliance question for every upload
/usr/libexec/PlistBuddy -c "Delete :ITSAppUsesNonExemptEncryption" "$PLIST" 2>/dev/null || true
/usr/libexec/PlistBuddy -c "Add :ITSAppUsesNonExemptEncryption bool false" "$PLIST"

# Version shown in TestFlight and a new, increasing build number for each upload
sed -i '' "s/MARKETING_VERSION = [^;]*;/MARKETING_VERSION = $VERSION;/g" "$PBX"
sed -i '' "s/CURRENT_PROJECT_VERSION = [^;]*;/CURRENT_PROJECT_VERSION = $BUILD;/g" "$PBX"
# Apple requires iOS 15.0 or later from April 2027
sed -i '' "s/IPHONEOS_DEPLOYMENT_TARGET = [^;]*;/IPHONEOS_DEPLOYMENT_TARGET = 15.0;/g" "$PBX"

npx cap sync ios
echo "Fertig. Jetzt: npx cap open ios"
