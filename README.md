# Sanity Mermaid Content Model

[![npm version](https://img.shields.io/npm/v/sanity-plugin-mermaid-content-model.svg)](https://www.npmjs.com/package/sanity-plugin-mermaid-content-model)
[![CI & Release](https://github.com/andybywire/sanity-plugin-mermaid-content-model/actions/workflows/main.yml/badge.svg)](https://github.com/andybywire/sanity-plugin-mermaid-content-model/actions/workflows/main.yml)
[![License: MIT](https://img.shields.io/npm/l/sanity-plugin-mermaid-content-model.svg)](https://github.com/andybywire/sanity-plugin-mermaid-content-model/blob/main/LICENSE)
[![semantic-release: conventionalcommits](https://img.shields.io/badge/semantic--release-conventionalcommits-e10079?logo=semantic-release)](https://github.com/semantic-release/semantic-release)

### Render Sanity content models as [Mermaid](https://mermaid.js.org/) class diagrams inside Studio. 

You probably created a visual representation of your content model at some point in your Studio design process. Is it still accurate? The Mermaid Content Model plug-in provides an up-to-date view of the _actual_ structure of a Sanity project's content model. Use it to understand and communicate the current state of your content model, identify model drift and doc rot, and mitigate the unintended consequences of iterating a content model over time. 

![Mermaid content model screen showing a Mermaid class diagram and Element filtering options.](docs/images/mermaid-content-model.png)


## Features
- Document and object types are derived from the Studio compiled schema, so types contributed by other plugins are included in the graph.
- Attribute cardinality is captured from the compiled scheme and displayed in the model: requirement, min-count, and max-count are supported. 
- Custom attribute validation rules are indicated by a "custom" denotation next to cardinality constraints.
- Document and object visibility can be modified using the "Elements" options, allowing you to focus on particular parts of your model and identify shared attribute duplication and orphan objects.
- Customized models can be copied as a PNG or as Mermaid code, allowing you to edit or further transform the document in interoperable Mermaid editors like [Mermaid.ai](https://mermaid.ai), [Mermaid Viewer](https://mermaidviewer.com), and [Mermalaid](https://www.mermalaid.com).

## Installation

> **Works with Sanity Studio 7, and with Studio 6 from 6.27.0.** Requires React 19.2.2+ and Node 22.12+.
>
> Studios on 6.9.2–6.26 can use the **2.x** line. Studios on Sanity v5, or on 6.0–6.9.1, ship [Sanity UI](https://www.sanity.io/ui) v3 — use the **1.x** line there:
>
> ```
> npm install sanity-plugin-mermaid-content-model@^2  # Studio 6.9.2–6.26
> npm install sanity-plugin-mermaid-content-model@^1  # Sanity v5, Studio 6.0–6.9.1
> ```

```
npm install sanity-plugin-mermaid-content-model
# or
pnpm add sanity-plugin-mermaid-content-model
# or
yarn add sanity-plugin-mermaid-content-model
```

## Usage

Add the plugin to your Studio config and open the **Content Model** tool from the top navigation:

```ts
// sanity.config.ts
import {defineConfig} from 'sanity'
import {mermaidContentModel} from 'sanity-plugin-mermaid-content-model'

export default defineConfig({
  // ...
  plugins: [mermaidContentModel()],
})
```

## Development

This repo bundles a dev Studio as a workspace member (`studio/`). Run it and open the **Content Model** tool:

```
pnpm dev
```

See [UI Design](docs/ui-design.md) and [Architecture](docs/architecture.md) docs for details on plugin design intent and functional composition. 

### Scripts

| Script            | Purpose                                 |
| ----------------- | --------------------------------------- |
| `pnpm test`       | Run the Vitest suite once.              |
| `pnpm test:watch` | Watch mode.                             |
| `pnpm typecheck`  | `tsc --noEmit` against `src` + configs. |
| `pnpm build`      | Build `dist/` with `@sanity/pkg-utils`. |

## License

[MIT](LICENSE) © Andy Fitzgerald