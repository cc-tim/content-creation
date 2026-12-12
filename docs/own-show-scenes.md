# Own-show scene library

## EP1 index

*Work with AI · Hybrid AI Controller*. Use this table for current status and the linked scene plans
for working detail. The hub holds the authoritative scene files, recordings, and renders under
`output/own-show/`. GitHub tracks this index and the decision history. The
[EP1 review board](https://dashboard.keeppro.io/output/own-show/index.html) requires dashboard sign-in.

| Scene | Latest version | Decisions | Open items | Source |
|---|---|---|---|---|
| S1 · Build the connection | v16 preview · v11 approved | The desk and train stay in frame through Row 2. Row 3 isolates the devices and reveals the connection before the desktop and phone reels turn. | Review the transition and cut to camera. Retime to Tim’s new recording. | [v16 storyboard](https://dashboard.keeppro.io/output/own-show/scenes/003-steer-from-anywhere/renders/connection-v16/scene.md) · [Play all or by row](https://dashboard.keeppro.io/output/own-show/scenes/003-steer-from-anywhere/renders/connection-v16/index.html) · [11-second excerpt](https://dashboard.keeppro.io/output/own-show/scenes/003-steer-from-anywhere/renders/connection-v16/row2-to-3.mp4) |
| S2 · Intro, title and outline | v1 working cut | Numbered slide A. Reveal the seven points with the recording. | Review the cut, replace the temporary take, and retime. | [Scene plan](https://dashboard.keeppro.io/output/own-show/scenes/ep1-s2-outline/scene.md) · [v1 preview](https://dashboard.keeppro.io/output/own-show/scenes/ep1-s2-outline/renders/scene2_working_v1.mp4) |
| S3 · Stay connected, keep the thread | v7 cartoon review, device frames A | Each sofa distraction shrinks the goal one step. S3-07 keeps the large Claude message and the goal returns. S3-06 has a plain laptop lid. | Review both parts. Record the desktop and phone demonstrations for S3-01–03 and set final timing to narration. | [Scene plan](https://dashboard.keeppro.io/output/own-show/scenes/ep1-s3-continuity/scene.md) · [Latest cartoon review](https://dashboard.keeppro.io/output/own-show/scenes/ep1-s3-continuity/review.html) · [Device frames](https://dashboard.keeppro.io/output/own-show/scenes/ep1-s3-continuity/device-frames-v1/index.html) |
| S4 · Mobile reading and voice | Tim's November 15 brief | Compare desktop and mobile text, then switch from Claude to YouTube on the phone. The ending leads into the real design. | Settle the final rows, narration, and visual presentation. | [Scene 4 brief](#scene-4-brief) |
| Later sections | Outline only | The seven-point outline records the earlier episode structure. | Confirm scene breaks and order as the remaining scenes are developed. | [Episode outline](own-show.md#next-steps-resume-here--planned-on-the-m3-mac) |

### Scene 4 brief

Tim's November 15 brief starts with a dense desktop screen recording, introduces a phone with dense
text, then switches from Claude to YouTube on the phone to show a change in attention. The ending
explores listening to a summary and speaking a reply before revealing the design. Tim reordered this
section and will update the outline later. His verbatim brief is at
`hub:~/ep1-script-inbox/scene-4-brief.md`.

**Proposal for review.** Use five rows in total. After the two screen-recording rows, show Tim
listening to a short update, then speaking a direction to the agent. Return to Tim on camera to hand
off to the real demo. Row count, wording, and staging are open.

### Manuscript handoff

Upload PDF exports by SFTP or SCP to `hub:~/ep1-script-inbox/` using dated filenames such as
`YYYY-MM-DD-ep1-script.pdf`. Add a time to distinguish multiple exports on the same day. Keep earlier
exports for comparison. Manuscript PDFs, footage, and renders stay off Git.

| Comparison baseline | SHA-256 |
|---|---|
| October 16, 2026 complete manuscript export on Tim's Mac, `~/Documents/Title: [Life with AI] EP1. Hybrid AI Controller.pdf` | `97deb75cf2633c06d7d8aaf83dbc38b94e6fae7e89ed7f6ff65cd9cdb62f16a3` |

On Tim's explicit request, hash the named export, or the latest dated export if no file is named.
A matching hash means the file is identical. If it differs, compare the manuscript text and visual
directions with the baseline and report which scenes changed. When asked to update the index, revise
the affected entries and record the hash of the reviewed export. Treat the manuscript as episode
source material and the linked plans as the current scene decisions. Update this table when a scene
version, decision, or open item changes.

## Scene library

Every scene idea, tryout or finished scene for Tim's own videos gets an entry here, even if it
never makes it into a video. See [`own-show.md`](own-show.md) for the show's visual and motion
guidelines. After a Mac render, sync the scene folder to the hub. Renders go stale when the rig
changes, so the entry records what was decided as well as where the files live.

| # | Scene | Status | Episode | Files |
|---|---|---|---|---|
| 001 | Locked in → the lioness → dishes → the idea fades | tryout · animatic v2 (wordless, bulb) — **meets Tim's expectation** (quality bar) | not assigned | `output/own-show/scenes/001-lioness-dishes/` · engine scene `assets/toon/scenes/001-lioness-dishes.yaml` |
| 002 | Before: the school run (lioness bursts in → you leave → the bulb fades) | tryout · v4 (3D toy, Tim's face A + flat mouth) · **OK'd by Tim 2026-10-29**; daughter = koala round 3 B, not in this scene (no placement pick yet, not blocking) | not assigned (was EP1 scene 1 until 2026-11-02, replaced by 003) | `output/own-show/scenes/002-before-school-run/` (open `index.html`; wording in `scene.md`) |
| Standalone references | Five selected Toy3D studies | Reusable source adopted on master | Unassigned | [Reference assets](#standalone-references--december-2026) |

## 001 · Locked in → the lioness → dishes → the idea fades

- **Brief (Tim, 2026-09-26):** "I was really lock in on building app with ai agent, but my wife
  (A fierce lioness) break into the room and tell me to do the chores (washing dishes), while I
  am doing that, the light bulb (idea) in my head fade out."
- **Tim's picks:** lioness **A**, a full lioness in an apron (B, a wife with a mane, and C, a
  lioness shadow, were not picked). The idea is a **light bulb** (a campfire was tried and not
  picked). It fades slowly and ends in a snuffed-out smoke wisp. Staging notes were "good";
  timing was left to Claude.
- **Beats (13 s):** 1 locked in (typing, focus glow, bright bulb) · 2 break-in (door swings,
  speed lines, the lioness points, a plates + "!" bubble, anger mark, you shocked, the bulb
  flickers) · 3 dishes (you scrub at the sink, the stack shrinks, the bulb dims) · 4 idea gone
  (close-up, one last flicker, out, smoke, ✗-bulb card).
- **Placeholder narration** (for Tim's voice; never drawn in the animation): "I was locked
  in, building an app with my agent…" / "…then the lioness arrived." / "So I did the
  dishes." / "And the idea? Gone."
- **Bank candidates it created:** lioness A (character); office wall with a door and the
  kitchen (ghosted sets); idea bulb and campfire (props); plates, plate stack, faucet and suds;
  pictogram speech bubble, anger mark, ✗ card, speed lines, focus glow (graphics); standing
  point and washing dishes (poses).
- **Verdict (Tim, 2026-09-26):** "this tryout scene meet my expectation" — use v2 as the
  reference bar for scene quality and the acceptance scene for bank v0.
- **Engine port (Tim, 2026-09-28):** the scene now also lives as the scene file
  `assets/toon/scenes/001-lioness-dishes.yaml` on the toon engine, pixel-matched to v2. Tim:
  "looks good". His one caveat was the constant trembling, so line boil became a setting and
  soft shimmer is the default.
- **Files:** `scene_lioness.py` (throwaway; uses the style-tryouts `r4` rig) · step-3 sheets
  `r5_lioness_options.png`, `r5_bulb_options.png`, `r5_idea_options.png`, `r5_thumbs.png` ·
  v1 animatics with on-screen words `r5_animatic_{bulb,fire}.mp4` · **v2 wordless**
  `animatic_v2_bulb.mp4`.

## 002 · Before: the school run

- **Brief (Tim, 2026-10-16):** EP1 is built as "Before / After" (Tim's pick A). Scene 1, the cold
  open, shows the "before" morning: you're at the desk with the agent working, it's time for the
  school run, you leave, and the idea fades. The real "after" moment is a few minutes with your
  daughter, a quick check from the phone, and the context doesn't fade.
- **How we work on it (Tim, 2026-10-17):** `scene.md` holds the scene in plain words with times.
  It is the source Tim edits directly ("I want to know the wording and give the change directly").
  The scene YAML follows it, and every version gets a line in its Changes log and a clip on
  `index.html`. Option sheets Tim has decided move into the board's collapsed archive (Tim,
  2026-10-19), so the board shows only what is still open.
- **v1 (2026-10-17):** 11 s, 4 shots: push-in on the desk → clock insert → shock close-up → wide,
  you walk out the door, the bulb dies, then the empty desk.
- **v2 (Tim's notes, 2026-10-17):** no clock. In shot 2 **the lioness bursts in and points: "take
  the koala to school"** (her acting from scene 001; a "!" bubble stands in). 12.6 s.
- **v3 (2026-10-19):** v2 with Tim's "dead fish" A eyes as his default face.
- **v4 (2026-10-19):** v3 with v0's flat mouth instead of the smile, and a blink that matches.
- **Tim's OK (2026-10-29):** scene 1's open items are cleared — v4 stands and the "!" bubble stays
  as the stand-in. No daughter placement pick; not blocking.
- **Tim's picks:**
  - **Default face = "dead fish" A eyes + v0's flat mouth** (v0 lid: heavy flat lids, pupils hanging
    under them; no smile), for Tim in every scene. Eyes picked 2026-10-17, the flat mouth 2026-10-19.
    Decal `tim_deadA_flat`, blink `tim_deadA_flat_blink`. Sheet: `options/eyes_options.png`.
  - **Daughter = a koala.** Round 1 (three designs from scratch) was "all not good" and too big.
    **Round 2** is built after the **Sylvanian Families Koala Family babies** (Tim's reference),
    with proportions measured off the product photo, smaller, in sizes S/XS. Sheet:
    `options/koala2_options.png`. Tim (2026-10-19): "another version… a bit more realistic… make it
    feel fluffy". **Round 3** puts GuoGuo's shell fur on her, with bead eyes and a slit blink:
    A = round 2's shape with short fur, B = real-koala markings (white chin, chest and ear tufts, a big
    dark nose), C = B with long fur. All size S. **Tim picked B (2026-10-19), size S.** Sheet:
    `options/koala3_options.png`. With her fur, GuoGuo is no longer the only furry one. She isn't in
    the scene yet: where she comes in is Tim's next pick.
- **Engine gap found:** the door resets to closed at every cut (no carry-over of door state), so
  shot 4 re-opens it with a faint dust puff. This is a candidate for the EM.
- **Throwaway, not frozen:** Tim's stand/walk/glance/sit_rest poses, a body-turn channel, the new
  spots and cameras. They live in a bank copy in the scene folder. The eye decals and the koala
  builder are engine code on the local branch `tryout/ep1-s002` (worktree
  `.worktrees/ep1-s002-tryout`). They go into the real bank through the EM (E11 item 3) once Tim
  picks.
- **Render:** from the worktree, `TOY3D_ASSETS=<scene folder>/toy3d uv run pipeline toon render
  <scene folder>/toy3d/scenes/002-before-school-run.yaml`. Master's engine can't load the bank copy
  any more, because the koala kind exists only on the tryout branch.
- **Files:** `toy3d/scenes/002-before-school-run.yaml` (v1 kept as `.v1.yaml`) ·
  `renders/002_v{1,2,3,4}.mp4` · `scene.md` · `index.html` · `options/`.

## 003 · Steer from anywhere

- **Brief (Tim, 2026-11-02):** the new EP1 cold open. It replaces 002.
  - **Part 1, under "Have you enter the usage of AI that you can keep steering the working progress
    no matter if your are in front of desktop or not? …":** "Claude working on my computer and I'm
    sitting in front of computer (typing keyboard), then I am switching from place to place (stand and
    walk out from my computer, then start a split screen, left screen is keeping exactly same as Claude
    working (spinning banner). At the right screen, in order is 1. me laying on the sofa and focus
    watching on mobile phone, 2. Sitting on the toilet 3. Standing inside the crowded train, and
    grabbing handrails."
  - **Part 2, under "And among the all, the way of communication could be changed, maybe through
    talking …":** "1. Laying down on sofa, eating snack, only to talk with mobile 2. Sitting on the
    toilet but face is very focus on pooping, and squeeze out a short sentence: 'agree, proceed'."
- **First scene under the less-detail rule** (`own-show.md`): you plus one or two key props per place,
  on a plain ground.
- **Timing:** Tim cuts the voice track first; the shots are timed to it.
- **Open picks:** the minimal look, the laptop's "working" icon, new props (phone, sofa, snack, toilet,
  handrail, a minimal crowd), new poses, the split screen, and a ✓ bubble on
  "agree, proceed". These are listed in `scene.md`.
- **GuoGuo (Tim, 2026-11-02):** "let GuoGuo stay at where the screen I belong, it have no actions or
  expression for scene 1". He sits wherever you are (on your side of the split screen) and stays still.
- **Minimal-look sheet v1 (2026-11-02):** the desk shot drawn three ways: A plain colour, B a soft floor
  patch, C faint room outlines (`options/minimal_look_v1.png`). Engine switch `params.minimal` on the
  office set, tryout branch `tryout/ep1-s002`; bank copies per look in `toy3d-look/{A,B,C}/`.
- **EP1 scene 2 outline slide mock (2026-11-02):** A numbers, B icons, C A as a chapter card, plus a motion
  preview of the shrink-to-corner and pop-in (`output/own-show/scenes/ep1-s2-outline/`, source `outline.html`).
- **Tim's picks (2026-11-02):** minimal look **C · faint room outlines**. GuoGuo is "too obvious": make him
  about 5–6% smaller and **hide him under the desk**. At 5.5% smaller his head pokes through the desktop
  and at 12% he fits, so the size is back with Tim (`options/guoguo_under_desk_v1.png`). Engine: the
  character `scale` now applies to GuoGuo (tryout branch).
- **Scene 2 outline (Tim, 2026-11-02):** **A · numbers**. C (the chapter card) is optional and kept for now.
  Tim says all the points quickly in scene 2; the slide probably isn't shown again in later scenes.
- **GuoGuo size (Tim, 2026-11-02): 12% smaller** in scene 003, so he fits fully under the desk.
- **Working-icon sheet v1 (2026-11-02):** A a floating coral asterisk beside the laptop, B a floating loading ring,
  C the asterisk on the screen with the camera behind the empty chair (`options/working_icon_v1.png`,
  bank copies in `toy3d-icon/{A,B,C}/`).
- **Working icon (Tim, 2026-11-02): A**, the coral asterisk, "spins … filled white circle background and 1~2
  smaller white bubble to point linking to the desktop". Built as `toy3d-icon/A2`. C rejected: "not showing the
  screen in animation to show a fake screen" (now a rule in `own-show.md`).
- **Sofa sheet v1 (2026-11-02):** A lying on your side facing the camera, phone at your chest; B slumped deep in
  the sofa, phone under your chin. Lying flat on the back was tried and dropped (head twists, phone edge-on).
  `options/sofa_v1.png`, bank copies in `toy3d-sofa/{A,B}/`. Engine: sofa piece, hidden desk, phone holds
  (flags `phone_<hold>`), tryout branch.
- **Tim (2026-11-02):** GuoGuo stays **under the desk the whole scene** (replaces "wherever you are"). Sofa: **A**
  (lying on your side), but "the posture need some fix, looks weird".
- **Sofa A posture fix v2 (2026-11-02):** body flat on the cushion, head upright on the armrest (neck counter-tilt),
  legs stacked on the seat; no GuoGuo on the sofa. `options/sofa_A_fix_v2.png`, pose `side_v1` in `toy3d-sofa/A`.
- **Sofa A fix v3 (2026-11-02):** Tim: "not the head posture, should be body and legs". Head back to sheet v1's tilt; body
  sunk onto the seat and moved off the back cushion, legs stretched along the sofa (feet away from the camera), head at
  the armrest end. Also shown from a higher camera. `options/sofa_A_fix_v3.png`, poses `side_v7`/`side_v8`.
- **Sofa A v4 (2026-11-02):** Tim: keep the original camera; fix v3's flat stacked legs were still wrong. New shape:
  back propped on the armrest, A1 one knee up / A2 both knees up (legs bend side-on to the camera).
  `options/sofa_A_v4.png`, poses `lounge_knee`/`lounge_knees`, phone hold `lounge`.
- **Sofa decision (Tim, 2026-11-02):** "prefer the original version (first one)" — keep sheet v1 A (side-lying, the
  original pose and camera). Fixes v2–v4 are kept for reference only.
- **Voice cut + new script (Tim, 2026-11-03):** Tim's voice track (`audio/voice_v1.m4a`, 1:09, Whisper word
  timings in `audio/voice_v1.whisper.json`) with a [ ] animation note per line. It replaces the 2-part brief:
  - [Base: Claude working on my computer and I'm sitting in front of computer (typing keyboard)] [1. Show up multiple
    working progress 2. Show up the lighting day and night] → "We're in the age that AI can work in parallel…24/7 for you."
  - [Looks very focus but then quickly get the sleeping eyes and decide to stand and walk out] → "But have you enter the
    AI usage that you can keep steering the working progress even your are not in front of desktop?"
  - [Little robot growing into the buff doge (head swap by the little robot)] → "Because no matter how AI capabilities grow"
  - [Switching from place to place (reuse the stand-and-walk-out, then a split screen, left keeps Claude working
    (spinning banner); right in order: 1. me laying on the sofa focused on the phone, 2. standing inside the crowded
    train grabbing handrails, 3. entering and sitting on the toilet)] → "The condition for a human won't change, we're
    constrained by low focus span…or the time too fragmented…or … we're just a mortal"
  - [Laying down on sofa, eating snack, while scrolling phone, show mouth talking with mobile] → "And among the all, the
    way to communicate also changing, typing is not that convenient"
  - [Sitting on the toilet but face is very focus on pooping, but in the middle, quickly change face expression and
    showing a dialogue "Looks good, proceed" with mouth talking to the phone] → "what we're hoping to achieve… is continuity"
  - Timed rows are in `scene.md` → *Script* (the EP1 board reads them from there). The place-to-place note is split
    4a–4d so sofa / train / toilet each land on their reason (suggested).
- **Tim's answers (2026-11-03):** "Looks good, proceed" is a **text bubble**: "this is a inside joke, so no harm to break our
  rule". Little robot: "you build it, might be our future character". Buff doge: "yes, reference is Swole Doge meme". Tim
  will send a slightly faster voice cut; times get redone from it.
- **Row 1 sheet v1 (2026-11-03):** many tasks A several task bubbles / B one bubble + progress bars / C task bubbles +
  progress rings; day → night L1 light only (blue room, the laptop lights your face) / L2 + a floating sun → moon / L3 +
  the faint window fills with sky. `options/row1_wip_daynight_v1.png`, bank copies in `toy3d-row1/<variant>/`; engine
  keys `minimal.working.more|progress`, `minimal.sky` (tryout branch).
- **Row 1 picks (Tim, 2026-11-03):** "better with C, but asterisk similar to Claude icon … make the third one showing ChatGPT icon
  with its style progress bar". 24/7: "prefer L3 using the window, but also the lighting from window to indicate the time
  flying in hours. And remove the person for this part, showing ai agent keep working on desktop by itself". Built as
  row 1 v2: 1a (0:00–0:10.4, you typing; two Claude sparks + a ChatGPT knot, rings filling) and 1b (0:10.4–0:15.5, empty
  desk; a day cycle through the window with a light patch sliding across the floor). `renders/003_row1_v2.mp4` (voice v1),
  bank copies `toy3d-row1/v2-*`; engine keys `working.logo|spin_rate|more[].logo|ring_*`, `progress.rate`, `minimal.cycle`.
- **Row 1 v3 (Tim, 2026-11-03):** "icon shouldn't be rotating along, and ChatGPT icon need refactor to make it more like one.
  And bubbles need animation (popping to first one, then second then third)"; 1b: "from start first zoom out a bit (meaning
  to see whole room), and the lighting looks weird". Built: logos extruded from the real marks (Wikimedia path data), icons
  still, pop-in at 2.0 / 6.0 / 8.2 s (`working.pop`, `pop_dur`), 1b camera `wide_pull` (min_desk as an orbit, pulled back
  over 1.3 s), window light = soft additive patch + shaft (`cycle.shaft`), calmer room tints. `renders/003_row1_v3.mp4`.
- **Row 2 (Tim, 2026-11-03):** "no need to sitting back, just reuse the row 1 opening" — row 2 opens on the 1a shot.
- **Row 1 OK'd (Tim, 2026-11-03):** "1a and 1b now looks good, just the second bubble could appear little bit earlier" →
  pop 2 at 4.7 s. **Row 2 v1:** focused face → sleepy A (head loll) at 0:19 → hands off, push back → cut to standing → walks
  out of frame on "…desktop". Sleepy-eyes sheet v1: A heavy lids / B nodding off / C the yawn (`options/sleepy_eyes_v1.png`,
  bank `toy3d-row2/`, faces in `faces.js`, branch `tryout/ep1-s003-row2` merged into `tryout/ep1-s002`). Preview
  `renders/003_rows1-2_v4.mp4`.
- **Row 3 v1 (2026-11-03):** little robot sheet v1 — A bean bot (cream, dark visor, coral antenna) / B tin-toy bot (sky-blue
  boxy) / C capsule bot (hovering mint pill); buff doge draft v1 (Swole Doge body, robot A's head, Tim's height). Grow clip:
  cutaway on the plain ground, robot A pops in, swells, a puff hides the swap, the doge lands and flexes on "grows"
  (default staging). Engine `bots.js` + `minimal.bots` (branch `tryout/ep1-s003-row3`, merged). Bank `toy3d-row3/`.
- **Review cut v5:** `renders/003_rows1-3_v5.mp4` (row label + time burned in) and one clip per row in `renders/rows/`.
- **Rows 2–3 OK'd (Tim, 2026-11-03), defaults stand:** sleepy eyes A, robot A, doge draft v1.
- **Row 4 v1 (2026-11-03):** 4a reuses row 2's walk-out, then a split screen (right half slides in, thin divider; left =
  the empty desk with Claude working + GuoGuo, `toy3d-row4/left`). Right: 4b the picked sofa pose (`toy3d-row4/sofa`), 4c the
  train (sheet `options/train_v1.png`: A strap loops + 2 passengers / B + 3 / C a pole; a bar overhead can't be reached, so
  straps), 4d the toilet (sheet `options/toilet_v1.png`: A chunky white front-on / B side + door frame / C pastel toy; built
  for row 6 too). Drafts use A. Engine `train.js`, `toilet.js` (branches merged into `tryout/ep1-s002`). Cut:
  `toy3d-row4/row4_video.mp4`; preview `renders/003_rows1-4_v6.mp4` + clips per row.
- **Row 4 notes (Tim, 2026-11-03):** "4a should be tired eye -> stand out -> walk out; 4b is ok; 4c … camera … side tilt like 45
  degrees, show some people on the left side of seat (could include GuoGuo), those standing gray men … only contour …, the
  phone … like I am reading the phone; 4d should start reading phone once sit down"; "toilet go A (front view)". v2: 4a =
  row 2 clip 4.9–8.8 s (0:31.5–0:35.4), 4c `train_45` camera + bench (`bench_guo`) + outline passengers + `read_phone`
  (`toy3d-row4c/A2`), 4d `toilet_read` with the `read` phone hold (`toy3d-row4d/A2`). Preview `renders/003_rows1-4_v7.mp4`.
- **Row 5 v1 (2026-11-03):** full frame, the sofa closer (`row5` camera); crisps bag (snack sheet `options/snack_v1.png`: A crisps /
  B cookies / C popcorn; `params.snack` in tim.js); scroll + eat, then talks to the phone (`phone_talk` hold; talk faces
  `tim_talk_open/mid`, flapped on Whisper word timings). The chibi arm can't reach his mouth, so bites stop under the chin.
- **Row 6 v1 (2026-11-03):** full frame, toilet A; straining face (sheet `options/poop_face_v1.png`: A squeezed / B stare / C eyes
  shut; `tim_strain_a/b/c`) → snap to `tim_pleased` at 1:04.0, the "Looks good, proceed" bubble (`saybubble.js`, text in
  `minimal.say.text`, per-locale later) + mouth flaps (`tim_talk6_*`), bubble gone by 1:08.45.
- **Whole scene preview v8:** `renders/003_scene1_v8.mp4` (0:00–1:09, row label + time) + a clip per row in `renders/rows/`.
  All tryout branches merged into `tryout/ep1-s002`.
- **Row 4 v3 (Tim, 2026-11-03):** 4c "more like -45 degree … seat is at left side; the contour … change the color and make the line
  more transparent; I should see the phone screen, so phone should tilt away from me"; 4d "phone should be higher (top will
  cover the mouth)". Built: `train_m45` camera, bench on the far wall (left of frame), outlines `#8f9cae` at 45%, phone hold
  `show` + opt-in `params.phone_screen` (soft glow + a small Claude asterisk, no UI), 4d `toilet_read_high` / `read_high`.
  Whole scene `renders/003_scene1_v9.mp4`.
- **Round 3 (Tim, 2026-11-03):** "row 5 try to use C, and … suggest camera angle … to let the image of talking to phone more obvious;
  row 6 … A then B (peeking the phone), then smile and speak, then back to A; 4b just lift one hand to hold the phone; 4c … tilt
  camera a bit more to show character side, and display the train inside contour (just part and extend outward)". Built: 4b pose
  `lie_side_one` + hold `one` (`toy3d-row4/sofa-1hR3`); 4c A4 (Tim −10°, strap left hand, phone right `show_r`, far-wall window
  band / ceiling / door lines fading outward); row 5 C2 (popcorn; hard cut at 3.2 s to camera `talk34`, pose `lie_voice`, hold
  `voice`, `tim_talk_big`, `soundwaves.js` arcs); row 6 A2 (A → B → smile + bubble → A). Whole scene `renders/003_scene1_v10.mp4`.

- **Round 4 (Tim, 2026-11-04):** 4c phone tilt corrected and GuoGuo removed from the left during the train shot;
  4d and 6 lift only the right hand, gripping the phone. Row 5 uses the later close shot throughout; popcorn nearer
  the upper body, right-hand eating, left elbow tucked, phone seen side-on, head and eyes toward it when speaking.
  Preview `renders/003_scene1_v11.mp4`, previous v10 kept. Awaiting Tim's review; dashboard sync completed 2026-11-04 (macOS Keychain SSH authentication).

- **Scene 1 approved (Tim, 2026-11-04):** “Scene 1 looks good.” Train A stands as the default with its later refinements.
- **Scene 2 working cut (Tim, 2026-11-04):** use `Documents/scene-002.mov`, bringing up the already-picked numbered PPT
  when the line enters “Here is what this video gonna talk.” All seven supplied outline points are included and timed
  to the recording. This take is only to settle layout/content/timing; Tim will replace it with a new version.
  Keep the recorded ending for now (Tim confirmed); the planned final “OK, let’s jump right in” is not in this take.
  Working-cut files and timing: `output/own-show/scenes/ep1-s2-outline/scene.md`.

- **Scene 1 revision (Tim, 2026-11-05):** larger Row 1 AI work bubbles to communicate agents working on the desktop;
  Row 5 eyes “no energy,” plus a top overlay for spoken instruction entering the session and the AI responding.
  v12 drafts these changes; Row 6 is unchanged because the message ended at its label. Overlay is drafted in Row 5.
  Current notes, scripts and preview: `output/own-show/scenes/003-steer-from-anywhere/scene.md`.

- **Row 6 clarification (Tim, 2026-11-05):** apply Row 5’s instruction/session/AI-response overlay to Row 6 to show the workflow working. v13 places it below “Looks good, proceed,” with the AI continuing to work as Tim resumes straining.

- **Scene 1 cold open (2026-12-12)** · v14 reuses the desk and walk-away animation. The first worker keeps running through the assistant change and finishes before a new task gets a different worker. The 39-second draft ends at the cut to Tim’s existing introduction. Review the outline after Scene 1. Keep the [earlier plan](https://dashboard.keeppro.io/output/own-show/scenes/003-steer-from-anywhere/scene.md), approved v11, v13, sofa and train material for reuse.

- **Scene 1 v15 (2026-12-12)** · Matching progress links the empty desk to the phone on the train. Both logos change together on the direct connection. Two paths then lead to one cloud task. After it finishes, the line changes shape and color in a wide shot. Each reel shows choices above and below the selection before scrolling. The 43-second animation cuts to a short excerpt of the existing greeting. [v14](https://dashboard.keeppro.io/output/own-show/scenes/003-steer-from-anywhere/renders/connection-v14/index.html) remains available.

- **Scene 1 v16 (2026-12-12)** · A separate revision of [v15](https://dashboard.keeppro.io/output/own-show/scenes/003-steer-from-anywhere/renders/connection-v15/index.html) keeps both backgrounds behind the logo change, cloud and arrows. At 00:26 the devices move into the isolated shot. Both logos stay still as the devices dim, the teal paths retract and a single gold pulse crosses a violet and pink curve. The desktop choices appear after the pulse. The phone reel follows.

## EP1 Scene 3 · Stay connected, keep the thread

- **Brief (Tim, 2026-11-08):** introduce desktop then mobile screen recordings, showing a synced session and instructions sent while away. Explain why check-ins matter under information overload: attention drifts, the original goal becomes hard to recall, and tracking progress keeps continuity.
- **Picked:** option 1, “lose the thread → pick it up again,” using cartoon throughout the later part. Merge the short “That engagement is necessary” introduction with the overload beat.
- **Production references:** S3-01 desktop; S3-02 mobile sync; S3-03 remote instruction; S3-04 desktop focus; S3-05 sofa distraction takeover; S3-06 quick desk return and feeling lost; S3-07 sofa notification restores focus. IDs stay stable when timings are added.
- **Status (2026-11-15):** shrink v7 makes the goal smaller in three smooth steps, one with each distraction pop in S3-05/S3-07. The large Claude message and plain S3-06 lid are preserved; S3-04/S3-06 are unchanged from v6. The 47-second silent cut awaits creative review and recorded narration; device frames A remain pending. Current plan and stable review entry: `output/own-show/scenes/ep1-s3-continuity/scene.md` and `review.html`.
- **Device continuity (Tim, 2026-11-08):** the S3-01 desktop stays visible through S3-03. Frame draft A uses a satin monitor and graphite phone, with transparent recording openings; three layout stills are on the dashboard for review. The desktop keeps its size, shifting left when mobile enters.

## Standalone references · December 2026

Tim selected these five for reuse on 2026-12-11. The short-video gallery is retired.

| Reference | Reusable elements, look, and action |
|---|---|
| [One Stop Below the Ocean](../src/toy3d/web/references/one-stop-below-the-ocean.js) | Train carriage, doors and straps, jellyfish, fish, bubbles, transit token and stop bell. Cool underwater light, rust coat and teal scarf. Tim's strap grip, jellyfish boarding, shared sway, and GuoGuo's stop request. |
| [The Koala’s Chalk Door](../src/toy3d/web/references/koalas-chalk-door.js) | Fluffy koala, terracotta jacket, lilac backpack, scarf and mitten. Chalk and dust, steps, snowy portal and door. The climb, progressive line drawing, knock, door swing, snowball roll, and mitten handoff. |
| [Bean Bot’s Tiny Umbrella](../src/toy3d/web/references/bean-bots-tiny-umbrella.js) | Cream Bean Bot, ochre helmet, snail, small umbrella, post-mounted canopy, rain and ripples. Tabletop close-ups, reach and grip, head tilts, and spreading the shelter. |
| [The Chair Takes a Bow](../src/toy3d/web/references/chair-takes-a-bow.js) | Swivel chair with a hinged seat, sofa, Tim's bow tie and GuoGuo's hat. Stage spotlight, chair push and spin, grounded bow, and audience flipper clap. |
| [The Paper Waterfall](../src/toy3d/web/references/paper-waterfall.js) | Workshop Bean Bot, paper roll, curved ribbon, saucer and cup. Tracking descent, roll push, ride, jump and grounded landing, step-off, saucer transfer, and sip. |

The source modules expose their look, set builders, and timed actions. Use one action clock through camera cuts and review character contact, face clearance, and supported landings in rendered frames.
