# 0005 — Studio 7 support, and developing on the newest major

**Status:** accepted · 2026-12-10
**Context:** issue #52 · extends the support boundary set in [ADR 0004](0004-sanity-ui-v4-support-boundary.md)

## Context

Sanity Studio 7.0.0 shipped on 2026-12-08. The plugin's `sanity` peer was `^6.9.2`, so npm stopped a v7 Studio's install with `ERESOLVE`. The workaround, `--legacy-peer-deps`, turns off peer checks for the whole install, so it doesn't count as support.

Studio 7 moves most internal exports off the public `sanity` entries, removes the deprecated ones, and raises its own floors to React 19.3.1, styled-components 6.7.0 and Node 22.21. It does **not** raise the minimum `@sanity/ui` (still v4) or `@sanity/icons` (still v5), so the duplicate-copy problem behind ADR 0004 doesn't come back. Its changelog says schemas are unchanged.

Checked against 7.0.0 on 2026-12-10:

- Everything `src/` imports from `sanity` is still public: `definePlugin`, `useSchema`, and the types `Schema` and `SchemaTypeDefinition`, which arrive through `export type * from '@sanity/types'`. v7 replaces each name it moved with a `Tombstone<…>` type, and none of ours is one.
- The `@internal` `_original.types` seam ([ADR 0002](0002-content-model-plugin-architecture.md)) holds. All four archetypes compile through 7.0.0's real `createSchema` and produce byte-identical golden Mermaid.

## Decision

**One release serves Studio 6 and Studio 7.** The `sanity` peer becomes `^6.9.2 || ^7.0.0-0`. Every other peer, and `engines.node`, stays as ADR 0004 set it:

| | ADR 0004 | ADR 0005 |
| --- | --- | --- |
| `sanity` (peer) | `^6.9.2` | `^6.9.2 \|\| ^7.0.0-0` |
| `@sanity/ui` (peer) | `^4` | `^4` |
| `react` / `react-dom` (peer) | `^19.2` | `^19.2` |
| `engines.node` | `>=22.12` | `>=22.12` |

The `-0` admits v7 prereleases, as Sanity's [plugin migration guide](https://www.sanity.io/docs/developer-guides/migrate-plugins-to-studio-v7) recommends. `^19.2` already includes React 19.3.1, and `>=22.12` is the value that guide gives for a plugin supporting both majors. A v7 Studio enforces its own higher floors.

**Development runs on the newest major.** The devDependencies and the dev Studio move to Studio 7:

- `sanity`, `@sanity/types` and `@sanity/vision` go to `^7`.
- `@sanity/code-input` goes to `^8`, because 7.x peers `^5 || ^6.0.0-0`.
- `sanity-plugin-taxonomy-manager` goes to `^6.5.1` and `styled-components` to `^6.7.0`.

The `pnpm test` gate, typecheck and the author's eyeball check all run on 7.

**CI holds the floor, not the dev setup.** A `Studio 6.9.2 floor` job swaps `sanity@6.9.2` and the `@sanity/types` it pins into the runner, never committed, then runs typecheck and the full test suite, archetype tests included. A guard step fails the job if `src/` or `studio/archetypes/` resolves any other `sanity`, so it can't quietly test 7. It gates releases alongside `Consumer install`.

**The install test gains a third leg**, `sanity ^7` with React 19.3.1 and styled-components 6.7.0. It runs next to the pinned 6.9.2 floor and newest 6.x.

## Alternatives considered

**Take Sanity's recommended floor, `^6.28.0 || ^7.0.0-0`.** Rejected. 6.28.0 is the first release that exports every name v7 moved at its new path, so that floor exists for plugins that import those names. This one imports none. Raising the floor would drop Studios 6.9.2–6.27 for no gain, and narrowing a peer range is a breaking change. `sanity-plugin-taxonomy-manager` 6.5.1 made the same call.

**Stay on 6.x for development and add only the v7 install leg.** Rejected. An install leg proves the *shape* of a v7 install, not that the code runs there. ADR 0004 requires the `_original.types` seam to be re-verified whenever the `sanity` range moves, and the archetype tests are that verification. Under this option they would never compile through v7.

**Stay on 6.x for development and add a CI job that swaps 7 in.** Workable: it's the mirror image of the decision. Rejected because it makes the default the major that new installs no longer land on. The eyeball check would happen on 6 while users run 7, and the swapped-in job would get less attention. 6.x now gets bug fixes only, so a job built for the floor guards it better.

**Support Studio 7 only (`^7.0.0-0`).** Rejected. Nothing in the plugin needs v7, Studio 6 is still maintained, and dropping it would be a breaking release for every consumer who hasn't migrated.

## Consequences

- This is a minor release (`feat:`), not a breaking one: every Studio that could install 2.0 can still install it.
- On 2026-12-10 the seam was verified at both ends of the range: the golden files are identical on `@sanity/schema` 6.9.2 and 7.0.0.
- **`--filter=!studio` now matters for correctness in the floor job, not just speed.** The archetype tests live under `studio/`, and an installed `studio/node_modules` carries Studio 7, which would shadow the floor. The guard step exists to catch that. See [plugin-development.md](../plugin-development.md#why-the-tests-live-in-studio-not-src).
- Two peer warnings are expected, and both are harmless:
  - On the floor, `@sanity/code-input` 8 wants `sanity ^6.27.0`. It's a dev plugin the archetype tests compose and is never shipped, and the floor job runs it on 6.9.2.
  - At the repo root, Studio 7's own build tooling (`@rolldown/plugin-babel`) finds vitest 2's vite 5 for an optional `vite ^8` peer. The root never runs that tooling, and the dev Studio resolves vite 8.
- Studio 7 keeps recently used tools mounted (React Activity mode), so Elements toggles, zoom and pan survive tool navigation there. #44 and #45 stay open because Studio 6 users still lose that state.
- Raising the 6.9.2 floor later is a breaking change. The trigger would be a change that needs an API newer than 6.9.2, or Sanity ending 6.x fixes. Until then, the floor job backs the claim.
- The next major follows the same pattern: add an install leg and see it go red, widen the range, move development up, and keep a floor job for the oldest major still claimed.
