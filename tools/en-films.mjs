// English film stock pages (/en/film/<slug>/). slug = same as the Korean page under film/.
// photo: file in photos/, credit: [title, url, author, license] (Wikimedia Commons)
export const EN_FILMS = [
  {slug:'portra-400', n:'Kodak Portra 400', iso:400, type:'Color negative', proc:'C-41', fmt:'35mm · 120 · sheet',
    s:'The most forgiving color film you can buy. Soft skin tones, calm skies, and room for mistakes.',
    d:'Kodak Portra 400 review for beginners: color and grain, how to expose it (rate it at 200–320), lab tips, a sunny 16 exposure chart, and how it compares to Portra 160 and Gold 200.',
    price:['$18.50', 'Brooklyn Film Camera, US'],
    photo:'portra.jpg', credit:['Colorado River near Holzwarth', 'https://commons.wikimedia.org/wiki/File:Colorado_River_near_Holzwarth_Historic_District_(2024)-000445020003.jpg', 'Frank Schulenburg', 'CC BY-SA 4.0'],
    best:'Travel, friends, overcast days and shade, all on one roll',
    tip:'When in doubt, give it one more stop of light. Portra 400 handles overexposure extremely well.',
    alt:['gold-200', 'kodak-tri-x-400'],
    body:`<h2>Why people pick it</h2>
<p>Ask a room of film photographers which color stock is hardest to ruin and most of them will say Portra 400. It handles bright sun, flat overcast light, open shade and late evening without the colors falling apart, and lab scans of it rarely look strange. The only real downside is the price, which has climbed steadily over the past few years.</p>
<h2>Color and grain</h2>
<p>Portra is Kodak's professional color negative line, and the 400-speed version is the one most people shoot. Saturation sits a notch below consumer films, and skin does not drift toward orange or magenta, so portraits and everyday scenes can share a roll without the colors clashing. Grain is fine for an ISO 400 film: standard 35mm lab scans look clean, and in 120 you will barely notice it.</p>
<h2>How to expose it</h2>
<p>The big strength is overexposure latitude. Give it one or two extra stops and the highlights roll off softly; the colors often get cleaner, not worse. That is why many photographers set their meter to ISO 200 or 320 instead of 400. Underexposure is the opposite story: shadows turn muddy green or teal and grain gets coarse. If a scene is borderline, choose the brighter setting.</p>
<p>Because one roll copes with sun, cloud, shade and dusk, it is a natural choice for trips where the light keeps changing. Indoors, a seat by a window is usually enough light even for a point-and-shoot.</p>
<h2>At the lab</h2>
<p>It is a standard C-41 film, so any color lab can develop it. The same film can come back warm or neutral depending on how a lab corrects its scans, so sending your first few rolls to one lab gives you a baseline to judge against. If you overexposed on purpose, a short note such as "shot bright, please keep it bright" stops the scanner from pulling it back down. A lot of people practice on Gold 200 or UltraMax 400 and save Portra 400 for the days that matter.</p>
<h2>Portra 400 or something else?</h2>
<p>If you only shoot people in good light, Portra 160 is finer and softer still. If budget comes first, Kodak Gold 200 gives warmer color for about half the price. For lots of indoor and night shooting, Portra 800 buys you an extra stop. For a roll you carry all day without knowing what light you will meet, Portra 400 is the safest bet.</p>`},

  {slug:'gold-200', n:'Kodak Gold 200', iso:200, type:'Color negative', proc:'C-41', fmt:'35mm · 120',
    s:'Warm, golden, nostalgic color for the lowest price. The easy way to get the "film look".',
    d:'Kodak Gold 200 guide: its warm yellow color and visible grain, when ISO 200 works and when it does not, money-saving lab tips, a sunny 16 exposure chart, and alternatives.',
    price:['$8.99', 'Film Supply Club, US'],
    photo:'gold.jpg', credit:['IJ NDSM', 'https://commons.wikimedia.org/wiki/File:IJ_NDSM.jpg', 'Frank Markesteijn', 'CC BY-SA 4.0'],
    best:'Sunny walks, summer trips, everyday snapshots',
    tip:'It looks best with plenty of daylight. Late-afternoon sun brings out the gold.',
    alt:['portra-400', 'ilford-hp5-plus'],
    body:`<h2>Why people pick it</h2>
<p>When people say a photo "looks like film", they are often describing the color of Kodak Gold: a little yellow, a little warm, like a family album from decades ago. Gold 200 delivers that look for less money than almost any other color stock, which makes it a favorite first roll and an easy choice for holiday snapshots.</p>
<h2>Color and grain</h2>
<p>This is a consumer color negative film with a gentle yellow cast and grain you can see. Under sunshine, skies come out light blue rather than deep blue, while skin, trees and brick turn warm. It is not as smooth as professional stocks, but plenty of people prefer it for exactly that slightly rough character.</p>
<h2>How to expose it</h2>
<p>ISO 200 is comfortable on a sunny day. In shade or under cloud, shutter speeds can drop toward 1/60 second, so check that a point-and-shoot's flash fires, or open up the aperture on a manual camera. Underexposed Gold looks muddy and brown, so follow the usual negative-film rule and lean bright when unsure. The golden color is at its best when the sun is low in the late afternoon. If most of your shooting is indoors, UltraMax 400 costs about the same and gives you an extra stop.</p>
<h2>At the lab</h2>
<p>Standard C-41 processing. Because the film is cheap, developing and scanning can cost more than the roll itself. Ordering basic scans first and rescanning only your favorite frames at high resolution keeps costs down. Gold is also back in production in 120, so it works as a starter film for medium format too. If your scans look too yellow, ask the lab for a more neutral correction.</p>
<h2>Gold 200 or something else?</h2>
<p>If you want more forgiving exposure and calmer, more natural color, Portra 400 is the step up, at roughly twice the price. If you want punchy, saturated landscapes, look at Ektar 100. For cheap, cheerful daylight color, Gold 200 is hard to beat.</p>`},

  {slug:'ilford-hp5-plus', n:'Ilford HP5 Plus', iso:400, type:'Black and white', proc:'B&W', fmt:'35mm · 120 · sheet',
    s:'The friendliest black-and-white film to start with. Gentle contrast, and it pushes to 1600 without fuss.',
    d:'Ilford HP5 Plus guide: tonality and grain, pushing to 1600 or 3200, developing it at home, a sunny 16 exposure chart, and how it compares to Kodak Tri-X 400.',
    price:['$10.00', 'Film Supply Club, US, per roll in a 10-pack'],
    photo:'hp5.jpg', credit:['Landungsbrücken', 'https://commons.wikimedia.org/wiki/File:1_Landungsbruecken_190217.jpg', 'NAC', 'CC BY-SA 4.0'],
    best:'Streets, alleys, overcast days, indoors',
    tip:'In a dark venue, set ISO 1600 for the whole roll and ask the lab for a two-stop push.',
    alt:['kodak-tri-x-400', 'portra-400'],
    body:`<h2>Why people pick it</h2>
<p>HP5 Plus is the flagship black-and-white film from Ilford in England, and for many photographers it is the first B&amp;W roll they ever shoot. It is forgiving, reasonably priced and famously flexible about exposure, which makes it equally good for learning and for serious work.</p>
<h2>Tonality and grain</h2>
<p>Tones are smooth, and the grain has the moderate texture you would expect from an ISO 400 film. It is often compared with Kodak Tri-X. HP5 Plus has slightly lower contrast and a wider spread of middle grays, so beginners are less likely to lose highlights or block up shadows. Even on a dull day, pictures keep their range of grays instead of going flat.</p>
<h2>How to expose it</h2>
<p>At box speed it covers bright sun, shady alleys and a bright window indoors. Its best-known trick is push processing: in a dark concert hall or on a night street, rate it at ISO 1600 and have it developed longer. Contrast and grain go up, but the results stay very usable. Some photographers go to 3200, at the cost of shadow detail. A roll has to be shot at one speed from start to finish, so keep separate rolls for day and night.</p>
<h2>At the lab or at home</h2>
<p>It needs black-and-white processing, so check that your lab handles B&amp;W before you drop it off. If you pushed it, write the speed on the canister, for example "+2 (1600)". For home developing, HP5 Plus works well with common developers such as D-76, ID-11 and Rodinal, and there is a huge amount of published timing data, which is why it is so often recommended as the first film to develop yourself.</p>
<h2>HP5 Plus or Tri-X?</h2>
<p>Both are classic 400-speed black-and-white films. Choose HP5 Plus for softer contrast, more room for error and easy pushing; choose Tri-X for grittier grain and deeper blacks. For very fine grain in good light, Ilford FP4 Plus at ISO 125 is the slower sibling.</p>`},

  {slug:'kodak-tri-x-400', n:'Kodak Tri-X 400', iso:400, type:'Black and white', proc:'B&W', fmt:'35mm · 120 · sheet',
    s:'Gritty grain and deep blacks: the classic black-and-white film of street and documentary photography.',
    d:'Kodak Tri-X 400 guide: grain and contrast, shooting it in harsh light and at night, zone focusing, developer choices, a sunny 16 exposure chart, and how it compares to Ilford HP5 Plus.',
    price:['$9.16', 'Film Supply Club, US, per roll in a 10-pack'],
    photo:'trix.jpg', credit:['Unitarian Meeting House, Madison', 'https://commons.wikimedia.org/wiki/File:Unitarian_Meeting_House_Madison_Wisconsin_2023_Tri-X_400-000024480021.jpg', 'Paul R. Burley', 'CC BY-SA 4.0'],
    best:'Street photography, people, hard sunlight',
    tip:'Meter for the shadows and the film will hold a rich range of tones.',
    alt:['ilford-hp5-plus', 'portra-400'],
    body:`<h2>Why people pick it</h2>
<p>Tri-X has been made since the 1950s and has become shorthand for photojournalism and street photography. Generations of photographers have loaded it for its punchy look, and it is still one of the most popular black-and-white films in the world.</p>
<h2>Grain and contrast</h2>
<p>The grain is clearly visible and the blacks drop deep, so the same scene looks firmer and more forceful on Tri-X than on HP5 Plus. It is the film to choose when you want texture and atmosphere rather than smoothness.</p>
<h2>How to shoot it</h2>
<p>Tri-X shines in scenes with strong light and shadow: streets under hard midday sun, alleys tangled with signs and power lines, the texture of old walls. Because contrast is high, check that bright areas are not blowing out at midday, and for people standing in shade, expose for the shadows. It also holds its tones well when pushed to 1600, so it works for night snaps. For street work, stop down to around f/8 and pre-set the focus distance (zone focusing) so you can shoot without looking down at the lens.</p>
<h2>At the lab or at home</h2>
<p>Send it for black-and-white processing. Its character changes noticeably with the developer: D-76 is the all-rounder, Rodinal sharpens the grain, and HC-110 makes contrast easy to adjust. If you develop at home, stick with one developer for several rolls and find your own standard time. The base tends to curl a little, so pressing the negatives flat in sleeves before scanning helps avoid focus problems.</p>
<h2>Tri-X or HP5 Plus?</h2>
<p>If you want grit, bite and deep blacks, take Tri-X. If you want gentler contrast and more latitude, especially as a beginner, HP5 Plus is the easier film. Many photographers end up keeping both in the fridge.</p>`},

  {slug:'cinestill-800t', n:'CineStill 800T', iso:800, type:'Color negative (tungsten)', proc:'C-41', fmt:'35mm · 120',
    s:'A film made for the night. Red halos around streetlights and neon turn a city into a movie scene.',
    d:'CineStill 800T guide: tungsten color balance, the red halation glow, shooting it at night and in daylight with an 85B filter, lab and airport X-ray tips, and a sunny 16 exposure chart.',
    price:['$17.99', 'Film Supply Club, US'],
    photo:'x-cine-road.jpg', credit:['Long Exposure at Night of a Road on Cinestill 800T', 'https://commons.wikimedia.org/wiki/File:Long_Exposure_at_Night_of_a_Road_on_Cinestill_800T.jpg', 'Arandomphotographer', 'CC BY 4.0'],
    best:'Night walks, indoor lighting, rainy streets',
    tip:'It is balanced for tungsten light, so daylight shots come out blue. Use an 85B filter during the day.',
    alt:['portra-400', 'ilford-hp5-plus'],
    body:`<h2>Why people pick it</h2>
<p>CineStill 800T is the film people buy for night photography. Its signature is the red glow that blooms around streetlights, neon signs and car headlights. No other widely available stock makes an ordinary street after dark look this much like a still from a film.</p>
<h2>Color and the red glow</h2>
<p>It is based on Kodak motion picture film and balanced for tungsten (incandescent) light, so colors look natural under streetlamps and indoor lighting, with a cool blue cast and a cinematic mood. The anti-halation backing (remjet) found on cinema film has been removed so it can go through ordinary C-41 processing. Without that layer, light bounces back through the emulsion around bright sources and creates the red halos the film is famous for.</p>
<h2>How to shoot it</h2>
<p>Night streets, neon and lit interiors are its home ground. In daylight, the tungsten balance pushes everything toward blue; an orange 85B correction filter brings it back to daylight color, and many people also rate it around ISO 500 outdoors. In dark scenes, shadows sink quickly, so meter for the shadows rather than the bright lights.</p>
<h2>At the lab</h2>
<p>Since the remjet is already gone, any regular C-41 lab can process it. As a fast film, it is worth asking for a hand inspection at airport security instead of sending it through the X-ray machine. It is one of the more expensive stocks, so it makes sense to save it for the night scenes only it can do.</p>
<h2>CineStill 800T or something else?</h2>
<p>If you want natural color in mixed light and do not care about the halos, Portra 800 or Portra 400 is more versatile. For night shooting in black and white, push HP5 Plus to 1600. For glowing, filmic nights in color, 800T is the one.</p>`},
];
