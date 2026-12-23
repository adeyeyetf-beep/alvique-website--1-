# Alvique LLC website

Plain HTML, CSS and JavaScript. No build step.

## Publish on GitHub Pages
1. On github.com, create a **public** repository, for example `alvique-website`.
2. Unzip, then choose **Add file > Upload files** and drag in everything *inside* the folder. `index.html` must be at the top level. Commit.
3. Go to **Settings > Pages**. Set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. After a few minutes the site is at `https://YOUR-USERNAME.github.io/alvique-website/`.

Hidden files (`.nojekyll`, `.gitignore`) may not show in your file manager. The site works without them.

## Turn on the contact form (once)
The form uses the free FormSubmit service. After publishing, send one test enquiry. FormSubmit emails an activation link to alvique@gmail.com (check spam). Click it, then send another test.

## Use your own domain
If you own `alvique.site`, enter it under **Settings > Pages > Custom domain**, add the DNS records GitHub shows at your domain registrar, then tick **Enforce HTTPS**.

## Edit
Text is in `index.html`, colours are at the top of `style.css`, behaviour is in `script.js`.

## Before launch
Check the service descriptions, FAQ answers and privacy policy match how you really work.
