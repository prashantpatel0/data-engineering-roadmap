# Data Engineering Study Roadmap

A lightweight personal study planner built with plain HTML, CSS, and JavaScript. It has no server, sign-in, build step, or external runtime dependency. Checklist progress, learning-log notes, and the chosen start date are saved in the current browser using `localStorage`.

## Run locally

Open `index.html` in a browser. For local development, you can also run:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy for free with GitHub Pages

1. Create a **public** GitHub repository and add these files.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Push to the `main` branch. The included workflow publishes the site.

The workflow uses only GitHub's static Pages hosting. No secrets or third-party actions are required.

## Progress and backups

Progress is private to the browser, device, and site origin where you use the site. The localhost preview and deployed site have separate storage, and progress does not sync between devices or browsers. Use **Export backup** to save a JSON copy and **Import backup** to restore it elsewhere. Clearing browser storage or using a private browsing window can remove or isolate progress.

## Personal profile

GitHub: https://github.com/prashantpatel0
