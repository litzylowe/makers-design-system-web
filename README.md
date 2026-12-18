# Makers web components

Web components for the Makers design system. They are plain custom elements with no framework and no dependencies.

Makers is a personal project and is not taking outside contributions right now. Issues and pull requests are limited to the owner.

- `makers-button`: `variant` is `primary` or `secondary`, and it supports `disabled`
- `makers-badge`: `variant` is `primary`, `secondary` or `neutral`

Each component reads Makers CSS custom properties for every visual decision, so light and dark work through `data-theme` on `html` with no code in the component.

## Build

```bash
npm run build   # needs ../makers-design-system built first
npm run serve   # demo on port 4174
```

`dist/` gets `makers.css` (the tokens), `makers-web.js` and a demo page.

## Use

```html
<link rel="stylesheet" href="makers.css">
<script type="module" src="makers-web.js"></script>
<makers-button>Save</makers-button>
```

## Known limit

The button wraps a native `button` in shadow DOM, so it does not submit a surrounding form yet.
