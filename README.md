<p align="center">
  <img src="docs/images/icon.png" width="128" height="128" alt="Tabsworth icon">
</p>

<h1 align="center">Tabsworth</h1>

<p align="center">
  <strong>Start a sentence and your Mac will finish it. Text suggestions, screenshots and Mac stats in one menu bar app.</strong>
</p>

<p align="center">
  <a href="https://github.com/pat1990r/Tabsworth/releases/latest"><img src="https://img.shields.io/github/v/release/pat1990r/Tabsworth?label=download&style=for-the-badge&color=4353db" alt="Download the latest version"></a>
  &nbsp;
  <img src="https://img.shields.io/badge/macOS-26%20Tahoe%20or%20later-17171a?style=for-the-badge&logo=apple&logoColor=white" alt="macOS 26 or later">
</p>

<p align="center">
  <img src="docs/images/panel.png" width="320" alt="Tabsworth's menu bar panel with readings for each part of the Mac, device batteries and capture buttons">
</p>

Tabsworth is a small, native menu bar app for macOS. It used to be called Atrium, and your settings, licence and screenshots carry over. It brings together three things you use all day:

- **Type**: grey suggestions as you type, in any app, from a language model that runs on your Mac, plus email templates, your own words, snippets, Writing Tools and dictation.
- **Screenshots**: area, window, screen and scrolling captures, an editor you can reopen later, markup on your iPad, text search and screen recording.
- **Stats**: CPU, memory, disk, network and batteries (your AirPods too) in the menu bar, on your desktop and in Control Centre, with alerts and a switch to keep your Mac awake.

It looks and behaves like part of macOS: a drop-down panel like Apple's own menus, Settings laid out like System Settings, no Dock icon, and nothing in the way until you need it.

---

## Type

<p align="center">
  <img src="docs/images/type-suggestion.png" width="720" alt="A grey inline suggestion after the last typed word in TextEdit">
</p>

- **Inline suggestions.** Grey words appear right after the last word you typed, in Mail, Notes, Slack, Word, your browser and nearly everywhere else. Press **Tab** to take the next word, or **⌥Tab** to take the whole suggestion. If Tabsworth can't tell exactly where your text ends, it shows nothing rather than something in the wrong place.
- **Proofread.** Select text and press **⌃⌥⌘G**. Corrections appear in place, the old words struck through and the new ones underlined.
- **Dictation.** Turn it on in Settings › Dictation. Click in any text box, press **⌃⌥⌘T** (or hold **Right Option**) and speak. Your words go in when you finish, and **Esc** cancels. Speech is turned into text on your Mac by Apple's speech engine, or by Whisper if you download one of its models in Settings › Dictation › Speech Engine. Um, er and repeated words are tidied away, with **Use What I Said** to put back exactly what you said.
- **Writing Tools.** Select text and press **⌃⌥⌘E** to rewrite it as Professional, Friendly, Formal or Concise, or to restructure, pull out key points, summarise or compose from a request. **Replace** puts the result in place of your selection.
- **Your own Writing Tools commands.** Add up to six in Settings › Writing Tools › Writing Tools Commands, such as "Turn this into a bullet list". They show under the built-in ones.
- **Your Words.** Add names, places and work terms in Settings › Type › Your Words. Type never marks them as typos, finishes them after the first three letters and spells them the way you wrote them. Dictation uses the same list.
- **Your Phrases.** Type learns phrases you've written three times or more and offers them as soon as you start one. See them, save one as a snippet or forget it in Settings › Type › Your Phrases. They are worked out on your Mac and never contain a number or a day.
- **Email templates.** Press **⌃⌥⌘S** in any app for a small list of emails you send often, then press Return to put one in with its bold text, links and lists. Pin the ones you use most, fill in blanks such as `{name}` as it goes in, and press **⌘E** to adjust one email with Writing Tools first. Select a message before you open the list and the closest template goes to the top, worked out on your Mac. Add yours in Settings › Type › Templates and Snippets.
- **Snippets.** Set up short codes in Settings › Type › Templates and Snippets. Type a code such as `;addr` and its text shows after it in grey; press **Tab** to swap it in. A snippet can run over several lines and fill in the date, time or day.
- **Per-app tone.** Give each app or website its own tone (Casual, Neutral, Formal or your own words), so suggestions in Slack sound different from suggestions in Outlook.
- **Your rules.** Turn Type off for any app or website, add your own instructions, and see how many words Tabsworth has completed for you. Type waits until you start typing on a new line before it suggests anything. It works in Microsoft Teams, Copilot, Messages and apps built on web technology such as Slack, Discord and Notion, and wakes itself up if one of them goes quiet.

<p align="center">
  <img src="docs/images/templates.png" width="620" alt="The email templates list, with the best match at the top and a preview beside it">
</p>

<p align="center">
  <img src="docs/images/writing-tools.png" width="720" alt="The Writing Tools panel with a professional rewrite of a rough message">
</p>

## Screenshots

<p align="center">
  <img src="docs/images/editor.png" width="760" alt="Tabsworth's screenshot editor with an arrow, a label and a blurred email address">
</p>

- **Every kind of capture.** Area, window, full screen, repeat last area, delayed, and **scrolling capture** that scrolls a page one step at a time and stitches it into one tall image. It stops at the bottom by itself, and Esc keeps what it has so far.
- **Exact area screenshots.** A magnifier and the selection's size follow the pointer while you drag. Press **Shift** to hide or show the magnifier. The window picker names both the app and the window.
- **A calm editor.** Tools sit in the title bar like Preview's Markup: arrows, boxes, ovals, lines, text, speech bubbles, highlighter, pen, numbered counters, crop and hide. The tool in hand is highlighted in blue and its options sit in a small floating bar at the bottom. Everything is undoable.
- **Annotate on iPad.** Click the iPad button next to Share, or press **⇧⌘A**. Apple's Markup opens: click **Annotate on iOS Device**, pick your iPad or iPhone, draw with Apple Pencil and tap Done. The picture comes straight back to the editor, and ⌘Z undoes it. Both devices need the same Apple Account, with Wi-Fi, Bluetooth and Handoff on.
- **Edit a screenshot again.** **Recent Screenshots** (**⌃⌥⌘H**) keeps the last 20 screenshots you opened in the editor. Open one and every arrow, box and label is still there to move or change.
- **Saved styles.** Keep your favourite arrow or box look as a style and pick it with one key (1 to 9).
- **Hide Personal Info.** One click covers email addresses, phone numbers, card numbers, street addresses, passwords and API keys, IP addresses and faces with pixelate or black bars. Untick any you want to keep.
- **Search your screenshots.** Press **⌃⌥⌘L** and type any word that appears *in* a screenshot. Tabsworth reads the text of your captures on your Mac.
- **Screen recording.** Press **⌃⌥⌘5** for a record bar like the one in macOS: pick Window, Area or Screen, choose a microphone, mouse clicks, Mac sound and a countdown under Options, then press the red Record button. Turn on **Zoom In on Clicks** and the video moves in where you click, or show the keys you press, shortcuts only or all of them. Trim it, then save as **MP4** or **GIF** with the file size shown before you save.
- **Handy extras.** Copy text or a QR code from anything on screen, pin a capture on top of other windows, measure with the ruler and pick colours.

<p align="center">
  <img src="docs/images/loupe.png" width="640" alt="Selecting an area, with the magnifier and the selection's size beside the pointer">
</p>

<p align="center">
  <img src="docs/images/recording-bar.png" width="640" alt="The screen recording bar: Window, Area or Screen, Options and Record">
</p>

## Menu bar stats

<p align="center">
  <img src="docs/images/menubar-item.png" height="54" alt="Tabsworth's readings in the menu bar">
</p>

- **Pick what shows, and how.** CPU, memory, disk, battery and network speed, in the order you like, in 18 styles: symbol and value, gauges, rings, level bars, a graph, value over label, pairs, capsules, Calm (one small gauge until something is busy), Bow tie (no readings at all, or switch the bow tie on beside them), a Live Activity pill and more. Any reading can turn orange when it gets busy, and Settings shows each style as a picture on your own wallpaper colour.
- **One item, or one for each reading.** Show each reading as its own menu bar item and ⌘-drag them wherever you like, with Standard, Compact or Tight spacing and a colour for each reading.
- **A panel like Apple's menus.** Click the menu bar item for a drop-down panel in one of five styles: Full, Compact, Control Centre, Widgets, or Menu List (like the Wi-Fi and Bluetooth menus). Its Capture module puts Area, Window, Screen and Record one click away. It never scrolls: on a smaller screen it closes up or uses columns.
- **A bow tie of its own.** A small bow tie at the top of the panel has a soft glow that warms as your Mac gets busy, and changes for a few days a year. Turn it off in Settings › General › Personality.
- **The detail behind each number.** Open a reading to see a graph over 1 minute, 10 minutes or 1 hour, the apps using the most of it, per-core load, memory pressure and swap, battery health, cycles and level over the last 24 hours, and plugged-in drives with an Eject button.
- **Bluetooth batteries.** See your AirPods (each earbud and the case), Magic Keyboard, Mouse and Trackpad in the panel, the widget or the menu bar.
- **A desktop widget and Control Centre.** Add Tabsworth's readings to your desktop or Notification Centre in three sizes; the large one also has your device batteries and buttons for a screenshot, a recording and Keep Awake. Put Keep Awake, Screenshot Area, Screenshot Window, Record Screen, Dictate and Writing Tools in Control Centre or the menu bar from Control Centre › Edit Controls.
- **Alerts.** Get a notification when something needs you, such as the processor staying above 90% for 5 minutes, the battery falling below 20% or your AirPods running low. Choose your rules in Settings › Alerts.
- **Gentle reminders.** The panel shows when a macOS update is waiting and when your Mac last restarted. Turn on a reminder for either in Settings › Alerts. Tabsworth never updates or restarts your Mac by itself.
- **App-hog warning.** When an app uses lots of CPU for minutes on end, or too much memory while memory is tight, Tabsworth shows an orange dot and offers to quit it.
- **Keep Awake.** One switch in the panel stops your Mac and display from sleeping for 15 minutes, an hour, two hours, until morning or until you turn it off, with a cup in the menu bar showing the time left. Settings › Keep Awake can also keep it on while Tabsworth records or while chosen apps are open, and it stops by itself when the battery runs low.
- **Your buttons, your order.** Choose which capture buttons come first in Settings › Drop-down Panel › Buttons. Everything else is in the panel's More menu, with its keyboard shortcut.

<table>
  <tr>
    <td><img src="docs/images/settings-menubar.png" alt="Settings, Menu Bar pane, with a live preview of the menu bar item"></td>
    <td><img src="docs/images/settings-type.png" alt="Settings, Type pane"></td>
  </tr>
  <tr>
    <td align="center"><sub>Pick your readings, with a live preview</sub></td>
    <td align="center"><sub>Type settings: rules, your words, snippets, history and the model</sub></td>
  </tr>
</table>

---

## Getting started

After you install Tabsworth, a short guide asks whether to sync with iCloud and which features you want: Mac stats, Type, screenshots and recording, or dictation. It sets up only those, each with its own permission, and what you leave out stays off. Then look for Tabsworth's icon at the top right of your screen: click it for the panel, or right-click it for Settings and Quit.

Settings is laid out like System Settings. Type in the search field at the top of the sidebar to find any setting, and each page opens with a picture of what it changes. Your licence and version are in the Tabsworth card at the top. To add the widget, click and hold the desktop, choose **Edit Widgets** and look for Tabsworth; Settings › General › Widgets & Control Centre shows how.

These keys work everywhere. You can change any of them in Settings.

| Keys | What it does |
|---|---|
| **Tab** / **⌥Tab** | Take the next word / the whole grey suggestion |
| **⌃⌥⌘G** | Proofread the selected text |
| **⌃⌥⌘E** | Writing Tools for the selected text |
| **⌃⌥⌘S** | Open your email templates |
| **⌃⌥⌘T**, or hold **Right Option** | Dictate (turn it on in the setup guide or Settings › Dictation) |
| **⌃⌥⌘1** | Capture the entire screen |
| **⌃⌥⌘2** | Capture a selected area |
| **⌃⌥⌘3** | Capture a window |
| **⌃⌥⌘4** | Scrolling capture |
| **⌃⌥⌘O** | Copy the text (or QR code) from part of the screen |
| **⌃⌥⌘5** | Record the screen |
| **⌃⌥⌘L** | Search your screenshots |
| **⌃⌥⌘H** | Recent Screenshots, to edit one again |
| **⇧⌘A** | In the editor: Annotate on iPad |

Prefer the macOS keys? Settings › Screenshots › Shortcuts › **Use ⇧⌘3 and ⇧⌘4** puts screenshots on the keys you already know.

**Shortcuts and Siri.** Tabsworth adds actions to the Shortcuts app: take a screenshot (area, window, front window, full screen, scrolling, text or QR code, or delayed), start or stop a recording, open Recent Screenshots, keep your Mac awake, start dictation, or turn Type on or off. The main ones also run by name from Spotlight or Siri.

## How it works, and your privacy

Tabsworth does its work on your Mac. What you type and capture stays there, unless you turn on history sync, which sends your saved writing to your other Macs through your own iCloud, sealed so only they can open it.

| | What happens |
|---|---|
| **Suggestions and Writing Tools** | Run on a language model on your Mac (MiniCPM5 or Qwen 3.5, through [llama.cpp](https://github.com/ggml-org/llama.cpp)), or on Apple Intelligence for Writing Tools. Tabsworth downloads the model once, during setup. After that, Type works with no internet connection. |
| **Reading what you type** | Tabsworth uses macOS Accessibility to see the text around the cursor, so it can suggest the next words. Tabsworth stays out of password fields. |
| **Typing history** | Off until you turn on **Remember what I write**. It's then kept on your Mac, encrypted, to make suggestions more personal. You can see it, delete it or turn it off in Settings › Type › Advanced… › History. |
| **Dictation (optional)** | Off until you turn it on. Apple's speech engine turns your voice into text on your Mac. macOS downloads its speech model once per language, the first time you dictate. If you choose Whisper instead, its model downloads from Hugging Face only when you click Download. Audio is never saved or sent anywhere, and dictation stays out of password fields. |
| **Screenshots and search** | Saved where you choose. Text search and Hide Personal Info use Apple's on-device Vision framework. Recent Screenshots keeps its copies on your Mac, and you can turn it off or clear it in Settings › Screenshots › Editor. Annotate on iPad goes straight to your own iPad through Apple's Continuity. |
| **iCloud sync (optional)** | Settings and shortcut keys sync between your Macs through your own iCloud account. It's off until you choose it in the setup guide or in Settings › General. If you updated from 2.8.1 or earlier with sync on, it stays on. Which dictation engine you use stays on each Mac, since its model is downloaded there. Typing-history sync is a separate switch, off by default, and is end-to-end encrypted. |
| **Crash reports (optional)** | Off until you turn them on in Settings › General. If Tabsworth crashes, the report stays on your Mac and Tabsworth shows it to you next time. Nothing is sent unless you choose **Open on GitHub…** and submit the issue yourself. A report never includes what you type, what's on screen or your Type history. |
| **Network** | Tabsworth only goes online to download a model, to check for updates on this page, to check your licence key with Gumroad, and to sync your settings through your own iCloud if you choose to. Your saved writing syncs only if you turn on history sync. Without a key it never contacts Gumroad. With one, it checks about once a week, and sends the key and nothing you type or capture. There are no analytics and no accounts. |

Tabsworth uses two permissions, and the setup guide asks for each only if you pick a feature that needs it: **Accessibility** (for Type and dictation) and **Screen Recording** (for screenshots, and for Type to read text in some apps). macOS 27.3 calls the first one **System & App Protection Override**, and you add Tabsworth to it yourself in System Settings. macOS asks for the microphone the first time you dictate or record with sound, and Tabsworth only listens while you're dictating or recording.

## Price

Try Tabsworth free for 30 days. After that, a licence is a one-time purchase of **£14.99** from [Gumroad](https://patronus74.gumroad.com/l/atrium). There's no subscription, and one key works on up to 10 of your Macs. Enter it in Settings › Tabsworth. Without a key, the menu bar stats and Keep Awake stay free.

## Install

1. [Download Tabsworth](https://github.com/pat1990r/Tabsworth/releases/latest/download/Tabsworth.dmg).
2. Open it and drag **Tabsworth** into **Applications**.
3. Open Tabsworth from Applications. A short guide walks you through the two permissions, downloads the language model (about 1.6 GB) and shows you a first suggestion.

Tabsworth is signed with an Apple Developer ID and notarised by Apple, so it opens without warnings.

## Update

Tabsworth updates itself. It checks this page once a day and offers new versions as they come out. To check now, open **Settings › Tabsworth › Check for Updates**.

## System requirements

- **macOS 26 Tahoe** or later
- A Mac with **Apple silicon**. Tabsworth doesn't open on Intel Macs
- About **2 GB** of free space for the suggestions model (3 GB for the Sharper one), plus about **3 GB** more if you add a Writing Tools model instead of using Apple Intelligence

## What's new

See the [release notes](https://github.com/pat1990r/Tabsworth/releases) for every version, or [CHANGELOG.md](CHANGELOG.md).

## Feedback

Found a problem or have an idea? [Open an issue](https://github.com/pat1990r/Tabsworth/issues), or use **Report a Problem** in Settings › Tabsworth. If you turn on crash reports, Tabsworth also offers to fill in the issue for you after a crash.

<sub>Tabsworth uses llama.cpp (MIT), MiniCPM5, Qwen 3.5 and Gemma (Apache 2.0), whisper.cpp (MIT), Whisper (MIT) and Sparkle (MIT). Full licences are in Settings › Tabsworth › Acknowledgements.</sub>
