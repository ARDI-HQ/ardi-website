# ardi-website
Official website of ARDI, an independent creative and technology team.

## Development

Requires Node.js 24 (see `.nvmrc`).

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the site into `dist/` |
| `npm run build:samples` | Build with sample projects into `dist-samples/`, for design review |
| `npm run preview` | Serve the built site locally |
| `npm run check` | Check types |
| `npm run format` | Format the code |
| `npm run deploy` | Build and deploy to Cloudflare (needs account access) |

See the [website blueprint](docs/BLUEPRINT.md) for scope, page plans, and build phases.
