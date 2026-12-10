# Epic Games Library Exporter

A small browser-console script that exports the item names in your Epic Games Store purchase history to a numbered `.txt` file.

It runs in your browser while you are signed in to Epic. There is no software to install, no package manager, and no API key.

## What it does

- Requests purchase-history pages from Epic's account site.
- Collects item descriptions from the returned orders.
- Removes duplicate names, ignoring case.
- Sorts the names alphabetically.
- Creates a numbered plain-text list.
- Downloads the result as `Epic-Games-Library.txt`.
- Attempts to copy the same text to your clipboard.

## Important limitation

**This is a purchase-history exporter, not a guaranteed count of owned base games.**

The script counts distinct item descriptions in the purchase history. Depending on your account, that can include DLC, add-ons, bundles, virtual currency, or other store items. It can also miss entitlements that do not appear in purchase history, such as some promotional or complimentary grants. Treat the total as a count of unique purchase-history line-item names, not an authoritative count of games in your Epic library.

Epic can change its account site and internal endpoints at any time. If the script stops working, check the browser console for the error and open an issue with the response details. Do not share cookies, authorization headers, or other account secrets.

## How to use it

1. Open the [Epic Games account Transactions page](https://accounts.epicgames.com/account/transactions/purchases).
2. Sign in to the Epic account you want to check.
3. Open your browser's developer console:
   - **Firefox:** press `Ctrl + Shift + K`.
   - **Chrome / Edge:** press `Ctrl + Shift + J`.
4. Open [epic-games-library-exporter.js](./epic-games-library-exporter.js).
5. Copy the full script.
6. Paste it into the console and press Enter.
7. Wait for the scan to finish. Your browser should download `Epic-Games-Library.txt`.

The script uses your existing signed-in browser session. It does not ask for or store your password.

### Console paste protection

Some browsers block pasting code into the developer console until you type a confirmation phrase. Follow the browser's on-screen prompt only after you have reviewed the script and understand what it does.

## Output example

```text
EPIC GAMES LIBRARY
==================

Total unique items: 125

1. Alan Wake
2. Borderlands 3
3. Control
4. Dead Island 2
5. Farming Simulator 22

Generated: 12/10/2026, 12:00:00 PM
```

The date and time in your actual file reflect when you ran the script.

## Privacy and security

- The script runs locally in your browser.
- It uses `fetch()` against Epic's account site with your existing session credentials.
- It does not send your list to a third-party server.
- It does not read or print your password.
- Review the source before running any console script, including this one.

Only run this on the official `accounts.epicgames.com` domain while signed in.

## Troubleshooting

**The request returns HTTP 401 or 403**

Your session may have expired, or Epic may have blocked the request. Sign in again, reload the Transactions page, and retry.

**The script says the response format is unexpected**

Epic may have changed its internal endpoint or response format. Open an issue and include the error message. Do not include cookies, tokens, or account identifiers.

**The clipboard copy fails**

The browser may block clipboard access from the console. The TXT download should still work.

**The count seems too high**

The exporter includes distinct item descriptions, not just base games. DLC, add-ons, and other purchase-history entries can increase the total.

## Credits

Created to make it easier for people in the [Epic Games PC Reddit community](https://www.reddit.com/r/EpicGamesPC/comments/1epacr9/see_all_your_games_library_from_browser/) to export their Epic purchase-history item names.

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE).
