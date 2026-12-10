(async () => {
    "use strict";

    // Run only on Epic's official account site.
    if (location.hostname !== "accounts.epicgames.com") {
        throw new Error(
            "Open https://accounts.epicgames.com/account/transactions/purchases first."
        );
    }

    const endpoint = new URL(
        "/account/v2/payment/ajaxGetOrderHistory",
        location.origin
    );

    const titles = new Map();
    let nextPageToken = "";
    let page = 0;

    try {
        do {
            const url = new URL(endpoint);

            url.searchParams.set("count", "10");
            url.searchParams.set("sortDir", "DESC");
            url.searchParams.set("sortBy", "DATE");
            url.searchParams.set("locale", "en-US");

            if (nextPageToken) {
                url.searchParams.set("nextPageToken", nextPageToken);
            }

            const response = await fetch(url, {
                credentials: "include",
                headers: {
                    "Accept": "application/json",
                    "X-Requested-With": "XMLHttpRequest"
                }
            });

            if (!response.ok) {
                throw new Error(`Epic returned HTTP ${response.status}`);
            }

            const data = await response.json();

            if (!Array.isArray(data.orders)) {
                throw new Error("Unexpected response from Epic.");
            }

            for (const order of data.orders) {
                for (const item of order.items ?? []) {
                    const name = item.description?.trim();

                    if (name) {
                        // Deduplicate without treating capitalization as distinct.
                        titles.set(name.toLowerCase(), name);
                    }
                }
            }

            nextPageToken = data.nextPageToken || "";
            page++;

            console.log(
                `Processed page ${page} | ${titles.size} unique items found`
            );

            // Safety limit in case Epic returns a broken pagination token.
            if (page >= 200 && nextPageToken) {
                throw new Error("Stopped at 200 pages to avoid an endless scan.");
            }

        } while (nextPageToken);

        const items = [...titles.values()].sort(
            (a, b) => a.localeCompare(b)
        );

        const output = [
            "EPIC GAMES LIBRARY",
            "==================",
            "",
            `Total unique items: ${items.length}`,
            "",
            ...items.map((name, index) => `${index + 1}. ${name}`),
            "",
            "Generated: " + new Date().toLocaleString()
        ].join("\n");

        // Print a plain-text version in the console.
        console.log(output);

        // Download the TXT file.
        const blob = new Blob([output], {
            type: "text/plain;charset=utf-8"
        });

        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = downloadUrl;
        link.download = "Epic-Games-Library.txt";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(downloadUrl), 60000);

        // Copy the output when clipboard access is available.
        try {
            await navigator.clipboard.writeText(output);
            console.log("Library copied to clipboard!");
        } catch {
            console.log(
                "Clipboard access unavailable. Use the downloaded TXT file."
            );
        }

        console.log(`Finished! ${items.length} unique items found.`);

    } catch (error) {
        console.error("Epic library export failed:", error);
    }
})();
