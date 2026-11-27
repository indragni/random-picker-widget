Draw a random entry from a list with one choice per line.

Live tool and hosted embed: https://randompickeronline.com/

## Use it

### jsDelivr

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/indragni/random-picker-widget@v1.0.0/widget.js"></script>
<random-picker-widget></random-picker-widget>
```

### Self-host

Put `widget.js` on your site and add this to the HTML.

```html
<script type="module" src="./widget.js"></script>
<random-picker-widget></random-picker-widget>
```

The module registers the element. It has no dependencies or required setup.
Each instance keeps its state in memory until the page is closed or reloaded.

The widget shows “Free tool by randompickeronline.com” with a link to the site. Add `no-credit` to hide it.

```html
<random-picker-widget no-credit></random-picker-widget>
```

[Live demo](https://indragni.github.io/random-picker-widget/) · [Hosted embed setup](https://randompickeronline.com/embed-on-your-site/)

Licensed under MIT.
