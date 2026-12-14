# Rep Room by Nida Kashif

A gym and workout web app that works offline and installs on your phone like a normal app, with its own red plate logo on the home screen.

Built for me and my gym friends at Power Fitness Gym. Every machine at the gym has its own exercises in the app.

**Live app:** https://nida-kashif.github.io/rep_room/

---

## Features

- **5,600+ exercises.** Each one has step-by-step instructions, a guided step mode, coaching notes and suggested sets and reps for your goal.
- **Body maps.** A front and back muscle map shows the main muscle in red and the helping muscles in yellow. Tap a muscle to find exercises for it.
- **Video demos.** 28 core exercises have a hand-picked YouTube form video. Every other exercise has a one-tap YouTube search.
- **My Gym: Power Fitness.** 29 machines grouped by area (cardio, chest, legs, shoulders and arms, back, cables), each with the exercises you can do on it. A filter shows only the exercises your gym's machines support.
- **Daily program.** Every day already planned for Beginner (4 days), Intermediate (5) and Advanced (6): upper body, lower body, core and cardio, full body, and more. Each day has a warm-up, machine and dumbbell work, and a finisher with jumping jacks, jump rope, mountain climbers, burpees or jump squats. Open the app and tap Start.
- **❤️ Heart-safe program.** For heart patients (stents, angioplasty, after a heart attack): Stage 1 to Stage 3, built around walking, light machine work, long warm-ups and cool-downs, with a safety check before every session and the warning signs to stop. Only to be started with a cardiologist's OK.
- **Seniors 60+ program.** Gentle, Active and Fit levels with light machine work, walking, cycling and daily balance practice (single-leg stands, heel-to-toe walks), following WHO and NHS advice for older adults.
- **Home Workout program.** No gym needed: own body weight plus a chair, wall, towel, stairs and water bottles or a backpack. Beginner (4 days), Intermediate (5 days) and Advanced (6 days) with Full Body, Upper & Core, Lower & Glutes, Cardio HIIT & Abs and Stretch days.
- **Kettlebell program.** One kettlebell, at home or at the gym: Full Body, Lower & Core, Upper & Core and Conditioning days. Beginner (deadlifts before swings), Intermediate and Advanced (single-leg deadlifts, snatches, thrusters).
- **12-week plan for Heart-safe, Seniors 60+, Home Workout and Kettlebell.** Week by week: how long to walk, which level, and one tip. The week moves forward every Monday, and the app asks before moving up a level.
- **Weekly plans.** Six ready-made plans: Power Fitness machines, Push/Pull/Legs, Upper/Lower, Full Body, 5×5 and Beginner. You can also build your own.
- **Workout logger.** Tracks weight and reps for each set. A rest timer starts with a beep when you finish a set, and the app flags a new personal record.
- **Progressive overload.** Each exercise tells you whether to go up in weight, stay where you are, or drop a little, based on your last session.
- **Calorie calculator.** Works out daily calories plus protein, carbs and fat for your goal, and shows each step of the math (Mifflin-St Jeor formula).
- **Ramadan mode.** Plans around your sehri and iftar times: when to train, lighter sessions, a water plan, and your calories split across sehri, iftar and after Taraweeh.
- **Progress.** Weekly volume, a muscle heatmap, best lifts with estimated one-rep max, and a body weight log.
- **Private.** Everything is saved on your own phone. There is no account and nothing goes to a server.

---

## Animated exercises
Every exercise page has a "How it moves" animation: a figure doing the movement with the right equipment, the main muscle in red and helper muscles in yellow. The workout screen shows a small animation next to each exercise.

## V-Taper program
A 12-week gym plan for a wide back, broad shoulders and a narrow waist: lat pulldowns, pull-ups, straight-arm pulldowns, lateral raises (2–3 times a week), rear delts and core. Beginner (3 days), Intermediate (4 days) and Advanced (5 days), with a shoulder-to-waist ratio check.

## Desi High-Protein Diet
Open it from Home. It uses your calorie calculator result to show your daily protein target, a full day of Pakistani home food sized to your calories (with or without meat), a list of desi protein foods, and a tracker to tick off today's protein.

## Machine scanner 📷

On **My Gym**, tap **Scan** and take a photo of any machine. Rep Room recognises it with Google's Gemini AI and shows the exercises you can do on it, plus a setup tip. If it picks the wrong machine, tap **Wrong machine?** and choose it from the list.

Each person adds their own free Gemini API key once (from aistudio.google.com/apikey). The key is saved only on their phone, and the photo is sent to Google only when they scan. The scanner needs the internet.

## Friends leaderboard (Google Sheet)

The Friends tab shows a weekly leaderboard for your gym group. The data lives in a Google Sheet you own, run by a small Google Apps Script ([`server/leaderboard.gs`](server/leaderboard.gs)). Only each person's name and weekly totals are shared; plans and history stay on their phones.

**One-time setup (owner):**
1. Create a new Google Sheet, for example "Rep Room Leaderboard".
2. In the Sheet: **Extensions → Apps Script**. Delete what is there and paste everything from `server/leaderboard.gs`. Save.
3. **Deploy → New deployment →** type **Web app**. Execute as: **Me**. Who has access: **Anyone**. Click **Deploy** and allow the permissions Google asks for.
4. Copy the **Web app URL** (it ends in `/exec`).
5. Put it in `index.html` as `BOARD_URL_DEFAULT`, or paste it in the app under Friends.

**Friends:** open the app, go to **Friends**, type a name and the group code (for example `POWERFIT`). Every finished workout updates the board.

Anyone who has the link and the group code can post to the board, so share it only with your group. You can delete rows in the Sheet at any time.

---

## Install on your phone

**Android (Chrome)**
1. Open the live app link.
2. Tap **Install Rep Room on your phone** on the Home screen, or open the menu ⋮ and choose **Install app**.

**iPhone (Safari)**
1. Open the live app link in Safari.
2. Tap the Share button, then **Add to Home Screen**.

Either way, the red plate logo and the name **Rep Room** appear on your home screen. After the first open, the app works without internet.

### Moving your data to a new phone
Open Settings (⋯), tap **Copy backup**, and send the text to yourself. On the new phone, open Settings, tap **Restore from backup** and paste it in.

---

## Hosting

The app is plain static files with no build step, so it runs on GitHub Pages, Netlify or any HTTPS host.

**GitHub Pages:** go to **Settings → Pages**, choose **Deploy from a branch**, pick **main** and the **/ (root)** folder, then Save.

### Updating
After you change any file, also open `sw.js` and raise `VERSION` (for example from `reproom-v1` to `reproom-v2`). Installed phones only pick up the new files when this number changes.

### Files

| File | What it is |
|---|---|
| `index.html` | The whole app (HTML, CSS and JavaScript in one file) |
| `exercises.json` | The exercise library |
| `body.json` | Body map outlines |
| `manifest.webmanifest` | App name, colours and icons for installing |
| `sw.js` | Service worker for offline use |
| `icons/` | App icons (192, 512, maskable, Apple touch) |
| `LICENSE` | GNU AGPL v3.0 licence text |
| `server/leaderboard.gs` | Google Apps Script for the friends leaderboard |
| `NOTICE.txt` | Credits and licence details |

---

## Credits and licence

- Exercise names, muscles and instructions come from the open-source [openGym](https://github.com/DuarteSantos8/openGym) catalogue (AGPL-3.0). Part of that text comes from ExerciseDB (MIT).
- Body map outlines are from MuscleMap by Melih Colpan (MIT).
- No images or animations from the Gym visual library are included.
- The YouTube videos belong to their creators and open on YouTube.

This project is licensed under the **GNU Affero General Public License v3.0**: see [`LICENSE`](LICENSE). The exercise data comes from an AGPL-3.0 project, so the whole app uses the same licence, and this repository stays public with its full source. If you share or host this app, keep `LICENSE` and `NOTICE.txt` with it.

Personal, non-commercial use. This app gives general fitness information, not medical advice. If you have a health condition, are pregnant, or are training while fasting with a medical concern, check with your doctor first.

---

© Nida Kashif · Digital Qalam
