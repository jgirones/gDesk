# gDesk website

Public website of gDesk, the remote-desktop ecosystem made of
[gDeskPoint](https://github.com/jgirones/gDeskPoint) (Windows program) and
[gDeskServer](https://github.com/jgirones/gDeskServer) (Linux server).

It is a static site: React pages turned into plain HTML at build time, in
Spanish (`/`), Catalan (`/ca/`) and English (`/en/`). The only thing that runs
on the server is a small PHP script that sends the contact form by e-mail.

## Layout

| Path | Contents |
|---|---|
| `src/content/` | Every text of the site, one file per language |
| `src/site.js` | Public address, languages, download address, address of the contact form |
| `src/App.jsx`, `src/components/` | Sections of the page, the contact form and the drawings of the gDeskPoint windows |
| `src/styles.css`, `src/mockups.css` | Look of the page and of the drawn windows |
| `scripts/prerender.mjs` | Writes one HTML page per language with its search and sharing data, `sitemap.xml` and `robots.txt` |
| `scripts/make-images.cjs` | Draws the icons and the sharing images in `public/` |
| `public/` | Files copied as they are: icons, sharing images, `site.webmanifest`, `api/contact.php` |
| `server/` | The contact form: `contact.php`, its settings, the e-mail templates and their texts |
| `download/` | Where the gDeskPoint installer goes on the web server |
| `deploy/nginx.conf.example` | Example nginx site |

The windows shown on the page are drawings made with HTML and CSS
(`src/components/Mockups.jsx`), not screenshots.

## Working on it

Needs Node 22 or later; the contact form needs PHP 8.2 or later and Composer.

```
npm install
npm run dev          # http://localhost:5173, in the first language
npm run build        # writes dist/
```

To try the result of a build together with the contact form:

```
composer install --no-dev -d server
cp server/config.example.php server/config.php     # and fill it in
php -S 127.0.0.1:8090 -t dist
```

## Changing texts and languages

Edit `src/content/es.js`, `ca.js` and `en.js`; the three have the same shape.
The texts inside the drawn windows are those of gDeskPoint, which is in
English, and are in `src/components/Mockups.jsx`.

The first language of `languages` in `src/site.js` is the one served at `/`.
Visitors are not redirected by the language of their browser: they choose
with the selector in the header.

## Search engines and sharing

`npm run build` writes into every page, in its language:

* title, description, canonical address and the links to the other two
  languages (`hreflang`);
* Open Graph and Twitter data, with a 1200×630 image per language
  (`public/og-es.png`, `og-ca.png`, `og-en.png`), for links shared in
  messaging apps and social networks;
* structured data (schema.org): the website, the page, gDeskPoint as a
  Windows application with its download address, and the questions.

It also writes `sitemap.xml` (the three pages with their alternates and the
build date) and `robots.txt` (everything allowed except `/api/`, with the
address of the sitemap). Both take the public address from `url` in
`src/site.js`.

Icons: `favicon.ico`, `favicon.svg`, `favicon-96x96.png`,
`apple-touch-icon.png` and, for `site.webmanifest`, `icon-192.png`,
`icon-512.png` and `icon-maskable-512.png`.

The icons and the sharing images are kept in the repository. After changing
the logo, the hero texts or the public address, draw them again (needs
Playwright with Chromium):

```
npm install --no-save playwright && npx playwright install chromium
node scripts/make-images.cjs
```

Once the site is online, register it in Google Search Console and Bing
Webmaster Tools and submit `https://<address>/sitemap.xml` there.

## Download

The download buttons point to `/download/gDeskPoint-x64.msi`
(`downloadUrl` in `src/site.js`). On the web server, copy the installer of
each new version to the `download/` folder with that name:

```
cp gDeskPoint-26.344.4-x64.msi /var/www/gdesk/download/gDeskPoint-x64.msi
```

That folder is outside `dist/`, so building again does not remove the
installer; `deploy.sh` links it as `dist/download`, so it is served at
`/download/` with `dist/` as the web root and no extra web-server settings.

## Contact form

The form sends JSON to `/api/contact.php`, which loads `server/contact.php`.
That script checks the fields again, limits how many requests one address may
send, and sends the request with [Symfony Mailer](https://symfony.com/doc/current/mailer.html)
through the mail server set in `server/config.php`:

| Setting | Meaning |
|---|---|
| `smtp` | Mail server: `host`, `port`, `encryption` (`starttls`, `tls` or `none`), `username`, `password` |
| `from` | Sender of the messages |
| `to` | Addresses that receive the requests |
| `notify_language` | Language of the message they receive |
| `confirmation` | `true` to also send the visitor a copy, in the language of the page |
| `timezone`, `site_url` | Shown in the messages |
| `allowed_origins` | If not empty, only pages of these origins may send the form |
| `rate_limit` | Requests accepted from one address in a period |
| `theme` | Colours of the messages |

The messages are `server/templates/`: `layout.php` is the frame (header with
the logo, card, footer), `request.php` the message for whoever answers and
`confirmation.php` the copy for the visitor; the `.txt.php` files are their
plain-text versions and `server/texts.php` holds their texts in the three
languages. Replies go to the visitor's address.

`server/var/` must be writable by PHP (it counts the requests of each
address). Problems are written to the PHP error log.

## Publishing

On the web server, with the repository in `/var/www/gdesk`:

```
./deploy.sh
```

It installs the packages, builds the pages into `dist/` and installs what the
contact form needs in `server/vendor/`. It does not fetch the repository
(`git pull` first) and changes nothing outside this folder. The first time,
also:

```
cp server/config.example.php server/config.php     # then fill it in
chown -R www-data server/var
```

`deploy/nginx.conf.example` is an nginx site for it: `dist/` as the root and
PHP only for the contact form.

## Licences

Dependencies have permissive licences only: React and Vite (MIT), Symfony
Mailer and what it needs (MIT), and the Google Sans typeface (SIL Open Font
License 1.1), which is served from the site itself.
