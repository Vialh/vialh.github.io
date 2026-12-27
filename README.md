# Vialh Gonzales — personal portfolio

A responsive charcoal-and-teal portfolio built with HTML, CSS, and vanilla JavaScript. No build tools, backend, or GitHub token required.

## Preview locally

Open `index.html`, or run `python -m http.server 8080` from this folder and visit http://localhost:8080. An internet connection is needed for GitHub data and Google Fonts; system fonts work offline.

## Personalize

Edit the `CONFIG` object at the top of `script.js`:

- Put a real photo in `assets/profile.jpg`, then set `photo: 'assets/profile.jpg'`.
- Put your actual resume in `assets/resume.pdf`, then set `resume: 'assets/resume.pdf'`. Until then, the resume button clearly says it is coming soon.
- Change personal details, featured repository names, skills, and certificates there.
- Edit the biography and social links in `index.html`. Keep the profile JSON-LD and search description consistent with the visible text. Update the year of study when it changes.
- Replace creative placeholders with `image: 'assets/your-image.jpg'`, a descriptive title, and an optional `url` to a video or design. Clicking opens an accessible lightbox; video links open externally.
- Add a `preview.png` to the root of any public repository for its project thumbnail. Missing images fall back to project initials.
- For private-source work, publish a separate public `project-name-showcase` repository containing a README, screenshots, and optional demo link. Add the `showcase` GitHub topic and stack topics. Never put private code or secrets in it. Either the suffix or topic is recognized. The card links to the README as “View Details.”
- Set a repository's homepage URL under GitHub repository Settings/About to show its Live Demo button.

The gallery fetches all pages of public repositories, hides your profile README repository and forks by default, and creates language filters from fetched data. Featured names match without case sensitivity and support the `-showcase` suffix. Featured items respect the fork toggle; search and language filters apply to the all-projects gallery. Public API rate limits apply; a retry and GitHub link are provided on failure.

The contact form opens the visitor's email app. It does not send or store messages by itself; the visitor must press Send in that app.

## Case studies

The case studies are plain HTML pages in `work/`, sharing `work/case-study.css` and the colours in `style.css`. To add one, copy an existing page, add its card to `#case-studies` in `index.html` and add its address to `sitemap.xml`.

## Deploy to GitHub Pages

1. Sign in to GitHub and create a **public** repository named `Vialh.github.io` for your main personal site, or use any repository name for a project site.
2. Upload `index.html`, `style.css`, `script.js`, and the complete `assets` and `work` folders to the repository root. Keep this README if helpful. Do not upload the Sites `.openai` folder or `dist` copy.
3. Commit the files to the `main` branch.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select **main** and **/ (root)**, then click **Save**.
7. Wait for the Pages deployment to finish. Your personal site will be at `https://vialh.github.io/`; a project repository uses `https://vialh.github.io/REPOSITORY-NAME/`.
8. Test project filters, social links, mobile navigation, and your resume link on the deployed site.
9. Once your final public URL is known, add absolute `og:url` and `og:image` URLs to `index.html`. For broad social-preview support, export `assets/social-card.svg` to a 1200×630 PNG and use its absolute URL for `og:image`.

All asset links are relative so project-subdirectory deployments work. No credentials belong in these files. Updates committed to the selected branch redeploy automatically.

## Accessibility and behavior

Includes a skip link, semantic landmarks, labeled inputs, keyboard focus styles, native dialog with Escape support, reduced-motion support, responsive navigation, and a persistent theme choice where storage is available. Creative and certification cards are explicitly placeholders rather than fabricated work or credentials.

Your six supplied photos are included: the formal portrait in the hero and five personal photos in a separate gallery. Edit CONFIG.photos to change gallery captions, alt text, or files.
