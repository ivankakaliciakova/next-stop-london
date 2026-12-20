// Copies the web app into www/, which is what the iPhone app bundles.
// The service worker is left out: inside the app the files are already on the phone.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'lib', 'privacy.html', 'support.html']) {
  cpSync(f, `www/${f}`, { recursive: true });
}
console.log('www/ ready');
