# Silly Sound Systems: website

A static website built with Jekyll. **All the words on the site live in one file: [`content.md`](content.md).**

## Editing

1. Open [`content.md`](content.md) on GitHub and click the pencil icon.
2. Change what you want. The notes at the top of the file explain the few rules.
3. Click **Commit changes**. The site rebuilds by itself within a minute or two.

If the site stops updating after an edit, the file probably has a typing mistake (often the indentation). Under the **Actions** tab on GitHub the failed build says which line.

What's in `content.md`, top to bottom: site settings (logo, footer, manifesto link), the menu (also the order of the "Next stop" cards), one section per page, the agenda events, the form settings, and the pop-ups.

Photos: upload them to `assets/uploads/` (Add file > Upload files) and put the path in `content.md`, like `image: /assets/uploads/photo.jpg`.

## What else is where

```
content.md                  all the words
pages/                      one small file per page: its address and which part of content.md it uses
_layouts/ _includes/        the page structure (HTML)
assets/css/ assets/js/      the design. Colours and fonts: assets/css/tokens.css
assets/uploads/             photos
tuner/ building/ products/  small redirect pages
```

A new page needs a file in `pages/` (copy one and change `permalink:` and `key:`), a section in `content.md` with that key, and a layout.

## Trying it on your own computer

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.
