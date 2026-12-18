<div align="center">
  <h1>Google AMP Template</h1>

<p align="center">
  <a href="https://npmjs.org/package/google-amp-template">
    <img src="https://img.shields.io/npm/v/google-amp-template.svg?style=flat-square" alt="npm version" />
  </a>
  <a href="https://www.npmjs.com/package/google-amp-template">
    <img src="https://img.shields.io/npm/dt/google-amp-template.svg?style=flat-square" alt="Total npm downloads" />
  </a>
</p>

<p>Generate a responsive AMP starter page for mobile, tablet, and desktop with a command-line tool.</p>
<a href="https://tborges.github.io/google-amp-template/">Live preview</a>
</div>

## About Google AMP

AMP is an open-source framework for building fast web pages. [Learn more about AMP](https://amp.dev/).

## Template Features (Beta Mary) <a href="https://npmjs.org/package/google-amp-template"><img src="https://img.shields.io/npm/v/google-amp-template.svg?style=flat-square" alt="npm version" /></a>

- In-page navigation
- Vimeo video
- Image carousel
- Pinterest embeds
- Optional Google Analytics 4 (GA4)
- Accordion
- [Request a feature](https://github.com/tborges/google-amp-template/issues/new)

## Installation

These instructions apply to version 0.2.0 and require Node.js 18.3 or later. From the directory where you want to create the page, use **one** of the following examples.

Once 0.2.0 is available on npm, generate the default page with:

```shell
npx google-amp-template@0.2.0
```

The default page links to itself as its canonical URL and has analytics disabled. To point to a paired HTML page or enable GA4, use either option independently or supply both on the first run. Replace the example URL and measurement ID with your own values.

```shell
npx google-amp-template@0.2.0 --canonical https://example.com/article --measurement-id G-ABC1234567
```

Open `amp/index.html` to preview or edit the page. If that file already exists, the CLI exits and preserves your edits. Add `--force` only when you intend to replace the entire file.

## Usage Examples

### Local checkout

To try this version before publication, open your destination project and run the CLI directly. Replace the path below with the path to your checkout.

```shell
node /path/to/google-amp-template/index.js
```

From the template repository, run `npm test` to check the packaged CLI in a temporary project. Run `npm run validate` to validate both HTML files. Validation requires network access.

<div align="center">
<h2>Screenshots</h2>

![Google-AMP-Template Mobile](https://raw.githubusercontent.com/tborges/google-amp-template/master/Google-AMP-Template-mobile.png)

![Google-AMP-Template Desktop 0](https://raw.githubusercontent.com/tborges/google-amp-template/master/Google-AMP-Template-desktop-0.png)

![Google-AMP-Template Desktop 1](https://raw.githubusercontent.com/tborges/google-amp-template/master/Google-AMP-Template-desktop-1.png)

<p align="center">
  <a href="https://tborges.github.io/google-amp-template/">LIVE PREVIEW</a>
</p>
</div>

## Support the Project
<p align="center">
  <a href="https://github.com/tborges/google-amp-template/pulls">
    <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen.svg?style=popout-square" alt="Pull requests welcome" width="200" />
  </a>
</p>

<p align="center">
  <a href="https://www.patreon.com/cw/TroyBorges" target="_blank">
    <img src="https://img.shields.io/badge/Patreon-Support%20me-ff424d?logo=patreon&logoColor=white" alt="Patreon" width="350" height="90"  />
  </a>
</p>

## Changes in 0.2.0

- The CLI now creates `amp/index.html` in your project and preserves existing edits unless you pass `--force`.
- Generated pages include a canonical link, omit sample product data, and enable analytics only when you supply your own GA4 measurement ID.
- All four menu links now point to page sections. Release checks cover the installed CLI and AMP validation.
