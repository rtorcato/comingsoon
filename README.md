<!-- brand-kit:banner:start -->
<picture>
  <source media="(max-width: 640px)" srcset="./brand/banner-mobile.png">
  <img src="./brand/banner.png" alt="A reusable coming soon page: change one config file and build." width="1600">
</picture>
<!-- brand-kit:banner:end -->

# comingsoon

A reusable "coming soon" page. Change one config file, build, and host the static files
anywhere. Built with Vite, React and TypeScript.

The page is a placeholder for now: it shows the project name. The design comes next.

## Use it for your project

1. Copy this repository.
2. Edit [`site.config.ts`](site.config.ts):

   | Field | What it is |
   | --- | --- |
   | `name` | Project name: the page heading and the browser tab title |
   | `tagline` | One line under the name, also the meta description |
   | `accentColor` | Accent colour as a hex value |
   | `contact.label` | Text of the contact link |
   | `contact.href` | An `https://` or `mailto:` link where visitors can reach you |

   The placeholder page uses `name` (heading and tab title) and `tagline` (meta
   description). `accentColor` and `contact` take effect with the page design.

3. Build it:

   ```bash
   pnpm install
   pnpm build
   ```

4. Upload the `dist/` folder to any static host.

The build assumes the page is served from the root of a domain. To serve it from a
sub-path, set Vite's [`base`](https://vite.dev/config/shared-options.html#base) option.

Whatever you put in `site.config.ts` ends up in the public page, so never put a secret
there.

## Develop

Needs Node 22 or newer and pnpm.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Local dev server |
| `pnpm test` | Run the tests |
| `pnpm verify` | Typecheck, lint and format check, tests |
| `pnpm build` | Build into `dist/` |
| `pnpm preview` | Serve the build locally |

Outside services are listed in [`docs/SERVICES.md`](docs/SERVICES.md).
