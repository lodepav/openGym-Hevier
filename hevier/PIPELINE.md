# Upstream pipeline

What upstream has finished but not yet tagged, and what its roadmap plans, so the fork doesn't
build something that is already coming. Read this before starting a milestone, and refresh it after each `git fetch upstream`.

The refresh notes up to 2026-11-08 and the rows of v1.4.2, v1.4.3 and v1.4.4, all merged, are in
[archive/PIPELINE-merged.md](archive/PIPELINE-merged.md).

The fork's own PRs and issues upstream, live: `node hevier/tools/upstream-status.mjs` prints each
one's state, milestone, base branch and the upstream branch that already carries it (`--open`,
`--json`). The older dated log, the roadmap read of 2026-10-18, the open-PR lists of 2026-10-16
and 2026-10-21 and the other-forks scans are in [archive/PIPELINE-2026-11.md](archive/PIPELINE-2026-11.md).

**v1.4.5 is merged** into the fork (2026-11-14, tagged the same day; branch `sync/v1.4.5`). The
fork's own code for what upstream now has is gone (D103): Forgotten workouts replaces D60's All
done?, Check and choose replaces D33's import review (the fork's matches, per-side sets and brand
labels still run under the user's picks, S19), `lib/counted-log.js` replaces D57's helper, Shown as
replaces D73's shown name. Seams S23, S32, S39, S41 and S56 went, S34 and S19 shrank, S60 (no
microphone, D106) and S61 (All statistics without the new screens, D109) came. What D109 and D104
leave out is hidden: the Journal, Tools, Your month, daily form, levels, deload weeks, Numbers per
gym, Community, the Wear OS and Zepp pages. Garmin is in the APK and Watch is a module again
(D106). Every routine opens as before the merge (`routine-check.sh`: no difference). **Still to
build on top, each its own branch:** D105 (the new set fields in the fork's set row), D108 (upstream's routine folders, favourites, a
routine from a past workout, Start picks), D111 (rest before the next exercise, text size).
D107 (Pause, the next exercise after the rest, the trophy switches) is built (2026-11-20). D112 (the profile picture) is built, at the top of Settings since D126 took the Profile tab away. The rows hidden until then are in `HIDDEN_ROWS` (`hevier/lib/settings.js`).
The fork's PRs and issues that 1.4.5 released (#807, #813, #815, #902, #905, #906, #931, #900,
#903) were closed 2026-11-14; #901 is still open.

**v1.4.6 is tagged and not merged** (tagged 2026-11-30 at `97f0c9192`, the commit checked below;
`upstream/main` is there too). **Weighed 2026-12-03** (CONFLICTS.md, "Whether to merge at all"; seams no longer
count). *For:* fixes in logic the fork reuses unedited: progression no longer restarts on a set
added or dropped under double or steady progression (#1530, `progression.js`); rest-pause's first
set is a work set, counted in volume and records (#1252, `history.js`, `workout-model.js`); one
set's new weight carries on only to later sets with the same weight, so a pyramid keeps its shape
(#1166, `history.js`); a session opens on the gym's own dumbbells (`dumbbells.js`,
`session-start.js`); per side with bands keeps the bands (#1351); the cable assisted leg curl
counts as help (#1220); Save as routine keeps drop sets and per side (#1261); Android's rest
crash and silent rest end (#1453, `RestTimerService.java`, `RestAlert.java`); typing no longer
writes the whole profile (#1089); Health Connect's file stays out of Google backups. No security
fix and no runtime dependency bump. *Against:* what the fork would hide (What's new, Customize on
Stats and Home, the Devices sign, Christmas and the Advent calendar, the Strava import's page),
`typescript` as a dev dependency, nine conflicting files, S38 to rework onto the equipment
multi-pick, and the dumbbell change that can open a routine on other bells. **The owner uses
none of progression, rest-pause, pyramids or the dumbbell sets** (2026-12-03), so those fixes do
not count. What is left for it: Android's rest crash and silent rest end (the fork's rest card
and strap line sit on `RestAlert`), typing no longer writing the whole profile (#1089, the fork's
issue), Health Connect's file out of Google backups (D27, D32 read from it), Save as routine
keeping drop sets and per side (the fork's routine update builds on `session-routines.js`), and
the Stats → Effort card reading only your ratings. **Decided 2026-12-03 (D151): 1.4.6 is not
merged.** Releases are merged only for a real gain; a fix that matters can be cherry-picked on
its own (the rest crash is the candidate, the owner's call). 1.4.7 was weighed on
2026-12-14 (next paragraph), and 1.4.8 is weighed when tagged. **Cherry-picked 2026-12-11** (D151): the Android rest end sound
(`900ac8c62`, its test `a5eb6a4a5`) and crash (`9ed002429`, #1453), typing not writing the whole profile (`d489481bf`,
#1089) and Health Connect's file out of backups (`a087aaf33`); listed in SEAMS.md, "Carried
upstream changes". Save as routine and the Stats → Effort card stay for the merge.

**v1.4.7 is tagged and not merged** (tagged 2026-12-13 at `30ae44c57`, one commit past
`a6fe91782` checked below: the CHANGELOG date and the iOS build number). **Decided 2026-12-14
(D151):** not merged; the fork waits for 1.4.8 and weighs it then. Cherry-picked instead:
`00b1ec7e6` (#1694), `c04ab3b29` (#1709), `88768a218` (#1824), `570f435f7` (#1854) and
`0bb5ae1ce` (#1841), listed in SEAMS.md, "Carried upstream changes". Not pickable on their own,
so they wait for the merge: the rotation's loop weekdays (`641d06cdb`, needs the `history.ts`
split), the gym equipment stamps (#1723, need 1.4.6's code) and the leftovers fix (#1648, its
follow-up `8e985d941` does not apply).

**Checked 2026-12-23: `release-1.4.8` is in its test round, not tagged.** It is at `e05c6adf9`
(2026-12-22), 228 commits past v1.4.7 (180 without the merges; 599 files, about 21,000 lines added)
and 1,156 past `hevier/main` before this branch. Its CHANGELOG section is `## v1.4.8 (unreleased)`;
the first test build is iOS build 89, Android versionCode 20060. **No npm dependency changed**, only
the version strings. `upstream/main` is still v1.4.7 (`30ae44c57`, its GitHub release went out
2026-12-13), and no other upstream branch has a commit `release-1.4.8` lacks, besides
`cla-signatures`. A trial merge into `hevier/main` (`git merge-tree`) conflicts in 17 files; v1.4.7
alone conflicts in 14 now, since the cherry-picks add their own (`useStore.js` and a
test). The three more are `App.jsx`, `useUI.js` and `Workout.auto-holds.test.jsx`. Milestones: v1.4.5 3 open (due 2026-11-29), v1.4.6 3 open,
v1.4.7 10 open and 15 closed, v1.4.8 6 open and 9 closed (due 2027-01-10), v1.4.9 4 closed. The
fork is **two releases behind, three once this is tagged** (1.4.6, 1.4.7, 1.4.8). What it brings is in "What
release-1.4.8 brings", the fork's PRs in "2026-12-23" under the PR section.

**Checked 2026-12-13: still no v1.4.7 tag, release QA under way.** `release-1.4.7` is at
`a6fe91782` (2026-12-13, iOS build 87), 134 commits past `6d00b6e25` (QA builds 85 to 87 and the
fix PRs merged on 2026-12-13). The CHANGELOG's v1.4.7 date is still open; the Android versionCode
stays 20059. It is 533 commits past v1.4.6 (405 without the merges) and 927 past `hevier/main`.
**No npm dependency changed since `6d00b6e25`.** `upstream/main` is still v1.4.6 (`97f0c9192`;
its GitHub release went out 2026-12-02). A v1.4.6.1 (2026-12-07, `play-wear-fix`, no tag) is the
Wear OS watch app for Google Play only, nothing for the fork (D100). No new upstream branch has a
commit `release-1.4.7` lacks, besides `cla-signatures`. Milestones: v1.4.6 is still open, due
today (3 open, 17 closed); v1.4.7 13 open, 12 closed; v1.4.8 7 open, 8 closed; v1.4.9 4 closed.
The 1.4.7 CHANGELOG now thanks @lodepav (`8499bfebb`, "whose fixes landed through other PRs"),
without naming which. What the new commits mean is in "Since 2026-12-09" under "What
release-1.4.7 brings"; the fork's PRs in "2026-12-13" under the PR section. The trial merge was
not redone.

**Checked 2026-12-09: `release-1.4.7` is close to a tag.** It is at `6d00b6e25` (2026-12-08),
whose CHANGELOG already has a `## v1.4.7 (YYYY-MM-DD)` section with the date still open, and the
version strings say 1.4.7. It is 399 commits past v1.4.6 (300 without the merges; 1,097 files,
about 137,000 lines added) and 793 past `hevier/main`, which is still on v1.4.5. `upstream/main`
is still at v1.4.6. By area the commits touch `frontend/src/lib` (159), other source such as types
and tests (105), the screens (92), locales (48), the catalogue (39), `api` (27), `mcp` (26), iOS
(25) and Wear OS (18). **No npm dependency changed since v1.4.6**, only the version strings in
`frontend` and `api`. A merge still brings 1.4.6's `typescript` 7.0.2 devDependency (with its 20
`@typescript/typescript-<platform>` binaries) and 1.4.6's rewritten `watch-zepp` lockfile, which
D26's supply-chain gate has to allow. The Android versionCode moves to 20000 + n (20059, #1687);
the fork sets its own in `hevier.gradle` (S7), so that does not reach the APK. A trial merge into
`hevier/main` (`7453089c4`) conflicts in twelve files: the nine of 1.4.6 plus `lib/import-hevy.js`
(S19), `lib/session-start.js` (S40) and `views/StructuralBalance.jsx` (S34). `lib/history.js` is a
modify/delete now: 1.4.7 splits it into `lib/history.ts` and twelve modules under `lib/history/`,
so S48 and S63 have to move. The milestones (GitHub access worked this time): v1.4.6 "Wear OS &
Health Connect" is still open, due 2026-12-13 (3 open, 17 closed); v1.4.7 "Progression engine &
circuits" due 2026-12-27 (13 open, 12 closed); v1.4.8 "Search, catalogue & equipment" due
2027-01-10 (7 open, 8 closed); a new v1.4.9 "Accounts" due 2027-01-24 (4 closed). v1.4.5's
milestone is still open too. The twelve PRs and issues of the fork that 1.4.6 built (#1510 to
#1514, #1508, #1374, #1213, #1211, #1097, #1082, #1079) were closed on 2026-12-02, without a
GitHub merge. 17 PRs and 9 issues of the fork are still open, every PR on `release-1.4.6` and none
with a milestone. What 1.4.7 brings is in "What release-1.4.7 brings".

**Checked 2026-11-30: v1.4.6 is about to be tagged.** `release-1.4.6` is at `97f0c9192`
(2026-11-30), three commits past `c0c0414fe`, and the last of them is the pre-tag commit: iOS build
83, Android versionCode 57, the API spec and Helm chart on 1.4.6, F-Droid changelogs, and the
CHANGELOG's `## Unreleased` dated `## v1.4.6 (2026-11-30)`. No tag and no `release-1.4.7` branch
yet. The other two commits are the Advent calendar's door 5 and the festive flame's Santa hat,
nothing for the fork (Christmas stays out, D109). No dependency change since 2026-11-27, so the
`typescript` devDependency is still the only new one. `upstream/main` is still `e4a68a94c`. A
trial merge into `hevier/main` (`aa5de2dc5`, Go Hevier 3.5.3) conflicts in the same nine files as
on 2026-11-27, and the rows in "Since 2026-11-23" still hold. The milestones and the fork's PRs
were not rechecked (this session had no GitHub API access to upstream): run
`node hevier/tools/upstream-status.mjs` before the merge. The merge planned here did not happen:
D151 (2026-12-03) decided not to merge 1.4.6 (see "v1.4.6 is tagged and not merged" above). When a
later merge brings it, S70 to S74 and S50 go by taking upstream's side, then `routine-check.sh` and
`journey-check.sh` run.

**Checked 2026-11-27: still no v1.4.6 tag, ten test builds out.** `release-1.4.6` is at
`c0c0414fe` (2026-11-26, iOS build 82, Android versionCode 56, the tenth test build), 164 commits
past `770509e98` and 393 past v1.4.5. On 2026-11-24 the maintainer merged eleven work branches into
it (`fix146-core`, `-platform`, `-prs`, `-watch`, `ideas146-app`, `-onboarding`, `-picks`,
`-server`, `-typed-workout`, `-watchcheckin`, `garmin-146`); none has a commit the release branch
lacks. No `release-1.4.7` branch yet. The milestones: v1.4.5 is still open (due 2026-11-29, 6
open), v1.4.6 "Wear OS & Health Connect" is due 2026-12-13, v1.4.7 "Progression engine & circuits"
2026-12-27, v1.4.8 "Search, catalogue & equipment" 2027-01-10. `upstream/main` is still
`e4a68a94c`. **One new npm dependency:** `typescript` 7.0.2 in `frontend`'s devDependencies (a
`typecheck` script and a CI step; the lockfile adds `typescript` and 20
`@typescript/typescript-<platform>` binaries), which D26's supply-chain gate has to allow. **Most
of the fork's small PRs are in the branch now**, though GitHub still shows every one open and no
maintainer has commented: #1510, #1511, #1512 and #1513 as is (co-authored), #1508 (the
splash-screen plugin in the cap sync files) as is, and #1374, #1514, #1213, #1211 and #1097 rebuilt
by the maintainer from the idea, each credited. A trial merge into `hevier/main` now conflicts in
nine files, not two: `components/Media.jsx` (S71), `components/Modals.jsx` (S74),
`components/MuscleExplorer.jsx` (S38), `lib/history.js` (S63), `lib/rotation.js` (S64),
`lib/update.js` (S6), `sheets.jsx` (ten hunks: S9, S14, S50, S65, S67, S70, S73),
`views/Stats.jsx` (S0, S34, S61) and `views/Workout.jsx` (S50). The S63 and S64 conflicts were
there at `770509e98` already (#1293 merged); the four in Media, Modals, MuscleExplorer and
Workout are new. What it means is in "Since 2026-11-23" under "What release-1.4.6 brings".

**Checked 2026-11-23: still no v1.4.6 tag, but the first test build is out.** `release-1.4.6` is at
`770509e98` (2026-11-23, iOS build 73, Android versionCode 47), 229 commits past v1.4.5. The
maintainer merged a batch of PRs that morning, two of them the fork's: **#1092** (Android back,
S16) and **#1293** (a day planned in the Calendar trains what was picked, D124). No new npm
dependency in `frontend` or `api`, only the version strings. The rest of the fork's open PRs did
not move. The same day the fork opened five small PRs on `release-1.4.6`, each
removing one seam when merged: **#1510** (a sheet over a sheet keeps the router state, S74),
**#1511** (Not set in the effort picker, S73), **#1512** (its − and + named, S70), **#1513** (the
animation's still under Reduce Motion and its pause button, S71) and **#1514** (a weigh-in far off
the last asks first, S72). Upstream's suite passed on each.

**Checked 2026-11-22: no v1.4.6 tag yet.** `release-1.4.6` is at `a087aaf33` (2026-11-22), 63
commits past v1.4.5, merges included. No new npm dependency in `frontend`, `api` or `mcp`. The
three since `da62470d3` touch no seam: Health Connect's file stays out of Android's backups (`backup_rules.xml`,
`data_extraction_rules.xml`), Garmin's Connect IQ 3.0 and 3.1 watches, and the NixOS module. A
trial merge into `hevier/main` still conflicts only in `lib/update.js` and `views/Stats.jsx`.
`upstream/main` (`e4a68a94c`) has only two doc commits past the tag. What it brings and means for
the fork is in "What release-1.4.6 brings" below. The fork's issue #1089 was closed 2026-11-18 with
cubetes's #1201 in the branch; none of the fork's PRs or issues changed since 2026-11-20 (see the
PR section).

**v1.4.4 is merged** into the fork (#5, 2026-11-03), and the fork's PRs that came after it (#3,
#4, #7, #11, #14) are in `hevier/main` at `5bb06f501` (2026-11-08): D97, D98, D99, D101, D102, D5's
Note, D45's suggestions, D37's Share, the `hevier.css` restyle and D100's Wear OS link left out of
the APK are built. The v1.4.4 notes and rows are in the archive.

**Checked 2026-11-12: still no v1.4.5 tag.** `release-1.4.5` moved to `4df89397b` (2026-11-11,
iOS build 70, Android versionCode 44): 153 commits since the last check, 797 past v1.4.4 (4,238
files, about 399,000 lines added). They are release QA: watch sync (Wear OS, Garmin, Apple Watch),
the live widget, right-to-left layouts, accessibility and server fixes, with no new npm dependency
and no manifest change. What meets the fork is in "Since 2026-11-09" under "What release-1.4.5
brings". `upstream/main` (`50ab7f24e`) gained three Cloudflare failover commits for the website,
nothing for the fork. **Nothing moved on the fork's PRs and issues**: no comment, no close, no
milestone. The fork itself is at Go Hevier 2.7.0 (2026-11-11) with D114 (more of the fork in
Modules), D115 (the lean APK that downloads its pictures) and D116 (Android 13 and later); the
1.4.5 round (D103 to D113) still waits for the tag.

**Checked 2026-11-09: v1.4.5 is about to be tagged.** `release-1.4.5` (`e8f028cd`, 2026-11-09) is
633 commits past v1.4.4, with the version strings already at 1.4.5 (`pretag-146`: iOS build 65,
Android versionCode 39, Helm chart 0.2.4, the API reference rebuilt). Its milestone is still due
2026-11-29 with 36 open items, but the branch is ready to tag. It is **the biggest release yet**
(4,125 files, about 383,000 lines added, most of it locales, the catalogue, watches and the
website), and it **builds most of what the fork offered upstream**: #807, #813, #815, #849, #900,
#902, #903, #905, #906, #931, #988 and #638 are in its changelog with the fork credited, though
GitHub still shows them open. What it brings and what it means for the fork is in "What
release-1.4.5 brings". `upstream/main` (`8fb98b16`) has nothing new since 2026-11-04 (11 README
and fix commits past the tag, merged with v1.4.4).

**Decided 2026-11-09: the 1.4.5 decision round is done** (DECISIONS.md, "openGym 1.4.5", D103 to
D113). Upstream's versions of the fork's PRs replace the fork's (D103: S19 shrinks, S32, S34, S41
go); numbers per gym stay the fork's (D104); every new set field gets a place in the set row
(D105); the APK keeps Garmin and leaves out the microphone (D106); Pause, the next exercise after
the rest and the record trophy join the workout (D107); routine folders move onto upstream's (D108);
the new screens stay out (D109); upstream's workout notification comes beside D44 (D110); D17's
blue must survive upstream's new green default (a check, no decision). After the tag, **#901** is
rebased onto 1.4.5's muscle-groups explorer and pinged once.

```bash
git fetch upstream
git branch -r | grep release-                        # new release branches?
git show upstream/release-X.Y.Z:CHANGELOG.md | awk '/^## v1.4.1/{exit} {print}'   # since our base
```

## What release-1.4.8 brings (2026-12-23, `e05c6adf9`, not tagged yet)

Read from its CHANGELOG, `git log v1.4.7..upstream/release-1.4.8`, the diffs of the seam files and
a trial merge. A merge would bring 1.4.6 and 1.4.7 as well, so their rows below still count.

**The items D151 waited for are not in it.** Dual-cable stacks (#671) and any plate weight (#542)
have no commit on the branch, though both sat on the v1.4.8 plan. Nothing in it touches D43's cable
setups.

**Stored data, all optional:** `S.dayEdits[iso]` (a routine changed for one date), `secMin` on a
timed slot (the new "Add time, then weight" rule), `swapPins` on a workout's exercise, and settings
such as `autoNextNow` and `restCountOn`. An older app keeps `dayEdits` as it came and starts the
plain routine. Nothing is renamed.

| Upstream | Fork impact |
|---|---|
| **Edit for today**: swap, add, drop, reorder and change sets for one date, the routine untouched (`ffe294a17`, `lib/day-edit.ts`) | **Meets D128** (the next session's page is the plan, a number planned for next time only) and D129. It opens upstream's routine editor in a day mode from the preview, Home and the day sheet. The fork replaces the first two, but Today and the Calendar open upstream's day sheet (D68, S67), so it shows there. D128's page and D153's next workout would not know of an edited day. Decide at the merge: hide it, or put D128's planned numbers on it. |
| **Health Connect: workouts go with heart rate and total calories** (#1370, `HealthWrite.java`, `health-sync.js`), "Send sets as segments" can be switched off for Samsung Health | **A possible gain:** a strap's heart rate (D79) would reach Health Connect with the workout. Two new permissions (`WRITE_HEART_RATE`, `WRITE_TOTAL_CALORIES_BURNED`), so D38's permission list needs them, and the app asks once. `health-sync.js` also stops a write and a read from undoing each other's notes (`saveChanges`), which sits on the cherry-picked `00b1ec7e6`. |
| **Split by gym**: last time, opening weights and trends stay with their own gym (`3adc7cddb`) | Nothing: numbers per gym stay the fork's (D82, D96, D104). |
| **275 exercises done with one dumbbell or kettlebell count it once** (#2097, `lib/one-bell.ts`) | **Changes numbers.** `dumbbells.js` is reused by the exercise page, Lifts, the plan and the gym labels, so past sessions logged as "Each side" can show less volume. Compare Statistics before and after on the owner's backup. |
| **Styles** (Midnight, Paper, Hazard, Quest) and **dark animations** | The styles stay out (D123 is the fork's look): one more row for `HIDDEN_ROWS`, and `index.css` moves a lot under `hevier.css`. **Dark animations** is worth a look on AMOLED black. |
| **Next exercise right away**, the count after a rest can be switched off (`819b4ac03`) | Meets D107, which follows `autoNextExercise`: a third choice the fork's workout would have to read (`autoNextNow`), or hide. |
| **Later sets follow a weight only if they had the same one**, number wheel, bigger steppers, folding, + Burst (`e73ddf812`) | Upstream's set rows; the fork's are its own (D4, D127). `row-edit.ts` is shared logic: check how a typed weight carries down in the fork's table. |
| **Per side: each side keeps its own weight when a session starts** (#2046, `progression.ts`, `workout-model.ts`, a line of S40's `session-start.js`) | Meets D69 and D75. A gain if the owner logs sides at different weights; `routine-check.sh` shows what opens differently. |
| **Superset warm-ups first, then the rounds** (#2051, `supersetFlow.js`) | Reused logic, mostly in Focus, the watches and the rest line (`rest-next.js`, which the fork's rest panel reads): check a superset with warm-ups. |
| **Unticked sets and sides no longer count as lifted** (#2176) | Reused logic (`exercise-history.js`, `set-records.js`, `typo-check.js`): a small gain in the exercise page's best sets. |
| **"Don't count for progression" sets no records** (#2138) | The same as D57, now upstream's: check for doubled code at the merge. |
| **Stretching routines, rest-pause on the last set, a rep range without progression, Add time then weight** | Progression and set types the owner does not use; the settings show in upstream's Exercise settings sheet. |
| **A pinned note stays with its exercise after a swap** (#2093) | Reused logic (`active-exercise-swap.js`), beside D129's swap: a small gain. |
| **Ask which gym when I start**, locker number, history filters, workout names in the month calendar, photo dates, add to another routine while picking | Upstream's Start, Home and History, which the fork replaces (D28, D47, D68, D135). Nothing to take. |
| **CSV import reads two-digit years** (#2199, `import-csv.js`) | Beside S19, no conflict. Hevy's files are not affected. |
| **MuscleExplorer, Media, `sheets.jsx` (24 commits), `Workout.jsx` (20)** | More hunks in files that conflict already (S38, S71, S9 and others). |

**Nothing for the fork:** iPhone (backup folder, media, animation packs), Apple Watch and Wear OS
(D100), the Coach, the MCP server, the server's sign-in fixes (#1798), Christmas, languages.
Garmin's fixes come along (D106).

**For and against so far** (weighed for real when it is tagged, CONFLICTS.md):
- *For:* the drift (three releases at the tag), heart rate into Health Connect, sides at their own
  weights, and what 1.4.6 and 1.4.7 bring that could not be cherry-picked (the rotation's loop
  weekdays, the gym equipment stamps).
- *Against:* no security fix reaches the APK, the cable and plate items are missing, 17 conflicting
  files, and more to hide or decide (Edit for today, styles, next exercise). No fix here is worth
  a cherry-pick on its own: the two that apply cleanly (`f0ed98403` the Offline line, `27d9577be`
  iPhone media) concern a server and the iPhone.

## What release-1.4.7 brings (2026-12-09, `6d00b6e25`; rechecked 2026-12-13 at `a6fe91782`; tagged 2026-12-13, not merged)

Read from its CHANGELOG (`## v1.4.7 (YYYY-MM-DD)`), `git log v1.4.6..upstream/release-1.4.7` and
a trial merge into `hevier/main` in a throwaway worktree (`git merge --no-commit`, then aborted).
A merge would bring 1.4.6 as well, so the rows of "What release-1.4.6 brings" below still count.

**The routine format change.** Nothing is renamed or removed; everything new is optional:
- A routine exercise can carry a training max and its rule (`tm`, `tmU`, `tmInc`, `accPct`,
  `intSets`, `intReps`, `intPct`, `intWins`), a % back-off (`backoffPct`, `backoffReps`) and sets
  to failure (`failureSets`: `'all'` or set numbers, beside the old `lastToFailure`).
- A routine can have a `note` for the whole routine, up to 1,000 characters.
- A future date can hold several routines: `S.dayPlan[iso]` stays one id (the first pick) and the
  new `S.dayPlanIds[iso]` holds the whole pick. It counts only while its first id equals
  `dayPlan[iso]`, so an older app that rewrites `dayPlan` makes the list stale, and it is dropped
  on the next write. It syncs per date (`sync-merge.ts`, `api/sync-stamps.js`).
- Plates, dumbbells, stacks and bars carry when and at which gym they were edited (#1723), and
  `S.bandEx` merges per exercise like the other settings.
- Upstream's routine editor now keeps the slot fields its sheet does not know (`lib/slot-edit.ts`,
  `mergeSlotEdit`), so an older phone no longer drops a newer one's fields.

**What it means for how the fork's routines open.** The owner uses no progression (D61, D69), so
no training max or failure plan is ever written on their routines, and a slot without the new
fields builds the rows it did (upstream tests this for the failure plan against the 1.4.6 rule).
D82, D28's brands and D43's cables are kept in the fork's own fields (`hvMachines`, `hvCables`,
`hvBrand`, `hvCable`), and D46 in `hvGymSwaps`, which 1.4.7 does not touch. D45's backups are
upstream's `subs` and `subCfg`; 1.4.7 only stops a backup without its own plan from taking the
slot's note (`993dd00ec`). Three places do meet
it: (1) the fork's routine editor (`RoutineEditHevy.jsx`, `openSettings`) rebuilds a slot from the
sheet's config and keeps only `hvHolds` (D146), the way upstream's editor did before
`mergeSlotEdit`, so a training max or failure plan set elsewhere (another device, the MCP) would be
lost on the fork's first edit; it should take `mergeSlotEdit` at the merge. (2) S63 sits in
`effectiveRoutineIds`, which 1.4.7 rewrites for `dayPlanIds` and moves to `lib/history/day-plan.ts`;
D124's pins and D153's next workout read it. (3) `lib/history.js` becomes `history.ts` plus twelve
modules, and 24 more `lib` files become `.ts`. The fork imports 20 of these 25 as `.js` (about
370 import lines); Vite 8 still resolves a `.js` import to the `.ts` file, so they should keep
working, but S48 and S63 have to be put back in the new files by hand. `routine-check.sh` and
`journey-check.sh` after the merge are the check.

| Upstream | Fork impact |
|---|---|
| **Training max, top sets and sets to failure** (5/3/1, accumulation / intensification, % back-off, a failure picker per set, a 1RM range beside the estimate; ported from #823 to #825) | Progression the owner does not use (2026-12-03). The new settings sit in upstream's Exercise settings sheet, which the fork opens: hide them (D61's progression-off fork), or leave them. The 1RM range shows on upstream's charts and Tools; the fork's Lifts (D140) and exercise page (D131) draw their own. |
| **Update the routine after a workout** (#1705): the finish summary lists what differed and offers to keep it | **Meets D35** (the fork's Update routine?) and the fork's open #1376, which offers the same. It lives on upstream's finish summary, which the fork replaces (D132), so it does not show. Decide: keep D35, or move it onto upstream's helper. Close or reword #1376 either way. |
| **Several routines on one date** (Day sheet multi-pick, `S.dayPlanIds`) | **Meets D68, D124, D153** and S63 (above). The fork's Calendar opens upstream's `dayOverrideSheet`, so the multi-pick comes in by itself. D153's next workout (`next-planned.js`) reads `effectiveRoutineIds` and gets the whole pick; `hevier/lib/calendar.js` and the month widget also look at `dayPlan` directly, and the widget re-draws only on a `dayPlan` change, not `dayPlanIds`. Decide: take it and check those two, or keep one routine a day. |
| **Share: an "All sets" picture** (#1698) | Upstream's share sheet; the fork has its own cards (D87). Hide, or add as a fifth card. |
| **Stats: key lifts pinned, Customize moves whole sections** | Upstream's Stats is the fork's All statistics (S61 conflicts again); the fork's Statistics (D142) and Lifts (D140) have their own order. Nothing to take. |
| **Routine notes** (#1742): a note for the whole routine, shown at the top of the workout | New field (above). The fork's routine page (D113) and workout (D127) don't show it; D31's Hevy routine notes could go there. A decision: show it, or leave it out. |
| **Supersets: a short rest between exercises** (#1656), off by default | Upstream's superset settings; the fork's rest (D70) runs after every set. Leave out unless asked. |
| **More new things**: Log a past workout from any past day, a measurements card on Home, Duplicate / Make a custom copy of an exercise, 27 band colours, the start picker logging an activity, Start asking what to train once today is logged, weigh-ins saying where they came from, Swap keeping the slot's sets and rest, the Weight stepper walking owned dumbbells or the stack, widget and shortcut starts respecting Preview, progress photo camera, Coach yoga and pilates | Mostly screens the fork replaces (Home: D134; Start and the workout: D126, D127; Calendar: D68) or hides (D109). Worth a look: **Duplicate an exercise** (the Library stays upstream's, D136), the **weigh-in source** (meets D32's Health Connect-only weigh-ins), **Swap keeping the slot's sets** (in `sheets.jsx`'s swap; check whether D129's swap goes through it) and the **Weight stepper on owned weights** (meets D28's gyms; D4 has no steppers in the set row, this one is in Exercise settings). |
| **Fixes: data and sync**: rejoining an account keeps unsynced deletions (#1784); a gym switch no longer puts a stale equipment list over another device's edit (#1723, #1797); band and body-weight stamps (#1813); newer data kept at start-up, a restore remembers its units, timers stop on an account switch (#1807); a forgotten workout's end never before its start (#1786); routine edits keep unknown fields | Logic the fork reuses unedited. **Gains for the owner:** the gym equipment stamps (D28, gyms in use) and the start-up and restore fixes. The rest only matters with more than one device or account. |
| **Fixes: workout and plan**: removing the last open set moves on (#1676); a swapped-out exercise is not offered as missed (#1675); a session of only leftovers keeps the rotation moving (#1648); a superset member ticked again no longer starts the round's rest (#1623); the effort picker's Done is there from the start (#1841); a one-side timed hold is half a muscle set (#1836); an exercise with zero sets no longer crashes Focus (#1788); Choose measurements (#1830); seven stretches start as holds (#1537) | **Gains for the owner:** the effort picker (the fork opens upstream's `EffortPicker`, D6, S73), the rotation fix (TBJP rotation, D124, D153) and Choose measurements (D136). The pyramid, dumbbell and %1RM fixes do not count (not used). The one-side hold counts in upstream's sets per muscle; the fork's D42 counts its own way. |
| **Fixes: Android**: the rest end uses the saved sound and tone (#1709, `c04ab3b29`); the pre-reminder loop (#1796); **Health Connect switches survive an app update** (#1694, `00b1ec7e6`: a half-written settings file read as off); a timed hold started by hand books its end with the phone (#1824, `88768a218`) | **The clearest gains.** D27 and D32 read Health Connect, and every Go Hevier update is an in-place APK update. The rest sound is the fork's rest card (`RestAlert`, S51). Holds are D53, D55, D89. **Cherry-pick candidates:** `c04ab3b29` and `88768a218` apply to `hevier/main` on their own (`git apply --check`); `00b1ec7e6` needs 1.4.6's `a087aaf33` (Health Connect's file out of backups) first, two commits together. |
| **Fixes: import**: Hevy timed holds come in as holds, Hevy body measurements, imperial distance; a lift repeated later stays its own entry (#1689); an unknown exercise comes in without a body part (#1618) | **Meets D29, D31** (the fork's Hevy import step) and conflicts with S19 in `import-hevy.js` (an import line only). Holds and measurements overlap what D31 and D55 already do; check that the fork's step and upstream's do not both act. |
| **MCP**: `ignored_fields`, `get_workout` notes and heart rate, routine folders, warm-ups and notes, `create_exercise`, `log_bodyweight` | Not in the APK. Nothing to do. |
| **Watch APK versionCode** (#1687), Apple Watch, Wear OS, Garmin and Zepp fixes | The fork's APK has its own versionCode (S7) and no Wear OS link (D100). Garmin is in the APK (D106): its two fixes come along. |
| **Self-hosting**: `REAL_IP_FROM` in nginx, `BASE_PATH` in links, `/coach-auth` ownership, trainer fixes | Server only. Nothing for the APK. |
| **Hebrew, Finnish, Catalan** (29 languages) | Each new pack needs the fork's strings (`check-locales.mjs`) or falls back to English. |
| **TypeScript**: 49 `lib` files are `.ts` now, `history.js` split | Trouble at the merge (above). The fork stays JavaScript. |
| **NOTICE**: the app store exception covers only Duarte Santos's own App Store and Google Play builds | The fork ships a sideload APK, not through a store, so nothing changes for it. |

**Nothing for the fork:** Christmas fixes, the Coach fixes (Coach off), iPhone and Apple Watch
fixes, the trainer dashboard, the plan PDF, Strava.

**Since 2026-12-09** (`6d00b6e25..a6fe91782`, 134 commits, no dependency change). Of the seam
files, these changed again: `sheets.jsx` (17 commits, among them `DayOverride`, S67), `Workout.jsx`
(5), `lib/history.ts` (2, S48 and S63 still to move), `lib/import-csv.js` (S19), `lib/session-start.js`
(S40), `Media.jsx` (S71), `MuscleExplorer.jsx` (S38), `QueueRow.jsx`, `Stats.jsx`, `Settings.jsx`
and `App.jsx`. Expect the same conflicting files, with more hunks.

| Upstream | Fork impact |
|---|---|
| **Hold each rep** (`e3c9c74f4`, `9a035326d`): `repHold` on a rep slot ("3 × 10 · hold 5 s"), a stepper in Exercise settings, a tag and a counting guide in the workout | A new routine slot field. Not D89 (a set as a timed hold, #1093): here every rep is held. The fork's routine editor would drop it on its first edit, like the training max (point 1 above); the fork's workout (D127) draws no tag or guide. D105 says new set fields get a place: decide at the merge. |
| **Rotation: loop routines no longer show on their old weekdays** (#1913, `641d06cdb`): `loopIds` in `lib/queue.ts` and `api/queue.js`, used by `effectiveRoutineIds` | **Meets D124, D153 and S63.** A gain if the TBJP loop has rest days. The rotation day sheet now heads "Rotation, Next: …" (`73ff2e3e5`, `DayOverride`, near S67), which the fork's Calendar opens. Home's "Change today's plan" in rotation mode (#1974) is on upstream's Home (D134 replaces it). |
| **Rest timer counts on after the rest ends** (#1979, `7bd3740f4`, `RestTimer.jsx`) | The fork's `RestDock` and `ClockSheet` import only helpers from `RestTimer.jsx`, so the count-on does not show; D70's bar still goes when the rest is over. |
| **Per-side timed hold: the other side starts after the switch pause** (#1854, `570f435f7`, `useUI.js`, `Workout.jsx`); a hold rated in RPE from its set menu (`890cec910`) | Meets D53, D55 and D89's holds. The `useUI` half reaches the fork's workout; check a per-side plank on the emulator after the merge. The set menu is upstream's; the fork's effort column (D6) has its own. |
| **Search: single, one and unilateral find each other** (`ae8dc5ed5`, `8ed28503b`, `22656bfe1`, `lib/exercises.ts`) | The picker's search the fork reuses; D73's other names and D36's brand search sit beside it. A small gain. |
| **1RM and records for rest-pause and cluster sets** (`29e6861ba`, `d9fd3bb33`); % back-off on loadable weights; training-max plan lines | Progression and set types the owner does not use. |
| **Health: only the reads the build declares** (`4f8851342`, `7da000774`) | The Play flavour only. The fork builds `sideload`, which keeps the full list. |
| **Sync: a plain push when a firewall refuses gzip** (#1947, `useStore.js`) | Logic the fork reuses unedited; only for a server behind ModSecurity or CrowdSec. |
| **Media: a tap plays the clip inside the gesture** (`87a8cfccb`) | `Media.jsx`, S71's file: one more conflict hunk. |
| Tags and chips in sentence case, exercise names in running text, Start's favourites first, Preview with pictures (#1856), Share's session volume, Garmin's uptime fix (#1928) and the Instinct Crossover, api SIGTERM, MCP `list_favourites`, Wear OS round screens, Japanese catalogue | Mostly upstream's screens (D126, D132, D87) or not in the APK. Garmin's fixes come along (D106). The new strings reach the locale packs. |

**For and against** (CONFLICTS.md, "Whether to merge at all"; the owner decides):
- *For:* the Health Connect switches surviving an update, the rest end's saved sound and the hold's
  end booked with the phone (all three can also come as cherry-picks); the gym equipment stamps
  and the start-up and restore fixes in the sync code the fork reuses; the rotation's leftovers
  fix; the effort picker's Done. Then drift: with 1.4.7 the fork would be two releases behind,
  and 1.4.7 changes stored data (the slot fields, `dayPlanIds`, the equipment stamps). D151 says
  such a change is merged before the fork falls further behind, gain or not. No security fix
  reaches the APK, and no runtime dependency changed.
- *Against:* the size (927 commits past `hevier/main` on 2026-12-13, 1.4.6 included); twelve conflicting files
  and the `history.js` split, with S48 and S63 to rebuild and about 370 fork imports pointing at
  renamed files; `RoutineEditHevy.jsx` to change for `mergeSlotEdit`; much to hide (the
  training-max settings, the finish summary's routine update, All sets, key lifts, the routine
  note, the superset breather, the Home measurements card), on top of 1.4.6's list; the
  `typescript` devDependency; and 1.4.6's own risks (S38 onto the equipment multi-pick, the
  dumbbell change). Most of the new features land on screens the fork replaces.

## What release-1.4.6 brings (2026-11-20, `da62470d3`; rechecked 2026-11-22 at `a087aaf33`, 2026-11-27 at `c0c0414fe` and 2026-11-30 at `97f0c9192`; tagged 2026-11-30, not merged)

**Since 2026-11-23** (164 commits, read from the commit subjects and a trial merge into
`hevier/main` with `git merge-tree`; the changelog's `## Unreleased` has 157 entries now):

| Upstream | Fork impact |
|---|---|
| **The fork's #1510, #1511, #1512, #1513** taken as is (`f3da54e72`, `1776d67a1`, `8ac55ada5`, `e6b41e1fe`) | **S74, S73, S70 and S71 go** at the 1.4.6 merge. Each conflicts with its own seam (Modals, sheets' `EffortPicker`, Media): take upstream's side. #1511's stepper grows to 188 px for the words, so check the fork's 48 dp steppers (S70's CSS) still fit. |
| **A weigh-in more than 15 % off the last asks first** (`791faa85b`, "idea from #1514", `lib/weigh-in-check.js`) | **S72 goes**, but it merges without a conflict: `BwSheet` would then ask twice, the fork's `weighInAsk` and upstream's `weighInOff`. Drop S72 by hand at the merge. The fork's file is `hevier/lib/weigh-in-check.js`, so the two do not collide by name. |
| **Exercise settings keep a change however the sheet closes**, with Done in a live workout (`a17b1b28d`, #1079, "idea from #1213") | **S50 goes**: upstream's `keepOnClose` does what `hooks.settingsAutosave` does, Done included. Conflicts in `sheets.jsx` (`ExConfig`) and `Workout.jsx`: take upstream's. |
| **Effort: a switch to leave warm-ups unrated** (`8f2aab956`, `S.warmupEffort`, rebuilt from #1374) | **D120 can move onto upstream's switch** (a hidden cell keeps the columns lined up, Focus skips it). Where the fork's set row draws its own effort cell, map D120's setting onto `S.warmupEffort` or keep the fork's. |
| **Search by machine brand** in the picker, the Library and the muscle map (`fab4ef8fa`, #1082, "idea from #1211", `lib/brand-search.js`) | **D36's search can move onto it**, on upstream's `S.exGym` brands (D104 keeps the fork's brands its own for now). Its edit to `MuscleExplorer.jsx` is one cause of the S38 conflict. |
| **Several equipment and type picks at once** in the Library, picker and muscle map (`366628692`) | **Conflicts with S38** (the fork's equipment groups, D63, #901 still open). The filter's shape changed under `equipChips`: rework S38 onto the new multi-pick, or ask whether #901 still makes sense. |
| **History: a workout names its gym with two or more** (`13bc50168`, "idea from #1097", in upstream's workout detail sheet) | D94's gym on the fork's feed card and Workout Detail stays the fork's (S14 opens the fork's page). Nothing goes; #1097 can be closed as built. |
| **What's new after an update**, and **the sideload APK says when a newer version is out** (`9ce1a1b23`: once a day and once per version, Update goes to About) | **Meets D77** (the fork's UpdateNotice, #1098 still open) and S6 (`update.js`, `compareSemver` exported, part of its conflict). Upstream starts it from its `Home.jsx`, which the fork replaces with Today, so it does not show there; Settings → About opens upstream's notes for 1.4.6, not the fork's. Decide: hide that row, or keep it. |
| **Your own warm-up ramp as the default** (`77028fd6a`, #1423, `S.warmupRamp`) | **Meets the fork's warm-ups**: `lib/warmup-ramp.js` changes under them, and a profile with no ramp saved keeps the built-in. Run `routine-check.sh` and `journey-check.sh` after the merge: warm-ups are in both. |
| **Dumbbells: a session opens on the gym's own bells** (`00315be18`, `rowsOnOwned`) | **Meets D28** (gyms as equipment profiles): a routine can open on a different dumbbell than before. `routine-check.sh` will show it; accept it or not with the owner. |
| **`lib/history.js` and `lib/rotation.js`**: #1293 merged on 2026-11-23 | **Conflicts with S63 and S64** (D124's pin rules). The fork's PR is upstream's now: check whether upstream's `pinState` and refill already do what `plan-pins.js` and `keepPinsOnRefill` add; if so S63, S64 and S67 go, else keep them on top. |
| **Devices: a link sign in the workout bar and a Devices sheet** (`0d6ed79d8`, #1160) | Upstream's workout bar; the fork draws its own header (D10). Nothing to do unless the fork wants the sign. |
| **Mark all sets done in a live session**, hold-to-move exercises in the live list, start workout's other routines by folder, a past workout typed out one exercise per line | Upstream's workout and Start screens, which the fork replaces. Each is a D100-style choice: offer it in the fork's UI, or leave it out. |
| **TypeScript, step by step** (`8631ac43a`): `tsconfig.json`, `types/model.ts`, `lib/recap-period.js` becomes `.ts` | A new dev dependency (above). The fork's code stays JavaScript; `verify.sh` may need `npm run typecheck` if upstream's CI makes it a gate. |

**Nothing for the fork since 2026-11-23:** the Christmas cards, snow globe and Advent calendar
(`lib/advent.js`, `Seasonal.jsx`), the Coach and MCP fixes (Coach off), webhooks, Garmin, Wear OS
and Apple Watch fixes, the Strava archive import, onboarding's language and layout picks,
Saturday as a week start, container hardening docs, sync gzip.

The rows below are from 2026-11-20 and 2026-11-22.

Read from its CHANGELOG (`## Unreleased`, 26 entries; 29 at `a087aaf33`) and a trial merge into `hevier/main`
(`git merge-tree`). Two files conflict: `lib/update.js` (S6) and `views/Stats.jsx` (S34, S61).
Everything else merges by itself, though 1.4.6 changes files that hold these seams: S3, S7, S9 to
S14, S17, S19 to S22, S24, S26, S27, S36, S43, S46, S49 to S51, S58 to S62, S65, S67 to S70.

| Upstream | Fork impact |
|---|---|
| **Home and Stats: Customize** (#1119): show, collapse, hide and reorder each card, from the end of either page or Settings → Look & Home; synced in the profile. Stats keeps a card in its own part (Overview, Body, Lifts, Effort) | **Conflicts with S61** in `Stats.jsx`: the cards are now a list, so `hooks.statsOff`'s filter (the daily form card) has to move into it. **Meets D142**: the fork's Statistics has its own Arrange, and upstream's Stats is the fork's All statistics. **Open for the user:** keep upstream's Customize on All statistics, or hide it with its Settings row (`HIDDEN_ROWS.look`), as Today's fixed layout (D134) already hides upstream's Home cards. |
| **A fork's build names its update repository** (#1254, `VITE_UPDATE_REPO`, `updateRepo()`) | **Conflicts with S6**, which does the same plus the `gohevier-v` tags and the debug build's no-check. Take upstream's `updateRepo()`; S6 keeps only `tagVersion` and `NO_CHECK`. |
| **Typing a weight or reps no longer writes the whole profile** (#1089, #1201) | The fork's own issue. The fork's set row types through the same store, so check on the emulator that a typed value is still saved after a tick and on leaving the app. |
| **No overscroll stretch, no page scrollbar on Android** (#1177) | Meets the fork's own scroll and sticky page bar (D49): check the pages that pin a bar. |
| **Timed per-side rows use the L and R badge under 480 px** (#1239) | Upstream's workout screen; the fork draws its own (D72). Nothing to do. |
| **Spoken cues announce the first set and each circuit member** (#1210) | Taken as is; the fork's rest panel reads the same `spoken-cues.js` (`dock-next.js`). |
| **Stats: a rotation's planned sets follow Workouts per week** (#1249) | Upstream's Planned sets on All statistics. Nothing to do. |
| **Body CSV import fills a day instead of skipping it** (#1206), **FitNotes inch marks** (#1106) | Taken as is; both auto-merge in `import-csv.js`. |
| **Android: the rest's end sound plays with the app open** (`900ac8c62`, `RestAlert.java`) | **Meets S51** (the strap's line in the rest notification): auto-merges; check the rest's end on the emulator. |
| **F-Droid build shrunk with R8**, the updater reading SHA256SUMS | The fork builds `sideload` only; the updater fix comes with the S6 merge. |

**Nothing for the fork:** the Coach fixes (Coach off), API tokens and gym check-in cards, the
calendar feed, the routines library, Garmin's 36 new watches and 12 older ones, the Apple Watch rest screen, chart
and body map screen-reader text (upstream's charts), Indonesian and Bengali wording.

## What release-1.4.5 brings (2026-11-09, `e8f028cd`; rechecked 2026-11-12 at `4df89397b`; tagged and merged 2026-11-14)

Read from its CHANGELOG (`## Unreleased (v1.4.5)`, 450 lines) and the Android build files. **No
new npm dependency** in `frontend`, `api` or `mcp`. The upstream files the fork has seams in that
1.4.5 changes: S1, S2, S3, S6, S7, S8, S9, S11, S16, S17, S19, S20, S29, S32, S34, S37, S40, S41,
S44, S51, S52, S54 and S55, so expect conflicts in most of them. Counted by file on 2026-11-12 (any
seam in a file 1.4.5 changes, whether or not the change is near it), these join them: S10, S12,
S13, S14, S15, S21, S22, S23, S36, S38, S39, S45, S48, S49, S50, S56, S57 and S58, most of them
in `sheets.jsx`. The rows the fork must act on come first.

**Since 2026-11-09** (153 commits, read from the commit subjects and the changelog's 11 new lines):

| Upstream | Fork impact |
|---|---|
| **Sheets are dialogs** (`1cf8fef93`): named, focused when they open, Tab kept inside, focus back to the opener; **screen readers** name set fields, settings switches and the rest timer's 15 s buttons | `sheets.jsx` holds 13 of the fork's seams, so this is where the merge conflicts gather. The fork's own sheets and `HevyExerciseBlock`'s set fields should get the same names and focus (STANDARDS' A rules): a point for the UX round after the merge. |
| **Sideways strips never scroll vertically** (`0c2650485`): one shared rule in `index.css`, and `strips.test.js` fails a new `overflow-x` strip left out of it | The test reads upstream's CSS. Check the fork's strips in `hevier.css` (filter chips, the Home cards) against the same rule by hand. |
| **Workout screen polish** (`c587add30`, `8ae999f76`): 44 px steppers and tick targets, focus rings, chip press states; a per-side weight at Largest text no longer clips | Upstream's workout screen, which the fork replaces. The same checks belong in `screens.mjs` at Largest text (the D17 row below). |
| **Exercise settings: Sets stops at 50, Reps at 1000** (`5919214bd`) | Meets D90's typo checks and D15's routine table: use upstream's limits there too, so a typo cannot build a 999-row workout from the fork's editor. |
| **Exercise history: Best and PR use the assistance-aware comparison** (`617a15b7d`) | **Meets D51** (the help is the weight, least help is the record): check both agree on an assisted exercise after the merge. |
| **Leg press and hack squat no longer credit the calves** (#1034, `7b890962d`) | **Meets D74**: the catalogue's targets change under the fork's main-muscle rules; rerun `hvVolume`'s counts for those two. |
| **A paused workout lets the screen sleep** (`0e2ecc24e`) | Comes with D107's Pause: the fork's keep-awake must let go too. |
| **Log set from the notification on a per-side exercise ticks the open side** (`20ac492fe`); starting a workout no longer opens Android's "Alarms & reminders" (`86ca315f4`) | **D110** (upstream's workout notification beside D44) and D72 (right side first): the open side is the fork's order. The exact-alarm fix is taken as is. |
| **Settings → Wear OS watch on Android** (`93c8dc65c`), and Modules' Watch module names Garmin (`e211b1288`) | **D100 and D106**: Wear OS is out of the APK, so the new page is hidden with it; Garmin stays, so its Settings page and the Watch module do too (D102's part list). |
| **Weekly cardio goals** of your own, per activity, in minutes, distance or sessions (`d25bfe539`) | Upstream's Stats card; D109 keeps the new screens out. Nothing to build. |
| **Backup import: a broken row no longer takes Home, History and Stats down** (`9f5299033`) | Taken as is; the fork's Home and History read the same rows, so check a broken row there once. |
| Watch sync (a set logged at the wrist is never dropped, the rest counts from the tick at the wrist), the live widget on iOS, Garmin link recovery, right-to-left set rows and charts, light-theme contrast, account delete clearing Coach and library data, a rate limit on the connector sign-in | Nothing for the fork, beyond `watch-sync.js` staying upstream's. |

The rows below are from 2026-11-09 and still hold.

**The fork's own PRs and issues, built by upstream** (credited in the changelog):

| Upstream's version | Fork impact |
|---|---|
| **Forgotten workouts** (#906): "Still training?" after 45 quiet minutes (30, 60, 90 or Off), Keep going or Finish, a workout that finishes itself at the last set plus its rest, reopen for 24 hours; "left the gym" asks at once | **Replaces D60** ("Still training?" after five hours). Decide whether the fork takes upstream's whole (it is the fork's PR, grown) and drops its own prompt, so there are not two. |
| **Start as last logged** (#902) | **S32 goes**: drop `hooks.defaultMode` and the fork's D55/D75 picked-exercise code where upstream now does the same. |
| **Shown as** (#903): an exercise goes by one of its other names everywhere, exports keep the title | **S41 goes, D73 moves onto upstream's**: the fork's shown-name field becomes upstream's; carry the stored choice over once, with a test in `upgrade/`. |
| **The gym filter says how many it hid** (#905) | **D67's fork code goes** for upstream's. |
| **Muscles by group** (#885, #900): several muscles, any or all, a group opening into its muscles | **Meets D64 and S37**: check whether the fork's muscle filter can be upstream's now. #901 (equipment by group, D63) is **not** in 1.4.5. |
| **Shoulders split into front, side and rear delts, lats apart from the upper back** (#638), in every muscle map, the balance, Weekly sets per muscle and recovery | **Replaces D65** (the split in the muscle filters only). The fork's body diagram, Weekly sets per muscle (#14) and `hvVolume` counts follow the new muscles; custom exercises tagged Shoulders count for all three. |
| **Check and choose before an import** (#931, #849): every exercise and what it becomes, a pick remembered, untick exercises, narrow dates | **Replaces D33** (S19's review). One review step, upstream's; keep only what D29's brand labels and one-limb sets need. |
| **The Hevy API import keeps notes, rest timers and rep ranges** (#815) | **Most of D31** is upstream's now. Check what is left for S20: D30's folders (upstream has its own routine folders, below), measurements, routine links, muscles. |
| **Hevy templates mapped by their artwork** (#807, 429 of them) | **D29's fixed matches** shrink to what upstream still misses. |
| **An exercise kept out of progression is kept out of the statistics** (#813) | **S34 goes** if upstream's matches D57 (records too: check). |
| **Numbers per gym** (#988): an exercise keeps separate numbers per gym, last time and the next weight from the gym you are at, the same brand at another gym shares them, History gets an All gyms chooser | **The biggest decision.** Overlaps D28 (gyms as equipment profiles, a brand per gym), D82 (PREVIOUS from the same machine), D96 (History comparing two labels), D46 / D86 (slot backups per gym) and D47 / D51 (records). Upstream took the fork's brand-as-label design: map `hvGym` / `hvBrand` onto upstream's fields with a one-time migration, or keep the fork's and hide upstream's switch. |

**New things that meet the fork's screens** (the fork draws the workout, so each needs a place):

| Upstream | Fork impact |
|---|---|
| **New set fields**: resistance bands per set (chips, levels), colour tags per set (six colours and shapes), tempo per exercise or set with a rep guide, cluster sets, planned drop-sets, carries and sleds by distance, cardio by distance (#887), a resistance level for bikes and rowers, a cardio effort chip | **D15's table and `HevyExerciseBlock`** draw the set row: each field needs a column or a chip there, or stays hidden on purpose (D100-style). Colour tags meet D5's set marks (W, H, the Note); distance meets D53's TIME column; bands meet D3's PREVIOUS. |
| **Records on the set**: a trophy as you tick it, "how close to a record" before a set, rep records 1 to 12 | D51's records and the fork's PR marks in the set row: one trophy, not two. |
| **Pause a workout** (#976), **Next exercise when the rest ends** (#1017), **rest before the next exercise** (#487, #1020), **one weight step for everything** | Pause and the next exercise need a place in D10's header and D70's rest bar (the fork's rest after every set). The global step meets the fork's per-exercise unit step (`exercise-menus.js`, D41). |
| **Start picks** (#930), **preview before starting** (#976), **routine from a past workout** (#1010), **favourite routines** (#327), **routine folders** with Archive | D13's Workout tab and `RoutinePreview` are the fork's: decide whether they take these. **Routine folders meet D13's and D30's `folder`**: one field, upstream's, with a migration. |
| **Backups suggested on other kit** and "Ask the Coach for a swap" (#1003), a backup's own plan (#978) | **Meets D45's suggestions** (built in #11): keep one source of suggestions, upstream's. |
| **The live widget v2 and one Android workout notification** (#874, a Live Update on Android 16) with Log set and Next exercise | **Meets S51 and D91** (the strap's line in the rest countdown's notification): S51's Java lands in upstream's rewritten notification. **Meets D44** (the fork's calendar widget): upstream's widget logs sets now. |
| **Text size in six steps** following the phone's | **Meets D17** and the fork's screens at 130 % font (`screens.mjs`): rerun it at Smallest and Largest. |
| **One green**: new installs start in openGym green, the real logo everywhere | **Meets D17** (Hevy blue only): check that a new install still gets the fork's blue. |
| **Modules** gain parts (Effort, Bands, the new features) | **D102 and S54**: the fork's part switches and `hiddenModules` list. |
| **Journal, daily check-in, deload weeks, levels, skill ladders, Build a session, Tools, Your month, circuits / AMRAP / EMOM player, recovery sessions, activities from other apps** | Upstream screens the fork reaches through upstream's Stats or Plan, or not at all. Each is a D100-style choice: offer it, or leave it out of the fork's UI. The check-in and the circuit player start from the workout, which is the fork's. |
| **Profile picture, badges, streak rules and the calendar's streak marks** | D14's Profile header and D12's Home cards: show upstream's picture and level, or not. |
| **Sticker and photo share cards, card colours** | D37's Share (built in #11) shares a routine; the workout share is upstream's. |

**Android build and release** (D26, D38, D100):

| Upstream | Fork impact |
|---|---|
| **Garmin's closed Connect IQ SDK** in the sideload and Play builds (`src/ciq/java`, `ciq-companion-app-sdk`) | **D100's `hevier.gradle` block** removes the Wear OS library: decide whether Garmin goes too (Zepp is out already), and add the SDK to D26's supply-chain list if it stays. |
| **The Wear module is optional** (`settings.gradle` includes `:wear` only if the folder exists) and **openGym Offline**, a third flavour without INTERNET | D100 may get simpler. The offline flavour is upstream's; the fork builds `sideload` only. |
| **New permissions**: RECORD_AUDIO (your own voice clips), MODIFY_AUDIO_SETTINGS, POST_PROMOTED_NOTIFICATIONS, and ten Health Connect reads (sleep, HRV, steps, body composition, exercise) | **D38's permission allow-list** (`hevier/security/`) fails until each is allowed or removed in the fork's manifest overlay. RECORD_AUDIO is the one to ask the user about. |
| **Security**: GHSA-656w-p99j-x8hf and GHSA-699c-6p5r-q574 (sync and media landing in the account you switched to) | Take as is: the fork's account switching is upstream's. |

**Nothing for the fork**: the Coach and "Use your subscription" connectors (D11, Coach off), MCP over
HTTPS and API tokens, OIDC, trainers and gyms, the community library, WebDAV backups (meets D20's
sync-app route; it can stay off), Strava, the calendar feed, the Apple Watch, Wear OS and Garmin
redesigns, Danish, Bengali, Czech, Persian, Indonesian, Lithuanian and Vietnamese (take upstream's
locales, rule C), the website and the routines library.

## The fork's PRs and issues upstream (2026-10-24, checked 2026-10-25, 2026-10-29, 2026-11-02, 2026-11-03, 2026-11-06, 2026-11-08, 2026-11-09, 2026-11-12, 2026-11-14, 2026-11-20, 2026-11-22, 2026-11-23, 2026-11-27, 2026-12-09, 2026-12-13 and 2026-12-23)

**2026-12-23:** 15 PRs and 8 issues of the fork are open, none on a milestone. None is in
`release-1.4.8`: no commit names one, and `sideOrder` (#1085), `startFromLast` (#1161) and `bwV`
(#1214) are not in its code, `AUTO_BACKUP_KEEP` is still 14 (#1091). Three were closed on 2026-12-14:
- **#1098** by the maintainer: "The update prompt on app open shipped in 1.4.6 (once a day at most,
  once per version)", credited. D77 stays the fork's until a merge brings that one.
- **#1081** by the maintainer as a duplicate of #671 (two cable stacks and their volume), with the
  pulley ratio idea moved there. #671 is open on the v1.4.8 milestone, not built. D43 stays.
- **#1376** by the fork, since 1.4.7's Update the routine after a workout covers it. D35 stays (D132).

The same day all 15 were rebased onto `release-1.4.8` (`e05c6adf9`) and now target it: #901, #1085,
#1090, #1091, #1156, #1157, #1158, #1161, #1214, #1235, #1237, #1361, #1362, #1375 and #1377. The
branches and commits in the tables below are the old ones. What changed in them:
- **#1235** reaches the new 1.4.8 places (Home's measurements card, the streak line of the shared
  workout, Wrapped's body row, the page-layout links, the Stats tiles). "Share as image" in the
  workout menu stays with Motivation off, as upstream has it. **#1237** still includes #1235.
- **#1090**'s "0 findings" is out of date: Trivy finds 88 on 1.4.8 and 39 on the branch, from
  advisories published since.
- **#1091** has its row in the settings search.
- CodeRabbit found seven real faults, fixed the same day: right side first did not switch off (#1085),
  a switch pause ran on into a superset partner (#1377), a starter plan with nothing left said
  "loaded" and a Japanese label (#1214), a rotation with a weekly target ignored main muscles only
  and the search missed that switch (#1157), a swap handed the cardio clock to another row (#1375).
- Upstream's `SetVideo.test.jsx` fails about every other run on plain `release-1.4.8`: a red
  `frontend` with only that file in it is not the PR's.

On **#1080** (the heart-rate strap) a user asked for it on 2026-12-15, to record everything on the
phone and send Garmin one FIT file; no answer from the maintainer.

**2026-12-13:** the ten that `release-1.4.6` carried are **released in v1.4.6** (tag `97f0c9192`)
and were closed by the maintainer on 2026-12-02, each with "Rebuilt this in 1.4.6. Thanks
@lodepav!" (#1514: "Your idea is in 1.4.6"). None shows as a GitHub merge. The 1.4.6 changelog
credits each. Searched for every open one: commit messages on all upstream branches (by number
and by key words), the 1.4.7 changelog, the code on `release-1.4.7`, and each PR's and issue's
comments and timeline. No maintainer comment, review, label or milestone on any. None is in an
upstream branch. Four meet upstream work done from someone else's issue or PR:

| # | What happened | Upstream | What the fork can drop |
|---|---|---|---|
| #1508 | Taken as is, co-authored | `8a811bed3`, v1.4.6 | Nothing of its own (the cap sync files) |
| #1510 | Taken as is, co-authored | `f3da54e72`, v1.4.6 | S74 at the 1.4.6 merge |
| #1511, #1512 | Taken as is, co-authored | `1776d67a1`, `8ac55ada5`, v1.4.6 | S73, S70 at the 1.4.6 merge |
| #1513 | Taken as is, co-authored | `e6b41e1fe`, v1.4.6 | S71 at the 1.4.6 merge |
| #1514 | Rebuilt from the idea, credited (15% off asks first) | `791faa85b`, v1.4.6; 1.4.7's MCP `log_bodyweight` asks the same (#1736) | S72 by hand at the 1.4.6 merge |
| #1374 | Rebuilt, credited (`S.warmupEffort`) | `8f2aab956`, v1.4.6 | D120's switch, onto upstream's |
| #1213 (#1079) | Rebuilt, credited, Done included | `a17b1b28d`, v1.4.6 | S50 at the 1.4.6 merge |
| #1211 (#1082) | Rebuilt, credited | `fab4ef8fa`, v1.4.6 | D36's search, once the brands are upstream's (D104 keeps them the fork's) |
| #1097 | Rebuilt, credited | `13bc50168`, v1.4.6 | Nothing: D94's feed card stays |
| #1092, #1293 | Merged | `ab2a1afb2`, `1e9139f2d`, v1.4.6 | S16 down to the tab list; #1293 is the change S63 and S67 sit on |
| #1376 | Not taken. 1.4.7's **Update the routine after a workout** (`0df0f939f`, `8f734ac19`) does the same from #1705 (cdkooistra), #1581 and #1408 (Alex-Keyes, open), with no credit to #1376; #1408's CodeRabbit summary lists #1376 as related | `release-1.4.7` | Not D35 itself (the fork's Finish sheet, D132), and #1376 was closed on 2026-12-14 |
| #1088, #1362 | Not taken. 1.4.7's weigh-in sources (`1b4485afc`, #1647 by thedandano, open) name #1088 as related: "If #1088 lands, it confirms where the numbers came from" | `release-1.4.7` | Nothing: D32 stays |
| #1093 | Not taken. THEclaudi1's #1836 (a one-side timed hold is half a muscle set, in 1.4.7) cross-references it; 1.4.7's Hold each rep (`repHold`) is a different thing | `release-1.4.7` | Nothing: D89 and S48 stay |
| #1157 | Not taken. sharishtht's issue #1865 (add or remove muscles from Weekly sets) says it touches the same four files and is compatible | none | Nothing |
| #1375 | Not taken. Only a user's comment (2026-11-30) asking for a countdown on planned cardio | none | Nothing |
| #901, #1085, #1090, #1091, #1098, #1156, #1158, #1161, #1214, #1235, #1237, #1361, #1377 | Untouched. `AUTO_BACKUP_KEEP` is still fixed at 14 (#1091), no `sideOrder` (#1085), no `startFromLast` (#1161), no `bwV` (#1214), no 5-second wheel step (#1156), no module parts (#1235), no reps side rest switch (#1377). 1.4.6's own APK notice (`9ce1a1b23`) stays the nearest to #1098, MCP routine folders (#1740) and Hevy CSV measurements (#1666) the nearest to #1158 | none | Nothing yet |
| #1077, #1078, #1080, #1081, #1087, #1159, #1236 (issues) | Untouched: no comment, no cross-reference from upstream work | none | Nothing yet |

**2026-11-08:** nothing moved. No comment or state change on any of the fork's PRs or issues, #988
unchanged since 2026-11-05 (no milestone), #849 still on v1.4.5 and #638 on v1.4.8.

**2026-11-09:** `release-1.4.5` builds nearly everything the fork still had open upstream: #807,
#813, #815, #902, #905, #906 and #931 (with #849), and the issues #900, #903, #638 and #988, each
credited in its changelog. GitHub still shows them open; upstream usually closes them by hand when
it tags. Only **#901** (equipment by group) is not in it. After the tag, close what is released with
a thank-you, and decide whether #901 is still worth offering.

**2026-11-12:** nothing moved, so the table below stands as written. No comment, close or milestone
on any of the fork's PRs or issues since 2026-11-09 (only #1084 is merged), and none of the open
ones (#901, #1085, #1090, #1091, #1092, #1097, #1098) is in `release-1.4.5`'s 153 new commits. The
timezone and shuffled-order failures of #1083 are not fixed there either. #988, #1022, #1034 and
#1042 are unchanged, though #1034's leg press and hack squat fix is in the branch. The maintainer
is in release QA (five builds in three days), so expect answers after the tag.

**2026-11-14:** two of the fork's issues now have a PR by cubetes built on them, each crediting
the fork. **#1083 → #1197**, merged into `release-1.4.5` on 2026-11-14: tests only, the timezone
fix the fork found (local dates in the streak, Community and Stats tests) plus the 19
shuffled-order failures; the fork closed the issue with thanks the same day, and `upstream-pr/streak-tz` is not needed any
more. **#1089 → #1201**, open on `release-1.4.5`: `persist` asks whether the workout moved (start,
finish, a set or exercise added or removed, a tick), typed values wait the usual 800 ms, the line
the issue drew; when it merges, compare it with the fork's own handling. #1087 is only listed as
related in #1105 (the Settings tidy-up), nothing built. The other issues (#1077 to #1082, #1088,
#1093, #1159) have no answer, no PR and nothing in the branch (`02996aae7`). None of the fork's
open PRs moved since 2026-11-12. The three small ones went out as PRs the same day, each built
on `release-1.4.5` with upstream's suite green: **#1213** (for #1079), **#1211** (for #1082) and
**#1214** (for #1159), rows below. Still issues only, waiting for an answer: #1077, #1078, #1080,
#1081, #1087, #1088 and #1093.

**2026-11-20:** every open PR was rebased onto `release-1.4.6` on 2026-11-15. New since the table
below: **#1235** and **#1237** (a switch per module part, an Exercise settings module; D102, for
#1087 and #1236), **#1293** (a day planned in the Calendar trains what was picked; D124), **#1361**
(a Timer and a Stopwatch in the header; D10, for #1078), **#1362** (Health Connect as the only
source of weigh-ins; D32, for #1088), and on 2026-11-18 **#1374** (warm-ups left unrated; D120),
**#1375** (the cardio clock; D53), **#1376** (Finish offers the routine every change; D35) and
**#1377** (an opt-in rest between sides; D70). None has a maintainer comment, review or milestone;
only CodeRabbit has answered. #1089 is closed (#1201 is in `release-1.4.6`). The live list is
`node hevier/tools/upstream-status.mjs --open`.

**2026-11-27:** nothing moved on GitHub since 2026-11-23: no maintainer comment, review, close or
milestone on any of the fork's PRs or issues (only CodeRabbit answered). But `release-1.4.6`
carries ten of them since 2026-11-24. Taken as is, co-authored: **#1508** (`8a811bed3`, the
splash-screen plugin in the cap sync files), **#1510** (`f3da54e72`), **#1511** (`1776d67a1`),
**#1512** (`8ac55ada5`) and **#1513** (`e6b41e1fe`). Rebuilt from the idea, credited: **#1374**
(`8f2aab956`), **#1514** (`791faa85b`), **#1213** for #1079 (`a17b1b28d`), **#1211** for #1082
(`fab4ef8fa`) and **#1097** (`13bc50168`). Upstream usually closes them by hand at the tag. The
maintainer's #1466 (`55f85a478`) builds devcoons's #1134 the same way. Still in no upstream
branch: #901, #1085, #1090, #1091, #1098, #1156, #1157, #1158, #1161, #1214, #1235, #1237, #1361,
#1362, #1375, #1376, #1377, and the issues #1077, #1078, #1080, #1081, #1087, #1088, #1093, #1159, #1236.

**#815 against upstream's own version** (`8a91a9c34`, 2026-11-06, "idea by @lodepav"; no comment
or review on the PR itself): taken are the workout and exercise notes, a routine's rest timers and
its rep ranges. **Left out:** the body measurements beside the weight, the routine a workout was
done from, a custom exercise's muscles and equipment from its template (and filling in an earlier
import's), and the hint when the Hevy account shows the other unit. Folders were never in #815.
The routine links and the folders are offered as #1158 (table below); the other three stay the
fork's at the 1.4.5 merge (D31). **Not worth offering after all:** D90's "under a third of last
time" check is already upstream's (`typo-check.js`), and its cardio-timer check needs D53's
count-up timer, which upstream does not have.

| # | What | State |
|---|---|---|
| #672 | Hevy titles land on the exercise Hevy's own artwork shows (D29) | Closed, 3 of its 4 commits in `release-1.4.3`. **Not taken:** the last, "map Hevy templates to the exercise their own artwork shows" (`fc5ba8450`, pushed after the review), which regenerates `hevy-id-map.js` from the thumbnails: 429 of Hevy's 451 templates mapped, where 1.4.3 has 297, so 132 still import as custom and 78 land elsewhere. **Offered again as #807** (2026-10-25, on `release-1.4.3`, regenerated there: 429 of Hevy's 503 templates mapped, 1.4.3's own title rows kept), the maintainer told why |
| #677 | Chart x-axis labels never repeat a date or a month | Closed, in `release-1.4.3` |
| #690 | Imports keep converted weights to the hundredth, Hevy notes keep line breaks (D40, D54) | Closed, in `release-1.4.3` |
| #694 | A plank or a wall sit starts as a timed hold (D55) | Closed, in `release-1.4.3`, with #717's cardio defaults, for fresh picks only |
| #735 | An exercise's rest wheel opens on the default rest (D56) | Closed; upstream's own version is in `release-1.4.3`, with its "No timer" |
| #736 | A one-arm or one-leg exercise starts per side (`pickedExerciseConfig`, D75) | Closed, in `release-1.4.3` (its rename commit too) |
| #754, #766, #767, #768 | Dependency bumps: Vite and Vitest past their CVEs, in-range bumps, mcp on zod 4, `@capacitor/assets` through npx (S44) | All closed; all four in `release-1.4.3` (#766 with #769) |
| #788 | Each exercise filed under the muscle it is known for (D74's catalogue targets) | **Released in v1.4.4** (credited); closed 2026-11-03 |
| #806 | The release gate's CVEs: body-parser, fast-uri, zod, ip-address 10.7.4, happy-dom 21 (S44) | **Released in v1.4.4** (credited); closed 2026-11-03 |
| #807 | #672's last commit: Hevy templates mapped by their artwork (D29) | **Released in v1.4.5** (credited); closed 2026-11-14 |
| #811 | Ask before logging a likely typo (D90's weight and rep checks) | **Released in v1.4.4** (credited); closed 2026-11-03 |
| #812 | How long each exercise takes (D88) | **Released in v1.4.4** (credited), a Stats card without the fork's Muscle and Gym grouping; closed 2026-11-03 |
| #813 | An exercise kept out of progression is kept out of the statistics, a deload routine's still counted (D57) | **Released in v1.4.5** (credited); closed 2026-11-14 |
| #814 | A default progression rule for the profile (D61, D69) | **Released in v1.4.4** (its commit; the changelog doesn't name it); closed 2026-11-03 |
| #815 | More from the Hevy API import: notes, rest and rep ranges, measurements, routine links, muscles (D31) | **Released in v1.4.5** (credited); closed 2026-11-14 (notes, rest timers, rep ranges) |
| #837 | Back from a page opened from a sheet keeps its place (S47) | **Released in v1.4.4** (merged 2026-10-27): seam S47 goes at the merge |
| #901 | Explorer: equipment by group, each opening on its kinds (D63; PR 1 of 3, then a gym checklist by group, then muscle groups after #900) | Open; **not in release-1.4.5** either, though its muscle half (#900) is: rebase or close it after the 1.4.5 tag. Asked on the PR 2026-11-12 whether the groups are wanted at all, with the gym checklist by group as the follow-up |
| #902 | A picked exercise starts the way it was logged last time (D55, D75, S32) | **Released in v1.4.5** (credited); closed 2026-11-14 |
| #905 | A search filtered by a gym says how many it hid (D67) | **Released in v1.4.5** (credited); closed 2026-11-14 |
| #906 | All done? for a workout left running (D60) | **Released in v1.4.5** (credited); closed 2026-11-14, grown into Forgotten workouts (45 minutes, finishes by itself) |
| #931 | Import: check each exercise's match before importing, and remember the pick (D33) | **Released in v1.4.5** (credited); closed 2026-11-14, together with #849 as one "Check and choose" step |
| #900 | Muscle filter: pick a group, or open it into its muscles (D64) | Issue closed 2026-11-14; **released in v1.4.5** with #885 (credited) |
| #903 | Show one of an exercise's other names as its name (D73, S41) | Issue closed 2026-11-14; **released in v1.4.5** as Shown as (credited) |
| #907 | Mark each set against the same set last time (D66) | Issue closed 2026-11-03; **built by upstream, released in v1.4.4** (credited): it replaces D66 at the merge |
| #638 | Split shoulders into front, side and rear delts (D65) | Issue open, on the v1.4.8 milestone, but **released in v1.4.5**: three delts and the lats apart, in every muscle map |
| #988 | Per-gym and per-brand tracking for the same exercise (RobinRHL's issue; D28, D82, D51, D96, D46, D86, D47) | Issue open; **released in v1.4.5** as Numbers per gym, with the fork's brand-as-label design credited |
| #1077 | Security gates before a release: the advisories each release fixed from the one before, Trivy and gitleaks over every tag, and six gates to suggest (D26, D38; `release-check.sh` offered as the example) | Issue opened 2026-11-09; PRs for the dependency and secret gates offered |
| #1078 | A Timer and a Stopwatch in the workout, for time that is not a set (D10) | Issue opened 2026-11-09; port offered |
| #1079 | Exercise settings during a workout keep their changes on close (D92) | Issue opened 2026-11-09; **built in release-1.4.6** from #1213's idea (`a17b1b28d`, 2026-11-24, Done included): S50 goes at the 1.4.6 merge. **PR #1213** (2026-11-14, on `release-1.4.5`, branch `upstream-pr/settings-keep-on-close`, `4c439fcfb`, suite green): `exConfigSheet`'s `opts.autosave`, the sheet saves on unmount only when what it would store differs from when it opened. S50 goes when merged. Two of upstream's `Workout.noprog` tests pressed Save there and were adapted. CodeRabbit: an exercise unit changed by a sync while the sheet is open looked like an edit (fixed 2026-11-14, the comparison runs before the unit conversion); second round: a unit switched in the sheet itself looked like one too (four more rounds, settled in `2d4f864b9`: the loads are compared per unit, or as stored where a unit has no baseline, and everything else with the opening; reviewed with no actionable comments, all threads resolved) |
| #1080 | A Bluetooth heart-rate strap recorded live (D79, D80); asks plugin or hand-written service | Issue opened 2026-11-09 |
| #1081 | Cable setups 1:1, 2:1, ×2 (D43) | Issue opened 2026-11-09; **closed 2026-12-14** as a duplicate of #671, which takes the pulley ratio idea |
| #1082 | Search by machine brand, on #988's brands (D36) | Issue opened 2026-11-09; **built in release-1.4.6** from #1211's idea (`fab4ef8fa`, 2026-11-24, in the picker, the Library and the muscle map). **PR #1211** (2026-11-14, on `release-1.4.5`, branch `upstream-pr/brand-search`, `639766dbf`, suite green): `lib/brand-search.js` on upstream's `S.exGym` brands and `entry.brand`, wired in the picker only (the Library and the explorer offered). CodeRabbit: "l ife" matches Life Fitness through the whole-query match (not changed: that match keeps the hit while a brand is typed; answered on the PR 2026-11-14). If merged, D36's picker search can move onto it once the fork's brands are upstream's (D104 keeps them the fork's for now) |
| #1083 | release-1.4.5 fails the UTC+14, Los Angeles and shuffled-order robustness runs (seen on #901; the streak weeks a day early east of UTC) | Issue opened 2026-11-09; the timezone failures are test-only (UTC dates in the tests), fix on `upstream-pr/streak-tz`, commented. **Fixed by cubetes's #1197**, merged into `release-1.4.5` on 2026-11-14 (credited); the fork closed the issue 2026-11-14 |
| #1084 | The updater falls back to the API's asset link (S56) | **Merged into release-1.4.5** (2026-11-09): S56 went with the 1.4.5 merge |
| #1085 | Right side first for a per-side exercise (D72), as `sideOrder: 'RL'` on the target | PR opened 2026-11-09 on release-1.4.5 |
| #199 | Comment: the main muscle per exercise (D76) as one piece of editable built-ins | Commented 2026-11-09 |
| #1087 | A switch for each part of a module (D102); asks to agree the part list first | Issue opened 2026-11-09 |
| #1088 | Health Connect as the only source of weigh-ins while reading from it (D32) | Issue opened 2026-11-09 |
| #1089 | Each keystroke in a live workout writes the whole profile to the file mirror at once (`workoutMoved`): 75 ms write + 9 ms localStorage per keystroke, 423 KB profile, emulator | Issue opened 2026-11-09; **cubetes's #1201** (2026-11-13, open on `release-1.4.5`, credited) builds it as the issue suggested, so no PR from the fork. Issue closed 2026-11-18; #1201 is in `release-1.4.6` (`8653d7a08`) |
| #1090 | Zepp toolchain npm overrides (S55): 62 findings to 0, tests and build unchanged | PR opened 2026-11-09 on release-1.4.5; drops S55 when merged |
| #1091 | Auto-backup: choose how many copies to keep (5, 14, 30 or 60; S52) | PR opened 2026-11-09 on release-1.4.5; drops S52 when merged (the fork sets 5) |
| #1092 | Android back goes up a page the app opened when the WebView says canGoBack false (reproduced on release-1.4.5's own build, Settings → Data & backup) | PR opened 2026-11-09 on release-1.4.5; **merged into release-1.4.6** (2026-11-23, `ab2a1afb2`): S16 keeps only the fork's tab list at the 1.4.6 merge |
| #1093 | A set of a reps exercise as a timed hold (D89, S48) | Issue opened 2026-11-09, offering a PR; S48 goes if upstream builds it |
| #1097 | History rows and workout details name the workout's gym, with two gyms or more (D94) | PR opened 2026-11-09 on release-1.4.5; **built in release-1.4.6** from its idea (`13bc50168`, 2026-11-24, upstream's workout detail sheet); the fork's own D94 stays |
| #1098 | A newer APK offers itself when the app opens, once per version, About's question with Not now (D77) | PR opened 2026-11-09 on release-1.4.5; **closed 2026-12-14**, upstream's own version is in v1.4.6 (credited). CodeRabbit (2026-11-12): the check on coming to the front asks again after an hour, an offer held back by a workout or an open sheet is made after, an update started from About counts as offered (all fixed; the fork's own UpdateNotice already stays off an open sheet, but keeps the session's answer and does not make a held-back offer until the next return to the app). Not merged, but release-1.4.6's own `9ce1a1b23` (2026-11-26) has the sideload APK say when a newer version is out, once a day and once per version, from upstream's Home |
| #1156 | The seconds wheel in steps of 5, a Settings choice (D48, S28): branch `upstream-pr/wheel-step`, `a664d632a` | PR opened 2026-11-12 on release-1.4.5 (Built on release-1.4.5 on 2026-11-12, upstream's suite green). Drops S28 when merged. CodeRabbit: the spinbuttons announce the shown duration (fixed 2026-11-12) |
| #1157 | Weekly sets per muscle: count main muscles only, off by default (D42): branch `upstream-pr/main-muscle-sets`, `3e805404e` | PR opened 2026-11-12 on release-1.4.5 (Built 2026-11-12, suite green). Upstream already counts a supporting muscle 0.4, so only the switch is new. CodeRabbit: a logged generic shoulder counts all three heads (fixed 2026-11-12) |
| #1158 | Hevy API import: workouts filed under their routine and Hevy's routine folders (D30, D31, S20), and since 2026-11-12 the rest of #815's leftovers (D31, S21): body measurements, custom exercises' muscles and equipment with the backfill, the account's unit: branch `upstream-pr/hevy-links-folders`, `8708b5194` | PR opened 2026-11-12 on release-1.4.5, extended the same day (suite green). CodeRabbit's four findings: three fixed (a 20 s limit on the optional reads, a session links only its nearest workout, a time-zone-proof test), the fourth (count updated routines in the toast) declined as upstream's own behaviour. S20 and S21 go when merged |
| #1159 | An equipment profile's body weight as a tick of its own (D62, S36): unticked, the filter hides body-weight exercises; a profile saved before counts as ticked | Issue opened 2026-11-12; **PR #1214** (2026-11-14, on `release-1.4.5`, branch `upstream-pr/bodyweight-tick`, `b0eb87967`, suite green): a saved profile carries `bwV: 1`, `bodyWeightOf(p)` in `lib/equipment.js`, the starter plans' fit follows, the Coach does not yet (said on the PR, offered as a follow-up). CodeRabbit: a custom body-weight exercise that needs your own kit follows the kit, in the library (`36af22d4e`) and in the starter fit (`0df4e42de`, second round), both fixed 2026-11-14; reading kit in the starter fit at all was declined as its own change. The fork's D62 mark must be mapped onto `bwV` at that merge; S36's body-weight half goes |
| #1161 | A routine's **Repeat last workout** switch (D69, S40): `routine.startFromLast`, the profile's "Your last session" for one routine with no rule, on upstream's own from-last path: branch `upstream-pr/routine-repeat-last`, `fbd00b6e5` | PR opened 2026-11-12 on release-1.4.5 (suite green). CodeRabbit: bands stay as last time and the MCP preview keeps a deload routine's numbers (fixed), back-off sets still apply (declined, as under the profile's setting). If merged, check whether D69's `hvProg` off can become upstream's switch on: upstream's fill copies the last set into a set not done and has no grey values, which D69 kept its own fill for |

**New since 2026-11-06 that meets the fork** (2026-11-08, titles only, none on a milestone)

**2026-11-09:** most of these are in `release-1.4.5` now, see "What release-1.4.5 brings": #1010
(routine from a past workout), #1017 and #1020 (next exercise after the rest, rest before the next
exercise), #1021 (the duration after a break), #1011 and #1012 (carries and sleds by distance),
#1016 (your own kit), #1009 (rename a custom measurement), #1040 (the contrast fixes), #1014,
#1018, #1019, #1023, #1035 and #1039. Still open: #1022, #1034, #1042.

| # | What | For the fork |
|---|---|---|
| #1022 (issue) | Routine variants: choose a gym without advancing a separate rotation | **Meets D28, D46 and D86**: the fork's answer is one routine whose slots swap to each gym's backups. Worth a comment pointing at them, as on #988. |
| #1034 (issue) | Many exercises with the wrong muscles | **Meets D74** and the fork's #788 (released in 1.4.4) and #638. If upstream fixes catalogue targets, recheck D74's name rules for custom exercises. |
| #1010 (PR) | Create a routine from imported workouts | Upstream's plan and import pages: check D33's import review and D15's routine table read a routine made this way. |
| #1017, #1020 (issues) | Auto-advance to the next exercise after the last rest; a longer rest between exercises | **Meet D70** (`rest-extra.js`, the fork's rest after every set): if built, the fork's rest bar must not start a second rest. |
| #1021 (issue) | A workout's duration sometimes saved far shorter than the session | Upstream's finish; D60 and D88 read the same times, so a fix there is the fork's too. |
| #1011, #1012 (issues) | Sled exercises logged as distance | Catalogue modes: D55's picked-exercise defaults would follow upstream's. |
| #1016 (issue) | Custom equipment | Meets D62's gym equipment filter, if built. |
| #1009 (issue) | Delete or rename custom body measurements | Upstream's Measurements, which D14's Measures reads. |
| #1036 (issue) | The Settings tour's spotlight lands wrong | Nothing: the tour is out of the fork (D100; the preset choice stays, D97). |
| #1040, #1042 (PRs) | Five contrast fixes; press feedback (quick in, slower out, hold shrink, star pop) | **Meet D17** (`hevier.css`): the fork's own colours and press styles may need the same, or win over them. |
| #1024 to #1033, #1041, #1028 | Wear OS fixes, iPhone Liquid Glass | Nothing: Wear OS is out of the fork (D100), and iOS is not built. |
| #1008, #1023, #1026, #1039 | Chinese, Bangla, Japanese, Danish | Locales: take upstream's (rule C). |
| #1013, #1014, #1015, #1018, #1019, #1025, #1032, #1035, #1037 | Tennis, Health Connect steps, video markers, Coach effort and streaming, a web image crash, Nix, first-launch language | Server, Coach, health or packaging: nothing for the fork. |

**New since 2026-11-09 that meets the fork** (2026-11-12, titles only, none on a milestone, 193 PRs open)

| # | What | For the fork |
|---|---|---|
| #1117 (issue), #1118 (PR) | The finish summary says "Next time: 0 kg · a bit lighter" with progression off and no weight in the routine | **The fork's D85** (no "Next time" without progression) hides this already. If #1118 lands, check D85 still wins, or drop it for upstream's line. |
| #1121 (issue), #1132 (PR) | The CSV import ignores AM/PM: Hevy workouts get 0-minute durations or start 12 hours early | **Meets D33 and the Hevy import the fork uses.** Check the user's Hevy CSV for it (workouts after noon, D88's durations); if it shows, the fix is upstream's importer, so follow #1132 rather than patching the fork. |
| #1105 (issue), #1120, #1122, #1123, #1126, #1127, #1129 (PRs) | Settings tidied in steps: the first screen in four headed groups, one Watches row, headings, one home for files and backups, search finding every row | **Meets D16** (the fork's Settings in five groups) and S11 / S12: expect conflicts there, and decide at that merge whether the fork's groups move onto upstream's. |
| #1134 (PR) | Move an exercise from one routine to another | D15's routine table is the fork's: a Hevy-like idea to take only if it lands. |
| #1142 (issue), #1144 (PR) | The admin panel and Settings loop on back; pop the history instead of pushing | Near the fork's #1092 and S16 (Android back): two fixes to the same history, read #1144 before rebasing #1092. |
| #1140, #1141 (issues) | Exercise facets against set-level modifiers; commonality ranking in search | Near D43's cable setups (#1081) and D28's brands as labels on a set, and the picker's order (Hevy sorts by name). Watch, nothing to build. |
| #1115 (PR), #1111 (issue) | A cardio interval measured by time, distance or calories; flights or steps for the stepmill | D53's TIME column and D105's set fields: one more field for the set row if it lands. |
| #1133 (issue) | Several sets within a superset cause progression | Nothing: progression is off in the fork (D61, D69). |
| #1139, #1143, #1149, #1151, #1100, #1107, #1108 | Watches: set types from the wrist, Wear OS rest timer, a link sign, Apple Watch pages | Nothing: Wear OS is out of the APK (D100), iOS is not built. |
| #1135 to #1138, #1145 to #1148, #1150, #1099, #1152 | Coach and ChatGPT, MCP, webhooks | Nothing (D11, Coach off). |
| #1103, #1102, #1116, #1119, #1125, #1106, #1112, #1113, #1128, #1130 | Share cards, Your year, Stats tile order, heart rate in the .fit file, FitNotes, Apple Health, Focus mode | Upstream's screens: nothing for the fork. |
