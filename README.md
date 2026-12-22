# Sahana Patil: Multi-page Student Portfolio

Plain HTML, CSS and JavaScript. No frameworks, no build step, no external files.

## Folder structure

```
index.html                      Home
software-engineering.html
about-me.html
education.html
skills.html
projects.html                   Projects overview
projects/
  banker.html                   Banker's Algorithm Simulator
  krishi-mitra.html             Krishi Mitra
  nextjs-supabase-auth.html     Next.js & Supabase Authentication
  selenium-testing.html         Selenium Automation Testing
learning.html                   Learning overview
learning/
  html-and-css.html
  javascript.html
  node-express.html
  react.html
assignments.html                Assignments overview
assignments/
  evaluation1.html ... evaluation4.html
learning-journey.html
certifications.html
contact.html
css/style.css                   Shared design (colours, cards, layout)
js/config.js                    YOUR LINKS: edit this one file
js/site.js                      Menu, dropdowns, link slots
single-file/
  Sahana_Patil_Complete_Portfolio.html   Same site in ONE file (for Google Sites embed code)
```

23 pages in total.

## Open it on your computer

Double-click `index.html`. All links between pages are relative, so it works from any folder.

## Add your details

1. **Links and photo:** open `js/config.js` and paste your URLs between the quotes (GitHub, LinkedIn, email, project repositories, demo links, certificate links, profile photo URL). A dashed placeholder becomes a working button on every page as soon as its URL is filled in.
2. **Text placeholders:** the dashed lavender boxes such as `[Add college name]` are in each page's HTML. Open the file in any text editor, search for `class="ph"`, and replace the whole `<span>` with your own text. For example, put college details in `education.html` and Krishi Mitra details in `projects/krishi-mitra.html`.

## Using it with Google Sites

Google Sites cannot host or publish a folder of HTML files, and an Embed code box cannot hold several linked pages. Pick one of these:

**Option A: single file (simplest).**
1. Open `single-file/Sahana_Patil_Complete_Portfolio.html` in a text editor, select all and copy.
2. In Google Sites edit mode, choose **Insert → Embed → Embed code**, paste, click **Next**, then **Insert**.
3. Resize the box to full width and a tall height, then Preview and Publish.
Its pages switch inside the embedded box. Links are edited in the `LINKS` block near the end of that file.

**Option B: host this folder, then embed by URL.**
1. Upload the whole folder to a static host that serves over https, such as GitHub Pages or Netlify.
2. In Google Sites choose **Insert → Embed → By URL** and paste the address of `index.html`.
3. Resize the box, Preview and Publish.
Most static hosts allow embedding in an iframe. If your host blocks it, the box will stay blank, so try a different host.

Either way, use a blank Google Sites page so you don't end up with two menus.
