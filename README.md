# Firefox Extensions

A small collection of Firefox extensions I made for myself, mostly to add or change things that I personally find useful. I may (or may not) create new extensions in the future, or update these ones.

I'm using **Waterfox** with extension signature verification disabled:

```text
xpinstall.signatures.required = false
```

You can change this setting from `about:config`.

## Installation

> **Important:** The `.xpi` must be created **from inside the extension's folder**, not from outside it. The `manifest.json` needs to be at the root of the `.xpi`.

For example:

```bash
cd remove-shorts
zip -r ../remove-shorts.xpi .
```

Do **not** do this from the parent directory:

```bash
zip -r my-extension.xpi my-extension/
```

Then, in Waterfox:

1. Go to `about:addons`.
2. Click the settings/gear icon.
3. Select **Install Add-on From File…**
4. Select the `.xpi` file.

These extensions are mainly for personal use and aren't published on the Firefox Add-ons store (I'm too lazy for that and I just wanted some extensions for myself).