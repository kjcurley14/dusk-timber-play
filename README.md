# Dusk Timber — play build

This repo is only the compiled, playable build of Dusk Timber: a static web app (`index.html`, `assets/`, `sprites/`, the service worker). Nothing here is edited by hand, this README included.

**The game is developed in [kjcurley14/timbertiming](https://github.com/kjcurley14/timbertiming)** (`prototype/`). Every push to its `main` that passes the tests is built and published here on its own, replacing these files. `build.json` names the commit of `timbertiming` the build came from.

To publish by hand instead (from a branch, say), from `timbertiming/prototype`:

```bash
npm run publish-play -- --commit path/to/dusk-timber-play
```

then push this repo.
