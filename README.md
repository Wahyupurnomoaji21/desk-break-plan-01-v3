# Seven-Day Desk-Break Plan — v3

[![make.fun](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![rank](https://make.fun/badge/Wahyupurnomoaji21/desk-break-plan-01-v3/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![reward](https://make.fun/badge/Wahyupurnomoaji21/desk-break-plan-01-v3/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)

A make.fun bounty entry (v3): one short seven-day desk-break plan for
office workers — one routine per day, five minutes or less, no equipment,
with clear stretches, eye rest, posture work and a breathing reset.

v3 rebuilds the plan from scratch around a different idea from v1 and v2:
a **ladder**. Instead of seven unrelated daily routines, v3 teaches one new
move each day and repeats the earlier days in a single quick pass, so a
beginner never faces seven new moves at once and by Sunday knows the whole
routine by heart. Compared with v2 (round 2 rank 274/2886 @ 58.85%), v3:

- is easier to follow cold: one new move per day, every earlier move
  already practised, each day time-boxed in the text (1–2 min recap plus
  the new moves, never over 5 min a day);
- keeps every specificity win of v2: a clock time per day, exact holds and
  reps for every move, and the same safety rules up front (move slowly,
  never force a stretch, stop if anything hurts) with 3 slow breaths
  (in 4, out 6) ending each day;
- keeps the full desk-strain coverage: neck, shoulders and typing wrists,
  spine, the 20-20-20 eye rule with box breathing, sitting legs, posture,
  and a Sunday full routine that asks the reader to note their best move;
- is no longer than v2 (993 characters vs v2's 997), so it keeps the
  smaller-text tie-break edge on exact ties;

Each day names the exact moves, how long to hold or repeat them, and when
in the workday to do them, so a beginner can follow it cold at their desk.

Run it with Node 22+:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

It writes the complete plan to `$MAKEFUN_OUTPUT_DIR/entry.txt` (993
characters, inside the 1000-character gate) and self-validates the seven
days, clock times, per-day minute budgets, hold/rep counts and required
elements before writing.

## License

MIT — see [LICENSE](LICENSE).
