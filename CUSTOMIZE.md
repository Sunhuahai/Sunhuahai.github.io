# Huahai Atlas customization

Identity and UI labels: src/config/site.ts. Feature flags: math, statusPublic (keep false until public launch approved).
Posts: src/content/posts/*.md; draft defaults true, draft routes are not generated. KaTeX and Shiki render at build time, local fonts/CSS, no CDN. tags filter and generated heading TOC supported.
Projects: src/content/projects/*.md; publication_key required and public defaults false.
Papers: src/data/papers.bib and publication-proof.yml, checked against frozen policy/ initial whitelist on every build. See PUBLICATION_POLICY.md before extending.
Theme uses CSS variables and data-theme, responsive navigation with keyboard support.
No analytics, comments, newsletter, email, GitHub identity, citation metrics or remote fonts.

Blog visibility: `src/config/site.ts` → `blogEnabled`. False removes navigation, home article links, blog index/detail routes and sitemap entries. Article source files remain unchanged. Set true and redeploy to restore.

### Homepage

In `src/config/site.ts`, set `showHomeTopics` to false to hide the illustrated
research interests. Edit `homepage` for the introduction and section headings.
Keep `homepage.topics` in the same order as `interests` and the drawings in
`TopicArt.astro`. The homepage lists the first two papers, up to three public
projects and, when `blogEnabled` is true, the latest three published posts.

The homepage introduction includes education. The former `/about/` URL redirects
to the homepage. Mark entries in `site.honors` with `featured: true` to include
them under academic honors on the research page.

### Interior pages

Set `portrait` in `src/config/site.ts` to change the homepage portrait.
Use a 960 × 960 WebP as this also supplies the sharing image. Set `projectIllustrations` to false to
hide the conceptual diagrams. Project frontmatter accepts an optional `summary`
and an optional `diagram` (`scatter` or `energy`). The page supplies the title
and linked publication, so start the Markdown body with the project description.
