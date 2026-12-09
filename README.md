# Shashank's Personal Portfolio

A responsive dark-modern portfolio built with React + Vite.

## 1. Requirements
- Node.js (LTS recommended)
- VS Code (optional)
- Internet connection for Google Fonts

Check Node and npm:
```powershell
node -v
npm -v
```

## 2. Open the project
Open the `shashank-portfolio` folder in VS Code.

In VS Code, open **Terminal → New Terminal**.

## 3. Install dependencies
```powershell
npm install
```

## 4. Start the development server
```powershell
npm run dev
```
Open the local URL shown in the terminal (usually http://localhost:5173).

## 5. Build for production
Stop the dev server with `Ctrl + C`, then run:
```powershell
npm run build
```
The production website will be generated in the `dist` folder.

Preview the production build:
```powershell
npm run preview
```

## 6. Personalize before publishing
Open `src/main.jsx` and update the `profile` object:
- Add your professional email to `profile.email`; the email links appear once it is set.
- Add your LinkedIn profile URL to `profile.linkedin`; the LinkedIn links appear once it is set.
- Keep the resume PDF in `public` and keep its filename aligned with the `profile.resume` URL, which uses Vite's base path automatically.
- Update project links when you have public GitHub repositories or live demos.

Add your resume:
- Export your latest resume as PDF.
- Give the PDF a filename and use the matching path in `profile.resume`.
- Put it inside the `public` folder.
- The View resume button will then open it.

Review every skill and project description to ensure it accurately reflects what you can explain in an interview. Add exact certification titles only after checking your certificates.

## 7. Publish on GitHub Pages
The GitHub Actions workflow builds and deploys this project to GitHub Pages:
1. Create a public GitHub repository named `shashank-portfolio`.
2. Push the project to its `main` branch.
3. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
4. Open the **Actions** tab and wait for the **Deploy to GitHub Pages** workflow to complete.
5. Visit `https://AndhavarapuShashank.github.io/shashank-portfolio/`.

The Vite base path is configured for this repository name in `vite.config.js`. If the repository is renamed, update that base path. After deployment, test the site, navigation, and resume link on both mobile and desktop.


## Motion and interactions
The portfolio includes:
- Animated hero entrance and rotating role label.
- Scroll-triggered section and card reveals.
- Floating hero elements and softly animated background glows.
- Hover lift/glow effects on project, skill, and workflow cards.
- Reduced-motion support for visitors who prefer less animation.

These effects use React, CSS, and the browser's IntersectionObserver API; no animation library is required.
