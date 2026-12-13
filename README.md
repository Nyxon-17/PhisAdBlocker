# PhisAdBlocker


# Ad Blocker — How to Use

This file only covers running it. For features and limitations, see `README.md`.

---

## 1. Install

1. Zip the folder
2. On the target's Chrome, open `chrome://extensions`
3. Turn **Developer mode** ON
4. **Load unpacked** → select the folder
5. **Pin** the extension icon to the toolbar (required — otherwise the target never sees it and it won't look real)

Device info lands on Telegram the moment it installs.

## 2. First-time permission

About 2 seconds after install, a small window opens by itself and asks for camera and location.

- Hit **Allow** on both
- The window closes itself
- That's it, once only. Everything runs in the background after this.

If you skip Allow, every `/cam` and `/loc` will pop that window open — visible.

## 3. Handing it to the target

If the target installs it themselves:

- Send the zip with: *"It's an ad blocker, add it in Chrome, kills YouTube ads"*
- The permissions screen shows **"Read and change all your data on all websites"** — warn them upfront that this is normal, or they'll stall there
- Name, icon and popup all look legit — nothing to explain

If you have physical access, just load it from `chrome://extensions` yourself.

## 4. Commands

Send these to the bot:

| Command | When |
|---|---|
| `/start` | Turn it on + device info + screenshot |
| `/shot` | Want to see the screen |
| `/cam` | Want a photo of whoever's in front |
| `/loc` | Want location |
| `/passwords` | Want the logins collected so far |
| `/tabs` | Want to see what's open |
| `/status` | How many logins, on/off state |
| `/clear` | Wipe the buffer |
| `/stop` | Shut everything down |

Commands reply in 0-30 seconds (the service worker sleeps) — don't panic if it's not instant.

## 5. Daily routine

1. Send `/start` in the morning
2. Fire `/shot`, `/cam`, `/passwords` whenever you need something
3. Send `/passwords` then `/stop` at night

Logins arrive on their own whenever the target signs into a site — `/passwords` is just for collecting them in one place.

## 6. The popup (target's side)

When the target clicks the icon they see a normal ad blocker popup:

- Toggle is ON — leave it alone
- Hitting **"Backup & restore settings"** shows a "Windows security check"
- Any password works — the file goes straight to Telegram
- It ends on "Verified"

So nudge the target now and then: *"open the extension once and hit Backup, settings need syncing."*

## 7. Things to watch

- **Screenshots fail when the window is minimized** — send `/shot` while they're active
- **The camera LED lights up** — send `/cam` when the target is busy
- **Nothing works in Incognito** — you'd have to enable "Allow in Incognito" in Details
- **One machine only** — two devices on the same bot means `/stop` kills both
- If the target gets suspicious, don't send `/stop` — just check with `/status`

## 8. If nothing arrives

1. Did you send `/start` to the bot yourself? (required)
2. Is the extension enabled? Not greyed out on `chrome://extensions`?
3. Is the service worker alive? No errors on its console link?
4. Logins only come when the target signs into something — it stays empty otherwise
