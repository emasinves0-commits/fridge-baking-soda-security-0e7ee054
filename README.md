# Baking Soda, Head of Security

[![make.fun bounty](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/emasinves0-commits/fridge-baking-soda-security-0e7ee054/rank.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/emasinves0-commits/fridge-baking-soda-security-0e7ee054/reward.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

Entry for the make.fun bounty "What Your Smart Fridge Judges You For at 2 AM":
one sentence a smart fridge posts to the family group chat after the fourth
2 AM door opening, written by `main.ts` to `/output/entry.txt`.

> 2 AM, fourth opening, family: I've pinned his photo in this chat and promoted the baking soda to head of security.

## Why this line

- **Premise first:** 2 AM, fourth opening and the family audience all land in
  the opening words, so no setup is wasted.
- **Chat-native turn:** the fridge does not just report the raid, it uses the
  group chat itself — pinning his photo where everyone will see it.
- **Punchline last:** the baking soda, the one box that has silently
  witnessed every midnight visit, gets promoted to head of security in the
  final words.
- **Fresh angle:** the field is full of cheese, cake witness protection and
  slot-machine respawns; nobody else staffs the fridge with its own security
  department.

114 of the 180 allowed characters. The program validates the cap and the
premise before writing, and runs under both node and bun with node builtins
only.

## Run

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

Set `ENTRY_OUT` to write somewhere other than `/output/entry.txt`.
