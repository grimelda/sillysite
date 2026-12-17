# Silly Sound Systems: website

A static website built with Jekyll. There is no server and no database. You edit plain text files, push them to GitHub, and GitHub builds and publishes the site by itself.

## 1. What is where

```
.
├── content/                 <<< YOUR TEXTS. One file per thing. (folders start with _ on purpose)
│   ├── _blocks/             single text blocks: philosophy, intros, call to action, "find us", merch group titles
│   ├── _principles/         the three principles on the home page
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
├── CNAME                    your domain name for GitHub Pages (see section 4)
└── redirects/               optional mini-sites for agenda. and support. (see section 6, not part of the website)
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
- **Event:** copy a file in `content/_events/`. Set `day: "2027-03-06"` (YYYY-MM-DD, in quotes). It is listed under "Coming up" until that day has passed, then it moves to "Already happened" by itself.
- **Product, gathering, principle:** copy a file in its folder. Photo: put it in `content/images/` and add `image: name.jpg`.
- **Fundraiser for an outside party:** copy `content/_causes/lebanon.md` to `nepal.md` (causes are listed in file-name order). Then copy `pages/support-lebanon.md` to `pages/support-nepal.md` and change `permalink: /support/nepal/`, `title:` and `cause: nepal`. The card on the Support page then links to the new page.
- **Merch product:** copy a file in `content/_merch/`. `group:` is stickers, totes or shirts. `shape:` is round, burst, rect (stickers), tote, tote-big (totes), tee, tank, crop (shirts). `order:` is where the Order button goes.
- **Merch design:** copy a file in `content/_designs/`. `text:` is printed on the product, `look:` is one of yellow-dots, cyan-rays, pink-dots, purple-rays, green-dots (more can be added in `assets/css/pages.css`).
- **Pop-up callouts:** add lines to `_data/callouts.yml`.
- **Page title and hero bubble:** the settings in `pages/<page>.md`. Text below the settings in a page file shows up as an extra block under the title.
- **Menu:** `_data/menu.yml`. **Logo, footer, email:** `_data/site.yml`.
- **Contact form:** a static site cannot send mail by itself. Make a free form at formspree.io and paste its id into `formspree:` in `_data/site.yml`. Until then the contact page shows an "Email us" button.

You can edit files directly on github.com (open the file, click the pencil, "Commit changes"), or on your computer.

## 3. Put it on GitHub

This site lives in the repository `grimelda/sillysite` (branch `main`). Edit files on github.com (open a file, click the pencil, "Commit changes") or clone the repository, edit, and `git push`.

## 4. Make GitHub publish the main branch

In the repository: **Settings > Pages > Build and deployment**
1. Source: **Deploy from a branch**
2. Branch: **main**, folder **/ (root)**, then Save.
3. Under **Custom domain** type `sillysystems.org` (change it if your domain is different) and Save. Do this BEFORE you change DNS (see section 5): it stops anyone else from claiming your domain on GitHub.

From now on every push to `main` rebuilds and publishes the site, usually within a minute or two. Build status is under the **Actions** tab.

## 5. Point your domain at GitHub (at your domain/host provider)

Your host provider does not read the branch. Only the DNS records at the provider matter: they send visitors to GitHub, and GitHub (section 4) decides what to show.
Find the DNS settings of your domain at the provider ("DNS", "DNS zone", "Name servers/records"), and:

1. Delete old records for the same names: existing A, AAAA or CNAME records for `@` and `www`, and any "parking page" or "website forwarding" for the domain. Conflicting records are the most common reason it does not work.
2. Add these records:

| Type | Name / Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `YOUR-USER.github.io` |

The CNAME value is your GitHub user (or organisation) name plus `.github.io`, without the repository name and without a trailing path. Do not add wildcard records (`*`). If your provider shows "@" as empty or as the domain name itself, that is the same thing. The AAAA (IPv6) records are optional.

3. Wait. DNS changes can take up to 24 hours, often minutes. You can check with `dig sillysystems.org +short` (should list the four 185.199.x.153 addresses) and `dig www.sillysystems.org +short` (should show `YOUR-USER.github.io`).
4. Back in **Settings > Pages**, wait until the green "DNS check successful" shows, then tick **Enforce HTTPS** (the certificate can take up to an hour to appear).
5. Recommended: verify the domain so nobody else can use it. Your account (not the repo) > Settings > Pages > Add a domain. GitHub shows a TXT record to add at your provider.

GitHub then redirects `www.sillysystems.org` to `sillysystems.org` by itself.

Official documentation: docs.github.com > Pages > "Managing a custom domain for your GitHub Pages site". If GitHub's IP addresses ever change, that page lists the current ones.

## 6. agenda.sillysystems.org and support.sillysystems.org

GitHub Pages serves one domain per repository, so the subdomains forward to the paths on the main site. Visitors end up on `sillysystems.org/agenda/`, `sillysystems.org/support/`, `/support/lebanon/` and `/support/merch/`.

Option A (simplest): at your provider use "URL redirect" / "forwarding" for the subdomains:
- `agenda.sillysystems.org` to `https://sillysystems.org/agenda/`
- `support.sillysystems.org` to `https://sillysystems.org/support/`
(If your provider cannot keep the rest of the path, add redirects for `/lebanon` and `/merch` too, or use option B.)

Option B (any provider, keeps `support.sillysystems.org/merch` working): two tiny extra repositories, one per subdomain.
1. Create a repo `agenda-redirect` and put the files from `redirects/agenda/` in it. Create `support-redirect` with the files from `redirects/support/`.
2. In each: Settings > Pages > Deploy from a branch > main / root, and set the custom domain (`agenda.sillysystems.org` / `support.sillysystems.org`).
3. At your DNS provider add `CNAME agenda  YOUR-USER.github.io` and `CNAME support  YOUR-USER.github.io`.
4. Enforce HTTPS in each repo when it becomes available.

## 7. Preview on your computer (optional)

Install Ruby, then `bundle install` and `bundle exec jekyll serve`, and open http://localhost:4000. Not needed for publishing.

## 8. If something is wrong

- **Site shows a 404 from GitHub:** Settings > Pages must show "Deploy from a branch" with `main` and `/ (root)`. Check the Actions tab for a failed build (a red cross); the error names the file. Most often it is a missing quote in the settings of a file (see the rules in section 2).
- **"DNS check unsuccessful":** old records at the provider (section 5, step 1), a typo in the CNAME value, or you only have to wait longer.
- **Certificate/HTTPS option greyed out:** wait up to an hour after the DNS check turns green; removing and re-adding the custom domain in Settings > Pages restarts it.
- **Domain keeps resetting in Pages settings:** the file `CNAME` in the repository root must contain exactly your domain.
- **A change does not show:** hard-refresh the browser (the effects are cached) and check the Actions tab that the build finished.
