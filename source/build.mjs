import {readFileSync, writeFileSync} from 'node:fs';
import {projects, github, linkedin, email} from './projects.mjs';
import {writePlates} from './plates.mjs';

const root = new URL('../',import.meta.url);
writePlates(new URL('assets/',root));
const hero = readFileSync(new URL('hero.html',import.meta.url),'utf8');
const pages = [['Home','home'],['Projects','projects'],['Field lab','lab'],['About','about'],['Contact','contact']];
const arrow = '<span aria-hidden="true">↗</span>';
const ext = (title,href) => `<a class="textlink" href="${href}">${title} ${arrow}</a>`;
const label = text => `<span class="micro eyebrow">${text}</span>`;
const nav = pages.map(([name,id])=>`<a href="#${id}"${id==='home'?' aria-current="location"':''}>${name}</a>`).join('');
const sectionTitle = (tag,title,copy) =>
  `<p class="micro sectionline">${tag}</p><h2>${title}</h2><p class="sectiondesc">${copy}</p>`;

function dossier(project,index) {
  const image = project.evidence
    ? `<figure class="evidence"><img loading="lazy" src="assets/${project.evidence}" width="1366" height="768" alt="${project.caption}"><figcaption>${project.caption}</figcaption></figure>` : '';
  const art = project.evidence || project.art+'.svg';
  return `<details id="${project.slug}" class="dossier">
    <summary><span class="thumb ${project.art}"><img loading="lazy" src="assets/${art}" alt=""></span>
    <span class="project-text"><span class="micro">0${index+1} / ${project.category}</span><strong>${project.title}</strong><span class="short">${project.summary}</span></span>
    <span class="expand" aria-hidden="true"></span></summary>
    <div class="casebody"><aside><div>${label('Context')}<p>${project.context}</p></div><div>${label('Tools')}<p>${project.tools}</p></div>
    <div class="sources">${ext('Source repository',github+'/'+project.repo)}${project.links.map(([name,url])=>ext(name,url)).join('')}</div></aside>
    <article><h3>${project.question}</h3>${project.sections.map(([title,copy],i)=>`<section><h4>${title}</h4><p>${copy}</p></section>${i===1?image:''}`).join('')}</article></div>
    </details>`;
}

const roles=[
  ['2025–26','Board of Executives','UPES ACM Student Chapter','Helped plan and run student chapter activities after serving as CSR Head and Core Member.'],
  ['2024–25','Lead Enabler & Senior Mentor','UPES Career Services','Coordinated second-year placements with startups and government organisations through Samarth, and mentored first-year students through SRIJAN.'],
  ['2024–25','CSR Head','UPES ACM Student Chapter','Coordinated cleanliness drives, blood donation camps and community service activities.'],
  ['2024','Lead Changemaker','UPES School of Computer Science','Contributed to student-led social initiatives and community engagement.'],
  ['2023–24','Class Representative & ACM Core Member','UPES','Represented my class in faculty communication and supported student chapter events.']
];
const honors=[
  ['2026','Best Lead Enabler & Best Lead Changemaker','Prasasthi · UPES School of Computer Science'],
  ['2025','Letter of Appreciation','ICACSDF'],
  ['2024','Runner-up','Xebia Blogathon'],
  ['2024','CSR Star Performer','UPES ACM & ACM-W'],
  ['2023','Best Batch Representative','UPES ACM & ACM-W']
];
const rows = items => items.map(([date,title,org,copy])=>`<div class="historyrow"><span class="date">${date}</span><div><h4>${title}</h4><strong>${org}</strong>${copy?'<p>'+copy+'</p>':''}</div></div>`).join('');
const career=[
  ['In development','Endpoint Detection & Response Analytics System','IBM Phemsoft · Academic internship project','Vansh Tyagi, Akash Hiralal Madhesiya and I are designing an endpoint monitoring platform. The proposed architecture combines Python telemetry, a Spring Boot service and a React analyst dashboard.'],
  ['Jun–Jul 2025','Cybersecurity Content & Research Intern','InfoSec Dot · Remote','I researched incidents including Colonial Pipeline and Mailchimp, wrote newsletters and visual explainers, and explored OSINT tools with my mentor Ganesh Gite.']
];
const focus=[
  ['Project work','Python, Java, JavaScript, Scapy, TShark, Spring Boot, JWT, Swing, AWS Amplify and S3.'],
  ['Research & labs','Wireshark for packet analysis. Maltego, ExifTool and Have I Been Pwned for OSINT and digital investigation.'],
  ['Current interests','Threat detection, incident response, network defence and the way analysts interpret incomplete evidence.']
];


const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Amrit Raj Garg / Signal Archive</title><meta name="theme-color" content="#0d0e13">
<meta name="description" content="Explore Amrit Raj Garg’s cybersecurity and digital forensics projects, play a forensic timeline case and get in touch.">
<link rel="icon" href="assets/mark.svg" type="image/svg+xml"><link rel="stylesheet" href="assets/signal.css"><link rel="stylesheet" href="assets/style.css">
<script defer src="assets/site.js"></script><script defer src="assets/observatory.js"></script><script defer src="assets/game.js"></script></head>
<body id="top"><a class="skip" href="#main">Skip to content</a><header class="navshell"><nav class="wrap" aria-label="Main navigation">
<a class="mark" href="#home" aria-label="Amrit Raj Garg, home"><i aria-hidden="true">∿</i><span>ARG<span class="micro"> / Portfolio</span></span></a>
<div class="navlinks micro">${nav}</div><button class="ghost cmd micro" type="button" hidden>Terminal <kbd>/</kbd></button></nav></header>
<main id="main" tabindex="-1">${hero}
<section id="projects" class="section wrap" tabindex="-1">${sectionTitle('01 / Project archive','Selected <em>work.</em>','Open a dossier to explore the investigation, its tools and the evidence behind it.')}
<div class="dossiers">${projects.map(dossier).join('')}</div>
<details class="foundations"><summary>Development foundations</summary><div class="textrows">
<div><h3>Java practice</h3><p>Inheritance, exception handling, threads and JDBC exercises, including a student-record insert with a prepared statement.</p>${ext('Browse exercises',github+'/Java-Basics-to-Intermediate')}</div>
<div><h3>Python practice</h3><p>A text-analysis desktop exercise with a personality predictor interface and sample inputs.</p>${ext('View source',github+'/Python_Projects')}</div>
<div><h3>21 Days of Code</h3><p>Problem-solving practice through two editions of the chapter coding challenge.</p>${ext('2024 exercises',github+'/21DaysOfCode-2024')} &nbsp; ${ext('2025 exercises',github+'/21DaysOfCode-2025')}</div></div></details>
</section>
<section id="lab" class="section lab" tabindex="-1"><div class="wrap">${sectionTitle('02 / Forensics field lab','The missing <em>sequence.</em>','Four records. Two clocks. Reconstruct a fictional timeline by correcting the timestamps and placing the events in order.')}
<noscript><p>Enable JavaScript to play this case.</p></noscript>
<section id="game" class="game" hidden><div class="casebar"><span class="eyebrow">Case file</span><label for="case-select" class="visuallyhidden">Choose a case</label><select id="case-select"></select></div>
<div class="gamecols"><div class="records"><h3>Evidence tray</h3><p>Select a record to add it to your timeline.</p><div id="tray"></div></div>
<div class="sequence"><h3>Your timeline</h3><p>Place the earliest event first.</p><ol id="timeline"></ol></div></div>
<p id="clocknote" class="clocknote"></p><div class="gameactions"><button class="button primary" id="check" type="button" disabled>Check sequence <span aria-hidden="true">→</span></button><button class="quietbtn" id="reset" type="button">Restart case</button><button class="quietbtn" id="hint" type="button">Show hint</button></div><div role="status" aria-live="polite" id="feedback"></div></section>
</div></section>
<section id="about" class="section wrap" tabindex="-1">${sectionTitle('03 / Profile','Off the <em>console.</em>','I study Cyber Security and Forensics at UPES, Dehradun. Alongside technical projects, I’ve researched incidents, mentored students and organized community initiatives.')}
<div class="biogrid"><aside class="indexlist">${['Education','Experience','Leadership','Recognition','Skills'].map(t=>`<a href="#${t.toLowerCase()}">${t}</a>`).join('')}${ext('Printable résumé','#resume')}</aside><div>
<section class="biosection" id="education"><h3>Education</h3>${rows([['2023–27','B.Tech, Computer Science & Engineering','University of Petroleum and Energy Studies, Dehradun','Specialization in Cyber Security and Forensics. Expected graduation in May 2027. My coursework spans computer networks, digital forensics, operating systems and application security.']])}</section>
<section class="biosection" id="experience"><h3>Experience</h3>${rows(career)}</section>
<section class="biosection" id="leadership"><h3>Student leadership</h3>${rows(roles)}</section>
<section class="biosection" id="recognition"><h3>Recognition</h3>${rows(honors)}<p class="asidecopy">I also led a Smart India Hackathon 2025 team through Round 1 and took part in the Mile2 Hackfest security challenges.</p></section>
<section class="biosection" id="skills"><h3>Technical practice</h3>${focus.map(([title,copy])=>`<h4>${title}</h4><p>${copy}</p>`).join('')}
<h4>Continuing education</h4><p>${ext('Course and credential history on LinkedIn',linkedin)}</p></section></div></div>
<details id="resume" class="resume-panel"><summary>Printable résumé</summary>${readFileSync(new URL('resume.html',import.meta.url),'utf8')}</details>
</section>
<section id="contact" class="section contact" tabindex="-1"><div class="wrap">${sectionTitle('04 / Contact','Get in touch.','For internships, research collaborations or a question about a case study, I’d love to hear from you.')}
<div class="contactgrid"><section><h3>Correspondence</h3>${ext(email,'mailto:'+email)}<p>Dehradun, India</p><div class="socials">${[[linkedin,'LinkedIn'],[github,'GitHub'],['https://www.instagram.com/amritxrg/','Instagram'],['https://www.quora.com/profile/Amrit-Raj-Garg','Quora']].map(([href,name])=>ext(name,href)).join('')}</div>${ext('View my résumé','#resume')}</section>
<form id="contact-form" action="mailto:${email}" method="post" enctype="text/plain"><h3>Write a note</h3><label>Your name<input name="name" required maxlength="100" autocomplete="name"></label><label>Your email<input name="email" required type="email" maxlength="250" autocomplete="email"></label><label>Message<textarea name="message" required maxlength="2200" rows="5"></textarea></label>
<button class="button primary" type="submit">Open email draft ${arrow}</button><p class="formnote">Review and send your message in your email app.</p><p id="form-status" role="status"></p></form></div>
</div></section></main>
<footer class="wrap micro"><span>Amrit Raj Garg / Signal Archive</span><a href="#home">Back to top ↑</a></footer>
<dialog id="command" class="command" aria-labelledby="command-title"><div class="dialoghead"><span class="micro">ARG / Terminal</span><form method="dialog"><button class="ghost micro">Close ×</button></form></div><h2 id="command-title">Jump to a section</h2>
<label for="command-input" class="micro">Filter sections</label><input id="command-input" type="search" autocomplete="off" placeholder="Try projects or contact">
<div class="command-list">${pages.map(([name,id])=>`<a class="ghost" href="#${id}">${name} →</a>`).join('')}</div><p class="empty" hidden>No matching sections.</p></dialog>
<dialog class="tunnel" id="tunnel" aria-label="Archive flythrough"><canvas id="tunnel-canvas" aria-hidden="true"></canvas><div class="tunnel-copy" aria-hidden="true">Enter the<br>archive</div><button type="button" class="ghost" id="tunnel-skip">Skip flythrough</button></dialog>
</body></html>`;
writeFileSync(new URL('index.html',root),html);

// Previously distributed file links open their corresponding section in the archive.
for(const id of ['projects','lab','about','contact','resume',...projects.map(p=>p.slug)]) {
  const target = 'index.html#'+id;
  writeFileSync(new URL(id+'.html',root),`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Signal Archive — Amrit Raj Garg</title>
  <script>location.replace('index.html'+(location.hash || '#${id}'))</script><meta http-equiv="refresh" content="0;url=${target}"></head><body><a href="${target}">Continue to the portfolio</a></body></html>`);
}
console.log('Built the Signal Archive and its legacy bookmark redirects.');
