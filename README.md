# Trivenra Desktop

Desktop app for **Trivenra** (Windows, macOS, Linux). A thin
[Electron](https://www.electronjs.org/) wrapper that loads the live app at
<https://trivenra.nx.kg>, so it always shows the latest version — content and
engine updates need no new desktop release. External links open in the user's
real browser. If the server is waking up, a branded "Just a minute…" page
retries automatically.

- App name: **Trivenra** · App ID: `com.trivenra.app` · Window: 1280×800
- Icon: `build/icon.png` (512×512, from the Trivenra brand kit)
- Free route only: no paid signing certificates, no card required.

## Test it locally (any OS)

```bash
npm install
npm start
```

## Build installers

| Platform | Command | Output in `dist/` |
| --- | --- | --- |
| Windows | `npm run dist:win` (on Windows) | `Trivenra-Setup-1.0.1.exe` (NSIS) |
| macOS | `npm run dist:mac` (on macOS) | `Trivenra-1.0.1-x64.dmg`, `Trivenra-1.0.1-arm64.dmg` |
| Linux | `npm run dist:linux` (on Linux) | `Trivenra-1.0.1.AppImage` |

Each installer must be built on its own OS (or via CI below) — electron-builder
cannot reliably cross-build macOS/Windows installers from Linux for free.

## Build all three on GitHub Actions (free)

1. Push this folder to a GitHub repository (public repo = free Actions minutes).
2. Either:
   - **Manual:** GitHub → Actions → *Build Trivenra Desktop* → *Run workflow*.
     Installers appear as downloadable artifacts on the run page.
   - **Release:** push a tag, e.g. `git tag v1.0.1 && git push origin v1.0.1`.
     Installers are attached to a GitHub Release automatically.
3. Point the website download buttons at the Release asset URLs
   (`Trivenra-Setup-*.exe`, `Trivenra-*.dmg`, `Trivenra-*.AppImage`).

## Installing (unsigned — honest warnings)

These builds are **not code-signed** (signing needs paid Apple/Microsoft
certificates), so each OS warns on first install. The app itself is the same
Trivenra web app:

- **Windows:** SmartScreen shows "Windows protected your PC" →
  *More info* → *Run anyway*. Then the NSIS installer runs normally
  (choose install folder, desktop + Start Menu shortcuts created).
- **macOS:** Gatekeeper blocks the first open → right-click the app →
  *Open* → *Open*. On newer macOS: System Settings → Privacy & Security →
  *Open Anyway*.
- **Linux:** `chmod +x Trivenra-1.0.1.AppImage && ./Trivenra-1.0.1.AppImage`
  (double-click works on most desktops after making it executable).

## Notes

- `TRIVENRA_URL` env var overrides the loaded URL (staging/testing).
- Version lives in `package.json` (`version`); bump it and tag `v<version>`
  for each desktop release.
- Replace `build/icon.png` when the final logo lands (keep 512×512 PNG;
  electron-builder derives `.ico`/`.icns` from it).
