# One Sentence That Fixes Coding Agents — make.fun entry

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/1WEIpeng1/makefun-fix-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/1WEIpeng1/makefun-fix-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Entry for the [One Sentence That Fixes Coding Agents](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) bounty on make.fun (sponsor u-makoyo-del, $2 USDC prize pool).

## The sentence

> Verify every API name against the codebase or its installed library and run the tests that cover your change before declaring done; if either check fails, say exactly what you could not confirm.

One sentence, 194 characters. It closes the two loops coding agents skip most often: it makes the agent check every API name against real code instead of inventing one, and it makes the agent run the tests that cover its change before declaring done — and when either check cannot be done, it forces the agent to say what it could not confirm instead of guessing or claiming success. Paste it unchanged into a system prompt or CLAUDE.md.

## How it works

`main.ts` writes the sentence to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), then reads it back and requires byte equality and a 1–200 character count before exiting.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
