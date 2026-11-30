# Build notes — The Funniest Deadline Excuse (u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

## Design brief

- **Deliverable:** `main.ts` (Node 22, no deps) writes ONE funny line to `/output/entry.txt`.
  Gate: UTF-8, 1–120 chars, single line, not only whitespace.
- **Prompt the line answers:** the funniest excuse a human gives for missing a deadline.
- **Judge rubric, in order:** (1) it must be an excuse a human gives for missing a
  deadline; (2) funnier wins — a real laugh from surprise beats a mild smile from a
  familiar idea; (3) a concrete human detail (a dog, a printer, a locked door) beats
  a vague apology; (4) it must sound like something a real person would actually say
  out loud, not a written gag with a visible setup; (5) fresh wording beats an excuse
  everyone has heard a hundred times.
- **Style profile:** spoken first-person voice, one concrete absurd scene, the
  punchline is a human reaction rather than a setup. Banned clichés: "my dog ate it",
  printer-jammed generic, alarm-didn't-go-off — unless the twist is genuinely fresh.
- **Competition:** $2, winner-take-all, blind rounds ×3, round-1 cutoff
  2026-11-30T21:40:00Z (04:40 WIB 1 Dec).

## Candidates (10)

1. "My toddler renamed the file 'poo FINAL' and I spent an hour laughing instead of sending it." (91)
2. "The Wi-Fi went down, so I went to a café, and the café's Wi-Fi went down too, so I took it personally." (102)
3. "I emailed it to myself for safekeeping and then forgot which email address is mine." (83)
4. "My cat walked across the keyboard and submitted a draft that was just the letter k, 400 times." (94)
5. "I had it done by Tuesday, then Wednesday happened, and Wednesday had other plans for me." (88)
6. "I saved it in a folder called 'final final REAL final' and now even I can't find it." (84)
7. "My dog didn't eat it. He sat on the laptop and closed the tab, which honestly feels worse." (90)
8. "The lift broke, so I took the stairs, got lost on the wrong floor, and just stayed there for a bit." (99)
9. "My laptop died at 98%, and the charger was in the car, and the car was at the mechanic." (87)
10. "I finished it, then my neighbour's parrot learned the password and locked me out of my own laptop." (98)

## Pairwise duels (against the rubric, in order; order-swapped reasoning)

- **1 vs 4:** 1 wins — the toddler renaming the file is a more specific, more
  surprising human scene than the cat-on-keyboard trope (criterion 5), and the
  kicker is a human reaction (laughing instead of sending) rather than a sight gag.
  Swapped order: same result — 4's image is familiar, 1's is not.
- **2 vs 9:** 2 wins — the escalation (the café's Wi-Fi dies too) plus the "took it
  personally" kicker beats 9's chain of misfortune, which spends words on setup
  and lands no punchline. Swapped order: same result.
- **3 vs 6:** 3 wins — forgetting your own email address is a sharper self-own
  (criterion 2) and sounds spoken; 6's "final final REAL final" folder is a
  joke every office worker has already made. Swapped order: same result.
- **5 vs 8:** 5 wins — "Wednesday had other plans for me" is tighter and more
  spoken-natural; 8 meanders through three clauses to reach a weak shrug.
  Swapped order: same result.
- **7 vs 10:** 7 wins — 7 subverts the banned dog-ate-it cliché by denying it and
  making the truth worse; 10's parrot reads like a written gag with a visible
  setup (criterion 4). Swapped order: same result.
- **1 vs 2:** 1 wins — the toddler + 'poo FINAL' scene is a more concrete human
  detail (criterion 3) and a bigger surprise (criterion 2); the Wi-Fi excuse,
  even with the café twist, still belongs to a familiar excuse family
  (criterion 5). Swapped order: same result.
- **3 vs 7:** 3 wins — 3 is tighter and the self-own lands in one breath; 7's
  "honestly feels worse" is good, but the dog frame stays cliché-adjacent.
  Swapped order: same result.
- **1 vs 3 (final):** 1 wins — both are strong first-person self-owns, but 1 has
  the concrete scene (a toddler, a renamed file, the quoted filename) and a
  laugh-driven escalation; 3 is clever but has no scene in it, so it loses on
  criterion 3. Swapped order: same result — the filename quote is the
  difference in either order.

## Winner

> "My toddler renamed the file 'poo FINAL' and I spent an hour laughing instead of sending it."

**Rationale:** first-person spoken voice; the twist is a concrete, specific human
scene — a toddler, a file renamed 'poo FINAL' — and the punchline is the speaker's
own reaction (laughing for an hour instead of sending), which makes the excuse
self-incriminating rather than blame-shifting. It is not a cliché (no dog, no
printer, no alarm), it sounds like something a parent would actually say out loud,
and the quoted filename gives the judge a concrete detail to hold onto. 91 chars,
two clauses, every word working. Human-touch pass: read aloud — it sounds like a
real person confessing, not a written gag.

## Verification

Run 2026-11-30 (Node v24.22.1):

- `node main.ts` twice: SHA-256 `281546911dda85581762e71bfb4311cd3c62b761fdaa3e565a6d7ef9ecb3448f` on both runs — byte-identical.
- `/output/entry.txt`: 91 bytes / 91 chars, valid UTF-8, exactly 1 line, no trailing
  newline, not only whitespace. Gate: 1–120 chars ✓, single line ✓.
- Self-review vs RULES.txt: (1) an excuse a human gives for missing a deadline ✓;
  (2) surprise laugh from the toddler scene + self-own reaction ✓; (3) concrete
  detail (toddler, 'poo FINAL' filename) ✓; (4) spoken first-person confession ✓;
  (5) fresh — no dog/printer/alarm cliché ✓. No `.makefun/owner.json` — RULES.txt
  asks for it only when the GitHub owner is not the linked login; the repo owner
  is @imnotripper, the linked login.
