# Silly Sound Systems: website

A static website built with Jekyll. Edit the plain text files in `content/`, `pages/` and `_data/`, commit to `main`, and the site rebuilds by itself.

## 1. What is where

```
.
├── content/                 <<< YOUR TEXTS. One file per thing. (folders start with _ on purpose)
│   ├── _blocks/             single text blocks: philosophy, intros, call to action, "find us", merch group titles
│   ├── _products/           products
│   ├── _gatherings/         types of gathering
│   ├── _events/             agenda events (one file each)
│   ├── _causes/             fundraisers for outside parties (one file each)
│   ├── _designs/            merch designs
│   ├── _merch/              merch products (stickers, totes, shirts)
│   └── images/              your photos
├── pages/                   one file per page: its title, the hero bubble text, the hero colour
├── _data/                   site.yml (logo, footer, email), menu.yml, callouts.yml (pop-up texts), agenda.yml (labels)
├── _layouts/ _includes/     the page structure (HTML). You rarely need to touch this.
├── assets/css/ assets/js/   the design. Colours and fonts: assets/css/tokens.css
├── _config.yml              technical settings
├── CNAME                    the domain name (leave as is)
└── redirects/               small redirect pages for subdomains (not part of the website)
```

## 2. Editing texts

Every file in `content/` and `pages/` looks like this:

```
---
title: Our philosophy
color: purple
---
Your text. A blank line starts a new paragraph. Links and <b>bold</b> work.
```

The part between the two `---` lines is settings (`name: value`). Below is the text.

Rules (YAML, the format of the settings):
- Put **quotes** around a value that contains a colon, a `#`, a `|`, or that is a time or a colour: `time: "22:00"`, `bag: "#1a1030"`, `bubble: "Placeholder: say something"`.
- Colours for blocks: `purple`, `pink`, `yellow`, `cyan`, `green`, `orange`.
- Files in a folder appear in file-name order, so number them: `01-…`, `02-…`.
- A button is `button: "Label | /page/"` or `button: "Label | https://…"`.
- A line starting with `#` inside the settings is a note to yourself.

Adding things (copy an existing file in the same folder and change it):
- **Event:** copy a file in `content/_events/` (the name must end in `.md`). Two settings handle the date:
  - `day:` is the text visitors see, written any way you like: `"Aug 12-15 2027"`, `"March 2027, date tba"`, `"2027-03-06"`.
  - `date: 2027-08-12` is hidden and used for sorting and for moving the event from "Coming up" to "Already happened". For a date that is still tba, use the first day of the month (`2027-03-01`).
  - Optional `end: 2027-08-15` keeps a multi-day event under "Coming up" until its last day.
  - If `day:` is itself a date like `"2027-03-06"`, you can leave `date:` out.
  - `content/_events/_template.md` is a blank event to copy.
  - **Hide an event** without deleting it: add the line `published: false` to its settings. Changing the file extension does not hide it, because the site reads every file in the folder that has settings. To remove it for good, delete the file.
- **Product, gathering:** copy a file in its folder. Photo: put it in `content/images/` and add `image: name.jpg`.
- **Fundraiser for an outside party:** copy `content/_causes/lebanon.md` to `nepal.md` (causes are listed in file-name order). Then copy `pages/support-lebanon.md` to `pages/support-nepal.md` and change `permalink: /support/nepal/`, `title:` and `cause: nepal`. The card on the Support page then links to the new page.
- **Merch product:** copy a file in `content/_merch/`. `group:` is stickers, totes or shirts. `shape:` is round, burst, rect (stickers), tote, tote-big (totes), tee, tank, crop (shirts). `order:` is where the Order button goes.
- **Merch design:** copy a file in `content/_designs/`. `text:` is printed on the product, `look:` is one of yellow-dots, cyan-rays, pink-dots, purple-rays, green-dots (more can be added in `assets/css/pages.css`).
- **Pop-up callouts:** add lines to `_data/callouts.yml`.
- **Page title and hero bubble:** the settings in `pages/<page>.md`. Text below the settings in a page file shows up as an extra block under the title.
- **Home page table of contents and the "Next stop" card at the bottom of each page:** `_data/tour.yml` (order, colours and short texts).
- **Contact form:** a Google Form, linked in `content/_blocks/contact-form.md`. Messages show up under Responses in Google Forms.
- **Ko-fi card:** `content/_blocks/support-kofi.md`.
- **Visitor counts:** put your GoatCounter code after `goatcounter:` in `_data/site.yml` (instructions are there). Empty means nothing is counted.
- **Menu:** `_data/menu.yml`. **Logo, footer, email:** `_data/site.yml`.

## Editing in the browser

Go to **sillysystems.org/admin** and choose **Sign In Using Access Token** (not "Sign In with GitHub", that one needs a login server we don't run). Every save is a commit to `main`, and the site updates a minute later.
- Show or hide anything with its **Show on the website** switch. Menu items and tour stops have a **Hide** switch.
- Change the order with the **Order** numbers (DIY=DIO items, fundraisers, merch), or by dragging in the lists (menu, tour, pop-ups).
- Note: when the editor saves a file, it rewrites the settings part, so `#` notes written in that file are dropped. The hints in the editor explain each field instead.

You can also edit files directly on github.com (open the file, click the pencil, "Commit changes"), or on your computer.
