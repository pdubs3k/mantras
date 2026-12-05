MANTRAS
=======
Calendar log, per-person streaks and a mantra list, synced live between phones.

ALREADY UPLOADED THE OLD VERSION? UPDATE IT
  1. Open your our-wins repository on github.com.
  2. Click "Add file" > "Upload files". Drag in ALL the files from this
     folder (the files, not the zip), including font.woff2. Same names replace
     the old ones. Then "Commit changes". If font-italic.woff2 is there from
     an earlier update, it's no longer used and can be deleted or left.
  3. In Firebase: Realtime Database > Rules tab. Replace everything with the
     new firebase-rules.json and tap Publish. Goal roadmaps, cheers, pattern
     locks and phone notifications need the December 2026 rules; until then
     roadmaps, cheers and patterns stay on the phone that made them,
     notifications can't be turned on, and everything else keeps syncing.
  4. Wait a minute, then fully close and reopen the app on each phone,
     twice if needed. Your saved logs and sync carry over.
  If the old version still shows: make sure the files on GitHub are the new
  ones, wait a few minutes, then fully close the app and open it again. On a
  computer, press Ctrl+Shift+R (Cmd+Shift+R on a Mac). From this version on,
  updates load on their own the next time it's opened.
  The old home screen icon may keep its old name and picture. To get the new
  ones, delete the icon and add it to the home screen again. On iPhone, only
  do that while sync is on and shows "Synced", because removing the icon
  erases that phone's copy.

FIRST-TIME SETUP

1. Make the free sync database (Firebase, free plan)
   a. Go to console.firebase.google.com and sign in with a Google account.
   b. Create a project (any name). You can turn Analytics off.
   c. Left menu: Realtime Database (under Build) > Create Database.
      Any location, "Start in locked mode", Enable.
   d. Rules tab: replace everything with firebase-rules.json, Publish.
   e. Data tab: copy the address at the top
      (https://....firebaseio.com or https://....firebasedatabase.app).

2. Put it online (free, GitHub Pages)
   a. github.com > "+" > New repository > Public > Create.
   b. "uploading an existing file" > drag in ALL files > Commit changes.
   c. Settings > Pages > Branch "main", "/ (root)" > Save.
   d. Your address appears after a minute: https://YOUR-NAME.github.io/REPO/

3. Install on each phone
   iPhone:  Safari > Share > Add to Home Screen.
   Android: Chrome > menu > Add to Home screen / Install app.

4. Connect
   You:    open it, add your name, gear > Start a new shared journal >
           paste the address from 1e > Start > Send invite.
   Friend: open it, add their name, gear > paste the whole invite under
           Invite > Join.

5. Daily reminder (each phone): gear > pick a time > iPhone calendar
   (tap Add All) or Google Calendar (check it repeats daily, Save). For
   single mantras at other times, use the calendar button under each mantra.

USING IT
  - Each time it opens, tap your name. Tap the name button at the top to switch.
  - Calendar: tap a day. Each person has one note per day, and that day's
    streak results are listed under each name. You can write your own note and
    log your own streaks there; everyone else's are shown read-only.
    Each name has its own color (white, black or light gray) on every phone;
    a day shared by several people shows their colors split. The calendar
    runs November 2026 through May 2027 (start month is in Settings).
  - Streaks: "Add new streak", pick "Done / not done" or "Number" with a unit
    (minutes, reps, pages...). Log today from the streak row. Tap the streak's
    name for its full day-by-day log, where you can fill in or fix past days.
    Everyone sees everyone's streaks and logs. You can only change your own.
  - Streaks list under each name with Current streak, Best streak and Days
    since first log. Number streaks also show "X today, Y/Z total, A average":
    today's amount, everything logged so far over the number of days logged,
    and the average per logged day.
  - Weekly streaks: "Streak counts" (when adding a streak, or in the streak's
    sheet) can be "Days in a row" or "Weeks with N days logged". Weeks run
    Sunday to Saturday like the calendar. A week counts once it has N logged
    days; this week joins the streak as soon as it gets there, and until then
    the streak counts back from last week. Weekly streaks also show the
    average days logged per week over the last 4 full weeks (fewer for a new
    streak) with a small "below goal" tag when it's under N.
  - Number streaks show their average amount per week over the same window.
    Set a Weekly goal in the streak's sheet to get the "below goal" tag there
    too.
  - Stats to show: in a streak's sheet, tick the stats that streak shows
    (current streak, best streak, best weekly streak, this week, average days
    per week, days since first log, the 14-day squares, and for number streaks
    today's amount, total, daily average and amount per week). Newer ones:
    Change vs last week (this week so far against the same days last week,
    like "+2 days logged" or "+3 Hours"), Lifetime total, and for number
    streaks Highest value logged. Each choice has a tag saying whether it's
    for All streaks or Value streaks only; value-only ones are greyed out on
    done / not done streaks.
  - Milestone badges: a small star badge beside a streak's name once its
    current run reaches 7, 30 or 100 days in a row (Calendar log included).
    Streaks that count weeks get badges at 4, 12 and 52 weeks in a row.
  - The chart button beside each streak (and beside Calendar log) opens
    Trends and Heatmap. Trends shows a bar chart for the past week or month
    (a bar per day), 6 months (a bar per week, with the weekly goal as a
    dashed line, or a note when the goal is above the chart) or 12 months (a
    bar per month). The chart's top is 125% of its highest bar. Heatmap shows
    the last 12 months, a square per day.
  - Daily reminder: in Settings pick a time, then iPhone calendar or Google
    Calendar. It adds a repeating event with an alert, so the phone shows a
    regular notification at that time saying "Update your streaks and read
    your mantras" (or a mantra you pick under Notification text). After
    changing it, delete the old reminder event in your calendar and add it
    again.
  - Phone notifications (no calendar needed): Settings > Phone notifications.
    One person sets it up once for the journal:
      1. Make sure the newest firebase-rules.json is pasted in Firebase.
      2. Tap Set up notifications, then Copy setup key.
      3. On github.com open this repository > Settings > Secrets and
         variables > Actions > New repository secret. Name: MANTRAS_PUSH.
         Secret: paste the key. Add secret. Keep the key private: like the
         invite, it opens the journal.
      4. Optional test: Actions tab > Phone notifications > Run workflow,
         tick "Send to every phone now", Run workflow.
    Then on each phone: pick a time and tap Turn on for this phone, then
    Allow. iPhone: it must be opened from the home screen icon (iOS 16.4 or
    later); in a Safari tab it can't. Android: works in Chrome or the
    installed app. GitHub's free timer checks every 15 minutes and is often
    late, so a reminder can come up to about half an hour after the time.
    If GitHub ever pauses it (Actions tab shows the workflow disabled), tap
    Enable workflow there.
  - Single mantras on your calendar: the small calendar button under any
    mantra opens Add to calendar. Pick a time and a repeat (every day,
    weekdays, weekends, once a week or just once), then iPhone calendar (tap
    Add All) or Google Calendar (tap Save). The mantra itself pops up as the
    notification. Add more mantras, or the same one at other times, to see
    several through the day. Google Calendar alerts follow your own Google
    Calendar notification setting; on Android, use the Google Calendar
    button.
  - Pattern lock: Settings > Pattern lock > Set a pattern. Draw across the
    dots (at least 4), or tap them in order and tap Done, then draw it again.
    After that, picking your name on any synced phone asks for the pattern.
    Change pattern and Remove pattern ask for the current one first. Forgot
    it? Tap Forgot pattern on the lock screen and draw a new one. This keeps
    names from getting mixed up; it isn't a password, since anyone with the
    invite can reset it. Only a scrambled (hashed) copy is saved. Needs the
    December 2026 rules to reach the other phones.
  - Removing a name: Settings > Names > Edit names, then Remove next to it.
    The confirm says how many notes, mantras and streaks go with it. That name
    and everything it added disappear from every phone. Anyone with the journal can do this, so only
    share the invite with people you trust. The same name can be added again
    later, but it starts empty.
  - Days with a note from anyone show "..." (with the quote marks) under the date.
  - Mantras: tap Add at the bottom, write, tap Save. Line breaks you type are
    kept. Each one is signed with your name. Tap one of yours to edit or
    delete it; others' are read-only. The font is Cormorant Garamond (free,
    see FONT-LICENSE.txt) and works offline.

  - Goal roadmap (bottom right): pick a name to see that person's roadmaps.
    On your own page, "Add new roadmap" asks for the ultimate goal, which
    becomes the top box. Open a roadmap to see it full screen: drag to move
    around, pinch (or the + and - buttons, or Ctrl + scroll on a computer) to
    zoom, and the corners button to see the whole roadmap. Tap Edit on your own
    roadmap, then tap a box for Edit text, Target date, Add subgroup (up to 5
    per box) and Delete (deleting a box also deletes the boxes below it; on
    the top box it deletes the whole roadmap). Drag a box to move it. Tap Done for view mode.
    Straight lines run from each box to the middle of the boxes below it.
    The circle beside each box checks it off and crosses out its text, along
    with every box below it. Unchecking a box also unchecks the boxes above it.
    A box with subgroups shows how many of the boxes below it are done, like
    "3 of 5 done", so the top box shows progress on the whole roadmap. In edit
    mode, Target date sets an optional finish-by date that shows on the box
    and turns faint once it has passed.
    Link a log ties a box to your Calendar log or one of your streaks. The box
    then shows a small pill with its name and how many times it's been
    logged; tap the pill to see the dates.
    Checking off a box marks that day on the calendar with a check badge in
    the owner's color (several people's badges overlap side by side). Tapping
    the day shows "Goal Completed: ...!" for the highest box finished that
    day in each roadmap.
    Cheers: on a finished box that someone else checked off, a Cheer button
    shows on the box and beside "Goal Completed" in the day sheet. Tapping it
    adds a small clapping-hands icon in your color next to the goal, so the
    other person sees who cheered; tap again to take it back. Unchecking and
    rechecking a box later starts its cheers fresh.
    Sharing: on your own roadmap, the person button at the top opens Share
    roadmap. Tap a name to share it; that person can then edit it and check
    off boxes too, and it shows in their list marked "shared by" you. Only the
    owner can share or delete the whole roadmap. Someone it's shared with can
    open the same button to leave it. On a shared roadmap the calendar badge
    for a box uses the color of whoever checked it off.
    Everyone can view everyone's roadmaps but only change their own (or
    ones shared with them) in the app. As with names, this isn't a lock: the database has no logins, so it
    can't check who is who.

GOOD TO KNOW
  - Privacy: no login. The invite holds a 32-character random code, and the
    database rules only let in someone with that exact code. Anyone with the
    invite can read and add. Only send it to your friend.
  - Names aren't passwords. Anyone using the app can pick any name.
  - Works offline; changes sync when back online.
  - Backup: gear > Backup and more > Save a backup saves everything (logs,
    mantras, streaks, roadmaps, cheers) as one file; Restore a backup merges
    a file back in without deleting anything. The line under the buttons
    shows when this phone last saved one, and the calendar shows a reminder
    once it's been over a month (Not now hides it for a week).
  - Calendar start month: gear > Backup and more (set to Dec 2026 to May 2027).
  - After changing any file yourself, bump VERSION in sw.js.
  - Uploading by hand instead of syncing the repository? Also upload the
    push folder (send.mjs) and .github/workflows/notify.yml, or phone
    notifications won't be sent.
