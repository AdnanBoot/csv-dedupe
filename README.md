# Fastest CSV Dedupe Sprint in Node

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/AdnanBoot/csv-dedupe/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/AdnanBoot/csv-dedupe/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

A fast Node.js CSV deduplication program, entered in the
[make.fun bounty](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96).

## What it does

`main.ts` reads a CSV file from `/input/<id>.in` and writes the deduplicated
CSV to `/output/<id>.out`:

- the header is printed once, unchanged;
- exact duplicate data rows are removed, keeping the first occurrence in
  original order (rows compared as whole lines);
- a single trailing empty line in the input is ignored;
- every output line ends with a newline.

It also writes its own source to `/output/entry.txt`, the text the house
judge compares.

## How it is fast

One pass over the data, one `Set` of whole lines, O(1) lookup per row, no
needless work per row, no dependencies — Node built-ins only.

## Run it

```sh
node main.ts
```

With custom directories (for local testing):

```sh
MAKEFUN_INPUT_DIR=./input MAKEFUN_OUTPUT_DIR=./output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
