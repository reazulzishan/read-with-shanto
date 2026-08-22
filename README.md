# Read With Shanto

A Bengali book discovery and review platform — search millions of titles, browse by category, and request a review of any book you want covered.

Built with vanilla HTML, CSS and JavaScript. No framework, no build step: clone it and open `index.html`.

## Features

**Live book search** — queries the Google Books API as you type, with autocomplete suggestions from the same source. Search by title or author.

**Category browsing** — one-click filters for Motivational, Fiction, Science, Horror and Islamic literature, each resetting pagination cleanly.

**Paginated results grid** — 30 books per page with covers, metadata and links through to the Google Books preview. Cover images are upgraded to HTTPS and requested at higher resolution than the API default.

**Review requests** — readers submit a title and author through a form; the request is delivered by email via EmailJS, so the site stays fully static with no backend to host.

**Rotating quotes** — Bengali literary quotes cycle on the landing page every five seconds.

## Structure

```
index.html    landing page — hero, trending books, review request form
library.html  the searchable catalogue
script.js     API calls, search, filtering, pagination, quote rotation
style.css     styling for both pages
```

## Running it

```bash
git clone https://github.com/reazulzishan/read-with-shanto.git
cd read-with-shanto
```

Open `index.html` in any browser. Both the Google Books API and EmailJS are called client-side, so there is nothing to install or serve.

## Notes

The site is written in Bengali. Book data comes live from the Google Books API rather than a local database, which means the catalogue is always current but the site needs a network connection to show anything.

---

**Reazul Akter Zishan** — CSE undergraduate, Daffodil International University
[Portfolio](https://zishan-portfolio-me.netlify.app) · [LinkedIn](https://www.linkedin.com/in/reazul-zishan) · [GitHub](https://github.com/reazulzishan)
