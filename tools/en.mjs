// English edition (/en/). Called from build.mjs: buildEn({ROOT, BASE, esc, urls}).
// New English pages: add an entry to EN_NOTES (ideas) or EN_PAGES (site info).
import fs from 'node:fs';
import path from 'node:path';
import {EN_FILMS} from './en-films.mjs';

const OWNER = 'Jaehyun Kim (hoochi)', MAIL = 'hoochi1213@gmail.com', POLICY_DATE = 'December 3, 2026';

// Idea articles. ko = slug of the Korean original under notes/, if any.
export const EN_NOTES = [
  {slug:'one-sheet-zine', ko:'one-sheet-zine', date:'2026-12-04', t:'Turn One Roll of Film Into a Mini Zine: One Sheet, One Cut', s:'Six scans, a single sheet of paper and ten minutes: a pocket photo book from your latest roll.',
    d:'How to make an 8-page mini zine from your film photos with one sheet of paper: choosing and sequencing six frames, the page layout template, print size and resolution, folding and cutting steps, and how to scale up to a stapled zine.',
    pics:[['20.jpg','A train pulling into a platform'],['14.jpg','A street with a vintage clothing shop'],['63.jpg','A narrow alley in sunlight'],['33.jpg','Mailboxes on a wall'],['18.jpg','A rusted wall next to a tiled wall'],['50.jpg','A road lined with trees']],
    body:`<p>Most rolls of film end their life as a folder of scans on a phone. They get a quick look, maybe a post or two, and then sink under thousands of other pictures. If you want a roll to become something you can hold, hand to a friend or leave on a shelf, the fastest route is a <b>zine</b>: a small, self-made booklet. You don't need a print shop or a binding machine. One sheet of paper, folded into eight panels and cut once down the middle, becomes an 8-page pocket book. Take away the front and back covers and you have six pages for photos.</p>
<p>This one-sheet fold has been a staple of zine makers for decades because it is so forgiving. You print on one side only, so any home printer, library printer or copy shop can do it, and folding a copy takes a couple of minutes. The photos on this page were shot on film by the site's author and are used here as an example of how six frames from a single walk could be sequenced into a zine.</p>
<h2>Step 1: Decide what the zine is about</h2>
<p>Six pages go by fast. Don't try to squeeze a whole roll in. Start with a theme you can say in one sentence: "Getting off the train and walking around town", "Everything yellow on my street", "The view from the bus on rainy days". If you shot the roll with a rule in mind, like one of our <a href="/en/notes/roll-missions/">12 missions for one roll</a>, the mission name is already your title.</p>
<p>Go through your scans and pull ten or twelve candidates, then cut them down to six. When two frames say the same thing, keep the stronger one. It also helps to keep a zine either all black-and-white or all color; mixing the two tends to make six pages feel like two separate projects.</p>
{{1}}
<h2>Step 2: Sequence it as beginning, middle and end</h2>
<p>A zine is read by turning pages, so the order is the story. The simplest structure is three parts:</p>
<ul>
<li><b>Beginning (pages 2–3):</b> a wide shot that says where we are. An arrival works well, like the train platform above.</li>
<li><b>Middle (pages 4–5):</b> closer details, the things you noticed while walking: alleys, signs, textures on a wall.</li>
<li><b>End (pages 6–7):</b> step back out again, or show the day winding down: a long road, late light.</li>
</ul>
<p>Pages 2 and 3, 4 and 5, and 6 and 7 face each other when the zine is open, so think of them as pairs. Two frames with similar colors or lines make a calm spread. Two that clash on purpose make a spread people stop on.</p>
{{2}}
{{3}}
<h2>Step 3: The page layout</h2>
<p>Lay the sheet in landscape orientation and divide it into a grid of four columns and two rows. Each of the eight boxes is one page. The top row has to be placed <b>upside down</b> (rotated 180°) so that it reads the right way up after folding. A common layout looks like this:</p>
<table style="text-align:center;margin:12px 0"><tbody>
<tr><td>Page 7 (upside down)</td><td>Page 6 (upside down)</td><td>Page 5 (upside down)</td><td>Page 4 (upside down)</td></tr>
<tr><td>Page 8 (back cover)</td><td>Page 1 (front cover)</td><td>Page 2</td><td>Page 3</td></tr>
</tbody></table>
<p>Before you place any photos, fold a blank sheet using the steps below, write a page number on each panel in pencil, then unfold it. Depending on which way you fold, the layout can come out mirrored, and this two-minute dummy gives you the exact template for your own folding habit. It is the single best way to avoid wasting prints.</p>
<h2>Step 4: Print size and resolution</h2>
<p>On US Letter paper, each page works out to 2.75 × 4.25 inches; on A4 it is about 74 × 105 mm. To print sharply at 300 dpi, a page needs roughly 825 × 1,275 pixels (Letter) or 874 × 1,240 pixels (A4). Standard lab scans are comfortably larger than that, so there is no need to pay for high-resolution scans just for a zine.</p>
<ul>
<li>Most 35 mm frames are horizontal with a 3:2 ratio, while each zine page is a tall, narrow box. You can place a horizontal frame across the width of a page and leave white space above and below, or run one photo across a two-page spread. If you do, keep anything important away from the fold in the middle.</li>
<li>Keep photos about 1/8 inch (3–5 mm) inside each box. A fold that is slightly off will otherwise trim the edge of the picture.</li>
<li>Most home printers can't print to the very edge of the sheet. Expect an outer margin and plan your layout around it.</li>
</ul>
<p>You don't need design software. Any slide or word-processing app can do it: make a landscape page, draw a 4 × 2 table, drop a photo into each cell and rotate the top four by 180°.</p>
<h2>Step 5: Fold and cut</h2>
<ol>
<li>With the printed side up and the sheet in landscape, fold it in half along the long edge and unfold. Then fold it in half the short way, and in half again, and unfold. You now have creases for eight panels.</li>
<li>Fold the sheet in half the short way (so the vertical center crease is folded). Starting from the folded edge, cut along the horizontal center crease for one panel's length only. When you open the sheet, there is a slit across the middle two panels.</li>
<li>Open it and fold it in half the long way, with the photos on the outside. Hold both ends and push them toward the center. The slit opens into a diamond and then a cross shape.</li>
<li>Collapse the four wings into a book with the front cover on the outside. Run a fingernail or a ruler along the folds so the zine stays closed.</li>
</ol>
{{4}}
<h2>Going bigger: a stapled zine</h2>
<p>For more photos, make a half-letter or A5 zine instead: sheets folded in half and stapled through the fold. Each sheet carries four pages, two on each side, so the total page count has to be a multiple of four (8, 12, 16 and so on).</p>
<p>The page order follows one rule: <b>the two page numbers printed side by side on a sheet always add up to the total page count plus one.</b> For a 12-page zine, the outer sheet has pages 12 and 1 on the front and 2 and 11 on the back; the next sheet has 10 and 3, then 4 and 9; the innermost sheet has 8 and 5, then 6 and 7. Here too, a numbered blank dummy is the most reliable check. If you print double-sided, test one sheet first to see which way your printer flips the paper.</p>
<h2>Things to watch for</h2>
<ul>
<li><b>Prints come out darker than your screen.</b> Shadows clog up easily, especially on black-and-white laser copiers. Print one test page and brighten the photos a little if needed.</li>
<li><b>Thick paper fights the eight-panel fold.</b> Every crease gets folded more than once. Make your first copy on ordinary printer paper, then try heavier stock.</li>
<li><b>People in your photos.</b> Only include recognizable faces if those people are happy to be in it. Once you hand out a printed zine, it is out of your hands.</li>
<li><b>Use the back cover as a record.</b> Note the dates, camera, film stock and your name. In a few years, that small line of text is what you will be glad you wrote.</li>
</ul>
{{5}}
<h2>What to do with it</h2>
<p>Print a handful and give them to the friends you walked with, or tuck one into an envelope instead of a postcard. Make one for the same neighborhood each season and you have a four-part series. Make one for every roll and you can flip through a year of shooting without opening a single scan folder. And next time you load a camera, try asking "What zine will this roll become?" It quietly changes what you point the camera at.</p>
{{6}}`},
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
    <nav class="nav" aria-label="Menu"><a href="/en/">Home</a><a href="/en/notes/">Ideas</a><a href="/en/film/">Films</a><a href="/en/about/">About</a><a href="/" lang="ko">한국어</a></nav>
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

  const filmCard = f => `<a style="display:grid;gap:6px;text-decoration:none;color:var(--ink);border:1px solid var(--rule);padding:12px;background:var(--panel)" href="/en/film/${f.slug}/"><img src="/photos/${f.photo}" alt="" loading="lazy" style="width:100%;aspect-ratio:3/2;object-fit:cover"><b style="font-family:var(--f-display);font-weight:500;font-size:17px">${esc(f.n)}</b><span style="font-size:13px;color:var(--ink-2)">ISO ${f.iso} · ${esc(f.type)}. ${esc(f.s)}</span></a>`;

  // Home
  urls.push(EN);
  write('', head({title:'36 EXP. — film photography ideas, missions and guides', desc:'Playful ideas for shooting film: missions for a whole roll, games and projects, from a personal film photography archive.', url:EN, img:'og-rollei35-v2.jpg', ko:BASE,
    ld:{'@context':'https://schema.org','@type':'WebSite',name:'36 EXP.',url:EN,inLanguage:'en'}}) + `
<h1>Ideas for your next roll of film</h1>
<p class="lede">36 EXP. is a film photography archive. The English edition collects missions, games and projects that make 36 frames more fun to shoot. New ideas are added every week.</p>
<h2>Latest ideas</h2>
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px">${EN_NOTES.map(n => card(`/en/notes/${n.slug}/`, n.pics[0][0], n.t, n.s)).join('')}</div>
<h2>Film stocks</h2>
<p>Plain-language guides to popular film stocks: how they look, how to expose them and what to tell the lab.</p>
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px">${EN_FILMS.map(f => filmCard(f)).join('')}</div>
<h2>About this site</h2>
<p>The site started in Korean as a guide to cameras, film stocks, developing and scanning, with a directory of Korean film labs. The English edition is growing one page at a time. Read more <a href="/en/about/">about the author</a>, or browse the <a href="/gallery/">film photo gallery</a> (captions in Korean).</p>
` + foot);

  // Ideas list + articles
  { const url = `${EN}notes/`; urls.push(url);
    write('notes', head({title:'Film photography ideas — 36 EXP.', desc:'Missions, games and projects for shooting film, with photos shot on film by the author.', url, img:'og-rollei35-v2.jpg', ko:`${BASE}notes/`,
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

  // Film stock pages (tools/en-films.mjs)
  { const url = `${EN}film/`; urls.push(url);
    write('film', head({title:'Film stock guides for beginners — 36 EXP.', desc:'Plain-language guides to popular 35mm and 120 film stocks: Kodak Portra 400, Gold 200, Tri-X 400, Ilford HP5 Plus and CineStill 800T.', url, img:'portra.jpg', ko:`${BASE}film/`,
      ld:{'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:'Film stocks',url,inLanguage:'en'},crumb([['36 EXP.',EN],['Film stocks',url]])]}}) + `
<p class="crumb"><a href="/en/">36 EXP.</a> / Film stocks</p>
<h1>Film stock guides</h1>
<p class="lede">How each film looks, how to expose it, and what to tell the lab. Written for people who are choosing their first few rolls.</p>
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px">${EN_FILMS.map(f => filmCard(f)).join('')}</div>
<p class="meta" style="margin-top:18px">More stocks are being translated from the <a href="/film/" lang="ko">Korean edition</a>, which covers 20 films.</p>
` + foot); }
  // Sunny 16 chart converted to the film's speed
  const SH = [1/4000,1/2000,1/1000,1/500,1/250,1/125,1/60,1/30,1/15,1/8,1/4,1/2,1];
  const LIGHT = [['Bright sun, crisp shadows',15,8],['Thin cloud',14,8],['Overcast',13,5.6],['Open shade on a sunny day',12,4],['Just before sunset',11,2.8],['By a bright window',9,2],['Ordinary indoor lighting',6,2]];
  const chart = iso => `<div class="scroll"><table class="labtbl"><thead><tr><th>Light</th><th>Aperture</th><th>Shutter speed</th></tr></thead><tbody>${LIGHT.map(([n, ev, fn]) => {
    const t = fn * fn / 2 ** (ev + Math.log2(iso / 100)); const sp = SH.reduce((a, b) => Math.abs(Math.log2(b / t)) < Math.abs(Math.log2(a / t)) ? b : a);
    const warn = t > 1 ? ' (tripod, over 1 s)' : sp >= 1/30 ? ' (watch for camera shake)' : '';
    return `<tr><td>${n}</td><td class="n">f/${fn}</td><td class="n">${sp >= 1 ? sp + ' s' : '1/' + Math.round(1 / sp) + ' s'}${warn}</td></tr>`; }).join('')}</tbody></table></div>`;
  for (const f of EN_FILMS) {
    const url = `${EN}film/${f.slug}/`; urls.push(url);
    const [ct, cu, ca, cl] = f.credit;
    const others = f.alt.map(a => EN_FILMS.find(x => x.slug === a)).filter(Boolean);
    write(`film/${f.slug}`, head({title:`${f.n}: look, exposure and lab tips — 36 EXP.`, desc:f.d, url, img:f.photo, ko:`${BASE}film/${f.slug}/`,
      ld:{'@context':'https://schema.org','@graph':[{'@type':'Article',headline:`${f.n} guide`,description:f.d,image:`${BASE}photos/${f.photo}`,inLanguage:'en',mainEntityOfPage:url,author:{'@type':'Person',name:OWNER}},crumb([['36 EXP.',EN],['Film stocks',`${EN}film/`],[f.n,url]])]}}) + `
<p class="crumb"><a href="/en/">36 EXP.</a> / <a href="/en/film/">Film stocks</a> / ${esc(f.n)}</p>
<h1>${esc(f.n)}</h1>
<p class="lede">${esc(f.s)}</p>
<p class="meta">ISO ${f.iso} · ${esc(f.proc)} · updated December 2026 · <a href="/film/${f.slug}/" lang="ko">한국어</a></p>
<figure class="gallery" style="margin:20px 0 8px;max-width:760px"><img src="/photos/${f.photo}" alt="A photo taken on ${esc(f.n)}"><figcaption>Shot on ${esc(f.n)} · <a href="${cu}">${esc(ct)}</a> by ${esc(ca)}, ${esc(cl)}, via Wikimedia Commons (resized)</figcaption></figure>
<div class="guide-body" style="max-width:760px">
<h2>At a glance</h2>
<div class="scroll"><table class="labtbl"><tbody>
<tr><th>Speed</th><td>ISO ${f.iso}</td></tr><tr><th>Type</th><td>${esc(f.type)}</td></tr><tr><th>Process</th><td>${esc(f.proc)}</td></tr><tr><th>Formats</th><td>${esc(f.fmt)}</td></tr>
<tr><th>Best for</th><td>${esc(f.best)}</td></tr><tr><th>Price</th><td>about ${f.price[0]} for a 35mm roll of 36 (${esc(f.price[1])}, checked October 2026)</td></tr>
</tbody></table></div>
<p><b>Quick tip:</b> ${esc(f.tip)}</p>
${f.body}
<h2>Starting exposures at ISO ${f.iso}</h2>
<p>A starting point if you have no light meter, based on the sunny 16 rule converted to this film's speed. ${f.proc === 'C-41' ? 'With negative film, if you are unsure, use the next slower shutter speed (more light).' : 'Black-and-white negative film also prefers a little extra light to too little.'}</p>
${chart(f.iso)}
<p class="meta">Open the aperture one stop and use the next faster shutter speed to keep the same exposure. Real light varies with place and season, so treat these as a guide.</p>
</div>
${others.length ? `<h2>Compare</h2><div class="links">${others.map(x => `<a class="chip" href="/en/film/${x.slug}/">${esc(x.n)}</a>`).join('')}<a class="chip" href="/en/film/">All film stocks</a></div>` : ''}
` + foot);
    // Korean page ↔ English page (hreflang both ways)
    const koFile = path.join(ROOT, 'film', f.slug, 'index.html');
    if (fs.existsSync(koFile)) { let k = fs.readFileSync(koFile, 'utf8');
      if (!k.includes('hreflang="en"')) { k = k.replace(/(<link rel="canonical" href="([^"]+)">)/, `$1\n<link rel="alternate" hreflang="ko" href="$2">\n<link rel="alternate" hreflang="en" href="${url}">`); fs.writeFileSync(koFile, k); } }
  }

  // Site information pages
  for (const p of EN_PAGES) {
    const url = `${EN}${p.slug}/`; urls.push(url);
    write(p.slug, head({title:p.title, desc:p.desc, url, img:'og-rollei35-v2.jpg', ko:`${BASE}${p.slug}/`,
      ld:{'@context':'https://schema.org','@graph':[{'@type':'WebPage',name:p.t,url,inLanguage:'en'},crumb([['36 EXP.',EN],[p.t,url]])]}}) + `
<p class="crumb"><a href="/en/">36 EXP.</a> / ${p.t}</p>
<h1>${p.t}</h1><p class="lede">${p.lede}</p>
<div style="max-width:760px">
${p.body}
</div>
` + foot);
  }
}
