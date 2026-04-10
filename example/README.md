# Example App

This example app is the public showcase for `react-native-nitro-html-pdf`.

It is intentionally built around realistic export presets instead of placeholder buttons so contributors can quickly validate:

- headers and footers
- page numbers
- multi-page layout
- preset page sizes
- custom width and height
- richer HTML content with tables, tags, and SVG charts

## What the example includes

The app currently ships with three presets:

1. `Clinical Report`
   A multi-page report with summary cards, tables, trend graphics, and repeated page chrome.

2. `Executive Summary`
   A compact one-page export for typography and layout sanity checks.

3. `Custom Spec Sheet`
   A non-standard document size that exists specifically to validate custom `width` and `height`.

## Running the example

From the repository root:

```sh
yarn install
yarn workspace react-native-nitro-html-pdf-example start
```

In another terminal:

### Android

```sh
yarn workspace react-native-nitro-html-pdf-example android
```

### iOS

```sh
cd example/ios
bundle install
bundle exec pod install
cd ..
yarn ios
```

## Recommended validation flow

When making changes to native rendering, check all three presets and confirm:

- the exported PDF opens successfully
- page counts are sensible
- page numbers stay centered
- headers and footers do not overlap content
- SVG charts remain crisp
- custom-size output does not silently fall back to a preset format

## Why this example matters

The example should be treated like documentation, not just a smoke test. If the example feels polished and trustworthy, the library feels trustworthy too.
