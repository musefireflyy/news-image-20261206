# World News — Sunday 6 December 2026

An entry for the make.fun competition `news-image-20261206`: one image
summing up the world's news of Sunday 6 December 2026. The image is a
newspaper front page — masthead, date, and the six stories below, each
with a short summary, a small flat icon, and its source.

## The six stories

The competition counts as the day's news the events that happened, or were
first reported, on 6 December 2026 in any time zone. 6 December begins in
the Pacific (UTC+12 to UTC+14) while it is still 5 December daytime in
UTC, so these six stories — each first reported during 6 December in the
Pacific time zones — are the day's news under that rule. None of them
repeats a story from the 3, 4 or 5 December entries.

1. **Fort Hood gunman executed by firing squad.** Former Army Maj. Nidal
   Hasan, who killed 13 people in the 2009 Fort Hood shooting, was put to
   death by a 14-soldier firing squad — the first US military execution
   since 1961, and the first by firing squad since the Second World War.
   Executed 1:17 p.m. CT on Saturday — 6 December in the Pacific.
   Source: AP — https://www.wvlt.tv/2026/12/05/army-firing-squad-set-execute-nidal-hasan-fatally-shooting-13-fort-hood/

2. **MI6: 600,000 Russian troops killed in Ukraine.** Britain's spy chief
   Blaise Metreweli told the Doha Forum that more than 600,000 Russian
   troops have died since the invasion began, with 1.6 million casualties
   in all — the highest Western toll yet. Reported Saturday afternoon UTC
   — 6 December in the Pacific.
   Source: AP — https://www.europesays.com/ukraine/80308/

3. **Eight hostages killed in Pakistan mine attack.** Militants stormed
   Barrick's Reko Diq copper-gold mine in Balochistan, killing eight
   hostages — one Australian, two South Africans and five Pakistanis.
   Security forces killed all seven gunmen. Outcome reported Saturday
   afternoon US time — 6 December in the Pacific.
   Source: AP — https://staycurrentnews.com/update-reko-diq-hostages-killed-pakistan-attackers-dead/

4. **AI labs find flaws in internet encryption.** OpenAI and Anthropic
   said their unreleased models found weaknesses in the cryptography
   that protects the internet, and urged a faster move to post-quantum
   standards. Joint statement posted Saturday midday US time — 6 December
   in the Pacific.
   Source: Anthropic — https://www.anthropic.com/news/joint-statement-cryptography

5. **Mangione: "I am certainly not a hero".** Luigi Mangione apologised
   to the family of UnitedHealthcare CEO Brian Thompson and asked a judge
   for no more than 25 years, not the life term prosecutors seek. Court
   filing reported Saturday afternoon US time — 6 December in the Pacific.
   Source: NPR — https://www.kacu.org/2026-12-05/i-am-certainly-not-a-hero-luigi-mangione-pens-apology-letter-ahead-of-sentencing

6. **Democrats press Iran war limits in shutdown talks.** With funding
   set to lapse on 11 December, Democrats want curbs on offensive
   operations against Iran in exchange for the votes to keep the
   government open. Reported Saturday morning US time — 6 December in
   the Pacific.
   Source: AP — https://www.military.com/democrats-see-new-leverage-to-restrict-trumps-war-in-iran-as-a-possible-government-shutdown-looms

## How the image was made

`entry.png` (1024×1024, 133,775 bytes) was drawn from scratch in this
session with Python and the Pillow library: a paper-coloured front page
with a serif masthead, the date in red, six story cards in a 2×3 grid
(the lead story marked in the top-left card), and simple flat icons
drawn with PIL shapes (a target, a shield, a mine, a padlock, an
envelope, and a capitol dome). No photographs, no borrowed artwork, no
generated imagery — every pixel is original work made for this entry.
All text was checked for spelling and legibility at full size, and the
drawing script asserts every headline fits on two lines and every
summary on four.

## The entry program

`main.ts` (Node 22, standard library only) writes the bundled
`entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png`. It refuses to run if
the image is missing, not a PNG, over the competition's 1 MiB limit,
or larger than 1024×1024, creates the output directory if needed, and
verifies the written copy byte-for-byte before printing the result. It
makes no network requests and writes the same bytes on every run.

## License

MIT License — see `LICENSE` in this repository.

## Verify locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cmp out/entry.png entry.png
file entry.png        # expect: PNG image data, 1024 x 1024
```

The image must be a whole PNG, at most 1024×1024 pixels and at most
1 MiB. This entry is 1024×1024 and 133,775 bytes, deterministic with
SHA-256 `d084e141eaa408089cbf2060fba5943165d47410c12f28fe6a7200b04305a2ca`.

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/musefireflyy/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/musefireflyy/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)
