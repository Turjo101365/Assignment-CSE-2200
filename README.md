<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/banner-dark.svg?v=2">
    <img alt="CSE-2200 Assignment: A React article page: author card, reactions and comments." src="docs/brand/banner-light.svg?v=2" width="100%">
  </picture>
</p>

<h1 align="center">CSE-2200 Assignment</h1>

<p align="center">A React article page: an author card, a reactions bar and paged comment threads</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB" alt="React 19">
  <img src="https://img.shields.io/badge/React%20Router-7-CA4245?logo=reactrouter&logoColor=white" alt="React Router 7">
  <img src="https://img.shields.io/badge/Create%20React%20App-5-09D3AC?logo=createreactapp&logoColor=white" alt="Create React App 5">
  <img src="https://img.shields.io/badge/CSS-plain-1572B6?logo=css3&logoColor=white" alt="Plain CSS">
</p>

<p align="center">Coursework for <b>CSE-2200</b> at AUST.</p>

| | |
|---|---|
| **Course** | CSE-2200 · AUST |
| **Repository** | <https://github.com/Turjo101365/Assignment-CSE-2200> |

<p align="center">
  <img src="docs/screens/pages/article.webp" width="1200" alt="Article page with the author card and reactions bar">
</p>

## Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Components](#components)
- [Quick start](#quick-start)
- [Limitations](#limitations)
- [Credits](#credits)
- [Team](#team)

## Overview

A single-page layout exercise: recreate an article page with an author profile card, a reactions bar and comment threads, using React components and state.

### Key features

- **Author card:** a round picture placeholder, name and a short line of text.
- **Reactions bar:** Like, Love, Angry and Sad with percentages; clicking one selects it, clicking again clears it.
- **Comments:** a running total, a box to post your own comment, Like / Dislike counts that react to clicks, and three pages of sample comments.
- **Accessibility:** every control is a real button with a keyboard focus outline and a screen-reader state.
- **Routing:** React Router with `/` (article) and `/author` (author profile).

## Screenshots

Every page, one picture each. Captured from a local production build.

<table>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/article.webp" alt="Article page"><br><sub><b>Article page</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/comments.webp" alt="Reactions &amp; comments"><br><sub><b>Reactions &amp; comments</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/page-2.webp" alt="Comments page 2"><br><sub><b>Comments page 2</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/author.webp" alt="Author page"><br><sub><b>Author page</b></sub></td></tr>
</table>

## Architecture

```mermaid
flowchart LR
    R["React Router"] --> H["Home ( / )"]
    R --> AP["AuthorProfile ( /author )"]
    H --> RB["ReactionsBar<br/>active reaction state"]
    H --> CS["CommentsSection<br/>comments, page and draft state"]
    CS --> C["Comment<br/>own reaction state"]
```

| File | Responsibility |
|---|---|
| `src/App.js` | Routes and components: `AuthorProfile`, `ReactionsBar`, `Comment`, `CommentsSection`, `Home` |
| `src/App.css` | Styles |
| `src/App.test.js` | React Testing Library tests |
| `src/index.js` | Entry point |
| `public/` | Static assets |

## Components

| Component | State | What it does |
|---|---|---|
| `AuthorProfile` | — | Picture placeholder, name, a short line of text and a link back to the article |
| `ReactionsBar` | `active` | Four reactions with percentages; one can be selected |
| `Comment` | `reaction` | One comment with its own reaction buttons |
| `CommentsSection` | `page`, `pages`, `draft` | Posts new comments to page 1 and shows three pages of comments with pagination buttons |
| `Home` | — | The article page that puts them together |

## Quick start

```bash
npm install
npm start        # http://localhost:3000
npm test         # Jest + React Testing Library
npm run build    # production build in build/
```

## Limitations

- Coursework: the article and comments are placeholder text, and nothing is saved.
- There is no backend; reactions and posted comments reset on reload.
- Report and Reply are buttons without an action yet.

## Credits

- Built with Create React App, React and React Router.
- License: none yet; all rights reserved by the author until one is added.

## Team

| Name | Role | GitHub |
|---|---|---|
| Tanmoy Chowdhury Turjo | Student | [@Turjo101365](https://github.com/Turjo101365) |

---

<p align="center"><sub>Part of <a href="https://github.com/Turjo101365">Tanmoy Chowdhury Turjo</a>’s portfolio · <a href="https://turjo-portfolio.onrender.com">turjo-portfolio.onrender.com</a></sub></p>

## Docker

GitHub Actions (`.github/workflows/docker-publish.yml`) builds the image on every push and pushes `<dockerhub-user>/assignment-cse-2200` to Docker Hub from `main` and from `v*` tags.

```bash
docker run -p 8080:8080 <dockerhub-user>/assignment-cse-2200   # then open http://localhost:8080
docker build -t assignment-cse-2200 .                           # build it yourself
```
