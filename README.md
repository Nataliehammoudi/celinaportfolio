# Two Stages: a Marketing & Theatre portfolio

A multipage portfolio built with **Next.js (App Router), React, TypeScript, Tailwind CSS and Framer Motion**.
Marketing and theatre each have their own world: electric blue, sun yellow and Anton capitals on one side, and velvet, gold and Instrument Serif italics on the other. Space Grotesk connects the two.

Every page is statically generated, so it is fast and deploys to Vercel with zero configuration.

---

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home. Split hero (Marketing / Theatre), intro, previews of both portfolios, about teaser, contact |
| `/marketing` | Marketing portfolio. Hero, services index, projects, short-form reels, process, "on the desk", CTA |
| `/marketing/[slug]` | Case study page, one per project in `src/content/marketing.ts` |
| `/theatre` | Theatre portfolio. Curtain-opening hero, programme note, programme list, productions archive, scenes & monologues, scrapbook gallery, closing curtain |
| `/theatre/[slug]` | Production programme page, one per production in `src/content/theatre.ts` |
| `/about` | About page |
| `/contact` | Contact page with form |

---

## 1. Install dependencies

You need **Node.js 20 or newer**.

```bash
npm install
```

## 2. Run the website locally

```bash
npm run dev
```

Open http://localhost:3000.

To test the production build:

```bash
npm run build
npm start
```

---

## Where everything lives

```
src/
  app/                    Pages (one folder per route)
  components/
    layout/               Nav, Footer, Providers
    media/                MediaFrame, MediaGallery, Lightbox (the media system)
    ui/                   Pill buttons, Reveal animations, stickers, scribbles
    home/ marketing/ theatre/ contact/
  content/                ALL YOUR TEXT AND MEDIA PATHS LIVE HERE
    site.ts               Name, email, socials, nav, home, about and contact copy
    marketing.ts          Projects, reels, desk images, services, process
    theatre.ts            Productions, programme list, theatre videos, gallery
    types.ts              TypeScript interfaces for all content
public/
  images/marketing  images/theatre  images/about
  videos/marketing  videos/theatre
```

You should almost never need to touch layout code. Edit the files in `src/content` instead.

---

## 3. Replace images and videos

Every photo and video on the site is a `MediaItem`. Until you add a file, a designed placeholder shows what belongs there.

1. Put your file in the right folder, for example `public/images/marketing/relaunch-cover.jpg`.
2. Find the matching item in `src/content/...` and set `src`. Leave out `/public`:

```ts
cover: {
  type: "image",
  src: "/images/marketing/relaunch-cover.jpg",
  alt: "Billboard for the relaunch campaign at night",
  ratio: "21/9",
}
```

For **videos**, add the video file and, ideally, a thumbnail:

```ts
{
  type: "video",
  src: "/videos/marketing/relaunch-film.mp4",
  poster: "/images/marketing/relaunch-film-thumb.jpg",
  alt: "Hero film for the relaunch",
  ratio: "16/9",        // use "9/16" for Reels and TikToks
  duration: "0:45",
}
```

Field reference:

| Field | Meaning |
| --- | --- |
| `type` | `"image"` or `"video"` |
| `src` | Path to the file in `/public`. Empty means placeholder |
| `poster` | Video thumbnail (optional but recommended) |
| `alt` | Description for screen readers. Always fill this in |
| `caption` | Shown under the media and in the lightbox |
| `ratio` | `"16/9"`, `"21/9"`, `"3/2"`, `"4/3"`, `"1/1"`, `"4/5"`, `"3/4"`, `"2/3"`, `"9/16"` |
| `label` | Text printed on the placeholder (ignored once `src` is set) |
| `tone` | Placeholder colour (ignored once `src` is set) |
| `duration` | Little time badge on video thumbnails |

Notes:
- Images are served through `next/image` (resized, lazy loaded, AVIF/WebP) and cropped with `object-cover`, so they never stretch.
- Videos never autoplay. They open in a lightbox with controls when clicked, and vertical videos keep their 9:16 shape.
- Keep video files small (under ~20 MB, H.264 MP4). For long films, consider hosting on Vimeo and adding a link in the project text.
- The portrait used on Home and About is `about.portrait` in `src/content/site.ts`.

## 4. Edit marketing projects

Open `src/content/marketing.ts`.

- Each object in `projects` is one project. It appears on `/marketing` and gets its own page at `/marketing/<slug>`.
- **Add** a project by copying an existing one and changing the `slug` (lowercase, dashes, unique).
- **Remove** a project by deleting its object.
- **Reorder** by moving objects. The first project is shown as the big featured case study.
- `layout` changes how the card looks on `/marketing`: `"feature"`, `"reel"`, `"tall"`, `"wide"` or `"split"`.
- `accent` sets the card colour: `"volt"`, `"sun"`, `"blush"` or `"ink"`.
- Detail page sections are all optional and disappear when empty: `intro`, `overview`, `challenge`, `strategy`, `execution`, `gallery`, `videos`, `campaignAssets`, `social`, `additional`, `results`, `credits`.
- **Results:** only add numbers you can verify. Leave `results` out and the section is hidden.
- Set `isPlaceholder: false` once a project contains real content. This removes the "Placeholder" badges.

Services (`services`), the process steps (`process`), the reel strip (`reels`) and the "On the desk" collage (`desk`) are in the same file.

## 5. Edit theatre productions

Open `src/content/theatre.ts`.

- Each object in `productions` is one production with its own page at `/theatre/<slug>`.
- `layout` changes how it appears in the archive: `"spread"`, `"poster"` or `"filmstrip"`.
- Optional sections: `synopsis`, `roleDescription`, `involvement`, `performance`, `rehearsal`, `backstage`, `videos`, `cast`, `credits`, `notes`.
- `experience` is the programme list ("In order of appearance"). Rows with a `slug` link to that production; rows without one are plain credits, good for readings and workshops.
- `theatreVideos` feeds "Scenes & monologues" and `theatreGallery` feeds the scrapbook.

## The homepage word band

The band of words under the homepage hero is static. Edit the list in `src/content/site.ts` under `home.ticker`. Items alternate between bold capitals and italic serif.

## Reel stacks

The fanned stack of vertical videos on the homepage uses the first three items in `reels` in `src/content/marketing.ts`. On a project whose `layout` is `"reel"`, the stack uses the project cover plus any 9:16 items in its `social` list.

## Screen work, training and certificates

All in `src/content/theatre.ts`:
- `screen`: film credits. Each has a trailer (`/public/videos/theatre/...`), the role, director and a `festivals` list with any `awards`. It appears as the "On screen" section on `/theatre` and as a card on the homepage.
- `credentials`: training, workshops and courses. Set `area` to `"theatre"`, `"screen"` or `"marketing"`. Theatre and film items show on `/theatre`; everything shows on `/about`. Certificate images live in `/public/images/about/certificates/`.
- Every production can have `titleAr` (the Arabic title) and `festivals` (with `awards`). These show on the production cards and on each production page.

### Videos hosted on Google Drive, YouTube or Vimeo

Instead of `src`, give a video an `embed` link and it plays inside the site's viewer:
- Google Drive: `https://drive.google.com/file/d/FILE_ID/preview` (share the file as "Anyone with the link")
- YouTube: `https://www.youtube.com/embed/VIDEO_ID`
- Vimeo: `https://player.vimeo.com/video/VIDEO_ID`

## 6. Change personal information

Open `src/content/site.ts` and replace everything marked `PLACEHOLDER`:

- `site.name`, `site.firstName`, `site.initials` (logo), `site.tagline`, `site.location`, `site.availability`
- `site.url`: your live domain. Used for social sharing previews.
- `site.description`: used for search engines
- `home`, `about` and `contact` copy

A few short pieces of styled copy live in components so the typography can stay expressive. Search the code for `EDIT YOUR` to find them:
- Home intro: `src/components/home/HomeSections.tsx`
- Theatre programme note: `src/components/theatre/TheatreSections.tsx`

## 7. Update contact details

- Email: `site.email` in `src/content/site.ts`. Used everywhere (footer, contact page, mailto links).
- Social links: `socials` in the same file. Replace the URLs and handles.

### The contact form

The form is honest about how it works:

- **Default (no setup):** submitting opens the visitor's email app with the message already written, addressed to `site.email`. Nothing is sent from the website itself, and the page says so.
- **Optional, real sending:** create a free form at [formspree.io](https://formspree.io), copy its ID (the part after `/f/` in the endpoint), then:
  - Locally: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORMSPREE_ID=yourid`
  - On Vercel: Project → Settings → Environment Variables → add `NEXT_PUBLIC_FORMSPREE_ID`, then redeploy.

  The form then posts to Formspree and only shows "sent" when Formspree confirms it.

---

## 8. Push to GitHub

```bash
git init
git add .
git commit -m "First version of the portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

(Create the empty repository on github.com first. `node_modules` and `.next` are already ignored.)

## 9. Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
2. Vercel detects Next.js automatically. Leave the build settings as they are.
3. (Optional) Add `NEXT_PUBLIC_FORMSPREE_ID` under Environment Variables.
4. Click **Deploy**.
5. After it is live, set `site.url` in `src/content/site.ts` to your real domain and push again, so link previews use the right address.

Every push to `main` redeploys automatically. All routes, including `/marketing/<slug>` and `/theatre/<slug>`, are pre-rendered, so direct links and page refreshes work.

---

## Design system at a glance

- **Type:** Anton (display, marketing), Instrument Serif (theatre, accents), Space Grotesk (everything else). Self-hosted through `@fontsource`, so no external font requests.
- **Marketing colours:** volt `#2B3DFF`, sun `#FFD34E`, chalk `#FBF8F1`, ink `#141414`, blush `#FF8FC4` (used sparingly)
- **Theatre colours:** velvet `#4A0E17`, crimson `#7A1422`, curtain `#A51C2E`, cream `#F1E4CB`, gold `#C9A45C`, pit `#170A0B`, sage `#8C9478`
- Colours, fonts and sizes are defined in `tailwind.config.ts`. Textures (grain, velvet folds, stage boards, film sprockets) are in `src/app/globals.css`.
- **Motion:** entrance reveals, image wipes, the theatre curtain, page fades. All animation respects the visitor's "reduce motion" setting.
- **Accessibility:** semantic headings, skip link, keyboard-friendly navigation, lightbox with Escape and arrow keys, alt text on every media item.
