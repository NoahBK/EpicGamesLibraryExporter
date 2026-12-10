<div align="center">
  <img src="assets/banner.svg" alt="Epic Games Library Exporter banner" width="100%">
  <br><br>
  <p><strong>Export your Epic Games Store purchase history to a clean, numbered text file.</strong></p>
  <p>A lightweight browser-console script. No install, no account password, and no third-party service.</p>
  <br>
  <a href="https://github.com/NoahBK/EpicGamesLibraryExporter/stargazers"><img src="https://img.shields.io/github/stars/NoahBK/EpicGamesLibraryExporter?style=for-the-badge&logo=github&label=Stars&color=8b5cf6" alt="GitHub stars"></a>
  <a href="https://github.com/NoahBK/EpicGamesLibraryExporter/network/members"><img src="https://img.shields.io/github/forks/NoahBK/EpicGamesLibraryExporter?style=for-the-badge&logo=git&label=Forks&color=6366f1" alt="GitHub forks"></a>
  <a href="https://github.com/NoahBK/EpicGamesLibraryExporter/watchers"><img src="https://img.shields.io/github/watchers/NoahBK/EpicGamesLibraryExporter?style=for-the-badge&logo=github&label=Watchers&color=4f46e5" alt="GitHub watchers"></a>
  <br>
  <a href="https://github.com/NoahBK/EpicGamesLibraryExporter/issues"><img src="https://img.shields.io/github/issues/NoahBK/EpicGamesLibraryExporter?style=flat-square&color=8b5cf6" alt="Open issues"></a>
  <a href="https://github.com/NoahBK/EpicGamesLibraryExporter/blob/main/LICENSE"><img src="https://img.shields.io/github/license/NoahBK/EpicGamesLibraryExporter?style=flat-square&color=6366f1" alt="MIT license"></a>
  <a href="https://github.com/NoahBK/EpicGamesLibraryExporter/commits/main"><img src="https://img.shields.io/github/last-commit/NoahBK/EpicGamesLibraryExporter?style=flat-square&color=4f46e5" alt="Last commit"></a>
  <br><br>
  <a href="https://github.com/NoahBK/EpicGamesLibraryExporter/blob/main/epic-games-library-exporter.js"><strong>View Script</strong></a>
  ·
  <a href="https://github.com/NoahBK/EpicGamesLibraryExporter/archive/refs/heads/main.zip"><strong>Download ZIP</strong></a>
  ·
  <a href="https://github.com/NoahBK/EpicGamesLibraryExporter/issues/new"><strong>Report a Problem</strong></a>
</div>

---

## What it does

Epic does not offer a simple button to export your full purchase history as a text list. This script automates the browser request Epic's account page uses, gathers the item descriptions, removes duplicate names, and saves the result as a text file.

| Feature | Description |
|:--|:--|
| **Scans purchase history** | Follows Epic's paginated order history. |
| **Removes duplicates** | Treats names as duplicates even when capitalization differs. |
| **Sorts the list** | Organizes item names alphabetically. |
| **Downloads a TXT file** | Creates `Epic-Games-Library.txt` automatically. |
| **Copies to clipboard** | Attempts to copy the complete output for quick sharing. |
| **Runs in your browser** | Uses your existing signed-in Epic session. No software to install. |

## Quick start

<ol>
  <li>Open the <a href="https://accounts.epicgames.com/account/transactions/purchases">Epic Games Transactions page</a> and sign in.</li>
  <li>Open your browser's developer console:
    <ul>
      <li><strong>Firefox:</strong> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>K</kbd></li>
      <li><strong>Chrome / Edge:</strong> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>J</kbd></li>
    </ul>
  </li>
  <li>Open <a href="epic-games-library-exporter.js">epic-games-library-exporter.js</a> and copy the entire script.</li>
  <li>Paste it into the console and press <kbd>Enter</kbd>.</li>
  <li>Wait for the scan to finish. Your browser downloads <code>Epic-Games-Library.txt</code>.</li>
</ol>

> **Browser safety prompt:** Some browsers block console pasting until you type a confirmation phrase. Read the script first, then follow the browser's prompt if you trust the code.

## Example output

```text
EPIC GAMES LIBRARY
==================

Total unique items: 125

1. Alan Wake
2. Borderlands 3
3. Control
4. Dead Island 2
5. Farming Simulator 22
...
 
Generated: 12/10/2026, 12:00:00 PM
```

The names and total above are examples. Your results will depend on your Epic account.

## How it works

1. **Connects to Epic's account page.** The script only runs on `accounts.epicgames.com`.
2. **Reads order-history pages.** It requests each page using your existing browser session.
3. **Collects item descriptions.** It reads the descriptions Epic returns for each order item.
4. **Cleans the results.** It removes duplicate names and sorts the remaining names.
5. **Exports your list.** It downloads a plain-text file and attempts a clipboard copy.

## Important: what the count means

**This is a purchase-history item count, not a guaranteed count of owned base games.**

The script counts distinct item descriptions in the purchase history. Depending on your account, that can include DLC, add-ons, bundles, virtual currency, or other store items. It may also miss entitlements that do not appear in purchase history, such as some promotional or complimentary grants.

Treat the total as a count of unique purchase-history item names, not an authoritative count of games in your Epic library.

## Privacy and security

- Runs locally in your browser.
- Uses the Epic account session you already signed into.
- Does not ask for or store your password.
- Does not send your game list to a third-party server.
- Downloads the text file to your device.

**Always review a browser-console script before running it.** Only run this script on the official `accounts.epicgames.com` domain.

## Troubleshooting

<details>
  <summary><strong>HTTP 401 or 403</strong></summary>
  Your Epic session may have expired, or Epic may have blocked the request. Sign in again, reload the Transactions page, and retry.
</details>

<details>
  <summary><strong>Unexpected response from Epic</strong></summary>
  Epic may have changed its internal endpoint or response format. Open an issue and include the error message. Never include cookies, tokens, authorization headers, or other account secrets.
</details>

<details>
  <summary><strong>Clipboard copy did not work</strong></summary>
  Your browser may block clipboard access from the console. The TXT download should still work.
</details>

<details>
  <summary><strong>The count seems too high</strong></summary>
  The exporter includes distinct purchase-history item descriptions, not just base games. DLC, add-ons, bundles, and other store items can increase the total.
</details>

## Contributing

Found a bug or have an improvement? [Open an issue](https://github.com/NoahBK/EpicGamesLibraryExporter/issues) with details about what happened. Do not post account cookies, tokens, or private order data.

Pull requests are welcome. Please keep the script dependency-free and browser-based.

## Credits

Created to make it easier for people in the [Epic Games PC Reddit community](https://www.reddit.com/r/EpicGamesPC/comments/1epacr9/see_all_your_games_library_from_browser/) to export their Epic purchase-history item names.

## License

Released under the [MIT License](LICENSE).

This project is not affiliated with, endorsed by, or sponsored by Epic Games. Epic Games and related marks are trademarks of their respective owners.

---

<div align="center">
  <strong>If this saved you some time, consider giving the repository a star.</strong>
  <br>
  <a href="https://github.com/NoahBK/EpicGamesLibraryExporter/stargazers">⭐ Star this repository</a>
  <br><br>
  <sub>Built to be simple, useful, and easy to share.</sub>
</div>
