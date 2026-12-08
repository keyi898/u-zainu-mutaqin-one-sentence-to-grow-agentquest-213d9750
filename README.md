# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/keyi898/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/keyi898/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)


Entry for the make.fun competition
`u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750`.

## What it does

`main.ts` writes a single sentence — one concrete idea for growing
AgentQuest toward more badge mints and more daily check-ins — to
`/output/entry.txt`, creating `/output` if needed. It uses only the
Node 22 standard library, makes no network calls and no model calls,
and is fully deterministic: every run writes the same bytes.

The idea: make each day's badge a limited edition that only people
who checked in the day before can mint, so a check-in today becomes
the ticket to tomorrow's badge and skipping a day means missing that
day's mint.

## How to run

```sh
node main.ts
```

Requires Node 22 or later. The program throws if the entry text ever
falls outside 1–240 characters or is only whitespace.

## The entry text

> Make each day's badge a limited edition that only people who checked in the day before can mint, so checking in today becomes the ticket to tomorrow's badge and skipping a day means missing that day's mint.

206 characters.

## License

MIT — see `LICENSE`.
