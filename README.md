<p align="center">
  <img src="docs/images/icon.png" width="128" height="128" alt="Atrium icon">
</p>

<h1 align="center">Atrium</h1>

<p align="center">
  <strong>Type faster, capture anything, keep an eye on your Mac. All from one menu bar item.</strong>
</p>

<p align="center">
  <a href="https://github.com/pat1990r/Atrium-releases/releases/latest"><img src="https://img.shields.io/github/v/release/pat1990r/Atrium-releases?label=download&style=for-the-badge&color=4a86f0" alt="Download the latest version"></a>
  &nbsp;
  <img src="https://img.shields.io/badge/macOS-26%20Tahoe%20or%20later-2f43c8?style=for-the-badge&logo=apple&logoColor=white" alt="macOS 26 or later">
</p>

<p align="center">
  <img src="docs/images/panel.png" width="320" alt="Atrium's menu bar panel with CPU, memory, disk and battery readings and capture buttons">
</p>

Atrium is a small, native menu bar app for macOS. It brings together three things you use all day:

- **Type**: grey suggestions as you type, in any app, from a language model that runs on your Mac, plus dictation when you'd rather speak.
- **Screenshots**: area, window, screen and scrolling captures, a clean editor, text search and screen recording.
- **Stats**: CPU, memory, disk and battery in the menu bar, a warning when an app hogs your Mac, and a switch to keep your Mac awake.

It looks and behaves like part of macOS: system styles, no Dock icon, nothing in the way until you need it.

---

## Type

<p align="center">
  <img src="docs/images/type-suggestion.png" width="720" alt="A grey inline suggestion after the last typed word in TextEdit">
</p>

- **Inline suggestions.** Grey words appear right after the last word you typed, in Mail, Notes, Slack, Word, your browser and nearly everywhere else. Press **Tab** to take the next word, or **⌥Tab** to take the whole suggestion. If Atrium can't tell exactly where your text ends, it shows nothing rather than something in the wrong place.
- **Proofread.** Select text and press **⌃⌥⌘G**. Corrections appear in place, the old words struck through and the new ones underlined.
- **Dictation.** Turn it on in Settings › Dictation. Click in any text box, press **⌃⌥⌘T** (or hold **Right Option**) and speak. Your words go in when you finish, and **Esc** cancels. Speech is turned into text on your Mac by Apple's speech engine, or by Whisper if you download one of its models in Settings › Dictation › Speech Engine. Um, er and repeated words are tidied away, with **Use What I Said** to put back exactly what you said.
- **Writing Tools.** Select text and press **⌃⌥⌘E** to rewrite it as Professional, Friendly, Formal or Concise, or to restructure, pull out key points, summarise or compose from a request. **Replace** puts the result in place of your selection.
- **Per-app tone.** Give each app or website its own tone (Casual, Neutral, Formal or your own words), so suggestions in Slack sound different from suggestions in Outlook.
- **Your rules.** Turn Type off for any app or website, add your own instructions, and see how many words Atrium has completed for you. Type waits until you start typing on a new line before it suggests anything.

<p align="center">
  <img src="docs/images/writing-tools.png" width="720" alt="The Writing Tools panel under a selected paragraph">
</p>

## Screenshots

<p align="center">
  <img src="docs/images/editor.png" width="760" alt="Atrium's screenshot editor with an arrow, a box and numbered markers">
</p>

- **Every kind of capture.** Area, window, full screen, repeat last area, delayed, and **scrolling capture** that scrolls a page one step at a time and stitches it into one tall image. It stops at the bottom by itself, and Esc keeps what it has so far.
- **A clean editor.** Tools sit in the title bar like Preview's Markup: arrows, boxes, ovals, lines, text, highlighter, pen, numbered counters, crop and hide. Everything is undoable.
- **Saved styles.** Keep your favourite arrow or box look as a style and pick it with one key (1 to 9).
- **Hide Personal Info.** One click covers email addresses, phone numbers, card numbers and street addresses with pixelate or black bars. Untick any you want to keep.
- **Search your screenshots.** Press **⌃⌥⌘L** and type any word that appears *in* a screenshot. Atrium reads the text of your captures on your Mac.
- **Screen recording.** Press **⌃⌥⌘5** to record a window, an area or the whole screen, with clicks shown and optional microphone. Trim it, then save as **MP4** or **GIF** with the file size shown before you save.
- **Handy extras.** Copy text from anything on screen (OCR), read QR codes, pin a capture on top of other windows, measure with the ruler and pick colours.

<p align="center">
  <img src="docs/images/recording-bar.png" width="640" alt="The screen recording bar: Window, Area or Screen, Show clicks, Microphone and Record">
</p>

## Menu bar stats

<p align="center">
  <img src="docs/images/menubar-item.png" height="54" alt="Atrium's readings in the menu bar">
</p>

- **Pick what shows.** CPU, memory, disk, battery and network speed, in the order you like, as a symbol and value, the value alone or a small graph. Settings has a live preview.
- **One click for more.** The panel shows each reading with two minutes of history, per-core load, battery health, cycles and temperature, and any plugged-in drives with an Eject button. Click CPU or Memory to open Activity Monitor on that tab, or Disk to open Storage in System Settings.
- **App-hog warning.** When an app uses lots of CPU for minutes on end, or too much memory while memory is tight, Atrium shows an orange dot and offers to quit it.
- **Keep Awake.** One switch in the panel stops your Mac and display from sleeping for 15 minutes, an hour, two hours, until morning or until you turn it off, with a cup in the menu bar showing the time left. Settings › Keep Awake can also keep it on while Atrium records or while chosen apps are open, and it stops by itself when the battery runs low.
- **Full or compact.** Settings › General › Panel size › Compact gives a smaller panel in the style of Control Center, with ring gauges and round buttons for Type, Keep Awake and Dictate.
- **Your buttons, your order.** Drag the screenshot buttons in Settings › Menu Bar › Screenshot Buttons into the order you like, or hide the ones you don't use.

<table>
  <tr>
    <td><img src="docs/images/settings-menubar.png" alt="Settings, Menu Bar pane, with a live preview of the menu bar item"></td>
    <td><img src="docs/images/settings-type.png" alt="Settings, Type pane"></td>
  </tr>
  <tr>
    <td align="center"><sub>Pick your readings, with a live preview</sub></td>
    <td align="center"><sub>Type settings: rules, keys, history and the model</sub></td>
  </tr>
</table>

---

## Getting started

After you install Atrium, a short guide asks for two permissions, downloads the language model and shows you a first suggestion. Then look for Atrium's icon at the top right of your screen: click it for the panel, or right-click it for Settings and Quit.

These keys work everywhere. You can change any of them in Settings.

| Keys | What it does |
|---|---|
| **Tab** / **⌥Tab** | Take the next word / the whole grey suggestion |
| **⌃⌥⌘G** | Proofread the selected text |
| **⌃⌥⌘E** | Writing Tools for the selected text |
| **⌃⌥⌘T**, or hold **Right Option** | Dictate (turn it on in the setup guide or Settings › Dictation) |
| **⌃⌥⌘1** | Full screen screenshot |
| **⌃⌥⌘2** | Area screenshot |
| **⌃⌥⌘3** | Screenshot of any window |
| **⌃⌥⌘4** | Scrolling screenshot |
| **⌃⌥⌘O** | Copy the text (or QR code) from part of the screen |
| **⌃⌥⌘5** | Record the screen |
| **⌃⌥⌘L** | Search your screenshots |

Prefer the macOS keys? Settings › Screenshots › Shortcuts › **Use ⇧⌘3 and ⇧⌘4** puts screenshots on the keys you already know.

## How it works, and your privacy

Atrium does its work on your Mac. Nothing you type and nothing you capture is sent anywhere.

| | What happens |
|---|---|
| **Suggestions and Writing Tools** | Run on a language model on your Mac (MiniCPM5 or Qwen 3.5, through [llama.cpp](https://github.com/ggml-org/llama.cpp)), or on Apple Intelligence for Writing Tools. Atrium downloads the model once, during setup. After that, Type works with no internet connection. |
| **Reading what you type** | Atrium uses macOS Accessibility to see the text around the cursor, so it can suggest the next words. Atrium stays out of password fields. |
| **Typing history** | Kept on your Mac, encrypted, to make suggestions more personal. You can see it, delete it or turn it off in Settings › Type. |
| **Dictation (optional)** | Off until you turn it on. Apple's speech engine turns your voice into text on your Mac. macOS downloads its speech model once per language, the first time you dictate. If you choose Whisper instead, its model downloads from Hugging Face only when you click Download. Audio is never saved or sent anywhere, and dictation stays out of password fields. |
| **Screenshots and search** | Saved where you choose. Text search uses Apple's on-device Vision framework. |
| **iCloud sync (optional)** | Settings and shortcut keys can sync between your Macs through your own iCloud account. Which dictation engine you use stays on each Mac, since its model is downloaded there. Typing-history sync is a separate switch, off by default, and is end-to-end encrypted. |
| **Crash reports (optional)** | Off until you turn them on in Settings › General. If Atrium crashes, the report stays on your Mac and Atrium shows it to you next time. Nothing is sent unless you choose **Open on GitHub…** and submit the issue yourself. A report never includes what you type, what's on screen or your Type history. |
| **Network** | Atrium only goes online to download the model, to check for updates on this page, and for iCloud if you turn it on. There are no analytics and no accounts. |

macOS asks for two permissions during setup: **Accessibility** (for Type) and **Screen Recording** (for screenshots, and for Type to read text in some apps). macOS asks for the microphone the first time you dictate or record with sound, and Atrium only listens while you're dictating or recording.

## Price

Try Atrium free for 30 days. After that, a licence is a one-time purchase of **£14.99** from [Gumroad](https://patronus74.gumroad.com/l/atrium). There's no subscription, and one key works on up to 10 of your Macs. Enter it in Settings › Licence. Without a key, the menu bar stats and Keep Awake stay free.

## Install

1. Download **Atrium-x.y.z.dmg** from the [latest release](https://github.com/pat1990r/Atrium-releases/releases/latest) (under **Assets**).
2. Open it and drag **Atrium** into **Applications**.
3. Open Atrium from Applications. A short guide walks you through the two permissions, downloads the language model (about 1.6 GB) and shows you a first suggestion.

Atrium is signed with an Apple Developer ID and notarised by Apple, so it opens without warnings.

## Update

Atrium updates itself. It checks this page once a day and offers new versions as they come out. To check now, open **Settings › About › Check for Updates**.

## System requirements

- **macOS 26 Tahoe** or later
- A Mac with **Apple silicon** recommended, for fast suggestions
- About **2 GB** of free space for the suggestions model (3 GB for the Sharper one), plus about **3 GB** more if you add a Writing Tools model instead of using Apple Intelligence

## What's new

See the [release notes](https://github.com/pat1990r/Atrium-releases/releases) for every version, or [CHANGELOG.md](CHANGELOG.md).

## Feedback

Found a problem or have an idea? [Open an issue](https://github.com/pat1990r/Atrium-releases/issues), or use **Report a Problem** in Settings › About. If you turn on crash reports, Atrium also offers to fill in the issue for you after a crash.

<sub>Atrium uses llama.cpp (MIT), MiniCPM5, Qwen 3.5 and Gemma (Apache 2.0), whisper.cpp (MIT), Whisper (MIT) and Sparkle (MIT). Full licences are in Settings › About.</sub>
