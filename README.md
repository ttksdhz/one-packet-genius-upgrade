# One Packet, One Genius Upgrade

[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-2ed9c040](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-2ed9c040](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/ttksdhz/one-packet-genius-upgrade/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-2ed9c040](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/ttksdhz/one-packet-genius-upgrade/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)

> Swirl a beaten egg into the simmering broth so it sets in silky ribbons that coat every noodle like a rich restaurant sauce.

One genius upgrade for a single packet of instant noodles, in one sentence.

## Run

Requires Node.js 22 or newer (for native TypeScript type stripping).

```sh
node main.ts
```

This writes the entry to `entry.txt` inside the directory given by the
`MAKEFUN_OUTPUT_DIR` environment variable (default `/output`) and prints it
to the console.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Files

- `main.ts` — entry point; validates the sentence and writes `entry.txt`.
- `generator.js` — deterministic `generateEntry()` that produces the sentence.
- `submission.txt` — the submitted sentence.
