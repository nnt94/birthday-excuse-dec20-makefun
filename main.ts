// The Funniest One-Line Excuse for Forgetting a Birthday — make.fun entry
// "Smaller Cakes, Or We Strike".
// Motif scan of 2,000 field titles (live 10:07 VN 20/12/2026, field
// 3,453): the crowded clusters are already-celebrated / filed-under-done
// (already 29, celebrated 62, filed 47), card in witness protection or
// hidden too safely (witness 38, hidden 20), snoozed reminders
// (reminder 50, snoozed 29), dream birthdays and 3 a.m. remembering
// (dream 32), calendar betrayals (calendar 37), future-me outsourcing
// (future 25), celebrating too early (early 26), and the wrong person
// getting the cake (wrong 23). Carrier pigeons appear in zero of the
// 2,000 scanned titles.
// So this entry changes the comedy mechanism entirely: no calendar, no
// reminder, no dream, no wrong Sarah. The excuse is a labour dispute —
// the wishes were sent on time, by carrier pigeon, but the pigeon
// unionized over the address, demanded weekends off, and is holding the
// delivery hostage until management agrees to smaller cakes. The final
// twist is that management is the speaker: the negotiator blocking the
// birthday wishes and the person apologising for them are the same
// person, which makes the excuse both an alibi and a confession.
// Revision pass (20/12/2026): re-read against the eight candidate
// mechanisms (elevator cake, antique gift, dog-years maths, smoke-alarm
// firefighters, cloudy sundial, cake jury duty, age rounding down) and
// kept the pigeon line, because it is the only one whose final clause
// reassigns blame back to the speaker. The em-dash aside "— me —" was
// kept over a plainer "I agree" so the management reveal lands as a
// beat before the smaller-cakes demand, and "over your address" stayed
// because a grievance that specific is funnier than a generic strike.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I sent your wishes by carrier pigeon, but he unionized over your address, demanded weekends off, and won't deliver until management — me — agrees to smaller cakes.";

// Gate: exactly one line of at most 200 characters.
const LIMIT = 200;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
