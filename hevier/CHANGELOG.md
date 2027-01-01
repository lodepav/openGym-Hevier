# Go Hevier releases

Written by hevier/tools/release-notes.mjs at each release (D52).

## 3.7.3 · 2027-01-01

Based on openGym 1.4.5.

### Fixes and changes

- bump js-yaml, ws, glob, minimatch and axios for release gate CVEs
- keep strap heart rate and finish fields in auto-backup
- keep ExerciseDetails and Statistics tests passing in a new year
- vite, semver, hono and domutils bumps for the weekly gate's CVEs, docs caught up with release-1.4.8
- upstream's StreakCalendar test on a fixed clock, passing on any day (S76)
- five upstream 1.4.7 fixes cherry-picked, 1.4.7 not merged (D151)

## 3.7.2 · 2026-12-11

Based on openGym 1.4.5.

### Fixes and changes

- css-what 8.1.0 for the release gate's CVEs
- Set Records drop a rep count a higher one beat (D131), four upstream 1.4.6 fixes cherry-picked (D151)

## 3.7.1 · 2026-12-09

Based on openGym 1.4.5.

### Fixes and changes

- Today's week: a day you missed shows the routine you planned on the Calendar for it, not the one from your weekly plan.
- An exercise done twice in one workout: changing the machine brand or cable setup of the second one leaves the first as it was.
- Statistics: the Sets per muscle and weekly chart cards redraw less often, so the page stays lighter while you use the app.

## 3.7.0 · 2026-12-05

Based on openGym 1.4.5.

### New

- the next workout is the next day planned in the Calendar, the rotation only with nothing planned

## 3.6.0 · 2026-12-03

Based on openGym 1.4.5.

### Before you update

- The heart rate page can show what plays on the phone, with play, pause and skip. It is off until you switch on "Show music controls" in Settings > Integrations > Heart rate strap and give the app notification access.

### New

- a music card on the heart rate page, opt-in
- upstream releases merged only for a real gain (D151), 1.4.6 weighed and not merged

### Fixes and changes

- dependency bumps for December's security fixes
- cardio kept in seconds counts up with ▶, the heart rate page counts a hold down
- docs caught up with release-1.4.6 dated v1.4.6, and last time's effort in FEATURES.md

## 3.5.3 · 2026-11-30

Based on openGym 1.4.5.

### Fixes and changes

- duplicate a routine folder from its ⋯
- happy-dom only in DOM test files, transform cache
- docs caught up with release-1.4.6 at c0c0414fe
- the upstream merge runs journey-check before and after
- journey-check scripts J2 to J7
- a scripted end-state check of J1 and the owner's journeys J8 and J8b

## 3.5.2 · 2026-11-24

Based on openGym 1.4.5.

### Fixes and changes

- exercises without a Hevy id export as their old one
- lever incline chest press exports to its Hevy built-in

## 3.5.1 · 2026-11-23

Based on openGym 1.4.5.

### Fixes and changes

- the five review findings the owner decided
- fixes from the shell area's review
- fixes from the native area's review
- fixes from the stats area's review
- fixes from the routines area's review
- S70 to S74 marked as offered upstream
- the Finish sheet writes its labels again
- fixes from the workout area's review
- fixes from the hevy area's review

## 3.5.0 · 2026-11-23

Based on openGym 1.4.5.

### New

- the owner's corrections to the critique rounds (D150)

### Fixes and changes

- last time's effort readable on the open set's button
- last time's RPE or RIR on the routine page
- last time's RPE or RIR in the workout's PREVIOUS cell and effort button
- Lifts pills keep their padding, the set tip waits for a swipe

## 3.4.0 · 2026-11-22

Based on openGym 1.4.5.

### New

- the tenth critique's and audit's fixes (D149)
- the ninth critique's and audit's fixes (D148)
- the eighth critique's and audit's fixes (D147)

### Fixes and changes

- docs caught up with the merges since 2026-11-20
- a hold's L/R mark spaced as a set's on the routine page

## 3.3.0 · 2026-11-22

Based on openGym 1.4.5.

### New

- a routine can plan a timed hold on one set: in Edit routine, tap the set's number and choose Timed hold (D146)
- the sixth and seventh audit and critique rounds (D144, D145)

### Fixes and changes

- Statistics compares this week with the same days of last week, not all of it
- typing in a routine's set field no longer redraws every exercise card
- the exercise list follows a change of an exercise's main muscle or other names at once
- the fifth audit's fixes

## 3.2.0 · 2026-11-19

Based on openGym 1.4.5.

### Before you update

- Workouts sent to Hevy now carry each set's time and the gym, when the gym matches one of Hevy's.
- Sending to Hevy now needs a hevy.com login: Settings, Integrations, Send to Hevy, Log in. Google login works too: it opens Google's sign-in in a popup.

### New

- workouts go to Hevy with set times and the gym (D143)
- the statistics rework, lift progress, muscle groups and an arrangeable Statistics page
- send workouts to Hevy through its web login

### Fixes and changes

- critique and audit rounds 4 and 5 on Lifts and Statistics
- the D143 review's follow-ups
- Lifts stays quick on a long log, a group counts the lifts in its window
- a lift's change beside its chart, the weekly chart in a card
- Lifts and Statistics audit fixes

## 3.1.0 · 2026-11-18

Based on openGym 1.4.5.

### Before you update

- Every workout already sent to Hevy is updated once with the new notes after this update.

### New

- heart rate, gym, exercise time and holds go to Hevy in the notes

### Fixes and changes

- a workout whose send to Hevy timed out is not sent twice
- a gym changed during a workout is the one saved and sent to Hevy
- the brand and cable setup go to Hevy in the exercise note
- the workout notification stays on the exercise you are at after a swap
- a timed hold ticks without asking "Is that right?"

## 3.0.1 · 2026-11-18

Based on openGym 1.4.5.

### Fixes and changes

- the notification's Pause and ±15 keep the Timer the Timer, and a rest its end sound
- the stopwatch survives a pause, Log weight needs the Health module, the Timer leads into no hold
- UX round 13 fixes
- the rep range sheet is tappable again
- audit fixes, accent text, chart taps, lighter workout renders
- DESIGN.md refreshed from the current code
- one set format, PREVIOUS without the unit, empty states that lead on
- one flat exercise row, drops removed from their D mark, Show them on Finish
- clearer set counts, rest as a clock, a plain Finish warning, body maps that follow Muscle sets
- fixes from a design critique, History's chips in two rows, no upstream streak on All statistics
- a tap on the heart rate opens its page, the workout header opens at the edges
- a release fails early and prints its step times
- a release runs the suite once

## 3.0.0 · 2026-11-16

Based on openGym 1.4.5.

### Before you update

- The app now has OpenBite's look: Nunito, warm greys, cards, and a green accent you can change in Settings. If you picked an accent before, you keep it. The launcher icon follows the accent.

### New

- the UX rework (D125 to D136), its reviews and journeys
- a planned day trains what you picked, and the rotation follows it
- OpenBite's look on AMOLED black, with an accent you choose

### Fixes and changes

- Sets per muscle is a page of its own
- Home's rotation line and the day sheet follow planned days
- meaning colours stay apart from each other too
- the Calendar's header stays pinned while the months scroll

## 2.8.0 · 2026-11-15

Based on openGym 1.4.5.

### New

- warm-ups stay when the working weight changes, Update routine keeps a Per side switch, Effort on warm-ups can be switched off, and a regression harness for what a routine opens with
- a reorder list in the workout, Undo on routine deletes, six new statistics, and the 2026-11-14 review's upkeep
- a module's parts unfold under it on Settings → Modules, and Workout extras, Calendar, Other names and Main muscle can be switched off

### Fixes and changes

- Progression off keeps a rep range and a blocking Step in view
- fixes from an open-code-review pass
- Update routine leaves out a Per side switch made with a change to Time, and the routine check tells "could not run" from a difference
- hono 4.13.16 in api and mcp, for five CVEs
- the update offer waits for a workout or a sheet and comes after, a Hevy session links only its nearest workout, and the timer wheel reads out what it shows

### From openGym

- hevier: merge upstream v1.4.5

## 2.7.0 · 2026-11-11

Based on openGym 1.4.4.

### Before you update

- This release needs Android 13 or later. A phone on Android 12 or older keeps the version it has.

### New

- a hold pair is one set for the routine, a ticked side survives a label change, PREVIOUS on a hold half stays in its set, and the app needs Android 13 or later

### Fixes and changes

- four stale facts out of the merge guide and the skills

## 2.6.0 · 2026-11-09

Based on openGym 1.4.4.

### Before you update

- Settings → Modules now covers more of the app. With the "Training and body" preset (Motivation off), record marks and records on Save, Workout Detail and the monthly report are hidden; with "Just training" (Strength off), Weekly sets is hidden. Turn Motivation or Strength back on in Settings → Modules to see them again.

### New

- a lean APK that downloads the exercise pictures once (D115)
- more of the fork joins Modules (D114)

### Fixes and changes

- a phone that moves to the full APK drops its downloaded pictures, and the pictures' question never opens over the update notice
- the downloaded pictures stay out of Android's cloud backup, and the Modules switches that stop sending are tested
- strap and Send to Hevy settings move to Integrations
- the updater falls back to GitHub's API link when the download link fails

## 2.5.0 · 2026-11-08

Based on openGym 1.4.4.

### New

- upstream v1.4.4 and main past it, the 1.4.4 decision round (D97 to D102) and the PIPELINE refresh (#3)

### Fixes and changes

- the APK leaves out the Wear OS link, Settings hides what D100 leaves out, review fixes after the 1.4.4 merge, and the emulator tools work headless
- weekly sets per muscle, upstream's new Home cards, and the fork's look on 1.4.4 (D99, D98, D17, #14)
- YouTube on How to, set notes, Share a routine, swap suggestions (D101, D5, D37, D45, #11)
- Modules in the fork's screens and a switch per part (D97, D102, #7)
- timed holds read H in a past workout and show in History again; auto-backup keeps 5 (D5, D20, D89, #4)

## 2.4.0 · 2026-11-01

Based on openGym 1.4.3.

### New

- the phase filter on an exercise's History and the workout feed, and two brands' histories side by side (D93, D96)

### Fixes and changes

- the build tools' glob and minimatch take their security fixes
- the release script is in the repo
- CI on hevier/main, and each release's data stays readable
- checks run before every push, and builds and suites take turns
- the emulator boots on the host GPU
- the faster test run passes the whole suite

## 2.3.0 · 2026-10-31

Based on openGym 1.4.3.

### New

- strength in the current phase, shared with OpenBite (D95)
- OpenBite's phase on saved workouts and a phase filter on the statistics pages (D93), the gym on the feed card (D94)

## 2.2.0 · 2026-10-30

Based on openGym 1.4.3.

### New

- a live workout's Exercise settings save as they close (D92)
- one notification for a workout with a strap (D91)

## 2.1.2 · 2026-10-26

Based on openGym 1.4.3.

### From openGym

- hevier: merge upstream v1.4.3

## 2.1.1 · 2026-10-26

Based on openGym 1.4.2.

### Fixes and changes

- HevyExerciseBlock split, two dead helpers gone
- a swap to a planned backup is no change for Update routine (D35)
- a deload routine's workouts count in the statistics (D57)
- the fork's native plugins registered by one seam
- hold sets keep their kind and seconds, the typo check on every tick (D89, D90)
- the monthly report shares as cards (D87)
- a per-side set can be a timed hold (D89)

## 2.1.0 · 2026-10-25

Based on openGym 1.4.2.

### New

- ask before logging a likely typo (D90)
- timed hold sets and the hold clock (D89)
- exercise time on Workout Detail and in Statistics (D88)

### Fixes and changes

- D88 and D90 offered upstream
- too-low values and forgotten cardio timers ask at the tick (D90)
- per-side sets as one band, a line between sets
- UX round 5 fixes (warm-up relay, exercise time totals, chip targets)
- warm-up switch keeps work-set suggestions in place
- #672's regenerated Hevy map offered again as #807
- the fork's PRs taken into 1.4.3, #672's map to offer again
- S44 names upstream PR #806

## 2.0.4 · 2026-10-25

Based on openGym 1.4.2.

### Fixes and changes

- UX review rounds 3 and 4's fixes, one-side records in details, Plan's back bar, week tap
- weigh an upstream release before merging it
- UX review round 2's fixes, records with no brand, hidden line alone
- a page opened from a sheet keeps its back (S47, UX U5)
- UX review round 1's fixes, Replace and brand throughout
- hide "I own no dumbbells" at the 1.4.3 merge
- what 1.4.3's last 41 commits mean for the fork
- a standards-based UX review with user journeys, fixing only minor findings
- 11 more Hevy titles land on their exercise, from upstream's #793 (D29)

### From openGym

- origin/hevier/main: upstream's App Store docs and website, synced on GitHub

## 2.0.3 · 2026-10-24

Based on openGym 1.4.2.

### Fixes and changes

- arrows past the rep cap, untagged cables read by 1:1 and 2:1 (D66, D82)
- the release script runs the source gates while the APK builds, and starts Gradle early (D26)

## 2.0.2 · 2026-10-24

Based on openGym 1.4.2.

### Fixes and changes

- the strap's notification reads Recording heart rate while the app is on screen (D79)
- a strap out of reach is looked for once a minute after two minutes (D79)

## 2.0.1 · 2026-10-23

Based on openGym 1.4.2.

### Fixes and changes

- a cable's PREVIOUS keeps to its setup, the strap's pairing poll to its link (D82, D79)
- the Calendar opens on this month again

## 2.0.0 · 2026-10-23

Based on openGym 1.4.2.

### New

- share a workout as Hevy's cards, on black or over your photo, saved to the gallery or shared (D87)
- an exercise missing at a gym starts with its first backup there (D86)
- no Next time forecast without progression (D85)
- the plate line off by default, a switch in During a workout (D84)

### Fixes and changes

- an import's own brands count for its single-bracket titles (D29)
- the workout's Sets counter counts as the stats do (D18)
- the gym swap toast names exercises as the list does (D86)
- the explorer's gym tests get time to render the whole catalogue
- a heart-rate strap or watch that wants pairing is paired and subscribed again (D79)
- in-range dependency bumps, React 19.3 and Vite 8.3 (S44, offered upstream #766)

### From openGym

- hevier-upstream/drop-assets: @capacitor/assets run with npx, not installed (S44, offered upstream #768)
- hevier-upstream/mcp-zod4: mcp on zod 4 (S44, offered upstream #767)
- hevier: merge upstream v1.4.2

## 1.13.0 · 2026-10-22

Based on openGym 1.4.1.

### New

- PREVIOUS and last time's sets read the machine's brand and setup (D82)

## 1.12.0 · 2026-10-22

Based on openGym 1.4.1.

### New

- strength levels list (D81), Health Connect as the strap's fallback (D79)

### Fixes and changes

- gym-swap Undo keeps the slot, widget plan dots, report calendar
- the review's five fixes (export retry, strap links, strap re-pick, live HR, Settings tick)

## 1.11.0 · 2026-10-21

Based on openGym 1.4.1.

### New

- record a Bluetooth heart-rate strap live, full screen with zones (D79, D80)

## 1.10.0 · 2026-10-21

Based on openGym 1.4.1.

### New

- Add Exercise asks where, Insert after or Add to end (D78)

### Fixes and changes

- per side switched off stays off (D75)
- PIPELINE refreshed 2026-10-21

## 1.9.0 · 2026-10-21

Based on openGym 1.4.1.

### New

- A newer Go Hevier offers itself when the app opens (D77)
- choose an exercise's main muscle (D76)
- one-limb exercises start per side (D75)

### Fixes and changes

- D74 deadlifts and Olympic lifts stay
- Update routine is a prompt that stays until answered (D35)
- exercises reviewed muscle by muscle (D74), FEATURES.md
- Timer wheel stays upstream's size; only the clock is bigger (D10)
- the ⏱ Timer remembers its time and counts down on a ring (D10)
- Update routine survives a redrawn summary (D35)
- any exercise can carry a label (D28)

## 1.8.0 · 2026-10-21

Based on openGym 1.4.1.

### New

- main muscle per exercise (D74), strength level by brand, trained today ringed

### Fixes and changes

- shoulder-blade shrugs filed under the upper back (D74)
- lunges, step-ups and shrugs filed as reviewed (D74)

## 1.7.1 · 2026-10-20

Based on openGym 1.4.1.

### Fixes and changes

- the exercise settings page's rest line reworded
- the rest wheel's line fits the wheel opening on the default
- the next set's tick box shows on its highlight

## 1.7.0 · 2026-10-20

Based on openGym 1.4.1.

### New

- other names for an exercise, searchable, one shown as its name (D73)
- a per-side exercise can be done right first (D72)
- rests after the first side and the last set, Ready goes by itself, the next set highlighted (D70, D71)
- a routine opens each set as last done, with progression and auto warm-ups a switch per routine (D69)

### Fixes and changes

- Other names sheet layout
- Home's layout and folders move into S at launch
- Home's layout and folders in the backup (D12, D13)
- per-side sets filled from last time stay grey (D69)
- Hevy's duration on Save, session records on their set, heart rate on the feed, export by brand, the review doc dropped
- no keypad bar, a field being typed into stays in sight, no copy menu on a tap (D2)
- PREVIOUS reads a set last time lacked from the last session that had it (D3)

## 1.6.1 · 2026-10-20

Based on openGym 1.4.1.

### Fixes and changes

- the release check's gates in parallel, with the tools' tests
- the six reviews' findings, and Hevy's exercise media height
- the fork's hold list matches upstream PR #694 (D55)
- the readability review's fork fixes (F1–F6)

## 1.6.0 · 2026-10-19

Based on openGym 1.4.1.

### New

- planned days dotted, on the widget too; Show next month (D68)
- N hidden at the gym, Show (D67)

### Fixes and changes

- planned days named in their colour (D68)
- what the gym lacks, fifty at a time (D67)
- gyms found nearby named with their address (D47)
- Rear Delt Reverse Fly (Cable) as Hevy's picture (D29)
- decide what each upstream release brings

## 1.5.0 · 2026-10-19

Based on openGym 1.4.1.

### New

- beat last time (D66)
- AMOLED black page (D17), shoulder heads (D65)
- muscles by group (D64)

### Fixes and changes

- records over arrows (D66)
- front delts from pressing (D65)
- drop the reviews folder
- group chips take a tap (D63)

## 1.4.0 · 2026-10-18

Based on openGym 1.4.1.

### New

- equipment groups (D63); the muscle explorer's back goes back
- gym filter in the picker, body weight as equipment (D62)
- progression off by default (D61); no gap under settings groups

### Fixes and changes

- the muscle explorer's equipment by group (D63)
- the muscle explorer follows the picker's gym (D62)
- an edited workout goes back where its edit was opened
- the Calendar's months oldest first, opening on this one

## 1.3.0 · 2026-10-18

Based on openGym 1.4.1.

### New

- Still training? after five hours (D60)
- the training streak in weeks, then years, at the top of the calendar (D59)

### Fixes and changes

- the 2026-10-18 review's remaining fixes (2.7, 4.3, 4.4, 5.1, 5.5, 5.6, S4, S6, T2, T12, G1; 2.2 noted)
- the 2026-10-18 review's code, security and UI/UX fixes
- code, dependency-security and UI/UX review since 3557ad47

## 1.2.0 · 2026-10-18

Based on openGym 1.4.1.

### New

- a chart button in the exercise picker opens the exercise without adding it (D58)
- workout notes at the top and on feed cards, timed holds, rest wheel on the default, no-progression exercises out of records and stats (D54–D57)

### Fixes and changes

- upstream's roadmap and milestones in PIPELINE
- the Hevy import counts an exercise added as your own once (S31)

## 1.1.1 · 2026-10-18

Based on openGym 1.4.1.

### Fixes and changes

- releases numbered and noted from their merges, with a changelog (D52)
- gyms nearby from Photon first (D47)
- 15 Hevy-picture rows offered in #672 (D29)
- older brand brackets, per-brand cable setups, 16 more Hevy pictures (D29, D43)
- releases published without asking, the APK kept nowhere else (D52)

## 1.1.0 · 2026-10-18

Based on openGym 1.4.1.

### New

- Hevy's TIME column and count-up timer on cardio sets and holds (D53)

### Fixes and changes

- chart labels that never repeat (S30)
- releases published for the updater; debug builds never check (D52)

## 1.0.0 · 2026-10-18

Based on openGym 1.4.1.

The first release.
