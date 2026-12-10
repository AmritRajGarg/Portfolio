# Signal Archive — Amrit Raj Garg

[Explore the portfolio](https://amritrajgarg.github.io/Portfolio/) · [Play the Field Lab](https://amritrajgarg.github.io/Portfolio/#lab) · [View my résumé](https://amritrajgarg.github.io/Portfolio/#resume)

I’m Amrit, a Computer Science undergraduate at UPES Dehradun specializing in Cyber Security and Forensics. I built **Signal Archive** around a question that runs through my work: when a system records an event, what does the evidence actually tell us?

The portfolio is one continuous page. You can rotate the wireframe observatory, open a project dossier, and try a forensic investigation without leaving the archive. Press `/` to jump to any section.

## Selected work

| Project | What you can explore |
| --- | --- |
| [TraceCore 5G](https://amritrajgarg.github.io/Portfolio/#tracecore) | A network-forensics workbench that correlates 5G packet captures and system logs on a UTC timeline. The case study includes the dashboard, detection rules, evidence-integrity checks, and validation report. |
| [Zero Trust Access](https://amritrajgarg.github.io/Portfolio/#zero-trust) | A team prototype that checks identity and role before granting access. Follow a request through authentication, authorization, and audit logging. |
| [Campus Feedback Portal](https://amritrajgarg.github.io/Portfolio/#campus-feedback) | A client-side form that validates and safely displays feedback, paired with a separate exercise in securing private Amazon S3 storage. |
| [Desktop Marketplace](https://amritrajgarg.github.io/Portfolio/#marketplace) | A Java Swing capstone exploring how a product catalogue and shopping cart share state across desktop screens. |

## Field Lab

Four records. Two clocks. Which event happened first?

The Field Lab contains three fictional cases. Each gives you timestamped records from two sources and a clue about how far one clock has drifted. Correct for the offset, arrange the records, and check your reconstruction. You can leave a case halfway through, explore a project, and return to the same puzzle.

## Run locally

Clone or download this repository and open `index.html` in your browser. The site uses HTML, CSS, vanilla JavaScript, and the Canvas API. All runtime assets are bundled locally.

To edit the portfolio:

| File | What it controls |
| --- | --- |
| `source/hero.html` | Introduction and observatory markup |
| `source/projects.mjs` | Project descriptions, repository links, and contact email |
| `source/resume.html` | Résumé content, rendered inline with a print layout |
| `source/build.mjs` | Page sections, navigation, and HTML generation |
| `assets/` | Styles, wireframe animation, game logic, and project images |

After editing a file in `source/`, rebuild from the repository root:

```bash
node source/build.mjs
```

No package installation is required. Commit the regenerated `index.html` alongside your source changes so GitHub Pages serves the updated portfolio.

## Get in touch

I’m interested in internships and collaborations in network security, threat detection, and digital forensics.

[LinkedIn](https://www.linkedin.com/in/amritrajgarg/) · [GitHub](https://github.com/AmritRajGarg) · [Contact me](https://amritrajgarg.github.io/Portfolio/#contact)
