# 🔐 Signal Archive

```text
amrit@signal-archive:~$ whoami
Amrit Raj Garg
```

**Follow the signal. Reconstruct the event.**

[**Open the live portfolio →**](https://amritrajgarg.github.io/Portfolio/)  
[Play the Field Lab](https://amritrajgarg.github.io/Portfolio/#lab) · [View my résumé](https://amritrajgarg.github.io/Portfolio/#resume)

## System brief

I’m Amrit Raj Garg, a Computer Science undergraduate at UPES Dehradun specializing in Cyber Security and Forensics. I built Signal Archive around a question that runs through my work. When a system records an event, what does the evidence actually tell us?

The portfolio is one continuous page, from a rotating wireframe observatory to project dossiers and a hands-on forensic lab.

## Highlights

- **Explore the observatory.** Rotate the wireframe scene right on the page.
- **Jump to any section.** Press `/` to move through the archive.
- **Pick up where you left off.** Leave a Field Lab case to browse a project and return to the same puzzle.
- **Read or print the résumé.** View it inline or use the print layout.

## Selected work

| Project | What you can explore |
| --- | --- |
| [TraceCore 5G](https://amritrajgarg.github.io/Portfolio/#tracecore) | A network-forensics workbench that correlates 5G packet captures and system logs on a UTC timeline. The case study covers the dashboard, detection rules, evidence-integrity checks, and validation report. |
| [Zero Trust Access](https://amritrajgarg.github.io/Portfolio/#zero-trust) | A team prototype that checks identity and role before granting access. Follow a request through authentication, authorization, and audit logging. |
| [Campus Feedback Portal](https://amritrajgarg.github.io/Portfolio/#campus-feedback) | A client-side form that validates and safely displays feedback, alongside a separate exercise in securing private Amazon S3 storage. |
| [Desktop Marketplace](https://amritrajgarg.github.io/Portfolio/#marketplace) | A Java Swing capstone exploring how a product catalogue and shopping cart share state across desktop screens. |

## Field Lab

**Four records. Two clocks. Which event happened first?**

Work through three fictional forensic cases. Each gives you timestamped records from two sources and a clue about how far one clock has drifted. Correct for the offset, put the records in order, and check your reconstruction.

## Tech stack

![HTML](https://img.shields.io/badge/HTML-21262D?style=flat-square&logo=html5&logoColor=FF8A65) ![CSS](https://img.shields.io/badge/CSS-21262D?style=flat-square) ![Vanilla JavaScript](https://img.shields.io/badge/Vanilla%20JavaScript-21262D?style=flat-square&logo=javascript&logoColor=F7DF1E) ![Canvas API](https://img.shields.io/badge/Canvas%20API-21262D?style=flat-square) ![Node.js](https://img.shields.io/badge/Node.js-21262D?style=flat-square&logo=nodedotjs&logoColor=83CD29) ![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-21262D?style=flat-square&logo=github&logoColor=white)

## Run locally and deploy

Clone or download this repository, then open `index.html` in your browser. All runtime assets are bundled locally. No package installation is required.

| File or directory | What it controls |
| --- | --- |
| `source/hero.html` | Introduction and observatory markup |
| `source/projects.mjs` | Project descriptions, repository links, and contact email |
| `source/resume.html` | Inline résumé content and print layout |
| `source/build.mjs` | Page sections, navigation, and HTML generation |
| `assets/` | Styles, wireframe animation, game logic, and project images |

After editing a file in `source/`, rebuild from the repository root.

```bash
node source/build.mjs
```

Commit the regenerated `index.html` alongside your source changes so GitHub Pages serves the updated portfolio.

## Connect

I’m interested in internships and collaborations in network security, threat detection, and digital forensics.

[LinkedIn](https://www.linkedin.com/in/amritrajgarg/) · [GitHub](https://github.com/AmritRajGarg) · [Contact me](https://amritrajgarg.github.io/Portfolio/#contact)
