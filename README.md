## 1. Create the Telegram bot

Do this once, before you touch the extension.

1. In Telegram, search **@BotFather** (blue tick, exact handle) and open it
2. Send `/newbot`
3. Give it a display name — e.g. `Chrome Sync` (this is what shows in the chat list, keep it boring)
4. Give it a username ending in `bot` — e.g. `chrome_sync_ab12_bot`
5. BotFather replies with a token like:

   ```
   8123456789:AAH3kQ9xLmP2vT7rWzYb4NcD8fGhJ1sUvXo
   ```

   Copy it. That string **is** the bot.
6. Send `/setdescription` to BotFather, pick the bot, and paste something bland like `Syncs extension settings across devices.` — shows on the "What can this bot do?" line
7. Open your new bot, hit **START** (or send `/start`). A bot can't message you until you do this

### Get your chat ID

1. Search **@userinfobot** and open it
2. Send it any message — `hi` is fine
3. It replies with your account details. Take the **`Id`** number at the top:

   ```
   Id: 123456789
   ```

That number is your chat ID. In a private chat the chat ID is just your user ID — same digits, same value, no prefix. Use it exactly as printed.

Two things to know:

- If you want the messages landing somewhere other than your own account, message @userinfobot from **that** account instead. The ID it gives is that account's
- Groups and channels have negative IDs (`-100...`) and can't be read from @userinfobot — you'd have to add @userinfobot to the group and send a message there. Skip it unless you need a group

### Fallback: read it off the bot itself

If @userinfobot is rate-limiting you, or you want to be certain of the exact chat the bot will see:

1. Send any message to your own bot (a plain `hi` works)
2. Open in a browser:

   ```
   https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates
   ```

3. In the JSON, find `"chat":{"id":123456789,` — that number is the chat ID
4. If it returns `{"ok":true,"result":[]}`, the message didn't land: send another one, or send `/start` to the bot again, then reload