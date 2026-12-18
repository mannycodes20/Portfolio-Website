# How Emmanuel’s desktop works

## 1. Make a small edit first

Open **Emmanuel.code-workspace** in VS Code. Press **Ctrl+Shift+B**. Leave that terminal running. Open **src/Portfolio.jsx** with Ctrl+P and find **Welcome**. Change the first sentence, then save with Ctrl+S. The local page should update immediately. Undo the change and save again.

That loop is how I’d learn this project. Edit one thing, watch what changes and go back if it doesn’t feel right. You can compare your work with the original site in VS Code’s Source Control panel. The starting Git revision is `9714eec`.

## 2. Follow a click from the Dock

Open **src/App.jsx**. Look for `dock`, `apps` and `pages`. The first list sets icon order. The second supplies window titles. The third connects names to React components.

Clicking the journal icon changes the address to `#writing`. The `useHash` hook in **src/hooks.js** notices that change. React draws the Journal component in the window. A project link such as `#project-swiftzig` works the same way. This lets you bookmark a project, use the Back button and host everything on GitHub Pages.

The desktop shows one active app at a time. Red closes it, yellow keeps the current app mounted while it’s minimised, and green expands it. Opening a different app replaces the current view. A pinball run ends if you switch apps. Editor drafts and high scores have their own storage.

**Try it.** Swap two names in the `dock` array. Then find the same icons in **src/Icon.jsx**. The Mac in the welcome illustration lives in a separate file, **src/Mac.jsx**.

## 3. Why the homepage links to Snake

The welcome page connects the PC you built in Accra to the first game you wrote on it. The link opens a playable version of Snake. The first-person copy is a draft based on the account you supplied. Check the phrasing of the family and school passages before publishing.

| To change | Edit |
| --- | --- |
| Greeting, introduction and buttons | `Welcome` in src/Portfolio.jsx |
| Email, handles, placement status and location | `PROFILE` in src/data.js |
| Story chapters and photos | `ABOUT.story` in src/data.js |
| Education, student roles and interests | `ABOUT.education`, `ABOUT.roles` and `ABOUT.outside` |
| Projects, tags, individual write-ups and links | `PROJECTS` in src/data.js |
| Your own posts | `POSTS` in src/data.js |
| Approved reader posts | src/readers.json |
| Edits, posters and local videos | `EDITS` in src/data.js and public/assets |

The previous page components in **src/pages** and **src/styles.css** remain in the repository for comparison. The new entry point is **src/main.jsx**. Use it to see which CSS is active. The new desktop reuses the GitHub activity and news components through Finder and Go. It keeps the projects list independent of GitHub’s public repository count.

**Private projects.** Nothing in the desktop reads private repositories. If you choose to describe one publicly later, make a new object in `PROJECTS` with a unique slug, public summary and an empty string for each unavailable link. Everything in a front-end data file is visible to visitors. Leave confidential details, credentials, private URLs and unpublished screenshots out of the repository.

## 4. Pixel art, wallpaper and dark mode

In **src/pixels.js**, the rectangle helper colours a group of tiny squares. In **src/Mac.jsx**, the computer case, glass, smile, keyboard and plant are drawn in that order. The canvas is only 156 by 130 pixels. The `image-rendering: pixelated` rule in **src/desktop.css** keeps the edges sharp when the browser enlarges it.

**Try it.** Search **src/Mac.jsx** for `#aaf8ff`. Replace it with `#ffd474` and watch the eyes and smile change colour.

**src/Wallpaper.jsx** paints the sky, clouds, headlands, boats and grass in layers. A seeded number generator puts the boats and flowers in the same places on each render. To adjust the sunset, change the three colours near `dusk`. Graphite and Blue linen use CSS patterns in **src/desktop.css**.

The `.dark` class overrides shared colours such as `--paper` and `--ink`. The desktop saves the selected wallpaper, dark mode and sound in this browser’s local storage. A different browser or device starts fresh.

## 5. How the phone animation works

The original phone and rotating ring are in **src/components/Stage.jsx**. I kept that work and moved its styling into **src/phone.css**. I added the window around it, the entrance, a backdrop sampled from the selected poster, gallery selection, pause and audio controls, and local favourites. The supplied MP4 files provide the content. This is a simulated mirror with no connection to a physical phone.

Look for `targetRot` in Stage. Each card gets 360 degrees divided by the number of clips. With 14 edits that works out to about 25.7 degrees. A ResizeObserver checks the space available and sizes each poster to fit its part of the circle. Choosing the next clip changes the target by one step. On each frame the angle travels part of the remaining distance. This is why the ring slows down as it reaches the new clip. The entrance uses the `mirror` keyframes in **src/desktop.css**. Reduced motion disables decorative animations and snaps the ring to its destination.

**Try it.** Change the interpolation factor from 0.07 to 0.12. Compare how quickly the ring settles. Undo it if you prefer the original.

## 6. Sound and games

**src/sound.js** creates a short tone with the browser’s Web Audio API. The four inputs control starting frequency, duration, ending frequency and volume. A gain envelope fades the note quickly. The speaker in the menu bar controls effects. Video audio has a separate control on the phone.

Open **Arcade**. Press Space to launch, then use the left and right arrows. On touch screens use the three buttons. A game has three balls. Bumpers score 50 or 100 points. Memory uses the same drawings as the desktop, arranged in eight shuffled pairs.

I added a new browser version of Snake as a nod to your original C++ game. **src/snake.js** represents the body as a list of cell numbers. Each tick adds a new head, then removes the last cell unless you ate food. Try changing 222 in **src/Snake.jsx** to 300 for a slower start.

**src/Arcade.jsx** handles buttons, keyboard events, pausing, the scoreboard and the drawing loop. **src/pinball.js** handles the physical table. Each physics step lasts 1/240 of a second so a fast ball is less likely to skip a thin rail. Gravity increases its downward speed. When a ball overlaps a rail, the code moves it outside, then reflects the part of its velocity that points into the rail. A moving flipper adds an extra kick.

**Try it.** Change the gravity value of 675 in `step` to 500. Play again. Then run `npm test` to see whether the original game checks still pass.

## 7. Publishing reader stories

Open Journal and choose **Write a story**. The browser saves the draft locally while the reader types. Preview shows the title, byline and body. The reader can then send it by email or submit a public GitHub issue. They complete that step in their email app or GitHub. For long text, the form offers a copy button to avoid losing the end of a story in a long URL.

**GitHub issues are public immediately.** Explain that to contributors and encourage email if they prefer a private submission. A submission appears on the portfolio only after your review and a deployment. No credentials or database are needed on the front end.

1. Check the byline, permission to publish and any identifying details.
2. For a GitHub story, run `npm run story -- 42` with the real issue number in place of 42. The script expects a title starting with `[Story] `, then a body starting with `By Name`, a blank line and the story.
3. Read the exact snapshot added to **src/readers.json**. Later changes to the issue do not silently change your site. For email submissions, add the same fields manually after review.
4. Preview the journal and article locally. Run `npm test` and `npm run build`. The RSS generator includes approved posts. Publish only the reviewed text.

Example entry for an email submission, using placeholder text only. Keep the surrounding square brackets in readers.json.

```json
[
  {
    "slug": "reader-example",
    "title": "Story title",
    "author": "Chosen pen name",
    "type": "Reader story",
    "date": "2026-12-18",
    "minutes": 1,
    "excerpt": "A short introduction.",
    "body": ["First paragraph.", "Second paragraph."]
  }
]
```

## 8. Before publishing

Use the preview to check small and large screens. Try a direct project link, desktop settings, sound, the gallery, the journal and all three games. Review text and images you have the right to share. The existing `.github/workflows/deploy.yml` builds GitHub Pages when changes reach main. This workspace starts on the local **mac-desktop** branch. No publishing step is required to practise or preview.


## 9. The GitHub calendar

Open **Go → GitHub Activity**. The old grid counted public pushes. The replacement uses the contribution totals, day colours and activity percentages that GitHub shows on your public profile. Choosing a year switches to that calendar year. Hover over a square, tap it or use the arrow keys to read its count. The separate recent commits list uses public events and may be unavailable when GitHub limits requests.

Run `npm run sync` to update the local snapshot. **scripts/calendar.mjs** reads the public GitHub calendar without a token. It checks that the day counts add up to GitHub’s heading and keeps dates, totals, colour levels and percentages. Private repository names are never requested. If GitHub changes the page format, the sync fails before overwriting the previous data. The snapshot date is displayed on the page.

**src/components/GitHubActivity.jsx** renders the calendar. Each day is one square. Sunday starts a column, and a new week moves one column to the right. The activity chart uses each percentage to position a point along its axis and connects the four points. **src/components/activity.css** controls the colours for both themes.

After the changes reach main, the existing nightly sync will refresh **src/github.json**. The Pages workflow is configured to rebuild after successful syncs. No deployment is needed for local use.

## 10. Restoring the soundtracks and linking Spotify

The original eight web exports contained only a video stream. I paired each compressed video with the AAC stream from the matching local export in edits-raw. FFmpeg copied the streams without re-encoding. The original edits stayed untouched. To repeat this for another clip, use new output filenames so you can compare them before replacing anything.

```sh
ffmpeg -i web.mp4 -i original.mp4 -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart with-sound.mp4
ffprobe -v error -show_entries stream=codec_type,codec_name,duration with-sound.mp4
```

The first map takes the picture from the smaller file. The second takes the audio from the original. Only pair exports that start at the same point and have matching timing. Check for both a video and an audio stream and listen for sync.

In **src/components/Stage.jsx**, playback tries sound unless you have muted the edits. If the browser blocks it, select **Unmute**. The edit mute setting is independent of desktop clicks. **PROFILE.spotify** in **src/data.js** supplies your playlist link. Choosing it in the gallery pauses the clip so the music won’t overlap. Press Play to resume when you return.

## 11. Adding another edit in VS Code

Open **src/data.js** and look for **EDITS**. Each line that starts with `localEdit` has a display title and a filename without the extension. The name in the first pair of quotes is what visitors see. Try changing "Only Yuta" to "Yuta" and save. The phone and gallery both update because they read the same list.

For a new edit called Midnight, save a video as **public/assets/videos/midnight.mp4** and a small cover as **public/assets/posters/midnight.jpg**. Add the following line inside the EDITS list.

```js
localEdit("Midnight", "midnight"),
```

If you also have a full-size title frame, save it as **public/assets/posters/midnight.png**. Set the third argument to true, as in `localEdit("Midnight", "midnight", true)`. The phone loads the small cover. A visitor can open the full image under **Title frames**. The six new videos use 720p web copies with their audio. Your original exports stay where you saved them.

## 12. Renders, the train wallpaper and the logo

Open **src/BlenderGallery.jsx**. The variable `index` tracks which scene is selected in **RENDERS** in **src/data.js**. Clicking a thumbnail changes that number. React replaces the video when its source changes, so each loop starts at its first frame. The four loops have no audio tracks. The fifth entry uses `still: true` to open a PNG instead.

To prepare another silent H.264 loop from a compatible MP4, use a separate output file.

```sh
ffmpeg -i scene.mp4 -map 0:v:0 -c:v copy -an -movflags +faststart scene-web.mp4
ffmpeg -ss 0.4 -i scene-web.mp4 -frames:v 1 -vf scale=640:-2 -q:v 3 scene-web.jpg
```

The first command copies the picture and leaves out audio. The second takes a preview frame 0.4 seconds into the clip. Put both web files in **public/assets/blender** and add `{ title: "My scene", file: "scene-web" },` to RENDERS.

In **src/App.jsx**, Background uses passenger.mp4 for Last Passenger. The video fills the desktop with CSS `object-fit: cover`. That keeps the picture in proportion and crops the sides on a portrait screen. The checkbox in **Settings** switches to a still from the same scene. Reduced motion starts with that still. To see the full wallpaper, press Escape with no menu open.

The menu bar uses your original Logo component from **src/components/Header.jsx**. Sacramento draws the letters, and the SVG path below them draws the underline. The animation lives in **src/desktop.css**. The browser tab uses **public/favicon.svg**. Click the logo to reopen Welcome.
