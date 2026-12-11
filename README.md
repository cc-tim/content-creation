# content-creation — YouTube Content Porting Pipeline

"Porting" means: find what's trending in English → cross-check if a target locale market has a gap → create an original, restructured video for that market using the source as reference material. This is NOT translation/dubbing — it's 搬運: independent research and rebuild as original content.

**Target locales:** zh-TW → Japanese → Spanish (Latin American). Start with zh-TW.

## Setup

```bash
uv sync                                    # Install all dependencies
uv run pipeline --help                     # Show CLI help

# One-time plugin activation (per machine)
/plugin marketplace add /home/tim-huang/content-creation
/plugin install content-creation@content-creation-local
# Restart Claude Code session after installing
```

## LLM Backend

Every pipeline LLM call runs through `pipeline.llm.complete`, which by default drives headless
`claude -p` on Tim's Claude subscription — no Anthropic API key needed. Run `claude login` once
per machine (Mac + hub) so the CLI has a subscription session. There is no silent fallback
between backends; set `PIPELINE_LLM_BACKEND=api` explicitly to use the Anthropic SDK instead.

| Env var | Default | Meaning |
|---------|---------|---------|
| `PIPELINE_LLM_BACKEND` | `cli` | `cli` (claude -p, subscription) or `api` (Anthropic SDK, opt-in) |
| `PIPELINE_LLM_MODEL_CREATIVE` | `claude-opus-5-5` | Model for creative-tier calls (analyze, scriptwrite, direct, beats) |
| `PIPELINE_LLM_MODEL_CHECK` | `claude-haiku-4-5-20251001` | Model for check-tier calls (proofread, visual QC, image alignment, storyteller, MLA rewrite, style anchor) |
| `PIPELINE_CLAUDE_BIN` | unset (auto-resolve) | Explicit path to the `claude` binary; falls back to `PATH`, then `~/.local/bin/claude` |
| `PIPELINE_LLM_TIMEOUT_SEC` | `600` | Per-call subprocess timeout, in seconds (check tier) |
| `PIPELINE_LLM_TIMEOUT_CREATIVE_SEC` | `1200` | Per-call subprocess timeout, in seconds (creative tier — longer generations) |
| `PIPELINE_LLM_MAX_CONCURRENCY` | `4` | Maximum concurrent `claude -p` processes |

## The Porting Workflow

```
Phase 1: DISCOVER (automated)
  YouTube Data API + pytrends → find trending EN videos
  Cross-check target locale → calculate opportunity ratio
  (EN views / target-lang views > 10:1 = high opportunity)
  Score: visual intensity, narrative completeness, cultural portability
  Output: ranked candidate list

Phase 2: EVALUATE (human, ~10 min)
  Human picks which stories to port from candidate list
  Considers: cultural fit, ethical concerns, competitive timing

Phase 3: ACQUIRE (automated)
  yt-dlp → download source video
  youtube-transcript-api → extract transcript
  faster-whisper (fallback) → transcribe if no subs available
  Collect additional reference material (news articles, court docs)

Phase 4: RESTRUCTURE (AI + human review)
  Claude API → analyze transcript, extract story structure
  Claude API → build knowledge graph (who, what, when, where, why, conflicts)
  Claude API → write NEW script for target locale
    - NOT literal translation — cultural adaptation
    - Add context target audience needs (explain US legal system, geography, etc.)
    - Restructure for engagement (hook → context → rising action → climax → aftermath)
  Human reviews and edits the adapted script

Phase 5: PRODUCE (automated)
  edge-tts / Google Cloud TTS → generate narration audio
  FFmpeg → compose video (source clips as reference + new narration + subtitles + overlays)
  Original content must be 50-70%+ of final video

Phase 6: PUBLISH (semi-automated)
  Claude API → generate localized title, description, tags
  Human reviews final video before upload
  YouTube Data API → upload with optimized metadata
```

## Architecture

### Three Subsystems

**Discovery Engine** (`src/discovery/`) — finds and scores porting candidates
- Monitors trending EN channels via YouTube Data API v3 + pytrends
- Cross-references target-locale YouTube to find gaps
- Scores candidates and presents ranked list to human
- Runs on a schedule (daily or on-demand)

**Production Pipeline** (`src/pipeline/`) — produces the ported video
- Linear stage pipeline: each stage implements `PipelineStage.run(ctx) -> ctx`
- `PipelineContext` dataclass carries mutable state between stages
- Serializable context enables resuming from last successful stage
- Human checkpoints at: story selection, script review, final video review

**Observability** (`src/observe/`) — learns what works
- Polls YouTube Analytics API daily for channel metrics
- Maintains content knowledge graph (tags per video)
- Correlates tags × metrics to find what elements drive views
- Feeds insights back into discovery scoring and scriptwriting prompts

### Directory Structure

```
src/
  discovery/             # Trend monitoring + gap analysis
    monitor.py           # YouTube API channel/video tracking
    trends.py            # pytrends integration
    gap.py               # Cross-locale gap checking
    scorer.py            # Opportunity scoring
    presenter.py         # CLI ranked list display, human selection
    config.py            # Discovery-specific config
  pipeline/              # Video production pipeline
    cli.py               # Typer CLI entry point
    cli_metadata.py      # `pipeline metadata` sub-app
    config.py            # pydantic-settings
    models.py            # Shared Pydantic models
    orchestrator.py      # Chains stages, handles state/resume
    stages/
      base.py            # PipelineStage ABC + PipelineContext
      acquire.py         # yt-dlp download + transcript extraction
      analyze.py         # Claude API story structure + knowledge graph
      direct.py          # Agent-driven storyboard + metadata.json
      tts.py             # TTS generation (edge-tts, Google Cloud, OpenAI)
      compose.py         # FFmpeg video composition
    publish/             # YouTube upload subpackage
      auth.py            # OAuth flow + token mgmt
      channels.py        # TOML config loader; (niche,locale) → profile
      client.py          # YouTubeClient wrapper
      cli.py             # `pipeline publish` sub-app
      metadata.py        # Metadata Pydantic model
      stage.py           # PublishStage: idempotent 3-phase upload (A/B/C)
    notify/
      telegram.py        # Failure notifier via Telegram Bot API
    utils/
      ffmpeg.py          # FFmpeg command wrappers
      srt.py             # SRT/VTT parsing
  observe/               # Observability & feedback loop
    collector.py         # YouTube Analytics API polling
    correlator.py        # Tag × metrics queries
    dashboard.py         # CLI rich-table channel health
    reporter.py          # Periodic summary reports
    suggest.py           # Claude Haiku → next-video suggestions
tests/
  unit/                  # Mock external APIs
  integration/           # Tests requiring FFmpeg binary
  fixtures/              # Sample .srt files, short audio clips
configs/                 # TOML presets per locale/workflow
scripts/                 # One-off helpers
output/                  # Default output dir (gitignored)
docs/superpowers/specs/  # Design specs
```

### Key Design Decisions

- **Discovery and Production are separate subsystems** — discovery runs continuously to build a candidate queue; production is triggered per-video
- **"scriptwrite" not "translate"** — the script adaptation stage writes a NEW script inspired by the source, not a translation
- **Human-in-the-loop at 3 gates**: story selection, script review, final video review
- **PipelineContext serialization** enables resume from any stage after failure or human review pause
- **TTS abstraction** — swap between edge-tts (free), Google Cloud TTS, or OpenAI TTS via config
- **Publish is always explicit** — `PublishStage` is never in the orchestrator auto-chain
- **Idempotent upload** — `PipelineContext` tracks `youtube_video_id`, `thumbnail_uploaded`, `disclosure_set`

## Tech Stack

| Component | Tool | Why |
|-----------|------|-----|
| Package manager | **uv** | Fast, PEP 621 native, built-in Python version mgmt |
| CLI | **Typer** | Type-hint-driven, subcommands per stage |
| Config | **pydantic-settings** | Layered config with validation |
| YouTube download | **yt-dlp** | Handles subtitles, audio extraction natively |
| Transcript extraction | **youtube-transcript-api** | Free, no API key, any public video |
| Transcription fallback | **faster-whisper** | 4x faster than openai-whisper |
| Story analysis + scriptwriting | **Claude (Opus) via claude -p on the subscription** | Best reasoning for narrative restructuring; runs on subscription quota |
| TTS (primary/free) | **edge-tts** | Free, covers zh-TW/ja/es |
| TTS (local fallback) | **Kokoro v1.1-zh** via **sherpa-onnx** | Free, offline, Apache-2.0; zh-TW auto-fallback when edge-tts is down |
| TTS (premium) | **Google Cloud TTS Neural2** | 1M chars/month free tier |
| Video composition | **FFmpeg** via ffmpeg-python | Industry standard |
| Trend monitoring | **YouTube Data API v3** + **pytrends** | Free tiers sufficient |
| YouTube upload | **google-api-python-client** + **google-auth-oauthlib** | YouTube Data API v3 resumable upload |
| Subtitle parsing | **pysrt** | Simple SRT read/write |
| Failure notifications | **httpx** → Telegram Bot API | Lightweight, no extra dep |
| Logging | **structlog** | Structured JSON per stage |
| Linting/formatting | **Ruff** | Replaces black + isort + flake8 |
| Testing | **pytest** | Markers: `slow`, `integration`, `network` |

## Skills (project plugin)

This project ships skills at `skills/<name>/SKILL.md`, read by Claude Code via `.claude-plugin/` manifest as `content-creation:<skill>`.

Deprecated flat-form skills at `.claude/skills/*.md` are not loaded by either system.

## Commands

### Discovery
```bash
uv run pipeline discover --region US --target-locale zh-TW  # Find porting candidates
uv run pipeline discover --trending --days 7                # Trending last 7 days
```

### Production Pipeline
```bash
uv run pipeline produce <video-url> --locale zh-TW
uv run pipeline produce <video-url> --locale zh-TW --niche parenting
uv run pipeline produce <video-url> --locale zh-TW --niche none       # skip metadata gen
uv run pipeline acquire <video-url>                                    # Download + extract only
```

### Multi-Language Audio (MLA)
```bash
uv run pipeline produce <url> --locale zh-TW --mla --secondary-locale en
uv run pipeline produce <url> --locale zh-TW --mla --allow-mla-drift 15  # raise drift gate to ±15s
uv run pipeline produce <url> --locale zh-TW --mla --allow-mla-drift inf  # effectively disable gate
uv run pipeline mla rebalance --project-id <ID> --apply                  # retarget EN to match zh-TW
```

The MLA drift gate is adaptive: tolerance is `max(2s, 1.5% × primary total)` (7-min video → ±6.3s, 12-min → ±10.8s). `--allow-mla-drift <seconds>` overrides the default for one-off renders; `--allow-mla-drift inf` disables the gate entirely. When the gate fails, prefer `pipeline mla rebalance --apply` over disabling — it rewrites only the offending EN narration to match observed speech rate, no full re-render needed.

### Storyboard Editing
```bash
uv run pipeline storyboard show                              # list all scenes
uv run pipeline storyboard show --scene scene_003            # one scene's full text
uv run pipeline storyboard recordings --voice tim-zhtw       # recording status per scene
uv run pipeline storyboard set scene_003 narration="新文字"  # edit a safe field
```

Natural-language triggers:
```
"show me scene X's narration"       → storyboard show --scene X
"which scenes still need recording" → storyboard recordings
"fix scene X's text to Y"           → storyboard set X narration="Y"
"change scene X's pause to Ns"      → storyboard set X pause_after_sec=N
```

### Compose Iteration

Variant-focus workflow:
- Phase 1: initial produce → all 4 variants built (preferred_variant=null)
- Phase 2: pick winner with `set-variant`; rescene/reburn now only build that variant
- Phase 3: edit loop — rescene + reburn operate on locked variant only

```bash
uv run pipeline compose set-variant --project-id <ID> --variant subtitles_no_overlay
uv run pipeline compose rescene --project-id <ID> --scene s9 [--scene s12]
uv run pipeline compose transitions --project-id <ID>    # rebuild transition clips + concat/finals only
uv run pipeline compose frame --project-id <ID>          # rewrap cached scene visuals in current frame_style
uv run pipeline compose reburn --project-id <ID>
uv run pipeline compose music --project-id <ID> [--dry-run]   # mood music bed under narration (per-scene music_mood)
```

Safety: `compose rescene` errors if `--scene` covers more than half the storyboard. Use `compose reburn` for wide rebuilds. Pass `--force` to override.

Music: `compose music` lays a sidechain-ducked mood bed (per-scene `music_mood` + `theme.music_default_mood`) under the narration and re-muxes it onto the final video(s) — no scene re-render. It's the last audio-finishing pass, so **re-run it after any `reburn`**. Beds live in `assets/music/<mood>/` (see that dir's README). `--dry-run` prints the cue plan.

Final artifact durability: compose writes `raw.mp4` and `final_*.mp4` through sibling temp files, atomically replaces the prior playable file only after FFmpeg succeeds, and validates final videos with `ffprobe`. Publish outro concat uses the same atomic helper for `final_with_outro.mp4`.

Transition asset workflow: seam transitions in `storyboard.json` can now declare `renderer_mode` plus optional stock metadata such as `asset_path`, `asset_source`, and `asset_license`. Use `renderer_mode=generated` for built-in transitions, `licensed_clip` for full-frame licensed stock clips, and `overlay` for alpha/green-screen overlay assets that sit on top of a generated base transition.

Overlay vs. no_overlay: overlay text (`type: text_top`, `text_emphasis`) appears ONLY in overlay variants (plain, subtitles). Use `visual_text` in storyboard for visibility in `subtitles_no_overlay`.

Natural-language triggers:
```
"s9 overlay is unclear / wrong"          → edit storyboard.json, then compose rescene --project-id X --scene s9
"fix wording in scene X"                 → storyboard set + compose rescene --project-id X --scene X
"subtitles too small / wrong color"      → edit theme in storyboard.json, then compose reburn --project-id X
"lock this variant / I've decided"       → pipeline compose set-variant --project-id X --variant <name>
"what variant is locked?"                → check context.json preferred_variant field
"unlock variant / build all 4 again"     → edit context.json preferred_variant to null
"re-render just the compose step"        → produce --project-id X --url <url> --start-from compose
```

### Proofreading
```bash
uv run pipeline proofread run --project-id <ID>              # show issues (Claude Haiku)
uv run pipeline proofread run --project-id <ID> --apply      # show + apply all fixes
```

### Visual Review
```bash
uv run pipeline visual-review extract-frames --project-id <ID>
```

### Render readiness
```bash
uv run pipeline doctor [--out tmp/doctor]   # fonts (Noto CJK TC), fontconfig, ffmpeg drawtext/libass, CJK glyph probes, toon (cairo), toy3d (browser + GPU); exit 0 = ready
```
Natural-language triggers: "review the rendered video", "check for visual issues", "look at the rendered scenes", "judge the scene image"

### Toon (own-show animation)
Tim's 2.5D hand-drawn doodle animation for his own hosted videos lives in `src/toon`.
- **Bank:** Tim's picks, stored as YAML in `assets/toon/bank/`.
- **Scenes:** `assets/toon/scenes/`.
- **Wordless:** scenes use icons and pictograms only. Words live in narration and subtitles.

Guideline: `docs/own-show.md` · spec: `docs/superpowers/specs/2026-09-27-toon-bank-v0-design.md`.
```bash
uv run pipeline toon validate 001-lioness-dishes              # schema, every name resolves, wordless
uv run pipeline toon validate <scene> --narration "…" [--duration 13.44]  # + sentence table, resolved shot starts, WARN lines
uv run pipeline toon render 001-lioness-dishes [--stills 1.5,4.7] [--width 1280 --height 720] [--out DIR]
uv run pipeline toon sheet tim [--out DIR]                     # character model sheet PNG
```

| Topic | Rule |
|---|---|
| Storyboard | `"visual": {"type": "toon", "scene": "<id>"}` (may add `"boil"`), or an inline scene. Subtitles stay on. |
| Engine | A scene's optional `engine:` picks its engine: `toon2d` (default, the 2.5D cairo engine) or `toy3d` (E11, the locked 3D toy look, below). A field the engine doesn't render fails at load, naming the engine. There is no fallback between engines. |
| Re-render | compose's scene cache is file-existence based: after editing a scene file, the bank or `src/toon`, run `uv run pipeline compose rescene --project-id <ID> --scene sN`. The toon clip cache itself re-renders on engine, bank or scene changes. |
| Duration | The scene lasts as long as its narration. Longer narration holds the last shot. Shorter narration warns, then cuts the scene. |
| Timing | Shots and beats take `at: {sentence: n, plus: s}` (a storyboard scene, or `toon validate --narration`), so cuts follow a re-recorded narration. Shots left in seconds warn when the narration is more than 0.5 s off the scene's `duration`. |
| Line boil | Bank default is `soft` (`style.yaml` → `boil`). A scene may set `boil: full \| soft \| still`. |
| Aspect | 16:9 only in v0. A toon scene on a 9:16 storyboard fails validation. |
| Needs | libcairo (macOS: `brew install cairo`; hub: `libcairo2`). `pipeline doctor` checks it. |
| Goldens | Canonical on the hub: `UPDATE_GOLDENS=1 uv run pytest tests/unit/toon/test_goldens.py` there only. |

#### toy3d (the locked 3D toy look, E11)
The scene language is the same `toon` scene, with `engine: toy3d`. Python resolves each frame's acting (`src/toy3d/acting.py`). A headless browser draws it with three.js (`src/toy3d/web/`), and the frames stream to ffmpeg. Spec: `docs/superpowers/specs/2026-10-13-toy3d-engine-v0-design.md`.
- **Bank:** `assets/toy3d/bank/`. It holds GuoGuo v7 (frozen), Tim (hair H3), the lioness, the office set, the cameras, the idea bulb and the bubble, and the look (`style.yaml`, palettes, params).
- **Scenes:** `assets/toy3d/scenes/` (`001-beat2-break-in`). A scene id resolves in whichever library holds it.
- **Own Show references:** [the five selected studies](docs/own-show-scenes.md#standalone-references--december-2026) live in `src/toy3d/web/references/`. Each module exports `look`, `buildSet`, and `buildMotion` for scene authoring. The [reference catalog](src/toy3d/web/references/index.js) exposes the shared stage and kit.

```bash
uv run playwright install chromium                         # once per machine: the pinned Chrome for Testing build
uv run pipeline toon validate 001-beat2-break-in           # loads against the toy3d bank (the file's engine)
uv run pipeline toon render 001-beat2-break-in [--stills 2.4,4.0] [--width 1280 --height 720] [--out DIR]
```

Sample the references with the pinned Toy3D browser:

```bash
uv run python -m toy3d.reference
uv run python -m toy3d.reference chair-takes-a-bow --time 11.7 --out tmp/chair-bow.png
```

| Topic | Rule |
|---|---|
| Needs | The pinned browser (playwright 1.62.0 → Chrome for Testing 151.0.7922.34) on a GPU backend: macOS Metal, Linux OpenGL ES (`--use-angle=gl-egl`). Software and Vulkan renderers are refused. `pipeline doctor` checks the build, the backend and one non-blank frame. |
| Cache | A clip re-renders when the scene, the bank, the engine (JS or Python), the browser build, the GPU renderer, the size or the fps changes. The renderer string comes from `~/.cache/content-creation/toy3d/renderer.json` (override the dir with `TOY3D_CACHE_DIR`), so a cache hit launches no browser. |
| Look | Every colour and look value is bank data. The page refuses a missing key, an unread key or a non-colour palette value. |
| Parity / goldens | `tests/fixtures/toy3d/tryout_ref/` holds the frozen r7 snapshot's own renders (Mac Metal; the engine matches them pixel for pixel). `tests/fixtures/toy3d/goldens/` holds hub-canonical Layer C goldens, compared on both machines. Both are integration tests (`--integration`). |

### Dashboard (always-on)

The dashboard runs as a systemd user service and is permanently accessible at **https://dashboard.keeppro.io** (Google auth required — `t8522192@gmail.com`).

```bash
# Status / manage
systemctl --user status content-dashboard          # check dashboard
systemctl --user status cloudflared-named-tunnel   # check tunnel
dashrs                                             # manual restart shortcut

# Local access (no auth)
curl http://localhost:8765/api/projects

# Logs
tail -f /tmp/dashboard-8765.log
journalctl --user -u content-dashboard -f
journalctl --user -u cloudflared-named-tunnel -f
```

**Auto-restart on AI sessions:** `scripts/restart-dashboard-if-changed.sh` is wired to the Claude Code and Codex `Stop` hooks. When a session ends with changes in `src/pipeline/`, the dashboard restarts automatically. If a dashboard-launched compose action is running, the hook records a pending restart and exits; the dashboard performs the restart after the compose action finishes so an in-progress MP4 is not interrupted mid-write.

**Static asset freshness:** Dashboard HTML and `/static/*.js` responses are served with `Cache-Control: no-store`, and HTML injects an mtime `?v=` token into JS URLs. Browser refresh should pick up frontend edits without restarting Cloudflare or manually clearing cache.

**Playable video gate:** The dashboard only advertises final video variants that pass a short `ffprobe` duration check. A corrupt or interrupted `final_*.mp4` is treated as not rendered instead of being shown in the player.

**Service files:** `infra/systemd/user/` — copy to `~/.config/systemd/user/` and run `systemctl --user daemon-reload` to redeploy on a new machine.

**Cloudflare tunnel:** Named tunnel `content-dashboard` → `dashboard.keeppro.io`. Config at `~/.cloudflared/config.yml`. Cloudflare Access restricts access to `t8522192@gmail.com`.

Natural-language triggers: "show me the dashboard", "check video status", "what projects are rendered?", "is the dashboard running?"

### Publish and Metadata
```bash
uv run pipeline publish <project-id>                               # auto-routes via niche+locale
uv run pipeline publish <project-id> --profile ideal-parents-tw    # explicit channel
uv run pipeline publish <project-id> --schedule 2026-04-25T19:00:00+08:00
uv run pipeline publish <project-id> --dry-run                     # preflight only
uv run pipeline publish <project-id> --allow-fallback-voice        # publish despite a TTS fallback voice

uv run pipeline publish auth --profile ideal-parents-tw
uv run pipeline publish accounts list
uv run pipeline publish accounts show ideal-parents-tw

uv run pipeline publish status <project-id>
uv run pipeline publish status <project-id> --remote               # live state from YouTube

uv run pipeline metadata show --work-dir <project-dir>
uv run pipeline metadata set title="新標題" --work-dir <project-dir>
uv run pipeline metadata regenerate --work-dir <project-dir>
```

### Outro
```bash
uv run pipeline outro build --profile ideal-parents-tw
uv run pipeline outro build --profile ideal-parents-tw --force
uv run pipeline outro build --profile ideal-parents-tw --music /path/to/file.mp3 --force
uv run pipeline outro build --profile ideal-parents-tw --aspect-ratio 9:16
uv run pipeline outro status
```

Channel outro assets: `configs/channels/<profile>/` — `profile.png`, `outro_music.mp3`, `outro.mp4`

### Testing & Lint
```bash
uv run pytest
uv run pytest tests/unit/
uv run pytest -m "not slow and not network"
uv run pytest -k "test_story_structure"
uv run ruff check src/ tests/
uv run ruff format src/ tests/
uv run mypy src/
```

## Channel Config + Niche Routing

Channel profiles: `configs/youtube_channels.toml` (committed, no secrets). Token files: `~/.config/content-creation/youtube/<profile>.json` (mode 0600, gitignored).

```toml
[profiles.ideal-parents-tw]
niche      = "parenting"
locale     = "zh-TW"
channel_id = "UC..."          # fill in after first auth
voice_guide = "..."            # shapes Claude's metadata generation
default_tags = ["育兒", "親子"]
category_id  = 27

[routing]
"parenting/zh-TW" = "ideal-parents-tw"
```

**Niche auto-detection**: `produce --locale zh-TW` → looks up routing → if exactly one niche for that locale, uses it automatically; errors if ambiguous; warns if no config. Override with `--niche parenting` or opt-out with `--niche none`.

**Metadata generation**: `DirectStage` emits `metadata.json` (title, description, tags, disclosure) using Claude + channel's `voice_guide`. Skipped when niche is `none` or config missing.

**Three-phase upload (A → B → C)**:
- Phase A: `videos.insert` (resumable, returns `youtube_video_id`)
- Phase B: `thumbnails.set` (requires `thumbnail.png` ≤ 2MB)
- Phase C: `videos.update` with `containsSyntheticMedia` disclosure

Each phase persisted to `context.json` — partial failure resumes cleanly.

**One-time OAuth**:
```bash
uv run pipeline publish auth --profile ideal-parents-tw
# Opens browser → Google consent → writes token file
```

## Review Gate Flow

```
produce (phase 1: acquire → analyze → direct)
  ↓
HUMAN REVIEW GATE
  • Shows storyboard / knowledge / script paths
  • Auto-runs proofread (Claude Haiku) — lists text issues
  • If issues: "uv run pipeline proofread run --project-id X --apply"
  ↓ (user edits storyboard if needed, then resumes)
produce --start-from tts  (phase 2: tts → compose)
```

With `--skip-review`, proofread fixes are applied automatically before TTS.

## Workflow Reference Diagram

**File:** `docs/workflows.html` — open with `xdg-open docs/workflows.html`.

Update rules: after completing any implementation, ask before editing. Changes that warrant asking: new component, status change, new skill integration, new stage, new commands. Bug fixes, config tweaks, and refactors do NOT need a diagram update.

### How to update `docs/workflows.html`

**Component Status table** — add/modify `<tr>` in `<tbody>` under `<h2>Component Status</h2>`:
```html
<tr>
  <td><span class="stage s-tts">TTS</span></td>
  <td>Component display name</td>
  <td><code>tool/path or API name</code></td>
  <td>$cost or free</td>
  <td><span class="badge b-stable">stable</span></td>
  <td>One-line description</td>
</tr>
```
Stage classes: `s-acquire` `s-analyze` `s-direct` `s-tts` `s-compose` `s-publish` `s-external` `s-monitor`
Badge classes: `b-stable` `b-new` `b-wip` `b-planned`

**Stage Flow diagram** — edit Mermaid block inside `<pre class="mermaid">`.

**Meta line** — update `Last updated:` date in `<div class="meta">`.

Natural-language triggers:
```
"open the workflow diagram"     → xdg-open docs/workflows.html
"update the workflow diagram"   → edit docs/workflows.html (confirm first)
"mark X as stable"              → update badge in status table
"add Y component"               → add row + node
```

## Budget Allocation ($50/month)

| Service | Monthly budget | What it covers |
|---------|---------------|----------------|
| Claude (Opus creative / Haiku checks) via claude -p | $0 marginal | Tim's Claude subscription quota |
| Edge-TTS | $0 | Unlimited narration (primary) |
| Kokoro (local) | $0 | Offline zh-TW fallback narration |
| Google Cloud TTS Neural2 | $0 | 1M chars/month free tier (premium voice) |
| OpenAI Whisper API | ~$3 | ~500 min transcription (fallback) |
| OpenAI TTS | ~$5 | ~333K chars for special narration |
| YouTube Data API | $0 | 10K quota units/day |
| pytrends | $0 | Free Google Trends access |
| **Buffer** | ~$42 | Scaling headroom |

## Content Strategy

### Opportunity Detection Formula
```
Opportunity Score = (EN_views / target_locale_views) * portability_score
```
portability_score: visual intensity (bodycam/dashcam > talking head), self-contained narrative (clear arc > ongoing saga), universal emotions (justice/survival > local politics).

### Target Niches
- **zh-TW**: US bodycam, court/legal drama, scam exposes (few competitors, strong demand)
- **Japanese**: True crime deep dives, disaster/survival (cultural fascination, few creators)
- **Spanish (LatAm)**: Suspense narratives (huge audience, more competition — need quality edge)

### Video Structure
Hook (0-30s) → Context (30s-2min) → Rising Action (2-6min) → Climax (6-8min) → Aftermath + Resolution (8-10min) → Analysis (10-12min). Target: 12-18 minutes.

### Timing
Trending content must be ported within 48-72 hours of the EN original going viral.

## TTS Voices

The voice registry (`voices/registry.json`) selects the voice. Each locale's default is its `*-default-f` entry. Pick another voice per run with `--voice <id>`, and list voices with `uv run pipeline voice list`. `uv run pipeline voice test <id> --text "..."` renders a sample.

| Engine | Voices | Cost | Notes |
|--------|--------|------|-------|
| `edge` | Microsoft Edge neural voices (table below) | $0 | Primary. Unofficial Edge endpoint. |
| `kokoro` | Kokoro v1.1-zh speakers, picked by `params.sid` (3 = zf_001, 59 = zm_010) | $0 | Local, offline, CPU-only. Mainland Mandarin accent. Needs the one-time model download below. |
| `fish_audio` | Cloned voice (`params.reference_id`) | paid | Fish Audio API |
| `prerecorded` | Scene recordings | $0 | See Prerecorded Voice Workflow |

| Locale | Edge female | Edge male | Fallback (`kokoro`) |
|--------|-------------|-----------|---------------------|
| zh-TW | `zh-TW-HsiaoChenNeural` (default), `zh-TW-HsiaoYuNeural` | `zh-TW-YunJheNeural` | `zh-TW-kokoro-f`, `zh-TW-kokoro-m` |
| ja-JP | `ja-JP-NanamiNeural` | `ja-JP-KeitaNeural` | none |
| es-MX | `es-MX-DaliaNeural` | `es-MX-JorgeNeural` | none |

**Auto-fallback:** a registry voice can name `params.fallback_voice_id`; the three zh-TW edge voices name a Kokoro voice. The fallback engages only when edge is classified unavailable: a 401/403/404/410, or a 429/5xx/connection failure that outlasts 5 retries (1–16 s). Config bugs (including an unreachable `HTTPS_PROXY`) and text-specific errors still fail. The decision covers the whole TTS run (all scenes, per-scene voices and prerecorded misses alike):

| Situation | Result |
|-----------|--------|
| Edge is unavailable before any edge voice has produced audio this run | Every voice with a fallback switches to it for the rest of the run. `tts.fallback.engaged` is logged at error level, `tts.complete` becomes a warning naming the fallback, and `ctx.tts_fallback_voices` records it. |
| Edge becomes unavailable after some scenes already used it | TTS stops with an error, so one narration never mixes two voices |
| `pipeline voice test`, `compose voice-variant`, MLA selective resynth | No fallback, ever: you get the requested voice or an error |
| Any pass of the run fails (e.g. an MLA secondary voice with no fallback during the outage) | Nothing in `audio/` is replaced: both passes synthesize into a staging dir and are committed together |
| Publishing a project whose `audio/tts_fallback.json` records a fallback | Preflight refuses. Re-run TTS when edge is back, or listen and pass `--allow-fallback-voice`. The marker is the only record publish trusts. TTS writes it before committing fallback audio and removes it after committing clean audio, and `compose promote-voice` carries or clears it with the audio. `ctx.tts_fallback_voices` is informational only |

Kokoro reads Traditional text through OpenCC `tw2s` (character variants only; its word lexicon is Simplified), is loudness-matched to edge (−19 LUFS), and logs `tts.kokoro.unvoiced_chars` for characters it would drop or misread (emoji, rare CJK). Reword those lines.

**One-time setup per machine (Kokoro):** `./scripts/install_kokoro_tts.sh` downloads about 350 MB into `~/.cache/content-creation/tts/kokoro-multi-lang-v1_1`, checks its sha256, and sets an interrupted earlier install aside.

| Config (env) | Default | Purpose |
|--------------|---------|---------|
| `PIPELINE_TTS_AUTO_FALLBACK` | `true` | Set `false` to fail instead of switching to the fallback voice |
| `PIPELINE_TTS_KOKORO_MODEL_DIR` | `~/.cache/content-creation/tts/kokoro-multi-lang-v1_1` | Kokoro model bundle location |

**Troubleshooting edge-tts:**

| Symptom | Meaning |
|---------|---------|
| `403` from `speech.platform.bing.com` | Legacy host, retired by Microsoft in Oct 2026. `EdgeEngine` routes synthesis through `api.msedgeservices.com` until an edge-tts release does it upstream (rany2/edge-tts#491). |
| `tts.edge.retry` warnings (429, 5xx, connection errors) | The new endpoint throttles bursts. The engine retries up to 5 times (1–16 s). |
| `403` from `api.msedgeservices.com` | The new endpoint now refuses too. zh-TW falls back to Kokoro automatically. For other locales, check upstream edge-tts. |

## Prerecorded Voice Workflow

Drop scene recordings into `voices/prerecorded/<voice_id>/<scene_id>.wav`. The pipeline's `PrerecordedEngine` picks them up and falls back to its `fallback_voice_id` (default: the locale's default voice) for missing scenes. See `scripts/record_voice.md`.

## CJK Subtitle Rendering

```bash
sudo apt install fonts-noto-cjk
ffmpeg -i input.mp4 -vf "subtitles=subs.srt:force_style='FontName=Noto Sans CJK TC,FontSize=24'" output.mp4
```
