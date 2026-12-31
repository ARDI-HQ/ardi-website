# ARDI Website Blueprint

**Status:** Draft v0.1, for team review
**Date:** 2026-12-31

This is the plan for the first version of the ARDI website: who it is for, which pages it has, what goes on them, and how it gets built. Positioning and service descriptions come from the [ARDI GitHub profile](https://github.com/ardi-hq). Everything else is a proposal. Items marked **[needed]** depend on answers in [Open questions](#10-open-questions).

## 1. Purpose

The site should let a visitor answer three questions quickly:

1. What is ARDI?
2. What has ARDI made, and is it good?
3. How do I get in touch?

The work is the strongest evidence, so the site is built around projects. Services and philosophy support them.

### Audiences

| Audience | What they want | Where the site sends them |
| --- | --- | --- |
| Potential clients and partners | Proof of ability, a way to start a conversation | Work → Contact |
| Players and product users | The game or tool itself | Project page → play, download, or visit link |
| Developers and collaborators | Code, and how the team works | Project page → GitHub |

**Assumption:** potential clients and partners are the primary audience. If ARDI is not taking outside work, the main call to action changes from "Start a conversation" to "See our projects".

### Success measures

- Contact enquiries per month
- Share of visitors who open at least one project page
- Clicks from project pages to a game, product, or repository

Set targets after the first month of real traffic.

## 2. Scope

**Version 1**

- Home, Work, project pages, About, Contact, Privacy, 404
- Projects stored as files in this repository
- Responsive layout, accessible, with search and social sharing metadata

**Later, if there is a need**

- Blog or devlog: once someone has committed to writing regularly
- Careers page: once there are roles to fill
- CMS: once people who don't use Git need to edit content
- Second language
- Separate landing pages for individual games

**Not planned:** user accounts, payments, or a custom backend.

## 3. Site map

```text
/                   Home
/work               All projects, filterable by discipline
/work/[slug]        One project
/about              Team, philosophy, what we do
/contact            Ways to reach ARDI
/privacy            Privacy notice
/404                Not found
```

**Header:** ARDI logo, Work, About, Contact
**Footer:** tagline, GitHub and social links, Privacy, copyright

Services sit on Home and About instead of having their own page. Four short descriptions don't justify one yet.

## 4. Page plans

### Home

| # | Section | Content |
| --- | --- | --- |
| 1 | Hero | "Building ideas into reality." One supporting sentence, plus links to Work and Contact |
| 2 | Featured work | 2–3 projects with large visuals, name, discipline, and one line each |
| 3 | What we do | The four disciplines, each linking to Work filtered by that discipline |
| 4 | Philosophy | Two or three sentences, linking to About |
| 5 | Contact prompt | One sentence and one button |

```text
+--------------------------------------------------+
| ARDI                       Work  About  Contact  |
+--------------------------------------------------+
|                                                  |
|  Building ideas                                  |
|  into reality.                                   |
|                                                  |
|  Supporting sentence.                            |
|  [See our work]  Start a conversation            |
|                                                  |
+--------------------------------------------------+
|  +--------------------------------------------+  |
|  |              Featured project              |  |
|  +--------------------------------------------+  |
|  +--------------------+ +---------------------+  |
|  |     Project 2      | |      Project 3      |  |
|  +--------------------+ +---------------------+  |
+--------------------------------------------------+
|  Games | Software | Creative tech | Products     |
+--------------------------------------------------+
|  Philosophy                          About ARDI  |
+--------------------------------------------------+
|  Have an idea?            [Start a conversation] |
+--------------------------------------------------+
|  Footer                                          |
+--------------------------------------------------+
```

### Work

- Grid of projects, featured first, then newest
- Filter by discipline, reflected in the URL so filtered views can be linked
- Hide the filter until there are at least six projects

### Project page

1. Name, one-line summary, and main visual
2. Facts: year, discipline, status, platforms, ARDI's role
3. Primary link: play, download, visit, or view code
4. The story: the idea, how it was made, and the result
5. Screenshots or video
6. Credits
7. Next project

Unfinished projects are welcome, provided their status is clearly shown.

### About

- Who ARDI is and how the team started **[needed]**
- Philosophy
- The four disciplines in more detail
- Team members: name, role, optional photo and link **[needed]**

### Contact

- Email address **[needed]** and social links
- Short note on what to include in a message
- Expected reply time, if the team can commit to one

Version 1 uses a plain email link. A form needs spam protection, a delivery service, and more privacy wording, so add one only if email proves to be a barrier.

## 5. Draft copy

Adapted from the GitHub profile as a starting point.

**Hero**
> # Building ideas into reality.
> ARDI is an independent creative and technology team making games, software, and interactive projects.

**What we do**

- **Game Development:** Engaging, memorable interactive experiences.
- **Software Engineering:** Practical, reliable software that can grow.
- **Creative Technology:** Experiments where creativity and technology meet.
- **Digital Products:** Tools that solve real problems.

**Philosophy**
> Great ideas deserve thoughtful execution. We build with purpose, experiment with curiosity, and keep pushing our ideas forward.

**Contact prompt**
> Have an idea? Tell us about it.

**Voice:** plain, confident, and specific. Describe what a project does before describing how it feels. Don't claim clients, awards, or numbers we can't show.

## 6. Design direction

No brand assets are in the repository yet, so this sets principles and leaves colours and typefaces to the design phase.

- **Work first.** Project visuals carry the colour, and the interface around them stays quiet.
- **Type-led.** Large, confident headings, with one typeface family or a pair at most.
- **One signature interaction.** A single playful moment, probably in the hero, shows what ARDI can do better than motion everywhere.
- **One accent colour,** used for links, buttons, and focus states.

Colours, type sizes, and spacing will be defined as CSS custom properties in one file, so a rebrand doesn't mean editing every component.

**Core components:** header, footer, button, project card, discipline filter, project facts, media gallery, contact prompt.

## 7. Technical plan

| Area | Choice | Why |
| --- | --- | --- |
| Framework | Astro | Suits content sites: static HTML, with JavaScript only where needed |
| Language | TypeScript, strict | Catches mistakes in components and content |
| Styling | Plain CSS with custom properties, scoped per component | The site is small enough not to need a CSS framework |
| Content | Astro content collections (Markdown) | Projects are validated at build time and reviewed in pull requests |
| Interactivity | Small vanilla scripts | Add a UI framework only if the signature interaction needs it |
| Hosting | Cloudflare | Static hosting with preview deployments for branches |
| Checks | GitHub Actions: formatting, types, build | Stops broken changes reaching `main` |
| Analytics | A cookieless provider | Covers the success measures with less personal data |

The main alternative is Next.js. It becomes the better choice if the site is expected to grow logged-in or heavily dynamic features, which this scope excludes.

### Proposed structure

```text
ardi-website/
├── .github/workflows/ci.yml
├── docs/BLUEPRINT.md
├── public/                 favicon, robots.txt, default share image
├── src/
│   ├── assets/             images optimised at build time
│   ├── components/
│   ├── content/projects/   one Markdown file per project
│   ├── layouts/
│   ├── pages/
│   ├── styles/             tokens.css, global.css
│   └── content.config.ts   content schema
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

### Project content model

| Field | Type | Required |
| --- | --- | --- |
| `title` | text | yes |
| `summary` | text, 160 characters max | yes |
| `disciplines` | one or more of: `game`, `software`, `creative-tech`, `product` | yes |
| `status` | `concept`, `in-development`, `released`, `archived` | yes |
| `year` | number | yes |
| `role` | text | yes |
| `cover` | image with alt text | yes |
| `platforms` | list | no |
| `links` | list of label and URL | no |
| `gallery` | list of images with alt text | no |
| `credits` | list of name and role | no |
| `featured` | true or false, default false | no |
| `draft` | true or false, default false; drafts are left out of the live site | no |

The page address comes from the filename, and the project story is the Markdown body.

## 8. Quality bar

These apply to every page before launch:

- **Accessibility:** WCAG 2.2 AA. Full keyboard use, visible focus, sufficient contrast, useful alt text, and reduced-motion support.
- **Performance on mobile:** largest content visible within 2.5 s, layout shift under 0.1, interaction response under 200 ms.
- **Without JavaScript:** all content is readable and all navigation works.
- **Search and sharing:** unique title and description, canonical URL, share image, and sitemap.
- **Security:** HTTPS, sensible security headers, and no secrets in the repository.
- **Browsers:** current versions of Chrome, Edge, Firefox, and Safari, including mobile.

## 9. Build phases

| Phase | Work | Done when |
| --- | --- | --- |
| 1. Decide | Answer the open questions, choose launch projects | Section 10 has no launch blockers |
| 2. Foundation | Astro setup, CI, hosting, base layout, design tokens | A placeholder page deploys from `main` |
| 3. Design | Visual direction, Home and project page on mobile and desktop | The team approves both pages |
| 4. Build | All version 1 pages and components | Every page works with real or draft content |
| 5. Content | Final copy, project stories, images, privacy notice | No placeholder text remains |
| 6. Launch | Quality checks, domain, analytics | Section 8 passes on the live domain |

Foundation can start while the open questions are being answered. Content usually takes longest, so start gathering project material during phase 1.

Work follows the ARDI contributing guide: `feature/`, `fix/`, `docs/`, and `chore/` branches, merged through pull requests.

## 10. Open questions

| # | Question | Blocks |
| --- | --- | --- |
| 1 | Is ARDI taking client work, or showing its own projects only? | Main call to action, Home copy |
| 2 | Which projects launch with the site? Aim for at least three, with visuals. | Home, Work |
| 3 | Is there a logo, colour palette, or typeface already? | Design |
| 4 | What is the public contact email? The organisation's security policy needs one too. | Contact, launch |
| 5 | Which domain will the site use, and who owns it? | Launch |
| 6 | Should team members be named publicly? | About |
| 7 | Which social accounts should be linked besides GitHub? | Footer, Contact |
| 8 | Who approves design and content? | Phases 3 and 5 |
