// English edition (/en/). Called from build.mjs: buildEn({ROOT, BASE, esc, urls}).
// New English pages: add an entry to EN_NOTES (ideas) or EN_PAGES (site info).
import fs from 'node:fs';
import path from 'node:path';

const OWNER = 'Jaehyun Kim (hoochi)', MAIL = 'hoochi1213@gmail.com', POLICY_DATE = 'December 3, 2026';

// Idea articles. ko = slug of the Korean original under notes/, if any.
export const EN_NOTES = [
  {slug:'roll-missions', ko:'roll-missions', date:'2026-12-03', t:'12 Missions for One Roll of Film', s:'Stuck on what to shoot with 36 frames? Pick one rule and walk out the door.',
    d:'Twelve playful shooting missions to finish a roll of film: one color only, match the frame number, coin-flip walks, swapping a roll with a friend for double exposures, and more.',
    pics:[['30.jpg','A bookshop with a yellow facade'],['32.jpg','A door in a yellow-tiled building'],['42.jpg','Looking up into tree leaves'],['22.jpg','A cat on a rooftop'],['21.jpg','A decorated wooden gate'],['43.jpg','Shadows on a cake shop wall'],['58.jpg','A window with lace curtains']],
    body:`<p>Loading a new roll is easy. Taking the first frame is surprisingly hard. With 36 frames ahead, nothing feels special enough, and a roll can sit in the camera for months while you wait for the perfect scene. The quickest way out is to <b>set yourself one rule before you leave the house</b>. A rule makes you notice things you walk past every day, and when the scans come back the roll reads like a small photo book instead of a random pile.</p>
<p>These missions work alone or with friends. The photos below were shot on film by the site's author and chosen because they match the feel of each mission.</p>
<h2>1. One color, 36 frames</h2>
<p>Pick yellow, red, or blue and only shoot scenes where that color appears. Signs, mailboxes, doors, tiles, umbrellas: it hides in more places than you think. Saturated color negative stocks such as Kodak Gold 200 or UltraMax 400 suit this mission well.</p>
{{1}}
{{2}}
<h2>2. Match the frame number</h2>
<p>Frame 1 needs a visible number 1, frame 2 a number 2, and so on. Bus numbers, street addresses, price tags, even a count of steps all qualify. Because you have to keep pace with the frame counter, you stay focused on the whole roll, and laid out in order the frames become a series of their own. Finding a 34, 35 and 36 is the real challenge.</p>
<h2>3. Coin-flip walk</h2>
<p>Every time you reach a fork, flip a coin: heads left, tails right. After every ten flips, stop and take one frame wherever you are. You end up in streets you have never walked and shoot scenes you did not choose, which is exactly the point. In an unfamiliar area, keep a map on your phone for the way back.</p>
<h2>4. Look up only</h2>
<p>Spend the whole roll above eye level: leaves, power lines, eaves, the undersides of signs. With bright sky in the frame, a camera meter tends to underexpose, so meter on the leaves or the building you actually want to see.</p>
{{3}}
<h2>5. A neighborhood cat map</h2>
<p>Photograph every cat you meet and note where you met it. When the roll is done you have a cat map of your neighborhood. Cats move without warning, so use 1/250 s or faster and shoot from where you stand instead of walking closer.</p>
{{4}}
<h2>6. A roll of doors</h2>
<p>Front doors, shop doors, metal shutters, wooden gates: doors only. Shoot them straight on with level framing and the frames look great as a grid later. You will be standing close, so a wide compact or a 35 mm lens helps.</p>
{{5}}
<h2>7. Collect shadows</h2>
<p>Photograph shadows, not objects. Early morning and late afternoon give long, dark shadows. To keep them deep black, meter for the bright area. Black-and-white film makes the shapes even clearer.</p>
{{6}}
<h2>8. Inside and outside the window</h2>
<p>Alternate: one frame from outside looking in, the next from inside looking out. Cafés, buses and your own window all work, and reflections on the glass are welcome material here. Interiors are dark, so ISO 400 or faster is a good idea.</p>
{{7}}
<h2>9. Same spot, different time</h2>
<p>Choose a spot you pass every day and shoot it from the same position in the morning, at noon, in the evening and in the rain. Pick a paving stone or a pole as your marker so you stand in the same place each time. The change of light alone makes the same scene look completely different.</p>
<h2>10. One frame a day for 36 days</h2>
<p>Take exactly one photo per day and let the roll last 36 days. You end up choosing the most memorable moment of each day, so the roll becomes a photo diary. Note the dates so you can caption every frame later. The film stays in the camera for a long time, so keep the camera out of hot places such as a parked car in summer.</p>
<h2>11. Swap a roll with a friend for double exposures</h2>
<p>One person shoots the whole roll and rewinds it so the film leader stays outside the canister. The friend then loads the same roll and shoots it again. The result is two people's scenes overlapping by chance.</p>
<ul>
<li>Mark the film at the starting position with a pen when loading, so the second shooter can start near the same point.</li>
<li>Each frame gets light twice, so both shooters should underexpose by one stop. For ISO 400 film, set the camera to 800.</li>
<li>Leaving the leader out works differently on every camera. Cameras that automatically rewind the film all the way in are not suited to this mission.</li>
<li>Tell the lab it is a double-exposed roll so they take care when cutting the frames.</li>
</ul>
<h2>12. A roll someone else plans</h2>
<p>Ask a friend or family member to write twelve things to shoot on slips of paper. Draw one at a time and shoot three frames for each. You get subjects you would never have picked yourself. Showing the prints to the person who wrote the slips completes the mission.</p>
<h2>How to pick a mission</h2>
<ul>
<li><b>First roll?</b> Start with a clear target, like mission 1 (one color) or 5 (cats).</li>
<li><b>Short on time?</b> Mission 3 can fill half a roll in a one-hour walk.</li>
<li><b>Want it to last?</b> Missions 9 and 10 run over days or weeks.</li>
<li><b>Unsure about exposure?</b> The sunny 16 rule is a good starting point: in bright sun, f/16 with a shutter speed close to 1/ISO.</li>
</ul>`},
];

const EN_PAGES = [
  {slug:'about', t:'About', title:'About 36 EXP. — a film photography archive', desc:'36 EXP. is a personal archive about film cameras, film stocks, shooting, developing and scanning, plus playful ideas for your next roll. Meet the author and our writing principles.',
    lede:'A personal archive that helps people finish their first roll of film, and gives them ideas for the next one.',
    body:`<h2>What you will find here</h2>
<p>The Korean edition covers the whole film workflow: choosing a camera and a film stock, shooting, developing, printing, scanning, storage and using labs, with 10 camera types, 5 popular models, 20 film stocks, film comparisons, step-by-step guides and a directory of Korean film labs. The English edition starts with <a href="../notes/">ideas</a>: missions, games and projects that make shooting film more fun, and will grow week by week.</p>
<h2>Photos</h2>
<p>Photos marked as the author's were shot on film and scanned by a lab without retouching. Photos of people are not published.</p>
<h2>Writing principles</h2>
<ul>
<li>Film specifications and processing follow official manufacturer information (Kodak, Ilford, Fujifilm and others).</li>
<li>Prices and lab information carry a reference date and source.</li>
<li>Photos from other sources list the author and license on each page.</li>
<li>No article was written in exchange for payment from a seller or lab.</li>
</ul>
<h2>Author</h2>
<dl class="facts"><dt>Author</dt><dd>${OWNER}</dd><dt>Contact</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd><dt>Since</dt><dd>October 2026</dd></dl>`},
  {slug:'contact', t:'Contact', title:'Contact — 36 EXP.', desc:'How to report an error, suggest an idea, raise a photo copyright issue or get in touch with 36 EXP.',
    lede:'Errors, ideas, photo copyright, anything else: send an email.',
    body:`<h2>Email</h2>
<p><a href="mailto:${MAIL}">${MAIL}</a> — read and answered by the author, ${OWNER}. English and Korean are both fine.</p>
<h2>What to write about</h2>
<ul>
<li><b>Errors</b> — wrong film specs, processing details or terms. Please include the page address.</li>
<li><b>Ideas</b> — a mission, game or project you would like to see.</li>
<li><b>Photo copyright</b> — if a credit is wrong, it will be fixed or removed right away.</li>
<li><b>Other</b> — any other suggestion or question.</li>
</ul>
<p>Your email address is only used to reply. See the <a href="../privacy/">privacy policy</a> for details.</p>`},
  {slug:'privacy', t:'Privacy Policy', title:'Privacy Policy — 36 EXP.', desc:'How 36 EXP. handles information: email inquiries, visit statistics, browser storage, cookies and Google AdSense advertising.',
    lede:`Effective ${POLICY_DATE}.`,
    body:`<h2>1. Information we handle</h2>
<p>The site can be used without signing up and does not ask for personal details. The following may arise automatically or be sent by you.</p>
<ul>
<li><b>Email inquiries</b> — your address and message, used only to reply and deleted within one year after the matter is closed.</li>
<li><b>Visit statistics</b> — pages visited, browser type and approximate country, which do not identify you.</li>
<li><b>Browser storage</b> — preferences such as the light/dark theme are stored only in your browser (localStorage) and never sent to a server.</li>
</ul>
<h2>2. Photos in the film simulator</h2>
<p>Photos you load into the simulator are processed inside your browser only and are never uploaded. They disappear when you close the page.</p>
<h2>3. Cookies and advertising</h2>
<p>The site may show Google AdSense advertising. In that case:</p>
<ul>
<li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this and other websites.</li>
<li>Google's use of advertising cookies enables it and its partners to serve ads based on your visits.</li>
<li>You can opt out of personalized advertising in <a href="https://adssettings.google.com/" rel="nofollow noopener">Google Ads Settings</a>, and opt out of other vendors' cookies at <a href="https://www.aboutads.info/choices/" rel="nofollow noopener">aboutads.info</a>.</li>
<li>See <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow noopener">How Google uses information from sites that use its services</a>.</li>
</ul>
<p>You can block cookies in your browser settings; the articles and tools still work.</p>
<h2>4. External services</h2>
<ul>
<li><b>Cloudflare Web Analytics</b> — counts visits without cookies.</li>
<li><b>hits.sh</b> — shows the visit counter on the Korean home page.</li>
<li><b>Google Fonts</b> — loading fonts may send your IP address to Google.</li>
<li><b>GitHub Pages</b> — hosts the site and may keep access logs for security.</li>
</ul>
<h2>5. Sharing</h2>
<p>We do not sell or share personal information, except where required by law.</p>
<h2>6. Your rights and contact</h2>
<p>You can ask to see, correct or delete information we hold about you (such as an email inquiry). Contact ${OWNER} at <a href="mailto:${MAIL}">${MAIL}</a>.</p>
<h2>7. Changes</h2>
<p>Changes to this policy will be posted on this page with a new effective date. The Korean version is the original.</p>`},
  {slug:'terms', t:'Terms of Use', title:'Terms of Use — 36 EXP.', desc:'Terms of use for 36 EXP.: copyright, photo licenses, accuracy of information, external links and limits of liability.',
    lede:`Please read before using 36 EXP. Effective ${POLICY_DATE}.`,
    body:`<h2>1. Purpose</h2>
<p>These terms set the conditions for using the film photography information, ideas and tools provided by 36 EXP. (the "site"). By using the site you agree to these terms.</p>
<h2>2. Copyright</h2>
<ul>
<li>Text, tables and tools on the site belong to the author.</li>
<li>Personal study and non-commercial quotation are allowed with credit (36 EXP. and the page address).</li>
<li>To republish whole articles or use them commercially, please <a href="../contact/">ask first</a>.</li>
</ul>
<h2>3. Photos</h2>
<p>Photos from Wikimedia Commons and similar sources follow their own licenses (CC BY, CC BY-SA, public domain, etc.), credited on each page. The author's own photos may not be reused without permission.</p>
<h2>4. Accuracy</h2>
<ul>
<li>Prices, availability and lab details are reference values as of the stated date and change often. Check with sellers and labs directly.</li>
<li>Development times and exposure values are general guidelines. Manufacturer instructions take precedence.</li>
<li>Handle processing chemicals according to their instructions and safety rules.</li>
</ul>
<h2>5. External links and ads</h2>
<p>The site may contain links to external sites and advertising. External sites are responsible for their own content and transactions.</p>
<h2>6. Liability</h2>
<p>The author works to keep information accurate but is not liable for damage to film or equipment or for losses in transactions arising from use of the site, except in cases of intent or gross negligence.</p>
<h2>7. Changes and contact</h2>
<p>Changes will be posted on this page with a new effective date. The Korean version is the original. Contact: <a href="mailto:${MAIL}">${MAIL}</a></p>`},
];

export function buildEn({ROOT, BASE, esc, urls}) {
  const EN = `${BASE}en/`;
  const write = (rel, html) => { const d = path.join(ROOT, 'en', rel); fs.mkdirSync(d, {recursive: true}); fs.writeFileSync(path.join(d, 'index.html'), html); };
  const head = ({title, desc, url, img, ld, ko}) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${url}">${ko ? `\n<link rel="alternate" hreflang="ko" href="${ko}">` : ''}
<meta property="og:type" content="article">
<meta property="og:site_name" content="36 EXP.">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}photos/${img}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hahmlet:wght@300;500;700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap">
<link rel="stylesheet" href="/assets/site.css">
<script>try{const t=localStorage.getItem('36exp-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6864552472625149" crossorigin="anonymous"></script>
</head>
<body>
<header class="bar">
  <div class="wrap">
    <a class="logo" href="/en/"><b>36 EXP.</b><span class="mono">Film Archive</span></a>
    <nav class="nav" aria-label="Menu"><a href="/en/">Home</a><a href="/en/notes/">Ideas</a><a href="/en/about/">About</a><a href="/" lang="ko">한국어</a></nav>
  </div>
</header>
<main class="wrap page">
`;
  const foot = `
</main>
<footer class="wrap pagefoot">
  <p>36 EXP. is a personal archive for people starting film photography, with ideas for every roll after the first.</p>
  <nav class="sitelinks" aria-label="Site information"><a href="/en/about/">About</a> · <a href="/en/notes/">Ideas</a> · <a href="/en/contact/">Contact</a> · <a href="/en/privacy/">Privacy Policy</a> · <a href="/en/terms/">Terms of Use</a> · <a href="/" lang="ko">한국어</a></nav>
</footer>
<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "caf3a7a3608e4a4e802395a9ab54a818"}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
`;
  const crumb = items => ({'@type':'BreadcrumbList',itemListElement:items.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))});
  const card = (href, img, n, d) => `<a style="display:grid;gap:6px;text-decoration:none;color:var(--ink);border:1px solid var(--rule);padding:12px;background:var(--panel)" href="${href}"><img src="/photos/mine/${img}" alt="" loading="lazy" style="width:100%;aspect-ratio:3/2;object-fit:cover"><b style="font-family:var(--f-display);font-weight:500;font-size:17px">${esc(n)}</b><span style="font-size:13px;color:var(--ink-2)">${esc(d)}</span></a>`;

  // Home
  urls.push(EN);
  write('', head({title:'36 EXP. — film photography ideas, missions and guides', desc:'Playful ideas for shooting film: missions for a whole roll, games and projects, from a personal film photography archive.', url:EN, img:'og.jpg', ko:BASE,
    ld:{'@context':'https://schema.org','@type':'WebSite',name:'36 EXP.',url:EN,inLanguage:'en'}}) + `
<h1>Ideas for your next roll of film</h1>
<p class="lede">36 EXP. is a film photography archive. The English edition collects missions, games and projects that make 36 frames more fun to shoot. New ideas are added every week.</p>
<h2>Latest ideas</h2>
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px">${EN_NOTES.map(n => card(`/en/notes/${n.slug}/`, n.pics[0][0], n.t, n.s)).join('')}</div>
<h2>About this site</h2>
<p>The site started in Korean as a guide to cameras, film stocks, developing and scanning, with a directory of Korean film labs. The English edition is growing one page at a time. Read more <a href="/en/about/">about the author</a>, or browse the <a href="/gallery/">film photo gallery</a> (captions in Korean).</p>
` + foot);

  // Ideas list + articles
  { const url = `${EN}notes/`; urls.push(url);
    write('notes', head({title:'Film photography ideas — 36 EXP.', desc:'Missions, games and projects for shooting film, with photos shot on film by the author.', url, img:'og.jpg', ko:`${BASE}notes/`,
      ld:{'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:'Ideas',url,inLanguage:'en'},crumb([['36 EXP.',EN],['Ideas',url]])]}}) + `
<p class="crumb"><a href="/en/">36 EXP.</a> / Ideas</p>
<h1>Ideas</h1>
<p class="lede">Missions, games and projects for your next roll, illustrated with photos the author shot on film.</p>
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px">${EN_NOTES.map(n => card(`/en/notes/${n.slug}/`, n.pics[0][0], n.t, n.s)).join('')}</div>
` + foot); }
  for (const n of EN_NOTES) {
    const url = `${EN}notes/${n.slug}/`; urls.push(url);
    const pic = ([f, cap]) => `<figure class="gallery" style="margin:20px 0 8px"><img src="/photos/mine/${f}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)} · shot by the author</figcaption></figure>`;
    const body = n.body.replace(/\{\{(\d+)\}\}/g, (_, k) => pic(n.pics[+k - 1]));
    const dt = new Date(n.date + 'T00:00:00Z').toLocaleDateString('en-US', {year:'numeric', month:'long', day:'numeric', timeZone:'UTC'});
    write(`notes/${n.slug}`, head({title:`${n.t} — 36 EXP.`, desc:n.d, url, img:`mine/${n.pics[0][0]}`, ko: n.ko ? `${BASE}notes/${n.ko}/` : '',
      ld:{'@context':'https://schema.org','@graph':[{'@type':'BlogPosting',headline:n.t,description:n.d,image:n.pics.map(p => `${BASE}photos/mine/${p[0]}`),datePublished:n.date,dateModified:n.date,inLanguage:'en',mainEntityOfPage:url,author:{'@type':'Person',name:'Jaehyun Kim'}},crumb([['36 EXP.',EN],['Ideas',`${EN}notes/`],[n.t,url]])]}}) + `
<p class="crumb"><a href="/en/">36 EXP.</a> / <a href="/en/notes/">Ideas</a> / ${esc(n.t)}</p>
<h1>${esc(n.t)}</h1>
<p class="lede">${esc(n.s)}</p>
<p class="meta">${dt} · words and photos by the author · lab scans, no retouching${n.ko ? ` · <a href="/notes/${n.ko}/" lang="ko">한국어</a>` : ''}</p>
<div class="guide-body" style="max-width:760px">
${body}
</div>
${EN_NOTES.length > 1 ? `<h2>More ideas</h2><div class="links">${EN_NOTES.filter(x => x !== n).map(x => `<a class="chip" href="/en/notes/${x.slug}/">${esc(x.t)}</a>`).join('')}</div>` : `<p><a href="/en/notes/">More ideas are on the way →</a></p>`}
` + foot);
  }

  // Site information pages
  for (const p of EN_PAGES) {
    const url = `${EN}${p.slug}/`; urls.push(url);
    write(p.slug, head({title:p.title, desc:p.desc, url, img:'og.jpg', ko:`${BASE}${p.slug}/`,
      ld:{'@context':'https://schema.org','@graph':[{'@type':'WebPage',name:p.t,url,inLanguage:'en'},crumb([['36 EXP.',EN],[p.t,url]])]}}) + `
<p class="crumb"><a href="/en/">36 EXP.</a> / ${p.t}</p>
<h1>${p.t}</h1><p class="lede">${p.lede}</p>
<div style="max-width:760px">
${p.body}
</div>
` + foot);
  }
}
