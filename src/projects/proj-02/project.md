---
id: proj-02
number: "03"
name: Elevate
subtitle: A community for students to share technical projects
category: React Native / Spring Boot / PostgreSQL
year: "2026"
github_url: https://github.com/DevonYuan/Elevate
image: projects/elevate/overview.png
screenshots: projects/elevate/overview.png
---

Elevate is an online platform where computer science students and developers share technical projects and support each other's work — built to turn projects into measurable traction. In a saturated, competitive tech job market, standing out means showing real impact such as users, downloads, GitHub stars and social reach, so Elevate helps people who have already built something take the next step: getting discovered.

Members sign in with GitHub and submit a public repository, up to three images and a description, tagged from a predefined library of about 1,670 tags sourced from OSS Taxonomy, Devicon and GitHub Linguist. The public feed supports debounced search, multi-tag filtering and pagination, and project detail modals show both on-platform activity (visits and GitHub clicks, labelled "Measured on Elevate" with daily duplicate prevention) and external GitHub metrics (stars, forks and watchers cached with ETags). Signed-in members can star or watch a project's repository without leaving the app, and a personal analytics dashboard tracks daily and per-project activity.

By design, Elevate is not pay-to-win: there is no way to pay for recommendations, contribution totals are public to discourage free-riding, and top contributors get no preferential placement — projects are explored through tags rather than a leaderboard.

Built with React Native and Expo (currently an Expo Web app, with iOS and Android possible from the same codebase), a Java Spring Boot backend, PostgreSQL with Flyway migrations, and Supabase Storage for project images.