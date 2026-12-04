{
const WORK = [
  {id:'gc', cats:['built','literacy'], img:'assets/img/graphics-center.jpg', meta:'Built with AI · East Stroudsburg University',
   title:'Graphics Center Badge Studio', blurb:'Six interactive self-reflection badges students turn into buttons, stickers and shirts.',
   rows:[['What it is','A no-sign-in web studio with six interactive badges: Critter Crew, Trail Badge Builder, Pieces of Me, Four Letter You, Know Me Know You and Heart Language.'],
         ['How it works','Students answer a few questions and watch a design build itself, then press it into a button, sticker, keychain or shirt, plus a profile card with their results.'],
         ['Why it matters','Reflection on leadership and identity becomes something students make, keep and talk about. AI was the building partner; the experience is fully human.']],
   links:[['Try it live','https://esugraphicscenter.github.io/']]},
  {id:'bylaws', cats:['built','leadership'], img:'assets/img/bylaws-workshop.jpg', meta:'Built with AI · Governance',
   title:'Bylaws Co-Writing Workshop', blurb:'A live-session deck that helps a group write its governing document together.',
   rows:[['What it is','A full-screen, interactive workshop deck for Zoom or in person: a timer, word clouds, hand counts, ranked choices and a "steal, skip or rewrite" review of other groups\' bylaws.'],
         ['How it works','No reading aloud. The group talks and chooses, and their choices turn into draft bylaw language on screen by the end of the session.'],
         ['Why it matters','Built for a real alumni board over a multi-month process. Shown here as a neutral template any group can use.']],
   links:[['Open the template','work/bylaws-workshop/']]},
  {id:'hub', cats:['built','literacy'], img:'assets/img/ai-literacy.jpg', meta:'Built with AI · 2025–2026',
   title:'AI Literacy Workshop Hub', blurb:'The site behind my workshop series: decks, handouts and self-paced tools.',
   rows:[['What it is','A companion site for faculty and staff with every slide deck and handout, a glossary, a platform comparison, a prompt library and role-based pathways.'],
         ['Why it matters','People keep learning after the session ends, at their own pace, with tools built for their role.']],
   links:[['Visit the archive','internship/']]},
  {id:'literacy', cats:['literacy'], art:{n:'3',l:'tiers, from first steps to advanced',c:'g-blue'}, meta:'East Stroudsburg University · 2025–present',
   title:'A university AI literacy program, from scratch', blurb:'A three-tier, campus-wide program for faculty, staff and students, built to scale.',
   rows:[['Challenge','Campus research found 96% of students already used AI for academic work. Faculty and staff readiness had not kept pace.'],
         ['My role','AI Literacy Program Lead. I earned buy-in from deans and department chairs and designed the program end to end.'],
         ['What I built','A five-part AI Literacy series; "Meet Jarvis," a two-part series for staff new to AI; a ChatGPT for Career Development practicum; AI ethics, privacy and security sessions for Campus Life staff; and an AI track inside a leadership credential. Offered in person and on Zoom.'],
         ['How it\'s evaluated','Designed as action research: pre-surveys, reflections and engagement data from each session shape the next one.']],
   links:[['See every deck and handout','internship/#portfolio']]},
  {id:'policy', cats:['policy'], art:{n:'§',l:'policy & guidelines',c:'g-coral'}, meta:'East Stroudsburg University · President\'s AI Recommendation Committee',
   title:'AI guidelines and institutional policy', blurb:'University AI guidelines for the dissertation process, and a seat on the President\'s AI committee.',
   rows:[['Challenge','Doctoral students and faculty needed a clear line between AI as process support and AI as a substitute for scholarly work.'],
         ['What I built','ESU\'s AI Use Guidelines for the Dissertation Process, commissioned by the program chair and presented to the Ed.D. and DHSc cohorts. They cover scholarly ownership, verification, transparency, ethics, data privacy and evolving technologies.'],
         ['Institutional policy','On the President\'s AI Recommendation Committee, I helped draft the university\'s AI policy framework, grounded in my review of federal and state AI law and policy.']],
   links:[['Read the guidelines (PDF)','https://raw.githubusercontent.com/fernandoalcantar/fernandoalcantar.github.io/main/AI_Dissertation_Guidelines_v3.pdf']]},
  {id:'lbd', cats:['curriculum','leadership'], art:{n:'14',l:'partner offices',c:'g-teal'}, meta:'East Stroudsburg University · Creator',
   title:'Leadership by Design', blurb:'A year-long, five-track leadership credential co-delivered by 14 campus offices.',
   rows:[['Challenge','Leadership development was spread across many offices, with no shared path or credential for students.'],
         ['What I built','A five-track certification (Personal Leadership, Professional Leadership, People Skills, Technical Skills, Civic Engagement), co-delivered with 14 partner offices. It now runs two cohorts of 25, and I added an AI literacy track.'],
         ['Why it works','Every partner owns a piece of it, so the credential belongs to the campus, not one office.']],
   links:[['Leadership by Design at ESU','https://www.esu.edu/life-at-esu/things-to-do/saa/leadership-by-design.php']]},
  {id:'minor', cats:['curriculum'], art:{n:'5',l:'course minor',c:'g-ink'}, meta:'Utah State University Eastern · 2012–2013',
   title:'A five-course leadership minor', blurb:'Built with the Associate Provost and academic deans.',
   rows:[['What I built','A five-course leadership minor, designed with the Associate Provost and academic deans.'],
         ['Scope','Directed student life across two campuses with a $1.2M budget and 11 full-time and 4 part-time staff.'],
         ['Results','Student organizations doubled and participation grew 200%.']]},
  {id:'convene', cats:['leadership'], art:{n:'2,000',l:'attendees, 3 years running',c:'g-gold'}, meta:'East Stroudsburg University',
   title:'Convenings and programming at scale', blurb:'Large events and a 13-department network that shares ideas and resources.',
   rows:[['Events','Directed the Accepted Student Celebration three years in a row: 2,000 attendees on an $85,000 budget. Own Homecoming and Family Weekend within a $130,000+ engagement budget.'],
         ['Network','Founded and chair the Programming Board, a 13-department network. Average attendance grew from 45 to 350 per event, peaking at 900 in 2026.'],
         ['Partnership','Worked with the Vice President of Enrollment to redesign the new-student experience, driving a 900% increase in first-year engagement (Fall 2024).']]},
  {id:'tri', cats:['leadership'], art:{n:'3',l:'countries, one program',c:'g-blue2'}, meta:'Azusa Pacific University · 2000–2008',
   title:'A tri-national partnership program', blurb:'Mexico, the U.S. and Canada, 8,000+ participants a year.',
   rows:[['Scope','Led a program across Mexico, the U.S. and Canada serving 8,000+ participants a year with hundreds of academic, civic and nonprofit partners.'],
         ['Highlights','Negotiated an entry agreement with Mexico\'s National Migration Institute. Created Mano Hermana with the City of Mexicali: 3,000+ volunteers renovated homes, schools, parks and the city zoo.']]}
];

const ROLES = [
  {when:'2025–present', t:'AI Literacy Program Lead & AI Policy Contributor', w:'East Stroudsburg University · doctoral internship and President\'s AI Recommendation Committee',
   pts:['Built a three-tier, campus-wide AI literacy program for faculty, staff and students','Authored the university\'s AI Use Guidelines for the Dissertation Process','Helped draft the university\'s AI policy framework']},
  {when:'2015–present', t:'Director of Student Involvement & Leadership Development', w:'Student Activity Association, East Stroudsburg University (formerly Director of Student Engagement)',
   pts:['Created Leadership by Design, co-delivered with 14 partner offices','Founded and chair a 13-department Programming Board','$130,000+ engagement budget; supervise 1 full-time and 10 part-time staff and the Graphics Center','Produced Reaching the Dream, a bilingual video series for first-generation Latino families']},
  {when:'2015', t:'Adjunct Faculty, Industrial Psychology', w:'San Diego State University, Imperial Valley Campus',
   pts:['Designed and taught a culturally responsive course built around career readiness for a class of 35']},
  {when:'2012–2013', t:'Director of Student Life, Leadership & Involvement · Adjunct Faculty', w:'Utah State University Eastern',
   pts:['Built a five-course leadership minor with the Associate Provost and academic deans','Managed a $1.2M budget and 15 staff across two campuses']},
  {when:'2008–2011', t:'Director of Leadership Development for Young People', w:'Center for Leadership Excellence, California-Pacific Conference of the United Methodist Church',
   pts:['Led programs across 8 districts in California, Hawaii, Guam and Saipan on a $250,000 budget','Founded Spanglish, a national Latino leadership conference']},
  {when:'2000–2008', t:'Senior Coordinator of North American Partnerships', w:'Azusa Pacific University, Mexico Outreach',
   pts:['Led a tri-national program serving 8,000+ participants a year','Created Mano Hermana with the City of Mexicali']}
];

const $ = s => document.querySelector(s);
const visual = w => w.img
  ? `<img src="${w.img}" alt="" loading="lazy">`
  : `<div class="art ${w.art.c}"><b>${w.art.n}</b><span>${w.art.l}</span></div>`;

const grid = $('#grid');
grid.innerHTML = WORK.map(w => `
  <button type="button" class="card" data-id="${w.id}" data-cats="${w.cats.join(' ')}">
    <span class="card-vis">${visual(w)}</span>
    <span class="card-body">
      <small>${w.meta}</small>
      <b>${w.title}</b>
      <span>${w.blurb}</span>
      <em>Read more →</em>
    </span>
  </button>`).join('');

function filter(f){
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.filter === f));
  grid.querySelectorAll('.card').forEach(c => { c.hidden = !(f === 'all' || c.dataset.cats.split(' ').includes(f)); });
}
document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => filter(c.dataset.filter)));
document.querySelectorAll('.area').forEach(a => a.addEventListener('click', () => {
  filter(a.dataset.filter);
  $('#work').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
}));

// modal
const modal = $('#modal');
grid.addEventListener('click', e => {
  const card = e.target.closest('.card'); if (!card) return;
  const w = WORK.find(x => x.id === card.dataset.id);
  $('#m-visual').innerHTML = visual(w);
  $('#m-meta').textContent = w.meta;
  $('#m-title').textContent = w.title;
  $('#m-content').innerHTML = '<dl>' + w.rows.map(([k,v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('') + '</dl>' +
    (w.links ? '<p class="m-links">' + w.links.map(([t,u]) => `<a class="btn primary sm" href="${u}">${t} →</a>`).join('') + '</p>' : '');
  if (modal.showModal) modal.showModal(); else modal.setAttribute('open','');
});
$('#m-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

// tabs
const tabs = [...document.querySelectorAll('[role=tab]')];
function selectTab(t){
  tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
}
tabs.forEach((t,i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; selectTab(n); n.focus(); }
  });
});

// pillars
document.querySelectorAll('.pillar').forEach(p => p.addEventListener('click', () => {
  p.setAttribute('aria-expanded', p.getAttribute('aria-expanded') !== 'true');
}));

// roles accordion
$('#roles').innerHTML = ROLES.map((r,i) => `
  <div class="role${i === 0 ? ' open' : ''}">
    <button type="button" aria-expanded="${i === 0}">
      <span class="r-when">${r.when}</span>
      <span class="r-t"><b>${r.t}</b><small>${r.w}</small></span>
      <span class="r-plus" aria-hidden="true"></span>
    </button>
    <ul>${r.pts.map(p => `<li>${p}</li>`).join('')}</ul>
  </div>`).join('');
document.querySelectorAll('.role button').forEach(b => b.addEventListener('click', () => {
  const r = b.parentElement, open = !r.classList.contains('open');
  r.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
}));
}
