// EDIT HERE: personal details, featured names, and creative items live together.
const CONFIG = {
  name: 'Vialh D. Gonzales', username: 'Vialh', email: 'vialhgon@gmail.com', phone: '+63 966 382 0554',
  photo: 'assets/profile.jpg', resume: '', // Add assets/resume.pdf when ready.
  photos: [
    { title: 'Building & learning', image: 'assets/building.jpg', alt: 'Vialh holding a laptop displaying a web application' },
    { title: 'A moment to celebrate', image: 'assets/milestone.jpg', alt: 'Vialh holding a certificate and wearing a medal at an STI event' },
    { title: 'A change of scenery', image: 'assets/hiking.jpg', alt: 'Vialh hiking among tall grasses with mist and sunrise behind him' },
    { title: 'OpenAI / Codex seminar', image: 'assets/openai-codex-seminar.png', alt: 'Vialh attending an OpenAI / Codex seminar, standing beside an OpenAI event banner' },
    { title: 'Everyday moments', image: 'assets/everyday.jpg', alt: 'Vialh taking a mirror photo with headphones and a shoulder bag' }
  ],
  bio: 'I’m an IT student with a practical interest in software testing, debugging, and helping people solve technology problems. My HR internship helped me build teamwork, time management, and careful records organization skills. I use AI tools to learn faster, improve my work, and speed up development while understanding, testing, and reviewing everything I build myself.',
  featured: ['budget-tracking', 'Thesis-Capstone', 'vialh.github.io'],
  projectNames: { 'vialh.github.io': 'Personal Portfolio', 'budget-tracking': 'Budgetly', 'Thesis-Capstone': 'Camayo Magic Touch' },
  socials: { GitHub: 'https://github.com/Vialh', LinkedIn: 'https://www.linkedin.com/in/vialh-gonzales-612248449', Facebook: 'https://www.facebook.com/share/1EN9gkGsKA/', Instagram: 'https://www.instagram.com/biyallllll/' },
  creative: [
    { title: 'UI design explorations', tool: 'Figma', description: 'A space for interface mockups and thoughtful user experiences.', image: '', url: '', symbol: 'Aa' },
    { title: 'Visual stories', tool: 'Canva', description: 'A space for posters, layouts, and graphic design experiments.', image: '', url: '', symbol: '✳' },
    { title: 'Motion & moments', tool: 'CapCut', description: 'A space for short edits and video storytelling.', image: '', url: '', symbol: '▷' }
  ],
  certificates: [ { title: 'Your next milestone', issuer: '', date: '', url: '' }, { title: 'Keep growing', issuer: '', date: '', url: '' }, { title: 'Learn something new', issuer: '', date: '', url: '' } ],
  skills: [
    { title: 'Programming & Web', icon: '⌘', items: ['C#', 'Java', 'PHP', 'Laravel', 'HTML', 'CSS'] },
    { title: 'Design & Media', icon: '◇', items: ['Figma', 'Canva', 'CapCut'] },
    { title: 'Developer Tools', icon: '⌥', items: ['Git', 'GitHub', 'VS Code', 'Visual Studio'] },
    { title: 'Collaboration', icon: '◎', items: ['Discord', 'Slack', 'Microsoft Teams'] },
    { title: 'Everyday Strengths', icon: '✧', items: ['Software testing & debugging', 'Teamwork', 'Time management', 'Records organization'] },
    { title: 'AI Tools', icon: '✳', items: ['Claude', 'ChatGPT', 'GitHub Copilot'], note: 'For learning, debugging, code review, and improving designs and content.' }
  ]
};
const $ = s => document.querySelector(s);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function safeURL(value) { try { const u = new URL(value, location.href); return ['https:', 'http:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } }
const external = 'target="_blank" rel="noopener noreferrer"';
const tags = values => `<div class="tags">${values.map(v => `<span>${esc(v)}</span>`).join('')}</div>`;
function toast(message) { $('#toast').textContent = message; $('#toast').hidden = false; clearTimeout(toast.timer); toast.timer = setTimeout(() => $('#toast').hidden = true, 5500); }

// Personal content and editable placeholders.
$('#bio').textContent = CONFIG.bio;
$('#year').textContent = new Date().getFullYear();
$('#email-link').textContent = CONFIG.email; $('#email-link').href = `mailto:${CONFIG.email}`;
$('#phone-link').textContent = CONFIG.phone; $('#phone-link').href = `tel:${CONFIG.phone.replace(/\s/g, '')}`;
$('#social-links').innerHTML = Object.entries(CONFIG.socials).map(([name,url]) => `<a href="${esc(safeURL(url))}" ${external} aria-label="${esc(name)} profile"><span aria-hidden="true">${{GitHub:'⌘',LinkedIn:'in',Facebook:'f',Instagram:'◎'}[name] || '◎'}</span> ${esc(name)}</a>`).join('');
if (CONFIG.photo) { const img = new Image(); img.src = safeURL(CONFIG.photo); img.alt = CONFIG.name; img.onload = () => { $('#portrait').replaceChildren(img); $('#portrait').removeAttribute('role'); $('#portrait').removeAttribute('aria-label'); }; }
if (CONFIG.resume) { $('#resume').href = safeURL(CONFIG.resume); $('#resume').download = 'Vialh-Gonzales-Resume.pdf'; } else { $('#resume').addEventListener('click', e => { e.preventDefault(); toast('Resume coming soon. Please email me for a copy.'); }); }
$('#skill-grid').innerHTML = CONFIG.skills.map(s => `<article class="skill-card"><span class="card-icon" aria-hidden="true">${s.icon}</span><h3>${esc(s.title)}</h3>${tags(s.items)}${s.note ? `<p>${esc(s.note)}</p>` : ''}</article>`).join('');
$('#certificate-grid').innerHTML = CONFIG.certificates.map(c => `<article class="certificate"><span class="card-icon" aria-hidden="true">▧</span><h3>${esc(c.title)}</h3><p>${esc(c.issuer || 'Certificate placeholder — add your achievement here.')}</p>${c.date ? `<p>${esc(c.date)}</p>` : ''}${safeURL(c.url) && c.url ? `<a class="text-link" href="${esc(safeURL(c.url))}" ${external}>View certificate</a>` : '<small class="muted">To be added</small>'}</article>`).join('');
$('#creative-grid').innerHTML = CONFIG.creative.map((item,i) => `<button class="creative-card" data-creative="${i}" aria-label="Preview ${esc(item.title)}"><div class="creative-art">${item.image ? `<img src="${esc(safeURL(item.image))}" alt="${esc(item.title)}" loading="lazy">` : `<span class="art-shape" aria-hidden="true">${esc(item.symbol || '◇')}</span>`}</div><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><small>${esc(item.tool)} · ${item.image || item.url ? 'View work' : 'Placeholder — your work goes here'}</small></button>`).join('');
const dialog = $('#lightbox');
// Personal photography stays separate from design and media work.
$('#personal-grid').innerHTML = CONFIG.photos.map((item,i) => `<button class="personal-card" data-photo="${i}" aria-label="Enlarge ${esc(item.title)}"><img src="${esc(safeURL(item.image))}" alt="${esc(item.alt)}" loading="lazy"><span>${esc(item.title)}</span></button>`).join('');
// One photo at a time, with manual controls, keyboard navigation, and touch swipes.
const photoTrack = $('#personal-grid');
photoTrack.setAttribute('role', 'region');
photoTrack.setAttribute('aria-roledescription', 'carousel');
photoTrack.setAttribute('aria-label', 'Personal photos');
photoTrack.insertAdjacentHTML('afterend', `<div class="carousel-controls"><button type="button" class="button" id="photo-prev" aria-label="Previous photo">‹</button><div class="carousel-dots">${CONFIG.photos.map((p,i) => `<button type="button" data-slide="${i}" aria-label="Show photo ${i+1}: ${esc(p.title)}" aria-pressed="${i === 0}"></button>`).join('')}</div><p id="photo-status" role="status" aria-live="polite"></p><button type="button" class="button" id="photo-next" aria-label="Next photo">›</button></div>`);
let photoIndex = 0, photoInitialized = false;
let photoAnimations = [];
function showPhoto(index) {
  const previousIndex = photoIndex;
  const direction = index > previousIndex ? 1 : -1;
  photoIndex = (index + CONFIG.photos.length) % CONFIG.photos.length;
  photoAnimations.forEach(animation => animation.cancel());
  photoAnimations = [];
  const slides = [...photoTrack.querySelectorAll('[data-photo]')];
  slides.forEach((slide,i) => { slide.hidden = i !== photoIndex; slide.inert = i !== photoIndex; slide.setAttribute('aria-hidden', String(i !== photoIndex)); });
  if (photoInitialized && previousIndex !== photoIndex && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const outgoing = slides[previousIndex], incoming = slides[photoIndex];
    outgoing.hidden = false;
    const timing = {duration:600,easing:'cubic-bezier(0.22, 1, 0.36, 1)'};
    const exit = outgoing.animate([{transform:'translateX(0)'},{transform:`translateX(${-direction * 100}%)`}], timing);
    const enter = incoming.animate([{transform:`translateX(${direction * 100}%)`},{transform:'translateX(0)'}], timing);
    exit.onfinish = () => { outgoing.hidden = true; };
    photoAnimations = [exit, enter];
  }
  photoInitialized = true;
  document.querySelectorAll('[data-slide]').forEach((dot,i) => dot.setAttribute('aria-pressed', String(i === photoIndex)));
  $('#photo-status').textContent = `${photoIndex + 1} / ${CONFIG.photos.length}`;
}
$('#photo-prev').addEventListener('click', () => showPhoto(photoIndex - 1));
$('#photo-next').addEventListener('click', () => showPhoto(photoIndex + 1));
document.querySelectorAll('[data-slide]').forEach(dot => dot.addEventListener('click', () => showPhoto(Number(dot.dataset.slide))));
photoTrack.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); showPhoto(photoIndex + (e.key === 'ArrowRight' ? 1 : -1)); photoTrack.querySelector(`[data-photo="${photoIndex}"]`).focus(); } });
let touchStart = null, suppressPhotoClick = false;
photoTrack.addEventListener('touchstart', e => { touchStart = {x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}; suppressPhotoClick = false; }, {passive:true});
photoTrack.addEventListener('touchend', e => { if (!touchStart) return; const dx = e.changedTouches[0].clientX - touchStart.x, dy = e.changedTouches[0].clientY - touchStart.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { suppressPhotoClick = true; showPhoto(photoIndex + (dx < 0 ? 1 : -1)); } touchStart = null; }, {passive:true});
photoTrack.addEventListener('click', e => { if (suppressPhotoClick) { e.stopImmediatePropagation(); suppressPhotoClick = false; } });
showPhoto(0);
// Restart a full five-second interval after hover, focus, or manual navigation.
const photoSection = $('#personal');
let photoTimer = null, photoHovered = false, photoFocused = false, photoPaused = false;
photoTrack.nextElementSibling.insertAdjacentHTML('beforeend', '<button type="button" class="button" id="photo-playback" aria-label="Pause automatic slideshow">Pause</button>');
function syncPhotoPlayback() {
  clearInterval(photoTimer);
  photoTimer = null;
  const stopped = photoPaused || photoHovered || photoFocused || document.hidden || dialog.open;
  $('#photo-status').setAttribute('aria-live', stopped ? 'polite' : 'off');
  if (!stopped) photoTimer = setInterval(() => showPhoto(photoIndex + 1), 5000);
}
photoSection.addEventListener('mouseenter', () => { photoHovered = true; syncPhotoPlayback(); });
photoSection.addEventListener('mouseleave', () => { photoHovered = false; syncPhotoPlayback(); });
photoSection.addEventListener('focusin', () => { photoFocused = true; syncPhotoPlayback(); });
photoSection.addEventListener('focusout', e => { photoFocused = photoSection.contains(e.relatedTarget); syncPhotoPlayback(); });
photoSection.addEventListener('click', syncPhotoPlayback);
document.addEventListener('visibilitychange', syncPhotoPlayback);
dialog.addEventListener('close', syncPhotoPlayback);
$('#photo-playback').addEventListener('click', () => { photoPaused = !photoPaused; $('#photo-playback').textContent = photoPaused ? 'Play' : 'Pause'; $('#photo-playback').setAttribute('aria-label', photoPaused ? 'Play automatic slideshow' : 'Pause automatic slideshow'); syncPhotoPlayback(); });
syncPhotoPlayback();
$('#personal-grid').addEventListener('click', e => { const button = e.target.closest('[data-photo]'); if (!button) return; const item = CONFIG.photos[Number(button.dataset.photo)]; $('#lightbox-content').innerHTML = `<img src="${esc(safeURL(item.image))}" alt="${esc(item.alt)}"><h3>${esc(item.title)}</h3>`; dialog.setAttribute('aria-label', item.title); dialog.showModal(); });
$('#creative-grid').addEventListener('click', e => { const button = e.target.closest('[data-creative]'); if (!button) return; const item = CONFIG.creative[Number(button.dataset.creative)]; $('#lightbox-content').innerHTML = `${item.image ? `<img src="${esc(safeURL(item.image))}" alt="${esc(item.title)}">` : '<p class="eyebrow">CREATIVE WORK PLACEHOLDER</p>'}<h3>${esc(item.title)}</h3><p>${esc(item.description)}</p>${item.url && safeURL(item.url) ? `<a class="button primary" href="${esc(safeURL(item.url))}" ${external}>Open ${esc(item.tool)} work</a>` : '<p class="muted">Add an image or video link in CONFIG.creative to replace this placeholder.</p>'}`; dialog.showModal(); });
$('#close-lightbox').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });

// Navigation, theme preference, and motion accessibility.
let savedTheme; try { savedTheme = localStorage.getItem('vialh-theme'); } catch {}
function setTheme(theme) { document.documentElement.dataset.theme = theme; $('#theme').textContent = theme === 'dark' ? '☀' : '☾'; $('#theme').setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`); }
setTheme(savedTheme === 'light' ? 'light' : 'dark');
$('#theme').addEventListener('click', () => { const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; setTheme(theme); try { localStorage.setItem('vialh-theme', theme); } catch {} });
function closeMenu() { $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded','false'); $('#menu').setAttribute('aria-label','Open navigation'); }
$('#menu').addEventListener('click', () => { const open = $('#nav').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', String(open)); $('#menu').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
$('#nav').addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
if ('IntersectionObserver' in window) { const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }), {threshold:.08}); document.querySelectorAll('.section-heading,.work-card,.skill-card,.timeline,.certificate').forEach(el => { el.classList.add('reveal'); observer.observe(el); }); const activeObserver = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) document.querySelectorAll('#nav a').forEach(a => { const active = a.hash === `#${e.target.id}`; a.classList.toggle('active',active); if (active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); }); }), {rootMargin:'-15% 0px -60% 0px'}); document.querySelectorAll('main section').forEach(s => activeObserver.observe(s)); }
$('#contact-form').addEventListener('submit', e => { e.preventDefault(); const data = new FormData(e.target); const subject = `Portfolio inquiry from ${data.get('name')}`; const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`; location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; toast('Your email app will open. Review your message and press Send there.'); });

// Live public GitHub data: no tokens, pagination, and independent profile/repo errors.
let repositories = [], selectedFilter = 'All';
const languageColors = {'PHP':'#4F5D95','C#':'#178600','HTML':'#e34c26','CSS':'#663399','JavaScript':'#f1e05a','TypeScript':'#3178c6','Python':'#3572A5','Vue':'#41b883','Java':'#b07219','C++':'#f34b7d','Blade':'#f7523f','Shell':'#89e051'};
const showcase = repo => (repo.topics || []).includes('showcase') || /-showcase$/i.test(repo.name);
function displayName(name) { if (CONFIG.projectNames[name]) return CONFIG.projectNames[name]; return name.replace(/-showcase$/i,'').replace(/([a-z])([A-Z])/g,'$1 $2').split(/[-_\s]+/).map(w => /^(gwa|hr|it|ui|api)$/i.test(w) ? w.toUpperCase() : w.charAt(0).toUpperCase()+w.slice(1)).join(' '); }
function languageGroup(repo) { return ['HTML','CSS'].includes(repo.language) ? 'HTML/CSS' : repo.language || 'Other'; }
function projectCard(repo, detailed = false) { const name = displayName(repo.name), isPrivate = showcase(repo); const initials = name.split(' ').map(w=>w[0]).slice(0,2).join(''); const info = projects[repo.name]; const preview = `https://raw.githubusercontent.com/${encodeURIComponent(CONFIG.username)}/${encodeURIComponent(repo.name)}/${encodeURIComponent(repo.default_branch)}/preview.png`; const demo = repo.homepage && safeURL(repo.homepage.match(/^https?:\/\//i) ? repo.homepage : `https://${repo.homepage}`); return `<article class="project-card">${detailed && info ? projectPreview(info, name) : detailed ? `<div class="thumbnail"><span class="initials" aria-hidden="true">${esc(initials)}</span><img src="${esc(preview)}" alt="${esc(name)} project preview" loading="lazy" data-preview></div>` : ''}<div class="project-body">${isPrivate ? '<span class="private-badge">Private Source</span>' : ''}<h3>${esc(name)}</h3><p class="project-description">${esc(info?.summary || repo.description || repo.name)}</p>${info?.credits ? `<p class="project-credits">${esc(info.credits)}</p>` : ''}${tags(info?.stack || (repo.topics || []).filter(t=>t !== 'showcase'))}<div class="project-meta"><span><i class="language-dot" style="--lang:${languageColors[repo.language] || '#8ba69d'}"></i>${esc(repo.language || 'Not specified')}</span><span aria-label="${repo.stargazers_count} stars">☆ ${repo.stargazers_count}</span><span aria-label="${repo.forks_count} forks">⑂ ${repo.forks_count}</span>${repo.fork ? '<span>Fork</span>' : ''}</div><p class="updated">Updated ${new Date(repo.updated_at).toLocaleDateString('en',{month:'short',day:'numeric',year:'numeric'})}</p><div class="project-links"><a class="button" href="${esc(safeURL(repo.html_url))}${isPrivate ? '#readme' : ''}" ${external}>${isPrivate ? 'View Details' : 'View Code'}</a>${demo ? `<a class="button primary" href="${esc(demo)}" ${external}>Live Demo</a>` : ''}</div></div></article>`; }
document.addEventListener('error', e => { if (e.target.matches?.('[data-preview]')) e.target.remove(); }, true);
function renderProjects() { const showForks = $('#forks').checked, query = $('#search').value.trim().toLowerCase(); const visible = repositories.filter(r => (showForks || !r.fork) && (selectedFilter === 'All' || selectedFilter === 'Private Projects' && showcase(r) || languageGroup(r) === selectedFilter) && [r.name,displayName(r.name),projects[r.name]?.summary,r.description].join(' ').toLowerCase().includes(query)); $('#project-grid').innerHTML = visible.map(r=>projectCard(r)).join(''); $('#project-grid').setAttribute('aria-busy','false'); $('#project-status').textContent = visible.length ? `${visible.length} project${visible.length === 1 ? '' : 's'}${query ? ' matching your search' : ''}` : 'No projects match these filters. Try another language or search.'; const featured = CONFIG.featured.map(name => repositories.find(r => r.name.replace(/-showcase$/i,'').toLowerCase() === name.replace(/-showcase$/i,'').toLowerCase())).filter(r=>r && (showForks || !r.fork)); $('#featured').innerHTML = featured.map(r=>projectCard(r,true)).join(''); $('#featured-wrap').hidden = !featured.length; }
async function githubFetch(url) { const response = await fetch(url,{headers:{Accept:'application/vnd.github+json'}, signal:AbortSignal.timeout(15000)}); if (!response.ok) throw new Error(`GitHub ${response.status}`); return response.json(); }
async function loadRepositories() { $('#project-grid').innerHTML = '<div class="skeleton"></div>'.repeat(3); $('#project-status').textContent = 'Loading public projects…'; try { let page = 1, batch; do { batch = await githubFetch(`https://api.github.com/users/${encodeURIComponent(CONFIG.username)}/repos?per_page=100&sort=updated&page=${page++}`); repositories.push(...batch); } while (batch.length === 100); repositories = repositories.filter(r => r.name.toLowerCase() !== CONFIG.username.toLowerCase() && r.size !== 0); const languages = [...new Set(repositories.map(languageGroup))].sort(); $('#filters').innerHTML = ['All',...(repositories.some(showcase) ? ['Private Projects'] : []),...languages].map(label => `<button type="button" data-filter="${esc(label)}" aria-pressed="${label === 'All'}">${esc(label)}</button>`).join(''); renderProjects(); } catch { repositories = savedRepos.filter(r=>r.name !== 'For-activity'); renderProjects(); $('#project-grid').setAttribute('aria-busy','false'); $('#project-status').textContent = ''; $('#project-error').hidden = false; $('#project-error').innerHTML = `<h3>Showing saved projects</h3><p>GitHub may be unavailable or its public API limit has been reached. You can still explore all my work on GitHub, or try again in a little while.</p><a href="https://github.com/${encodeURIComponent(CONFIG.username)}" ${external}>Visit my GitHub profile</a> <button class="button" id="retry">Try again</button>`; $('#retry').addEventListener('click',()=>{ $('#project-error').hidden = true; loadRepositories(); }); } }
async function loadProfile() { try { const p = await githubFetch(`https://api.github.com/users/${encodeURIComponent(CONFIG.username)}`); $('#github-summary').innerHTML = `<img src="${esc(safeURL(p.avatar_url))}" alt="${esc(CONFIG.name)} on GitHub"><div><strong>@${esc(p.login)}</strong><br>Building in the open</div><div class="github-stats"><span><strong>${p.public_repos}</strong> public repos</span><span><strong>${p.followers}</strong> followers</span></div>`; } catch { $('#github-summary').innerHTML = `<a href="https://github.com/${encodeURIComponent(CONFIG.username)}" ${external}>Find @${esc(CONFIG.username)} on GitHub</a><span>Profile stats are temporarily unavailable.</span>`; } }
$('#filters').addEventListener('click', e => { const button = e.target.closest('[data-filter]'); if (!button) return; selectedFilter = button.dataset.filter; $('#filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b === button))); renderProjects(); });
$('#search').addEventListener('input',renderProjects); $('#forks').addEventListener('change',renderProjects);

const projects = {
  'budget-tracking': {
    summary: 'Track income and spending, plan recurring bills and set savings goals across accounts.',
    stack: ['Next.js', 'PostgreSQL', 'TypeScript'],
    screen: 'Sign-in page', image: 'assets/budgetly.png'
  },
  'Thesis-Capstone': {
    summary: 'Manage printing jobs, track raw materials and record sales and purchase orders in one place.',
    stack: ['Laravel', 'PHP'], credits: 'Built with Archie Celectino and Keith Halili',
    screen: 'Stock movement and sales reports', image: 'assets/camayo.png'
  },
  'vialh.github.io': {
    summary: 'Explore my skills, photography and projects on a responsive site that pulls activity from GitHub.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    screen: 'Home page', image: 'assets/portfolio.png'
  }
};

function projectPreview(info, name) {
  const title = esc(name + ' ? ' + info.screen);
  return `<button type="button" class="project-preview" aria-label="Enlarge ${title}" aria-haspopup="dialog">
    <img src="${info.image}" alt="${title}" loading="lazy">
    <span>${info.screen} <b aria-hidden="true">?</b></span>
  </button>`;
}

$('#featured').addEventListener('click', event => {
  const button = event.target.closest('.project-preview');
  if (!button) return;
  const preview = button.querySelector('img').cloneNode();
  preview.loading = 'eager';
  const caption = document.createElement('h3');
  caption.textContent = preview.alt;
  $('#lightbox-content').replaceChildren(preview, caption);
  dialog.setAttribute('aria-label', preview.alt);
  dialog.showModal();
});

const today = new Date();
const currentYear = today.getFullYear();
const dateLimit = [currentYear, String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-');
let selectedYear = currentYear;
let liveDays = [];
$('#activity').innerHTML = `
  <div class="activity-heading">
    <h3 id="activity-total" aria-live="polite"></h3>
    <div role="group" aria-label="Contribution year">
      <button type="button" data-year="${currentYear}">This year · ${currentYear}</button>
      <button type="button" data-year="${currentYear-1}">Last year · ${currentYear-1}</button>
    </div>
  </div><div id="activity-chart"></div>`;
const yearButtons = document.querySelectorAll('#activity [data-year]');
yearButtons.forEach(button => button.addEventListener('click', () => {
  selectedYear = Number(button.dataset.year);
  drawActivity();
}));

function drawActivity() {
  yearButtons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.year) === selectedYear)));
  const inYear = ([date]) => date.startsWith(selectedYear + '-') && date <= dateLimit;
  const fresh = liveDays.filter(inYear);
  const cached = savedDays.filter(inYear);
  const saved = !fresh.length || fresh.at(-1)[0] < cached.at(-1)?.[0];
  const days = saved ? cached : fresh;
  if (!days.length) {
    $('#activity-total').textContent = 'Activity unavailable for ' + selectedYear;
    $('#activity-chart').innerHTML = '<a href="https://github.com/Vialh">View on GitHub ↗</a>';
    return;
  }
  const last = days.at(-1)[0];
  const offset = new Date(days[0][0]).getUTCDay();
  const yearLength = (Date.UTC(selectedYear+1,0,1)-Date.UTC(selectedYear,0,1))/86400000;
  const columns = Math.ceil((yearLength + offset) / 7);
  let total = 0, cells = '';
  days.forEach(([date,count,level], i) => {
    const day = new Date(date);
    const column = Math.floor((i + offset) / 7) + 2;
    const row = day.getUTCDay() + 2;
    total += count;
    if (day.getUTCDate() === 1 && column <= columns)
      cells += `<span style="grid-area:1 / ${column}">${day.toLocaleString('en',{month:'short',timeZone:'UTC'})}</span>`;
    const label = esc(`${count} contribution${count===1?'':'s'} on ${date}`);
    cells += `<i data-level="${Number(level)}" style="grid-area:${row} / ${column}" title="${label}" role="img" aria-label="${label}"></i>`;
  });
  $('#activity-total').textContent = `${total} contribution${total===1?'':'s'} in ${selectedYear}`;
  $('#activity-chart').innerHTML = `
    <div class="calendar-scroll" tabindex="0" role="region" aria-label="Daily contributions">
    <div class="calendar" style="--weeks:${columns}">
    <span style="grid-area:3/1">Mon</span><span style="grid-area:5/1">Wed</span><span style="grid-area:7/1">Fri</span>${cells}</div></div>
    <div class="legend"><a href="https://github.com/Vialh" ${external}>${saved?'Saved activity through '+esc(last):'View on GitHub'} ↗</a>
    Less ${[0,1,2,3,4].map(n=>`<i data-level="${n}"></i>`).join('')} More</div>`;
  const scroll = $('#activity .calendar-scroll');
  scroll.scrollLeft = scroll.scrollWidth * Math.ceil((days.length + offset)/7) / columns - scroll.clientWidth;
}

drawActivity();
fetch(`https://github-contributions-api.jogruber.de/v4/Vialh?y=${currentYear-1}&y=${currentYear}`)
  .then(response=>response.json())
  .then(data=>{
    liveDays = data.contributions.map(d=>[d.date,d.count,d.level]);
    drawActivity();
  })
  .catch(()=>{}); // Keep the dated snapshot when the service is unavailable.
loadProfile();
loadRepositories();
