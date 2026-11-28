# For you — a short, animated apology

A cinematic one-page apology: twinkling stars, drifting colour, a typewriter hero, a scrolling ribbon, a slide-in timeline, a bobbing phone, floating polaroids, a 3D envelope in the middle of the page that opens to release a real letter, a voice-note player, an apology video card, and three little interactive toys at the end (a reasons button, a love slider and a hearts shower). The "not yet" button dodges the cursor, hover, focus and taps.

## Open it

Double-click `index.html`, or:

```bash
cd /home/nikhil/apology-site
python3 -m http.server 8000
# open http://localhost:8000
```

No build step, no dependencies. Web fonts fall back gracefully offline.

## Set the lock before you share it

At the top of `script.js`, in `LOCK`:

```js
const LOCK = {
  name: "Anamika Suryawanshi", // the unlock answer
  aliases: [],     // optional: ["baby", "my love"]
  hint: "psst… it's your name ♥",
  subtitle: "I made this for someone specific. Tell me who you are.",
  remember: true,  // stay unlocked for this browser tab session
};
```

She types her name to unlock the page — either **Anamika Suryawanshi** or just **Anamika** works. Matching ignores capital letters and extra spaces. Wrong answers shake the lock and show a gentle nudge; after two tries the hint gets more explicit. With `remember: true`, refreshing the tab keeps it unlocked, but a new tab asks again. Set it to `false` if you want the question every time.

**This is a cute gate, not real security.** Anyone with the site files can read the answer in `script.js`. Don't use it for anything sensitive.

## Replace the samples — all in one place

At the top of `script.js`, in `MEDIA`:

```js
hero:            { src: "assets/hero.jpg", type: "image" },
"memory-night":  { src: "assets/memory-rooftop.jpg", type: "image" },
"memory-lake":   { src: "assets/memory-morning.jpg", type: "image" },
"memory-us":     { src: "assets/memory-us.jpg", type: "image" },
"final-sunrise": { src: "assets/final-sunrise.jpg", type: "image" },

"voice-note":    { src: "assets/voice-note.mp3", type: "audio" },
"apology-video": { src: "assets/apology-web.mp4", type: "video", poster: "assets/video-poster.jpg" },
"video-poster":  { src: "assets/video-poster.jpg", type: "image" },
song:            { src: "", type: "audio" },
```

- **Voice note:** wired to `assets/voice-note.mp3` — replace that file with your final recording and it plays with animated waveform bars and a running timer. To use a different filename, change `"voice-note".src`. If the file is missing, the player falls back to reading `VOICE_SAMPLE_TEXT` aloud.
- **Apology video:** wired to `assets/apology-web.mp4` — a browser-friendly H.264, 720×1280 version of your clip (7.7 MB), with `assets/video-poster.jpg` as its cover frame. The card switches to a portrait frame so nothing gets cropped. Replace that file with your final cut using the same name. The original HEVC upload stays local as `assets/apology-video.mp4` — it isn't used by the site (many browsers can't play HEVC) and isn't uploaded to Pages.
- **Background music:** set `song.src` to an MP3. With no song, the ♪ button plays a soft generated chord pad. The envelope makes a paper rustle when opened.
- Photos/videos elsewhere use `type: "image"` or `type: "video"`. Direct `https://` URLs work too.

## Customise the letter

There is one letter now — the full-size note inside the envelope, in the middle of the page.

1. **In code:** edit `ENVELOPE_LETTER` near the top of `script.js`. It has `greeting`, a `lines` array, `signOff` and `name`. Add or remove array entries to change the number of paragraphs.
2. **On the page:** open the envelope, click **✎ write my own** on the note, click any line and type, then click **✓ save**. Your version is saved in that browser's local storage and wins over the code defaults; clear site storage to go back to the defaults.

## Edit the other words

Plain text in `index.html`:

- Hero headline, three timeline cards and phone bubbles.
- The three promise cards in `#promises`.
- Three polaroid captions in `#memories`.
- Voice note and video card copy in `#gifts`.
- The envelope's final question and "yes" message in `#finale` (now in the middle, right after the phone scene).
- The three interactive toys — reasons, love slider and hearts — in `#play` at the end (the `reasons` list is in `setupPlay()` in `script.js`).

The three rotating typewriter phrases are in `typewriter()` in `script.js`.

## Colours and motion

`:root` at the top of `styles.css` holds the six accent colours; `HEART_TONES` in `script.js` holds the confetti colours. The envelope's flap/letter choreography is in the `/* ENVELOPE FINALE */` block. `prefers-reduced-motion` scales everything back for people who need it.

## Sharing

Send the whole folder (the `assets/` files are needed), or drag it onto Netlify / Vercel / GitHub Pages.

**Live copy:** https://nikhil-nirupam-sahoo.github.io/web_hosting/apology/ — Pages caches files for 10 minutes. After an update, bump `?v=2` on the `styles.css` and `script.js` links near the top/bottom of `index.html` so browsers fetch fresh copies immediately.

Made with love, and a little bit of guilt. ♥
