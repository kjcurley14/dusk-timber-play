# Dusk Timber — play build

This repo is only the compiled, playable build of Dusk Timber (a static PWA: `index.html`, `assets/`, `sprites/`, the service worker).

**The source of truth is [kjcurley14/timbertiming](https://github.com/kjcurley14/timbertiming)** (`prototype/`). All changes are made there; this repo is regenerated from it with:

```bash
cd timbertiming/prototype
npm run publish-play -- path/to/dusk-timber-play
```

That runs the tests, builds, swaps the bundle in here, and writes `build.json`, which names the branch and commit of `timbertiming` the build came from. Do not edit files here by hand.
