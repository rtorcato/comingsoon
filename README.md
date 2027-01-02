<!-- brand-kit:banner:start -->
<picture>
  <source media="(max-width: 640px)" srcset="./brand/banner-mobile.png">
  <img src="./brand/banner.png" alt="A reusable coming soon page: change one config file and build." width="1600">
</picture>
<!-- brand-kit:banner:end -->

# comingsoon

A reusable "coming soon" page. Change one config file, build, and host the static files
anywhere. Built with Vite, React and TypeScript.

The page has the project name at the top, a picture beside a headline, one line of text
and a link, and a small credit at the bottom. The picture and text stack on narrow screens.

## Use it for your project

1. Copy this repository.
2. Edit [`site.config.ts`](site.config.ts):

   | Field | What it is |
   | --- | --- |
   | `name` | Project name: the line at the top of the page and the browser tab title |
   | `headline` | The page heading |
   | `tagline` | One line under the headline, also the meta description |
   | `accentColor` | Link colour as a hex value. Keep it readable on the `#f8f9fa` background |
   | `contact.label` | Text of the contact link |
   | `contact.href` | An `https://` or `mailto:` link where visitors can reach you |
   | `image.src` | A file in [`public/`](public), without a leading slash |
   | `image.alt` | What the picture shows, for people who can't see it |
   | `credit` | Optional `label` and `href` for the line at the bottom. Remove it to hide the line |

   The picture in this repo is a placeholder: put yours in `public/` and point `image` at it.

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

Needs Node 22.23.5+ (22.x), 24.22.3+ (24.x) or 26.13.1+, and pnpm.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Local dev server |
| `pnpm test` | Run the tests |
| `pnpm verify` | Typecheck, lint and format check, tests |
| `pnpm build` | Build into `dist/` |
| `pnpm preview` | Serve the build locally |

Outside services are listed in [`docs/SERVICES.md`](docs/SERVICES.md).
