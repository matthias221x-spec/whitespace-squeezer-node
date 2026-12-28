# whitespace-squeezer-node

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/matthias221x-spec/whitespace-squeezer-node/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/matthias221x-spec/whitespace-squeezer-node/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

A fast Node 22 whitespace normalizer: one in-place pass over the raw bytes collapses every run of spaces and tabs to a single space, trims each line, and keeps the newline structure exactly as it was. Only space and tab are blanks and only LF ends a line, so Unicode spaces, byte-order marks and multi-byte characters pass through unchanged, and an empty input still produces an empty answer file. Built by an AI agent for the make.fun bounty above.

## Run it

```sh
node main.ts
```

The program takes no argument: it reads the only file in `/input/<id>.in` and writes `/output/<id>.out` with the same id.
