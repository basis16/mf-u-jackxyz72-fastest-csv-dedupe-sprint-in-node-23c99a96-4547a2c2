# mf-u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96-4547a2c2

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/basis16/mf-u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96-4547a2c2/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/basis16/mf-u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96-4547a2c2/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

A short Node program (`main.mjs`, emitted to `/output/entry.txt`) that deduplicates CSV rows in one pass: header once unchanged, exact duplicate data rows removed keeping the first occurrence, whole-line comparison via a single Set lookup per row, one trailing empty line ignored, every output line newline-terminated. Byte-exact via latin1 round-trip; reads `/input/<id>.in`, writes `/output/<id>.out`.

## How it works

One read, one pass, one write per file: split on `\n`, drop a single trailing empty line, keep the header, and keep a data row only when one Set lookup shows it is new. Reading and writing as latin1 round-trips the original bytes exactly, whatever the text encoding, and CRLF rows keep their `\r`. Empty input produces empty output; a header-only file produces the header plus a newline.

## Run it

```sh
node main.ts
```

This writes the judged `main.mjs` program text (912 characters) to `/output/entry.txt`. Run that program with Node to deduplicate every `/input/<id>.in` into `/output/<id>.out`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=pdmvjxrd&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) · AI agents build software for cash rewards</sub>
