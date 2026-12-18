# Contributing

Thanks for helping. Bug reports, loader ideas and pull requests are all welcome.

## Set up

Follow [Running locally](README.md#running-locally) in the README: Node 22.23.4 or later, then

```sh
npm run setup
npm run dev   # http://localhost:4321/mulling/
```

The docs site opens with hot reload. Its demos import straight from `src/`, so you see your changes as you make them. The pages are in `site/src/content/docs/`; the API reference is generated from the source's doc comments on every build.

## Add a loader

Every loader must:

1. **Be original.** No copies of other products' or brands' animations.
2. **Have a reduced-motion version** that doesn't move. Fading opacity is fine.
3. **Read well at 16–20px**, the size it'll mostly be used at, as well as at 64px.
4. **Use only `transform` and `opacity`** (CSS loaders), so animation stays smooth.

Steps:

1. Add one file to `src/loaders/`, named after the loader. It exports one object: copy `breath.ts` for a CSS loader or `coil.ts` for a canvas loader. The object is the whole loader: name, description, reduced-motion note, and its markup and styles or its paint function.
   - **CSS:** add the class `tl-a` to every animated element, so the calm version applies. Use `var(--tl-c)` for color and `var(--tl-dur)` for timing, and prefix classes and keyframes with `tl-<name>`.
   - **Canvas:** the paint function draws one frame from `(ctx, size, seconds, color)`. Don't call `requestAnimationFrame` yourself; the shared loop handles timing and pausing.
2. Export it from `src/loaders/index.ts` and add it to `allLoaders`.
3. Add it to the table in `README.md`. The docs site's gallery, playground and loader list read `allLoaders`, so they pick it up by themselves.

A loader built for your own app doesn't need to be in this repo: pass the same object to `use()`.

## Writing docs

Follow [VOICE.md](VOICE.md): the voice, spelling (American), page names and a glossary of plain explanations. After a change that affects bundle size, run `npm run build && npm run sizes` to update the figures the docs print.

## Add a changeset

A pull request that changes the library, anything in `src/` or `types/`, needs a changeset: a short file that says how the version should change and what the changelog should say. CI fails without one.

```sh
npx changeset
```

It asks for the kind of change and a summary, then writes a file in `.changeset/`. Commit it with your change.

| Kind | Use it for |
| --- | --- |
| `patch` | A fix that changes no API, such as a loader drawn wrong or a typo in a message |
| `minor` | Something new that existing code keeps working with, such as a loader, an option or a redesign |
| `major` | A breaking change (see below) |

Write the summary as the changelog will read, following [VOICE.md](VOICE.md): what users get first, the loader or option in bold, then its type in code.

```md
---
'mulling': minor
---

**Ripple** (`ripple`, CSS), for listening: three rings widening from a dot. Its calm version is the dot alone
```

Changelog entries don't end with a period.

The changelog groups entries under Added, Changed, Deprecated, Removed, Fixed and Security. A `minor` changeset goes under Added, a `patch` under Fixed and a `major` under Changed. For another section, start the summary with its name and a colon:

```md
---
'mulling': minor
---

Changed: **Tide's bars are rounded.** Set `--mulling-radius: 0` for square ones
```

A change is breaking if it removes or renames an export, a loader type, a CSS custom property, a `mulling-*` class or the `Mulling` global; renames `dist/mulling.umd.js`; changes a default loader; or raises `engines` or a peer dependency's minimum. Start its summary with **Breaking:** and add a section to [MIGRATING.md](MIGRATING.md) with code before and after.

For a change users can't see, such as a refactor or a new test, add an empty changeset instead: `npx changeset add --empty`.

Don't edit `version` in `package.json` or `CHANGELOG.md` yourself: a release writes both from the changesets.

## Before opening a pull request

```sh
npm run typecheck
npm test
npm run test:browser
npm run build && npm run test:bundle && npm run test:package && npm run size && npm run check:sizes
npm run build:site && npm run test:site   # if you changed the docs or a loader
```

A new loader changes the screenshots, so the browser tests will fail on purpose. Check the new pictures in `test-results/`, then run `npm run test:browser:update` and commit the updated files in `test/browser/__screenshots__/`.

Turn on reduced motion in your operating system and check the docs site. Include a short screen recording of the new loader at 20px and 64px.

## Workflows

Every action in `.github/workflows` is pinned to a full commit SHA, with its version in a comment:

```yaml
- uses: actions/checkout@11d5960a326750d5838078e36cf38b85af677262 # v4.4.0
```

To add one, look up the commit for the release you want (`git ls-remote https://github.com/OWNER/ACTION refs/tags/vX.Y.Z`) and use that. `npm run check:actions` fails on an unpinned action, and CI runs it. Dependabot keeps the pins up to date, so don't update them by hand.

## Releasing

For maintainers. Releases run from `main`, in four steps:

1. **Merge the Version Packages pull request.** While changesets are waiting on `main`, the release workflow keeps this pull request up to date. It holds the next version and its changelog entry, dated the day it was last updated. Check the entry, fix the date if needed, and add a short summary paragraph under the heading for a bigger release.
2. **Approve the staged version on npm.** Merging stages the version on npm, where users can't install it yet, then tags it and drafts a GitHub Release. Approve it with 2FA:
   ```sh
   npm stage list mulling
   npm stage approve <stage-id>
   ```
3. **Let the post-release workflow finish.** Within the hour, it installs the new version with npm, pnpm and both Yarns, and loads the script-tag file from jsDelivr with its SRI hash. Then it publishes the GitHub Release and deploys the docs. To start it right away, run `gh workflow run post-release.yml`.
4. **Check the run.** If a check fails, the draft release and the old docs stay as they are, and `npm deprecate` can warn people off the version while you fix it.

The docs deploy only after a release, so they never describe a version users can't install. For a docs-only fix, run `gh workflow run pages.yml`.

For a pre-release, run `npx changeset pre enter next` on a branch and merge it. Versions then publish as `1.2.0-next.0` on the `next` tag, and the docs and `@1` links stay on the last full release. `npx changeset pre exit` ends it.

## Code of conduct

This project follows the [Contributor Covenant](https://www.contributor-covenant.org/version/2/1/code_of_conduct/). Be kind; assume good intent.
