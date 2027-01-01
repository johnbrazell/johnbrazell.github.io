# John Brazell — Portfolio

Static portfolio for gameplay development, technical game design, procedural generation, and research.

## Local preview

From the repository root, run:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. No build step or package installation is required.

## Structure

- `index.html`: complete system descriptions and demonstrations, generation timings, tools/telemetry, connected I3D/CoG research, rapid prototypes, and contact.
- `case-studies/`: compatibility pages that send old article links to the matching landing-page section, including evaluation/tools/animation fragments. Text links remain available without JavaScript.
- `assets/css/custom.css`: portfolio layout, typography, responsive styles, and accessibility overrides.
- `assets/js/portfolio.js`: loads the YouTube trailer with muted autoplay and initializes independent muted playback for local clips. Content, navigation, and the trailer's YouTube link also work without JavaScript.
- `assets/media/`: compressed gameplay clips, posters, research figures, and prototype thumbnails. See the media credits in that directory.

Local videos use native controls, posters, and `autoplay muted loop playsinline`, with `preload="metadata"`. They replace the development GIFs, which are retained but not loaded by these pages. Browser autoplay restrictions may require manual play.

The trailer requests muted autoplay with an explicit referrer policy and the actual page origin. Preview over HTTP, not `file://`: YouTube error 153 indicates missing referrer/client identification, which may also be stripped by privacy tools or embedded browsers. Adjacent YouTube and Steam links remain available. The landing page uses `custom.css` directly; the original template styles and assets are retained for attribution/history.

Generation timings are December 31, 2026 medians of three warm same-seed restarts for each length and budget setting (80 or 160 segments, seed 424242, Godot 4.6.3 .NET Debug). Each process builds one full world first. Restarts keep the session, resolved profile and loaded resources, then build a new level. The headline times run from generator entry to world readiness. The restart total includes retiring the previous map. The main figures use the shared 8 ms budget. The comparison turns off only that cooperative deadline. Longest gap is the median of each run's longest interval between engine process updates during generation. Gameplay after loading is outside this measurement. The CoG evaluation is separate.

The public prototype links are [Weight Shift](https://johnbrazell.itch.io/weight-shift), Unreal AI Demo, MinoTower Defense, and Godot AI Demo. Resume source files, paper manuscripts, raw logs, and private planning notes are maintained outside this public repository.

The overview pairs the December 16, 2026 Steam release with the original reveal trailer `tTmVbIdu48Q` and press-kit art. The semester section includes the agent training framework at `#agent-training`, a browser adaptation of the Godot quadratic example at `#gradient-descent`, and team classification results at `#classification`. The interface captures are separate from the experiments reported in the revised IDAI 610 poster. The lab illustration at `#erosion` is from the course presentation. The research section links both papers by DOI and retains the CoG slides.

The visual foundation is [Forty by HTML5 UP](https://html5up.net/forty), licensed under [CC BY 3.0](https://html5up.net/license). Template attribution is retained in the pages and original assets. Game artwork, research figures, and prototype media have their own authorship; see the media credits.
