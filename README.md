# 🛡️ Amrit Raj Garg — Cybersecurity Portfolio

Welcome to my personal cybersecurity-themed portfolio website.  
This project showcases my technical background, security interests, and hands-on learning journey in the field of **cybersecurity, ethical hacking, and network defense**.

🌐 **Live Site:** https://amritrajgarg.github.io/Portfolio/

---

Open **index.html** to explore the entire portfolio. Home, Projects, Field lab, About and Contact share one continuous document. The sticky navigation highlights the visible section. Press **/** or choose **Terminal** to find a section by name.

## Explore

- The wireframe starts rotating when the page opens. It rests in a hidden tab and resumes on return. Reduced-motion mode slows the rotation, and the optional pause button keeps it still until you choose to play again.
- Expand any of the four project dossiers inline. TraceCore 5G includes its original dashboard screenshot, architecture and validation report. Campus Feedback includes an image rendered from its public source. The Zero Trust dossier links to the team submission documenting its prototype.
- The field lab contains three fictional timeline puzzles. Select records, account for differences between the clocks and arrange the timeline. Each case has a hint, correction feedback and a resolution. Jumping between sections preserves the current round.
- About covers education, internships, academic work, leadership, recognition and technical practice. Expand the inline résumé and choose **Print / Save PDF** for a résumé-only print layout.
- Contact validates the visitor’s note and opens an addressed draft in their mail app. The visitor sends the message there.

## Edit and publish

All production assets are local. Open the site directly from disk or serve the directory on a static host. To publish, place **index.html** and **assets/** together in the site's public directory. Include the other small HTML files to support previous bookmarks. For example, the old lab page redirects to **index.html#lab**, and the original TraceCore page opens its dossier at **index.html#tracecore**.

Edit the hero in **source/hero.html**, portfolio content and section templates in **source/build.mjs**, and project data and contact email in **source/projects.mjs**. The observatory and section styles live in **assets/signal.css** and **assets/style.css**. The navigation, observatory and puzzles have separate scripts in the same directory.

From the portfolio directory, regenerate the finished HTML and illustrations with:

    node source/build.mjs

No package installation is required. Include **source/** when distributing the editable project.

## Source notes

The supplied brief, original Signal Archive HTML, [public repositories](https://github.com/AmritRajGarg), and [Zero Trust team submission](https://devpost.com/software/zero-trust-secure-enterprise-access-system) inform the portfolio. TraceCore’s test count is attributed to the project’s published validation report. The endpoint analytics project is in development. The supplied professional address is used for enquiries. Social URLs follow the owner’s brief.


---

## 📬 Contact

Interested in cybersecurity collaboration, internships, or technical discussions?

- 🔗 LinkedIn: https://in.linkedin.com/in/amritrajgarg  
- 💻 GitHub: https://github.com/AmritRajGarg  

---

## ⚖️ License

This project is open for learning and inspiration.  
Feel free to fork and customize, but please do not impersonate or reuse personal information.

---

### 🧠 “Breaking Systems. Securing Networks.”
