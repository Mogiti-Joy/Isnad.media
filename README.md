# Isnad Media website

The website for Isnad Media. It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

## Run it on your computer

```bash
cd ~/Desktop/Isnad
python3 serve.py
```

Then open http://localhost:8000. Press `Ctrl + C` in Terminal to stop it.

`serve.py` is used instead of `python3 -m http.server` because Safari needs it to play the videos. To use another port: `python3 serve.py 8080`.

## Before going live

Open `js/main.js`. The settings are at the top, in `SETTINGS`:

| Setting | What to put there |
|---|---|
| `city` | The city whose prayer times are shown when a visitor's time zone doesn't match any city in the list (currently Nairobi). It must be one of the `CITIES` listed below it. |
| `asrFactor` | `1` for the standard Asr (Shafiʿi, Maliki, Hanbali), `2` for Hanafi Asr. |

## Prayer times

The prayer times cover every country in Africa (54 countries, 125 cities). Visitors pick their city in the Prayer times section, which opens with a live countdown to the next adhan, or by tapping it on the map. The page starts on the first city in the visitor's own time zone.

Each country uses the method its masjids follow. These are set in `METHODS` and `CITIES` in `js/main.js`:

| Countries | Method |
|---|---|
| Egypt, Libya, Sudan, South Sudan, Nigeria | Egyptian General Authority of Survey (Fajr 19.5°, Isha 17.5°) |
| Morocco | Ministry of Habous and Islamic Affairs (Fajr 19°, Isha 17°, 5 minutes added to Dhuhr and Maghrib) |
| Algeria | Ministry of Religious Affairs and Wakfs (Fajr 18°, Isha 17°, 3 minutes added to Maghrib, rounded up) |
| Tunisia | Ministry of Religious Affairs (Fajr 18°, Isha 18°) |
| All other countries | Muslim World League (Fajr 18°, Isha 17°) |

The method in use is named under the prayer times on the page.

The times were checked against official timetables for Cairo, Rabat and Algeria, and against the Aladhan prayer-times service for every city. A local masjid can still be a minute or two different. If your masjid follows a different method, change that country's method in `CITIES`.

Morocco moved to GMT all year on 20 September 2026. Browsers released before then still add an hour, so the site carries the new rule itself in `ZONE_CHANGES` in `js/main.js`. If a country changes its clocks again, add it there.

To add a city, add `['Name', latitude, longitude, 'time zone']` to its country in `CITIES`. The time zone is the country's entry from the [IANA list](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones), for example `'Africa/Nairobi'`.

## The page, top to bottom

Since 11 December 2026 Isnad is presented as a documentary house for stories of Muslim Africa, and the home page runs:

1. **The opening**: "Every story has a chain.", the brand line *Islam in Africa, from the source.*, and the buttons **Watch our documentaries** and **Work with us** (see "The look").
2. **Featured stories**: five African stories (see "Featured stories").
3. **Documentaries**: the longer films (see "Documentaries").
4. **Our series**: the arch strip, each arch opening its films (see "Our series").
5. **Masajid of Africa**: its videos, the Djenné photo story and the photos from Merkato, open on the page.
6. **Mizan**: the climate band.
7. **Our name**: isnād and mīzān, closed by a short reminder about the isnād.
8. **The verse**: "O you who believe, if a wrongdoer brings you news, verify it."
9. **Work with us**: six services.
10. **Isnad Foundation**, once it is registered (see "Isnad Foundation").
11. **Prayer times** and **The adhan never stops**.
12. **Contact**, with the line that our religious content is reviewed by scholars.

## Films

The "From the Haramain" and "Masajid of Africa" labels were painted out of both films and their covers; the small Isnad arch logo is kept. The label was also painted out of Uganda National Mosque. The labelled versions are in `originals/`.

These films were filmed upright. To fill the wide frame, the film plays whole in the middle with a blurred copy of the same footage at the sides. The earlier versions, with plain green sides, are in `originals/green-sides/`.

The first arch in "Our series" (From the Haramain) plays the Ṭawāf around the Kaʿbah, late in the day, muted on a loop. It is the first `<li class="arcade__bay">` in the `<section id="series">` block of `index.html` and uses `assets/haramain/tawaf-arch.mp4` (cover `tawaf-arch.jpg`). The clip was cut from a 1080×1920 video (`originals/tawaf-source-1080x1920.mp4`, from Pexels judging by its file name; the Pexels licence allows use without credit) to the arch's tall shape at 760×1056, sharp on Retina screens. The source is 7 seconds long, so the last second fades into the first and the clip loops without a jump. It is never played backwards, which would show the Ṭawāf turning the wrong way. The earlier courtyards version is in `originals/unused/`.

The other films are on the shelves under "Our series" (see below).

## The menu

The bar at the top links to About us (Our name), Documentaries, Stories (Featured stories, Our series and Masajid of Africa), Mizan (its own page, `mizan/`), Work with us, Prayer times and Contact, and underlines the section on screen. Contact is a green pill button at the end of the bar (at the foot of the list on phones). A section without a link of its own counts as part of the one before it, unless it names its link in `data-nav` (Our series and Masajid of Africa have `data-nav="stories"`); the Mizan link names the Mizan band in `data-for`. The links are the `<nav class="site-nav">` block in `index.html`, and the same menu is at the top of `mizan/index.html` and `mizan/story-template.html`.

**YouTube and TikTok** sit as two round buttons after the sections, and beside the Menu button on phones, because most visitors come from TikTok and Instagram. They are the `<ul class="header-socials">` block after the menu on each page. Instagram, TikTok and YouTube are also in the footer. The TikTok account is `@isnadmedia_` (https://www.tiktok.com/@isnadmedia_); if it changes, change it in the bar and the footer of `index.html`, `mizan/index.html` and `mizan/story-template.html`, and in the `ld+json` block at the top of `index.html`.

## The look: the page as a chain

The page is designed as an isnad: one link after another, from the opening to you.

- **The opening** says what Isnad is in the first screen: the heading "Every story has a chain.", the brand line *Islam in Africa, from the source.*, the line "Documentaries and stories of Muslim Africa: its scholars, its masajid and its living faith.", قصص موثوقة between two short gold lines, and two buttons: **Watch our documentaries** (to Documentaries) and **Work with us** (to the services). It stands over a photo of the Uganda National Mosque in Kampala, its great arch and minaret with people on its steps (`assets/hero.jpg`, 2400×1380; phones get an upright crop of the arch and minaret, `hero-phone.jpg`, 1050×1150), under a light green wash so the photo stays clear, with deeper shade only behind the words, inside a mihrab drawn in a thin gold line (see "Photos" for where it comes from). The brief suggested a still from Sheikh Abdul Rashid Sufi's or Sheikh Okasha Kameny's video instead; to use one, replace both files (at least 2400 wide, with no words on it) and, if the face or building sits elsewhere in the frame, change `--hero-at` (`55% 72%`, and `55% 60%` for phones) in `.hero:not(.lost)` in `css/styles.css`. Makkah at sunset, the photo before, is still in `assets/makkah-sunset.jpg`. At the very top of the page the bar is clear too, with the logo and links in white over the photo; once the page is scrolled it turns solid. To change how dark the wash is, see `.hero:not(.lost)` in `css/styles.css`. From the point of the arch a chain is let down one link at a time, as a narration is handed down, and a mosque lamp, with the logo's star on its glass, arrives at the end of it and is lit. Its light falls on the word "chain." in the heading, and the lamp swings gently. The arch draws itself when the page loads and its sides run down and fade into the page. It is the `hero__mihrab` block at the top of `index.html`.
- **The page itself** is a pale sage green (`--bg` at the top of `css/styles.css`), with cards and form fields in white (`--surface`) so they stand out.
- **The green** is very dark: `--green-deep` (`#06241A`) for the bands and the footer, and `--green` (`#0A3023`) for headings, buttons and the arch frames. Both are at the top of `css/styles.css`.
- **Headings** are set in Bodoni Moda, from Google Fonts.
- **Every section's** words and cards rise in as the section comes on screen.
- **A gold line** under the bar at the top fills from left to right as the page is read.
- **Documentaries, Work with us and the footer** are deep green bands, with the muṣḥaf's star-and-cross pattern faint at the edges of the bands and the logo's arch and chain large and faint in the corner of the footer. To make another section green, add `section--deep` to its `class`.
- **The prayer times** carry each prayer's colour from the live map along their top edge.
- **"verify it."** under the verse is underlined in gold once it has been read.

Visitors who have asked their device for reduced motion see everything in place, with nothing moving.

## Phones, folding phones and dual-screen phones

The site was checked on every common size, from the 280px outer screen of the first Galaxy Fold, through the Galaxy Z Fold and Flip, every iPhone from the SE to the Pro Max, and phones turned sideways, to tablets and large desktops.

- **Menu**: up to 1100px wide (tablets included, since the bar now holds seven sections and two icons), the menu folds into a **Menu** button that opens the sections as a list. Choosing one, tapping elsewhere or pressing Esc closes it. On phones the bar shows the logo, the YouTube and TikTok buttons and Menu; on the narrowest folding-phone screens (340px and under) the logo shows only its arch and chain.
- **Featured stories** become a row to swipe along, with the next story peeking in at the edge, and the Coming soon films stack their words under each name.
- **Taps**: buttons and pickers are at least 44px tall on phones, the size Apple recommends for a finger. The city pickers use 16px text so iPhones don't zoom in when they are tapped.
- **The map**: on a phone the 125 cities crowd together, so a tap picks the city closest to the finger.
- **The full view**: swipe left or right to move between pictures (films keep their own controls, so swiping isn't used on them). The picture or film always fits the screen above its caption, including phones turned sideways, where the arrows move to the sides.
- **Small details**: buttons never break their label over two lines, the map's labels are enlarged on phones, and numbers stay on the same line as their units ("4 min").
- **Dual-screen phones** (such as the Surface Duo) with the page spread over both screens: nothing sits across the hinge. Two-part layouts put one part on each screen (the verse in Arabic on the left and English on the right), cards and services fill two columns, one each side, and the full view uses one screen. This is the `dual-screen phones` block near the end of `css/styles.css`.

## Our name

The "Our name" section comes after the Mizan band. It sets two words side by side like entries in a dictionary: *isnād*, our name ("Named after the science of trust"), and *mīzān*, the climate theme ("Mizan: faith and climate"; see "Mizan" below). Each entry has the word as it is said and in Arabic, its three root letters with what the root means, a short definition, then the heading and text. It is the `<div class="name">` block in `index.html`, one `<article class="name__entry">` for each word.

As each entry comes on screen, the Arabic word writes itself from right to left, the line under it is drawn (under *mīzān* it is a balance that rocks and comes to rest level), the root letters drop in one by one, then the words rise. Hovering over a root letter lights it in gold. Visitors who have asked for reduced motion see it all in place. The styles and the timings are under `our name` in `css/styles.css`.

**The reminder.** At the foot of Our name, between two gold rules, a short reminder about the chain itself: ʿAbdullāh ibn al-Mubārak's saying «الإِسْنَادُ مِنَ الدِّينِ، وَلَوْلَا الإِسْنَادُ لَقَالَ مَنْ شَاءَ مَا شَاءَ», "The isnād is part of the religion. Were it not for the isnād, anyone could say whatever they wished.", which Imam Muslim recorded in the introduction to his Ṣaḥīḥ. It is the `<figure class="reminder">` block.

**Sheikh Abdiwelli's endorsement** (Uganda) waits in a comment just under the reminder in `index.html` (it was planned for an "Our team across Africa" section, which was taken off on 11 December 2026): a white box with an arched frame beside his words. When his quote and approved title arrive, take the box out of the comment, put it in place of the reminder (or under it), and replace `[A short quote …]` and `[Approved title to come]`. For his photo, put `<img src="assets/team/abdiwelli.jpg" alt="Sheikh Abdiwelli">` in place of the logo in `<span class="endorse__window">`; for a 30-second video, put `<video src="assets/team/abdiwelli.mp4" poster="assets/team/abdiwelli.jpg" controls playsinline preload="none"></video>` there instead.

## Mizan: Climate Stories from Muslim Africa

Mizan (ميزان, "balance") is Isnad's climate theme. It covers all of Africa, not only Kenya, where the first stories are filmed. It appears in four places:

| Where | What | In the code |
|---|---|---|
| About us | The paragraph "Mizan: faith and climate", under Our name | `name__more` in `index.html` |
| Home page | A deep green band with one photo, below Masajid of Africa, with the button **Explore climate stories** | `<section class="mizan-band">` in `index.html` |
| The menu | **Mizan**, between Stories and Work with us, on every page | `<nav class="site-nav">` |
| Its own page | `isnadmedia.org/mizan`, in six blocks: the opening, At a glance, Our climate stories (story cards), How we work, Our reach, Work with us | `mizan/index.html` |

The name is always shown with its Arabic and its subtitle, Climate Stories from Muslim Africa. The styles are under `mizan` in `css/styles.css`, and the page's script (the menu and the words rising in) is `js/mizan.js`.

**The film.** The first story card, Marsabit · Kenya (where the film was made), plays the Mizan film (`assets/mizan/mizan-film.mp4`, 1024×576, 44 seconds, with sound) in place of its picture, with its title card as the cover (`mizan-film.jpg`, the same picture as the home page band). It plays only when tapped. The film is wide, so on computers it sits whole in the middle of the upright card, and on phones that card shows it full width above its words (`climate-card--film` in `css/styles.css`). To change the film, replace both files, and if you keep their names, add or raise a `?v=` number after each in `mizan/index.html` (see "Data and caching").

**Still to come from Isnad.** These show on the page in a dashed gold box, so they can't be missed (search the code for `tbc`):

- **The opening photo.** The home page band shows the title card of our Mizan film (`assets/mizan/home.jpg`, 1280×720). The opening of the Mizan page still uses a stand-in from Wikimedia Commons until its photo arrives (see "Photos" below): a camel herd on the green plains of Ba'adweyn, Somalia, after the rains (`assets/mizan/hero.jpg`, 2560 wide for sharp screens, with `hero-md.jpg`, 1920 wide, and `hero-phone.jpg`, an upright 1080×1800 crop so phones get a sharp picture without loading the wide one). Replace each file with the new photo, keeping its name (make all three sizes from the largest copy of the photo you have). Use real people from our footage, mixing regions so no single country dominates, and a photo with no words on it, since the page's own title sits over it. For a short muted loop instead of a photo, there is a ready line in a comment above it in `mizan/index.html`. To change the band's photo, replace `home.jpg` and change its description (`alt`) and size in `index.html`.
- **The exact total views** in Our reach. It shows 84K+ for now, counted on 9 December 2026 from the public pages: TikTok's latest 10 videos and YouTube, without TikTok's 9 older videos or Instagram, which only show their views to the account. For the exact figure, add up the views in TikTok Studio, Instagram's dashboard and YouTube Studio, and change `84K+` in `mizan/index.html`. The followers figure beside it (3.5K) also needs changing by hand as the accounts grow; the count for each account is in a comment above Our reach.
- **The title of the third story.** Replace `<span class="tbc">[Title to come]</span>` with the title.
- **The places** of The Imam Who Plants Trees and the third story, for their tags.
- **A partnership email**, if it should differ from info@isnadmedia.org. For now **Get in touch** goes to Contact on the home page.

**The story cards.** Each story uses the same card: a picture, the place in capitals, the title, a one-line hook (under 20 words) and, once it is out, a Watch link. The first card plays the Mizan film (see "The film" above) and, under its place, says in short why these stories matter (`climate-card__about`; this used to be a section of its own, Why this matters); the other two are marked Coming soon. To release a story:

1. Make its page: copy `mizan/story-template.html` to `mizan/STORY-NAME.html` (for example `fasting-where-water-is-gold.html`), fill in everything in [brackets] (the film, two or three short paragraphs, one key fact with its source, the people in the story and the Watch link), and delete the `robots` line at the top, which keeps the template out of search engines. Put the film and its cover in `assets/mizan/stories/` (`STORY-NAME.mp4` and `STORY-NAME.jpg`). For a wide film rather than an upright one, add `climate-story--wide` to `<article class="climate-story">`.
2. Change its card in `mizan/index.html`: put a picture in place of the logo and Coming soon, make the title a link to the page, and add the Watch link:

```html
<li class="climate-card" id="fasting-where-water-is-gold">
  <div class="climate-card__thumb"><img src="../assets/mizan/stories/fasting-where-water-is-gold-sm.jpg" width="800" height="1000" loading="lazy" alt=""></div>
  <p class="climate-card__place">Wajir · Kenya</p>
  <h3 class="climate-card__title"><a href="fasting-where-water-is-gold.html">Fasting Where Water Is Gold</a></h3>
  <p class="climate-card__hook">In Wajir, they fast from water all day, where water was already hard to find.</p>
  <a class="climate-card__watch" href="https://www.tiktok.com/@isnadmedia_/video/…" target="_blank" rel="noopener">Watch on TikTok <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
</li>
```

The card picture is a still from the film, 800×1000 (the shape of an Instagram post). For a story from another country, add a new card to the same list. On phones the cards show their picture small beside the words.

The Mizan page shares the site's link preview picture (`assets/share.jpg`, the Kaʿbah). Once the Mizan photos arrive, a picture of its own can go in `og:image` at the top of `mizan/index.html`.

## Featured stories

Straight after the opening, five African stories stand in a row as tall cards, the shape of the phones they are watched on, joined by gold chain links and numbered 01 to 05 like the narrators in a chain. It is the `<section id="stories">` block in `index.html` (the menu's Stories link lands on it). On computers all five show at once; on tablets and phones they become a row to swipe along.

| | Story | Series | Now |
|---|---|---|---|
| 01 | Sheikh Abdul Rashid Sufi: long before the world knew his voice | Faces of the Ummah | Drawing of a voice carried outward, until its link and cover still arrive (it is not on our YouTube channel; it may be on TikTok or Instagram) |
| 02 | Surah Al-Anʿām 6:54–59, Sheikh Okasha Kameny (Ghana) | Recitation | Opens on YouTube: "Not a Single Leaf Falls Without His Knowledge" (https://www.youtube.com/watch?v=hFBIP1JNBZU) |
| 03 | Timbuktu’s manuscripts: who is actually reading them? | Scholars of the Sahel | Plays our film (`mali-manuscripts.mp4`) |
| 04 | Friday in Accra: Ghana National Mosque | Masajid of Africa | Opens on YouTube: "This Isn't Istanbul. It's Accra." (https://www.youtube.com/watch?v=iDhBVTZhi5E) |
| 05 | Uganda National Mosque, Kampala | Masajid of Africa | Plays our film (`masajid-of-africa-uganda.mp4`) |

A story whose film is on the site plays in the full view, like the films on the shelves (with a silent preview, and a gold line for how far it was watched). A story on YouTube or TikTok shows its cover with a small YouTube (or TikTok) label and opens there in a new tab. The covers are in `assets/stories/`: Accra's is the middle of its YouTube cover, the minaret against the sun; Okasha Kameny's is the tree and falling leaf from his video, on its own navy, since his YouTube cover has an āyah across the middle that a narrow crop would cut through. A story still waiting for its link shows a drawing in a gold line that draws itself as the card comes on screen.

**To finish story 01** (Sheikh Abdul Rashid Sufi) when its video link and cover still arrive, replace its `<div class="reel__card reel__card--art">…</div>` (the drawing and the number) with one of these, keeping its number:

- **To open it on TikTok or YouTube**: copy the `<a class="reel__card reel__card--out" …>` of story 02 and change the link, the cover (upright, at least 540×960, in `assets/stories/`), the label (`#i-tiktok` and TikTok for a TikTok video) and the words for screen readers.
- **To play it on the site**: copy the `<button class="shelf__thumb reel__card" …>` of story 03 and change the film, its preview, cover and length (see "Data and caching" for the preview).

The drawing for story 01 is the `art-voice` symbol at the top of `index.html`; once the story has its cover, it can be deleted. (Stories 02 and 04 had drawings too, until their links were found on our YouTube channel on 11 December 2026.) The Haramain stories that were featured here before (the Kaʿbah, the Adhan, Around the Haramain, Ramaḍān and Hajj) are now in the From the Haramain series (see "From the Haramain").

## Documentaries

After Featured stories, on a deep green band like a cinema, "Documentaries" lists the longer films under the line "Longer films about the people and places that carry Islam across Africa." It is the `<section id="documentaries">` block in `index.html`, and the opening's **Watch our documentaries** button and the menu's Documentaries link land on it.

- **The first film**, Scholars of the Sahel (Mali), is shown wide: a still from its footage (`assets/video/mali-first-command.jpg`, a woman reading the Qurʾān in Mali) fades into the green under its name, its Arabic name and its logline. Under it, **While you wait, watch the six short films from Mali** opens the Scholars of the Sahel shelf in Our series (any link with `data-open-shelf="SHELF-ID"` does this).
- **The other four** follow under **Coming soon** (قريبًا) as a list, one line each: its number (02 to 05), its name in English and Arabic, its logline and its country. On phones the logline and country go under the name. It is the `<div class="slate">` block.

| Film | Logline | Country |
|---|---|---|
| Scholars of the Sahel | The living scholarship of Timbuktu and the men who keep it alive | Mali |
| The First Mosques of Nairobi | How Islam built some of Nairobi’s oldest landmarks | Kenya |
| The Children of the Duksi | Somali children memorising the Qurʾān, one tablet at a time | Kenya |
| Lamu: The Island of Faith | Swahili Islam, its preachers and its poets | Kenya |
| Uganda’s Muslim story | Faith in Uganda, told with its scholars | Uganda |

None is out yet. **When the first film is out**, put a Watch button to YouTube under its logline:

```html
<a class="btn btn--primary btn--sm film__watch" href="https://www.youtube.com/watch?v=…" target="_blank" rel="noopener">Watch <svg aria-hidden="true"><use href="#i-youtube"/></svg></a>
```

**When one of the others is out**, give it a wide card of its own like Scholars of the Sahel (copy the `<article class="film film--lead">`, with a still from the film), and take its line out of the list. Under the films, "Have a story we should tell? Tell us." goes to Contact.

## Our series

After Documentaries, a swipeable strip of eight arches shows every series, and each arch opens its own videos. It is the `<section id="series">` block in `index.html`. The arches use the frame from "Every prayer faces here", with a fine gold line inside. Only whole arches ever show: four at once on a computer, two on phones and tablets. A swipe or the arrows either side of the row move two arches along, and the small arches beneath light up for the arches in view. On phones, where two arches need the full width, the arrows sit on the outer edges of the arches, and each one hides when there is nothing further that way. The gold chain link between two arches shows only while both are in view.

Tapping an arch turns its frame gold and opens a shelf of its videos below the strip; choosing a video plays it in the full view, with sound for the films. A video can be on two shelves at most, and a series stays together (all the Scholars of Mali films are under Scholars of the Sahel). A film on two shelves shares its progress line, because it is the same file. The picture in the first arch is the Ṭawāf clip, which has a pause button. Visitors who have asked their device for reduced motion or data saving see its still instead. Images after the second arch load only when they are needed.

| Arch | Videos |
|---|---|
| From the Haramain | Every film from Makkah and Madinah, 15 in all (see "From the Haramain") |
| Masajid of Africa | Leads down to its own section, Masajid of Africa, instead of opening a shelf |
| Scholars of the Sahel | The six Scholars of Mali films with Thierno Hady Thiam: Why Timbuktu is more famous abroad than at home, How Islam crossed the Sahara, From teacher to student, Islam’s first command, Who’s reading the manuscripts?, How Islam in West Africa has changed |
| Faces of the Ummah | The recitation at the next table (also under From the Haramain), How Islam in West Africa has changed (also under Scholars of the Sahel), A night in Djibouti |
| African Muslim History | Five of the Scholars of Mali films (the sixth is under Faces of the Ummah), Uganda National Mosque |
| Reminders | Jumuʿah, Never say “uff” to your parents (Al-Isrāʾ 17:23–24, recited by Sheikh Abdul Wadood Haneef) |
| Hajj and Umrah | The rites in order: Seeing the Kaʿbah for the first time, The rock of Marwah, With the pilgrims, Mount Arafat, Hajj: Pilgrims at ʿArafah, Hajj: Muzdalifah (all also under From the Haramain). This was "Hajj and Umrah Content" in the services |
| Lessons | Coming soon: no films yet, so its shelf has a short note and **Ask about lessons for your madrasa**, which goes to Contact. This was "Educational Content" in the services. When the first lesson is out, put a `<ul class="shelf__films">` in `#shelf-lessons` and change "Coming soon" under the arch |

To add an arch, copy an `<li class="arcade__bay">` block in the strip, add a `<div class="shelf">` to match, and add one more `<span class="strip__dot">` to the row under the strip.

Each video on a shelf:

- **Plays a silent preview** of its first seconds: on hover with a mouse, or while on screen on a phone. There are no previews for visitors who have asked their device for reduced motion or data saving.
- **Remembers where each visitor stopped**, in their own browser only. A gold line on the thumbnail shows how far they got, and reopening a film carries on from where it was left.

**Thumbnails.** Each film has a cover (`NAME.jpg`, 1280×720, shown in the full view before it plays) and a thumbnail (`NAME-sm.jpg`, 960×540, sharp on phone screens), chosen by hand so that every one is different and none shows a burned-in subtitle or the corner logo:

- The six Scholars of Mali thumbnails are taken from the 1080p originals in `Downloads/REPORTAGE_Horizontal`, cropped above the subtitle line. Where the scholar is seated, his face sits off-centre so the play button doesn't cover it.
- Jumuʿah, filmed upright, shows three moments side by side: the empty minbar, the khutbah and the congregation.
- The recitation at the next table, also upright, shows Jamal close up.
- A night in Djibouti shows people walking towards the minaret, from behind.
- Uganda National Mosque, also upright, shows the arch and minaret from the wide shot inside the film, above its captions.

**Pictures in the strip.** Masajid of Africa, Faces of the Ummah, African Muslim History and Lessons use film thumbnails (Masajid of Africa shows the Uganda National Mosque's minaret, Lessons a study circle in Mali), and Hajj and Umrah shows Mount Arafat. Two arches have their own tall pictures, 720×1000: `assets/video/scholars-of-the-sahel-arch.jpg` is a still from the 1080p Scholars of Mali footage, and `assets/video/masajid-of-africa-jumuah-arch.jpg` is the middle of the Jumuʿah cover, without its dividers.

The earlier thumbnails are in `originals/unused/old-thumbnails/`. If you replace a thumbnail, raise its `?v=` number in `index.html` so returning visitors see the new one.

To add a video to a shelf, copy one `<li class="shelf__film">` block inside that arch's `<div class="shelf">` in `index.html` and change the video, cover, length, series and text. The count under the arch updates itself.

## Work with us

After the verse, "Work with us" (labelled Our expertise, خبراتنا) lists six services as numbered cards, documentaries first: Film and Documentary Production, Strategic Communications, Translation and Localisation, Verification and Fact-Checking, Training, and Convenings and Events, each with one line. The **Start a conversation** button under them goes to Contact. Isnad does not license footage, so Footage Licensing and Archive was taken off; Educational Content and Hajj and Umrah Content are series now (Lessons, and Hajj and Umrah, in Our series). To change a service, edit its `<li>` in the `<section id="services">` block in `index.html`.

## Isnad Foundation

Once the Isnad Foundation is registered, it gets a section of its own between Work with us and Prayer times. The place is marked by a comment in `index.html` ("Isnad Foundation: once the foundation is registered…"). A deep green band like Work with us (`class="section section--deep"`) or a white box like Contact (`<div class="talk">`) both fit there.

## Contact

"Contact us" has its heading in the middle under a soft gold glow, then one white box with a gold border: the line "Have a story or a question? We are happy to hear from you.", a dark green pill button for each way to reach us (info@isnadmedia.org, which opens the visitor's email app; +250 793 835 632, which starts a call on a phone; and WhatsApp us, `https://wa.me/250793835632`), then the promise not to publish anything without asking and the reply time, and under it "Our religious content is reviewed by scholars, and every hadith we share is authentic." On phones the buttons stack, one per line. Instagram, TikTok and YouTube are in the footer, and YouTube and TikTok in the bar too.

They are in the `<section id="contact">` block of `index.html`. In a WhatsApp link, write the number with the country code and no `+`, spaces or dashes; in a phone (`tel:`) link, keep the `+` and leave out the spaces.

There is no form, so nothing is sent through the site itself.

## The adhan never stops (live map)

After the prayer times, a live map of Africa shows:

- **The night over Africa right now**, worked out from the sun's position, with soft twilight at its edge.
- **All 125 prayer-time cities**, each coloured by the prayer it is in. A ring spreads from a city while its adhan is being called.
- **A line from every city to the Kaʿbah.**
- **What is happening**: where the adhan is being called, or where it comes next, and how many cities are in each prayer.

Hovering over or tapping a city shows its local time, current and next prayer, and its qiblah direction and distance to Makkah. Tapping also makes it the city for the site's prayer times. "Watch a day go by" plays the next 24 hours in about 24 seconds, and the slider moves through them by hand.

The map uses the same prayer times as the rest of the site, so there is nothing extra to keep up to date. The coastline and country borders come from Natural Earth (public domain) and are built into `index.html`, with the equator and the tropics marked.

## Masajid of Africa

After Our series, Masajid of Africa ("From Djenné to Kampala") has its own section, open on the page: the `<section id="masajid">` block in `index.html`. The Masajid of Africa arch in the strip leads down to it. It holds, in order, its three videos (Uganda National Mosque, Jumuʿah, A night in Djibouti), the Djenné photo story and the photos from Merkato.

The photo story is the Great Mosque of Djenné in Mali, from Isnad Media's Instagram, as a stack of its eight pages (`assets/masajid/djenne-1.jpg` to `djenne-8.jpg`, 1080×1350, in order) beside a short introduction and a list of every page by name. The pages under the top one fan out a little. The stack is sized to the screen's height, so the whole of it, with its arrows and count, is always in view.

- **Turning the pages**: drag the top page aside (it flies off and the next one shows; drag the other way to bring the last one back), or use the arrows either side of the stack, the arrow keys, or the list of pages (the page on top is marked in gold). On phones each arrow hides when there is no page further that way. The count under the stack shows which page is on top.
- **Reading in full**: tapping the top page opens it in the full view; closing it leaves the stack on the page last seen.

The words on each page are part of the picture, so each picture's description in `index.html` repeats them for screen readers. To use another story, replace the eight pictures (keeping the names, or changing them in the `<article class="story">` block inside `#masajid`), then change the heading, the paragraph, the page names in the list and the descriptions. For more or fewer pages, add or remove `<li class="deck__page">` blocks and their entries in the list, and change the "8" in the count and the labels.

**Photos from Addis Ababa.** At the foot of Masajid of Africa, below the photo story, two photos from inside a masjid in Merkato, Addis Ababa (the one in our Merkato film) sit beside a short introduction: the painted dome (`assets/masajid/addis-dome.jpg`), ringed with Sūrat al-Ikhlāṣ, Āyat al-Kursī and the close of al-Baqarah, and a pillar with shelves of muṣḥafs (`addis-shelves.jpg`). The cards show smaller copies (`-sm.jpg`, 600×800); tapping one opens the full photo, and the arrows move between the two. To add a photo, copy an `<li class="pics__item">` in the `<article class="pics">` block. The photos as received are in `originals/addis-whatsapp/`.

## From the Haramain

The first arch in Our series opens every film from Makkah and Madinah, 15 in all, on one shelf (`#shelf-haramain`). Until 11 December 2026 they were the five Featured stories; Featured stories are African stories now. Chips above the films show one group at a time (All, The Kaʿbah, The Adhan, Around the Haramain, Ramaḍān, Hajj), with the number in each counted by the page; the full view moves only through the films shown. Each film's group is its `data-group`.

- **The Kaʿbah**: Seeing the Kaʿbah for the first time, At the railing, The Kaʿbah at dusk, Do not despair of the mercy of Allah: a 64-second One Ayah film of Az-Zumar 39:53 over the courtyard beneath the Clock Tower and the Kaʿbah, with its own titles and a recitation by Sheikh Yasser Al-Dosari (`do-not-despair.mp4`).
- **The Adhan**: Adhan in Makkah, from an arch on the upper floor. The still of an earlier Adhan in Makkah clip from beneath the Clock Tower (`adhan-arch.jpg`) is no longer used; its files are in `originals/unused/before-the-prayer/`.
- **Around the Haramain**: The rock of Marwah, Bakhūr, Madinah, The recitation at the next table, The Haram at night (a 3-second clip with no sound).
- **Ramaḍān** (month 9 of the Hijri year): The Battle of Badr, fought on 17 Ramaḍān, 2 AH: a 58-second film of the battlefield, Jabal al-Malāʾikah and the plaque naming the fourteen martyrs, with its own titles and a recitation by Sheikh Maher Al-Muaiqly (`battle-of-badr.mp4`). It replaced the 20-second Martyrs of the Battle of Badr clip, whose files are in `originals/unused/martyrs-of-badr/`.
- **Hajj** (Dhū al-Ḥijjah, month 12): With the pilgrims, Mount Arafat, Hajj: Pilgrims at ʿArafah, Hajj: Muzdalifah, in the order of the days of Hajj.

**The films** are Isnad Media's own phone clips, in `assets/haramain/films/` (`NAME.mp4`, its cover `NAME.jpg`, a 960×540 card picture `NAME-sm.jpg`, and an 8-second silent preview in `previews/NAME.mp4`). Most clips were filmed upright, so their card pictures and previews show the clip in the middle with a blurred copy filling the sides; the full view plays them upright. Most are the clips as filmed, only rearranged to start playing sooner. Three were cleaned up and enlarged by half (1280×724 or 720×1272) to look sharper: Seeing the Kaʿbah for the first time, Hajj: Muzdalifah (brightened, keeping the night sky dark) and Hajj: Pilgrims at ʿArafah, with noise reduction, a little more contrast and colour, and sharpening. The files as received are in `originals/haramain-whatsapp/`. Each film keeps the sound it was filmed with; Adhan in Makkah carries the call to prayer.

To add a film, copy a `<li class="shelf__film">` in `#shelf-haramain` in `index.html`, set its `data-group`, change its files and text, and make its preview with the command under "Data and caching". To add a group, such as Muḥarram (month 1) or Shawwāl and ʿĪd al-Fiṭr (month 10), add a chip (`<button class="chip" … data-filter="NAME">`) and give its films `data-group="NAME"`.

The parchment section that held these films (an illuminated page with five arches of its own) was removed. The four photos that used to be in it before that (the Kaʿbah from the upper floor, the Clock Tower, sunset over the courtyards and the Prophet's Masjid in the evening light) are in `originals/unused/haramain-photos/`, with the Clock Tower's earlier versions in `originals/clock-tower-before-regrade.jpg` and `clock-tower-sm-before-regrade.jpg`. The Maghrib clip and the wide courtyards banner that were there before them are in `originals/unused/`.

If you edit the CSS or JavaScript after the site is online, raise the `?v=` number on their links at the top and bottom of `index.html`, so visitors' browsers fetch the new version.

## Data and caching

The page is built so visitors download as little as possible:

- **The Ṭawāf arch** in "Our series" plays a 2 MB, 6.5-second looping clip, cut to the arch's shape. It is the only video that plays without a tap, and only while it is on screen.
- **Previews on the shelves** play 8-second, silent, small copies from `assets/video/previews/` (about 200 KB each), not the films themselves.
- **The films** are 720p, 4–17 MB each (A night in Djibouti is 464p, as it was filmed), and are only downloaded when someone presses play. The Mali films' 1080p originals are in `Downloads/REPORTAGE_Horizontal` if you ever want them back. Three of them are later cuts with the Scholars of the Sahel title card beside the footage: How Islam crossed the Sahara (“How Islam Came to Mali”, 1:03, from `Downloads/isnad_how_islam_came_to_mali_youtube.mp4`), Who’s reading the manuscripts? (“Timbuktu’s Manuscripts”, 0:41, from `isnad_timbuktu_manuscripts_youtube.mp4`) and How Islam in West Africa has changed (“Old School vs New School”, 0:52, from `isnad_old_school_new_school_youtube.mp4`). Their first cuts and previews are in `originals/unused/mali-first-cuts/`. Never say “uff” to your parents, under Reminders, is upright (1080×1920, 2.6 MB) and kept as received; its card picture and preview have blurred sides like the Haramain films.
- **Pictures** on the cards, shelves and arches are small copies (`-sm.jpg`); the full-size ones load only when opened.
- **Visitors who turn on data saving** on their phone get no moving pictures until they press play.
- **Returning visitors** reuse what they already have. `_headers` (Netlify, Cloudflare Pages) and `.htaccess` (Apache hosting such as cPanel) tell browsers to keep the CSS and JavaScript for a year and pictures and videos for 30 days, and to always check the page itself for changes. GitHub Pages ignores both files and keeps everything for 10 minutes.

Because pictures and videos are kept for 30 days, if you replace one under the same file name, add or raise a `?v=` number after its name in `index.html` (for example `tawaf-arch.mp4?v=2`) so visitors get the new one.

To make a preview for a new film, run this in Terminal from the site folder (with your film's name):

```bash
ffmpeg -t 8 -i assets/video/NAME.mp4 -an -vf "scale=480:-2,fps=24" -c:v libx264 -crf 30 -movflags +faststart assets/video/previews/NAME.mp4
```

and add `data-preview="assets/video/previews/NAME.mp4"` to the film's `<button class="shelf__thumb">`.

## What is in the folder

| Path | What it is |
|---|---|
| `index.html` | The page |
| `mizan/index.html` | The Mizan page, `isnadmedia.org/mizan` |
| `mizan/story-template.html` | The page for one climate story, to copy for each story (see "Mizan") |
| `privacy.html` | The privacy notice, linked from the bottom of the footer |
| `404.html` | The page shown for an address that doesn't exist |
| `robots.txt` | Tells search engines they may read the whole site |
| `site.webmanifest` | The name, colours and icons used when someone adds the site to their phone's home screen |
| `css/styles.css` | All styling (colours are at the top, under `:root`) |
| `js/main.js` | Settings, prayer times, the live map, the shelves and full view |
| `js/mizan.js` | The Mizan pages: the menu and the words rising in |
| `assets/` | Logo, icons, the link-preview picture and photos |
| `assets/video/` | The films and their cover images |
| `assets/hero.jpg`, `hero-phone.jpg` | The photo behind the opening, for computers and for phones (see "The look") |
| `assets/stories/` | Covers for Featured stories that open on YouTube or TikTok |
| `assets/masajid/` | The eight pages of the Djenné story in Masajid of Africa |
| `assets/mizan/` | The Mizan photos and film (the opening of the Mizan page is still a stand-in from Wikimedia Commons) |
| `serve.py` | Local preview server |
| `_headers`, `.htaccess` | How long visitors' browsers keep each file (see "Data and caching") |
| `originals/` | Earlier versions, not used by the page: `unused/` (files no longer on the page: the courtyards and Maghrib clips, an earlier Madinah photo, the Lamu and Swahili-door pictures, `doors/`, the arch pictures from a Sahel and East Africa version of the Haramain section, `makkah-clock/`, `mali-first-cuts/` (the first cuts of three Scholars of Mali films), the code for a clock and qiblah dial that sat beside the Haramain heading, and `mizan-africa-map.svg`, the map of Africa with story pins that stood above the climate stories), `tawaf-source-1080x1920.mp4` (the full video the arch's clip was cut from), the two films with their series labels, `green-sides/` (before the blurred sides) and the courtyards clip and picture before they were made smaller |

## Photos

- `assets/mizan/home.jpg` (the Mizan band on the home page) and `mizan-film.jpg` (the film's cover) are the title card of Isnad Media's Mizan film, supplied as a WhatsApp image, like the film itself.
- `assets/mizan/hero.jpg` is a stand-in from Wikimedia Commons until the Mizan photo arrives: [Camel herd grazing in the green plains of Ba'adweyn](https://commons.wikimedia.org/wiki/File:Camel_herd_grazing_in_the_green_plains_of_Ba%27adweyn,_Mudug_Region_%E2%80%93_May_2025.png) by Omar Gadood (CC BY-SA 4.0). Its licence asks for the photographer to be credited wherever it is used; the credit at the foot of the Mizan page was taken off at Isnad's request on 9 December 2026, so replace the photo with our own, or put the credit back (`Opening photo: Omar Gadood, CC BY-SA 4.0`, linking to the two pages above, in the `footer__base` of `mizan/index.html`).
- `assets/hero.jpg` and `hero-phone.jpg` (behind the opening) are [Gaddafi National Mosque Old Kampala](https://commons.wikimedia.org/wiki/File:Gaddafi_National_Mosque_Old_Kampala.jpg) by Ssemmanda will (28 October 2023), from Wikimedia Commons under CC0, a public-domain dedication, so no credit is needed on the page. It shows the great arch and minaret with people on the steps. Two red Airtel Money advertising banners by the steps were taken out: the right-hand one is outside the crop, and behind the left-hand one the window was rebuilt as the mirror of its other half and the wall continued in its own texture (the Arabic inscription band was not copied). The photo as downloaded, 4360×2584, is `originals/hero-kampala-commons.jpg`.
- A clearer photo of the whole mosque with no one in it, [Gadafi Mosque (Old Kampala Muslim Center)](https://commons.wikimedia.org/wiki/File:Gadafi_Mosque_(Old_Kampala......._Muslim_Center).jpg) by Chapelle musa (CC BY-SA 4.0), was tried and set aside in favour of one with people; a 3000×2000 copy is `originals/hero-kampala-chapelle-musa.jpg`. If it is ever used, its licence asks for a credit on the page ("Opening photo: Chapelle musa, CC BY-SA 4.0"). Before both, the opening used a still from our own Uganda National Mosque film, too soft at full width.
- `assets/stories/accra-ghana-national-mosque.jpg` is the middle of the YouTube cover of our Accra film, and `okasha-kameny-al-anam.jpg` the tree and falling leaf from the YouTube cover of our Okasha Kameny recitation, on its own navy.
- `assets/makkah-sunset.jpg` (Makkah at sunset, behind the opening until 11 December 2026, when the brief asked for an African still there instead) was supplied as a WhatsApp image. It is no longer on the page.
- `assets/masajid/addis-dome.jpg` and `addis-shelves.jpg` (inside a masjid in Merkato, Addis Ababa) were supplied as WhatsApp images. If they need a photographer's credit, add one under the photos in `index.html`.
- All the films are Isnad Media's own.

Pictures that are no longer on the page are in `originals/unused/`. Of the old Haramain photos there, `haramain-photos/madinah-evening.jpg` is from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Madeena_masjid_nabavi_12122008230.jpg) and in the public domain; the rest are Isnad Media's own. Two of them came from Wikimedia Commons and need their photographer credited if they are ever used again: `lamu-maulidi-dhows.jpg` (dhow race at Lamu during Maulidi, by FredD, CC BY-SA 3.0) and `lamu-town.jpg` (Lamu Island, by folklore.co.ke, CC BY-SA 4.0). The same goes for their cropped copies in `unused/doors/east-africa/`.

## Icons and link preview

- `assets/isnad-mark.svg` is the browser-tab icon, with `assets/favicon-32.png` for browsers that can't show SVG icons.
- `assets/apple-touch-icon.png` is the icon an iPhone or iPad shows when someone adds the site to their home screen, and `assets/icon-192.png` and `icon-512.png` are the same for Android phones (named in `site.webmanifest`).
- `assets/share.jpg` (1200×630) is the picture shown when the site's link is shared on WhatsApp, Facebook, X, LinkedIn and similar apps, with the title and description in the `og:` lines at the top of `index.html`.

## Search engines, privacy and safety

- **Search engines** read the title, the description and a short description of Isnad Media (its name, email, WhatsApp number and social accounts) in the `<script type="application/ld+json">` block at the top of `index.html`. If an account or number changes, change it there too (and in the bar and footer: see "The menu").
- **Skip to content**: someone using a keyboard or a screen reader can press Tab once to jump past the bar to the page.
- **Without JavaScript**, the prayer times section explains that the times and the map need it.
- **Privacy**: `privacy.html` says what the site keeps (the city picked and how far each film was watched, in the visitor's own browser), that there are no cookies or tracking, and what happens to messages. If you add analytics, a newsletter, an embedded video or any other outside service, update it.
- **Safety settings**: `_headers` and `.htaccess` also tell browsers to load nothing from other sites except Google Fonts, and not to let other sites show this one inside theirs. If you embed something from another site (a YouTube film, say), add its address to the `Content-Security-Policy` line in both files, or it won't show.
- **Page not found**: `404.html` is shown for addresses that don't exist. Netlify, Cloudflare Pages and GitHub Pages find it by its name; on Apache hosting, `.htaccess` points to it.

## Once the site has its address

Some things need the site's full address (for example `https://isnadmedia.org`), so they wait until it has one:

1. **The shared picture**: change `og:image` at the top of `index.html` to the picture's full address (for example `https://isnadmedia.org/assets/share.jpg`). Some apps, Facebook among them, only show the picture when the address is written in full.
2. **The page's own address**: add `<link rel="canonical" href="https://isnadmedia.org/">` and `<meta property="og:url" content="https://isnadmedia.org/">` under the description at the top of `index.html`.
3. **Search engines**: add `"url": "https://isnadmedia.org/"` and `"logo": "https://isnadmedia.org/assets/icon-512.png"` to the `ld+json` block at the top of `index.html`.
4. **A sitemap**: add a `sitemap.xml` listing `https://isnadmedia.org/`, `https://isnadmedia.org/mizan/`, each released climate story's page and `https://isnadmedia.org/privacy.html`, and add its address to `robots.txt`.
5. **Google Search Console** (search.google.com/search-console): add the site and send it the sitemap, so Google finds it sooner.

## Putting it online

Upload the whole folder (everything except `serve.py`, this file and the `originals` folder, and including `privacy.html`, `404.html`, `robots.txt` and `site.webmanifest`) to any static web host, for example Netlify (drag and drop the folder), GitHub Pages, Cloudflare Pages or your current hosting's file manager. No server code is needed.

Include `_headers` and `.htaccess`. They tell visitors' browsers how long to keep each file (see "Data and caching" above). Your Mac hides files whose names start with a dot; press `Cmd + Shift + .` in Finder to see `.htaccess`.
