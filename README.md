# Flowra Desktop

Desktop app for **Flowra** (Windows, macOS, Linux). A thin
[Electron](https://www.electronjs.org/) wrapper that loads the live app at
<https://flowra.nx.kg>, so it always shows the latest version — content and
engine updates need no new desktop release. External links open in the user's
real browser. If the server is waking up, a branded "Just a minute…" page
retries automatically.

- App name: **Flowra** · App ID: `com.flowra.app` · Window: 1280×800
- Icon: `build/icon.png` (512×512, final black ribbon-play logo)
- Free route only: no paid signing certificates, no card required.

## Test it locally (any OS)

```bash
npm install
npm start
```

## Build installers

| Platform | Command | Output in `dist/` |
| --- | --- | --- |
| Windows | `npm run dist:win` (on Windows) | `Flowra-Setup.exe` (NSIS) |
| macOS | `npm run dist:mac` (on macOS) | `Flowra-mac-x64.dmg`, `Flowra-mac-arm64.dmg` |
| Linux | `npm run dist:linux` (on Linux) | `Flowra.AppImage` |

Each installer must be built on its own OS (or via CI below) — electron-builder
cannot reliably cross-build macOS/Windows installers from Linux for free.

## Build all three on GitHub Actions (free)

1. In the GitHub repo, make sure these files are the Flowra versions:
   `package.json`, `package-lock.json`, `src/main.js`, `src/offline.html`,
   `build/icon.png`, `README.md`, and the workflow at
   `.github/workflows/build.yml` (Add file → Create new file → type that
   path → paste the workflow → Commit). Public repo = free Actions minutes.
2. Either:
   - **Manual:** GitHub → Actions → *Build Flowra Desktop* → *Run workflow*.
     Installers appear as downloadable artifacts on the run page.
   - **Release:** push a tag, e.g. `git tag v1.0.1 && git push origin v1.0.1`.
     Installers are attached to a GitHub Release automatically.
3. Point the website download buttons at the Release asset URLs
   (`Flowra-Setup.exe`, `Flowra-mac-*.dmg`, `Flowra.AppImage`, `Flowra.deb`).

## Installing (unsigned — honest warnings)

These builds are **not code-signed** (signing needs paid Apple/Microsoft
certificates), so each OS warns on first install. The app itself is the same
Flowra web app:

- **Windows:** SmartScreen shows "Windows protected your PC" →
  *More info* → *Run anyway*. Then the NSIS installer runs normally
  (choose install folder, desktop + Start Menu shortcuts created).
- **macOS:** Gatekeeper blocks the first open → right-click the app →
  *Open* → *Open*. On newer macOS: System Settings → Privacy & Security →
  *Open Anyway*.
- **Linux:** `chmod +x Flowra.AppImage && ./Flowra.AppImage`
  (double-click works on most desktops after making it executable).

## Notes

- `FLOWRA_URL` env var overrides the loaded URL (staging/testing).
- Version lives in `package.json` (`version`); bump it and tag `v<version>`
  for each desktop release.
- `build/icon.png` is the final approved logo (keep 512×512 PNG;
  electron-builder derives `.ico`/`.icns` from it).
