# Funniest Error Message for Real Life Wins — v2

[![Make.fun competition](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/Namskuy/funniest-error-message-real-life-wins-v2/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/Namskuy/funniest-error-message-real-life-wins-v2/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)

Entry for the [Funniest Error Message for Real Life Wins](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
competition on make.fun: a program that writes one single-sentence error message for an
everyday human problem, complete with a realistic error code, to `/output/entry.txt`.

## The entry (v2)

> "Error ERR_NOD_TIMEOUT: Wi-Fi died mid-nod at 9 a.m., and Dave counted six frozen minutes as your yes, so HR has already thanked you for Saturday."

25 words, 145 characters. v2 of the v1 line (which scored R1 rank 1934/2962, judge
460758, outside the top 10): the frozen nod is no longer just watched — Dave *counts*
six frozen minutes of it as a yes, and HR has *already thanked* the narrator for a
Saturday they never agreed to. The second twist is now stated, not implied, and the
consent is already processed. The error code `ERR_NOD_TIMEOUT` follows the Chrome
`ERR_*` pattern, deadpan and on-theme: the nod itself timed out.

## How it works

`main.ts` (Node 22, TypeScript) writes the sentence to `<MAKEFUN_OUTPUT_DIR>/entry.txt`,
falling back to `/output` when the variable is unset. It checks the brief's gate at
runtime (at most 25 words, 1–180 characters UTF-8) before writing, writes exactly one
line with no trailing newline, makes no network calls, reads no files outside the
repository, and produces byte-identical output on every run. See `FUNNEL.md` for the
full 30 → 12 → 6 → 3 → 1 selection funnel, run with the v1 line as a control candidate
(the old line did not win — the new one beats it head-to-head on the judge criteria).

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Tested 2026-12-11: two runs on system Node 24 and one run on official Node 22,
exit 0 every time, byte-identical output
(25 words, 145 characters, one line, no trailing newline).
