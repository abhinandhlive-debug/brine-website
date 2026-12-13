# Brine Investments website

A static website (plain HTML, CSS and JavaScript). No backend, no frameworks, no paid services.

## What is in this folder

```
brine/
├── index.html            Homepage (all sections)
├── privacy.html          Privacy policy (template, needs lawyer review)
├── terms.html            Terms and conditions (template)
├── disclaimer.html       Legal disclaimer (template)
├── 404.html              "Page not found" page
├── favicon.svg           Browser tab icon
├── CNAME                 Tells GitHub Pages your domain (brineinvestments.com)
├── .nojekyll             Tells GitHub to publish files as they are
├── robots.txt            Search engine instructions
├── sitemap.xml           List of pages for Google
├── README.md             This guide
└── assets/
    ├── css/styles.css    All styling
    ├── js/main.js        Menu, form and small interactions
    └── img/
        ├── hero.webp     Hero photo (your original building photo, tinted navy)
        ├── hero-sm.webp  Smaller version for phones
        └── og-image.jpg  Preview image when the link is shared on WhatsApp/LinkedIn
```

## 1. Test it on your computer

Easiest: double-click `index.html`. It opens in your browser and everything works.

(Optional, closer to the real thing: open a terminal in the folder and run `python3 -m http.server 8000`, then visit http://localhost:8000.)

## 2. Fill in the placeholders

Yellow dashed labels on the site mark information I did not invent. Search for the word `Placeholder` in `index.html`, `privacy.html`, `terms.html` and `disclaimer.html` and replace each one with real details (or delete it):

- Phone number and office address
- Leadership details (currently name and title only)
- Regulatory registration details (see the note below)
- Which services you currently offer
- Dates and jurisdiction in the legal pages

To edit, open the file in Notepad (Windows) or TextEdit (Mac), or a free editor such as VS Code.

**Important:** In India, giving investment advice or managing portfolios for clients is regulated (for example by SEBI). Check the rules that apply to you and your registration status before you advertise services, and have a lawyer review the three legal pages.

### Replacing images
- Leadership photo: add `leader.webp` (or .jpg) to `assets/img/`, then in `index.html` replace the `<div class="portrait">…</div>` block with `<img class="portrait" src="assets/img/leader.webp" alt="Abhinandh P Babu" width="800" height="1000">`.
- Use only photos you own or that have a free licence (for example Unsplash). Keep each photo under about 200 KB for fast loading.

## 3. Put the website online for free (GitHub Pages)

GitHub Pages is free, includes free HTTPS, supports your own domain, and needs no command line.

1. Create a free account at https://github.com/signup.
2. Click the **+** at top right → **New repository**. Name it `brine-website`. Choose **Public** (free Pages needs a public repo). Click **Create repository**.
3. On the new repository page click **uploading an existing file**.
4. Open this project folder on your computer, select **everything inside it** (including the `assets` folder, `CNAME` and `.nojekyll`; if you can't see hidden files, see the tip below) and drag it into the browser. Wait for the upload to finish.
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under **Build and deployment → Source**, choose **Deploy from a branch**. Choose branch **main** and folder **/ (root)**, then **Save**.
7. After 1–2 minutes the page shows your temporary address: `https://YOUR-USERNAME.github.io/brine-website/`. (It may look unstyled there because it is not on your domain yet. That is normal. Continue to step 4.)

Tip: If `.nojekyll` and `CNAME` didn't upload because they are hidden files, in the repository click **Add file → Create new file**, type the name `.nojekyll`, and commit it. Do the same for `CNAME` with the single line `brineinvestments.com`.

## 4. Connect your GoDaddy domain

Part A. GitHub:
1. In the repository go to **Settings → Pages**.
2. Under **Custom domain** type `brineinvestments.com` and click **Save**.

Part B. GoDaddy:
1. Sign in at godaddy.com → **My Products** → next to your domain click **DNS** (or **Manage DNS**).
2. Delete any existing **A** record for `@` that points to a GoDaddy "parked" address, and remove any **Domain forwarding**.
3. Add four **A** records. For each: Type **A**, Name **@**, TTL default.
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
4. Add one **CNAME** record: Type **CNAME**, Name **www**, Value `YOUR-USERNAME.github.io` (your GitHub username, followed by `.github.io`).
5. Save. DNS changes usually work within an hour but can take up to 24 hours.

GitHub's current instructions (check that the four addresses are still the same): https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## 5. Turn on HTTPS (the padlock)

1. Back in **Settings → Pages**, wait until the green message "DNS check successful" appears.
2. Tick **Enforce HTTPS**. (If the box is greyed out, wait a few hours and refresh; GitHub is issuing a free certificate.)
3. Visit https://brineinvestments.com and confirm the padlock shows.

## 6. Update the website later

Easy way (no software):
1. Open your repository on GitHub.
2. Click the file (for example `index.html`) → the pencil icon (**Edit**).
3. Change the text → **Commit changes**.
4. The live site refreshes in about a minute.

To replace an image or add a new file: **Add file → Upload files**, then commit.

## 7. Contact form: how it works

The site has no server, so the form opens the visitor's email app with their message already written, addressed to contactbrineinvestments@gmail.com. This is free and private but not every visitor has an email app set up.

A free upgrade is a form service such as Formspree or Web3Forms (free tiers), which email you submissions directly. They require an account on a third-party service, so I left them out. Ask me if you'd like it added.

## 8. Costs

Hosting, HTTPS and bandwidth: free. The only cost is your existing GoDaddy domain renewal.
