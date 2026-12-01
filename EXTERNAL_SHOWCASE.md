# External showcase prototype

Branch: `external-showcase`. This is an experiment in turning the internal Culture Code into something we can share outside Journey Further. It's a prototype for discussion, not finished copy.

## What changed

- **Removed Part 6, Shape the Code**, including the Share a story button and its pop-up. They only make sense for people inside the agency.
- **Added three new Parts after The Promise**, one for each audience in order of priority. Each Part has a chapter opener and two or three sections:
  - Part 6: Thinking of Joining? (candidates)
  - Part 7: Most Admired, In the Open (the industry)
  - Part 8: Why Culture Wins Clients (clients)
- **Part 8 (clients) is hidden behind a button** ("We had some ideas for if potential clients land on this…"), because we weren't sure the client ideas are right. Clicking it reveals the Part. It lives in `src/components/external/HiddenClientIdeas.tsx`. The side rail keeps Part 8 but drops its sub-dots.
- Every new section carries a **"New idea · For …" tag**, so it's obvious in the meeting who each one is for.
- Claims that still need checking carry a **"To confirm" chip**. Placeholder figures are in **[square brackets]**. Example content is labelled **Example**.
- The nav bar now shows Part n / 8, and the side rail has sub-dots for the new sections. The footer lists the new Parts.
- No named people anywhere in the new sections.
- Parts 1-5 are untouched. The approved copy is still verbatim.

All new copy lives in `src/content/external.ts`, and the components are in `src/components/external/`.

## The sections, and the question each one answers

Research summary: before applying, candidates look first for pay, a clear hiring process and real evidence of progression. Offers are mostly turned down over pay and benefits, bad managers, feeling undervalued and a poor hiring experience. Agencies that win "best culture" recognition tend to show people-first culture, consistent leadership, investment in growth and strong retention.

### Part 6: for candidates

| Section | The question it answers | How it works in the meeting |
| --- | --- | --- |
| **The Deal, in Full** | "What do I actually get?" (the main reason people decline offers) | UK/US switch: the eight benefit cards flip over to the other country's package. Below that, a pay transparency proposal and "A week with us": tap a day to see Thursday's company day and Friday's Sean Paul and Friday Flex |
| **How You'll Grow** | "Will I progress here, or get stuck?" | Drag the "You" marker along a career timeline from Day 1 to Year 3 (or tap the stops, or use the arrow keys). Each stop opens a card. There's also a placeholder career story |
| **No Surprises** | "What happens after I apply, and what's it *really* like?" | A five-step hiring process, then a chat: tap a question you'd be too polite to ask and Journey Further "types" an honest answer. Ends with a See open roles button |

### Part 7: for the industry

| Section | Why it builds admiration | How it works |
| --- | --- | --- |
| **The Open Scoreboard** | Being open about numbers most agencies keep private | Real headline numbers count up. A switch then reveals the culture metrics we *could* commit to publishing every quarter: eNPS, internal promotion, tenure, leadership gender split, volunteering |
| **Rituals Worth Stealing** | Generosity: giving our culture away for anyone to use | A swipeable deck of six rituals. Each "Steal this" button copies a how-to and fires confetti. The Sean Paul Friday card has a live countdown to 2:50pm on Friday, UK time |
| **What We Got Wrong** | Vulnerability as a sign of confidence, which few agencies risk | Flip cards: the mistake on the front, what we changed on the back, plus a "Flip them all" button. **These are example lessons, inferred from the context pack.** Leadership would need to pick the real ones |

### Part 8: for clients

| Section | The link to clients | How it works |
| --- | --- | --- |
| **Culture In, Results Out** | Culture leads to better people, who stay, work as one team and are proactive, which leads to results | A pulse runs along a six-link chain on its own, and you can tap any link. It ends on the Barbour, Boots Hearingcare and Lusso proof points. "Play it again" replays it |
| **Assemble Your Team** | One team, one P&L and a named analyst, shown rather than told | Pick a client challenge and the right specialisms fly from the bench to "Your team", with a line on why |

## Imagery to create

Every placeholder is a dashed box labelled "Imagery to create". Everything else reuses existing photos.

| Where | What would go there |
| --- | --- |
| How You'll Grow, story card | A portrait of a real colleague who's grown here, shot in the office |
| Rituals: Sean Paul Friday | The office mid-Sean Paul, someone dancing at their desk |
| Rituals: Curry Club | A long table mid-speech, poppadoms everywhere |
| Rituals: Music League | A graphic of a league table of songs, with a few brutal comments |
| Rituals: Friday Flex | Laptops closing, coats going on, a dog heading for the door |
| Rituals: Summer Smash | A raft full of soaked colleagues mid-rapid |
| Rituals: Thursday Company Day | A full office on a Thursday, standing room only |
| Chapter openers (nice to have) | New hand-lettering for "Thinking of Joining?", "Most Admired" and "Why Culture Wins Clients", in the style of the print openers. Typeset headings stand in for now |

The chapter openers reuse belong-1, today-all-hands, hs-3, front-office, open-candid-table, belong-2, proactive-desk, via-proactive-clients and open-candid.

## To confirm before anything goes public

- **Onboarding details** (kit ready, a buddy, coffee with other teams). These are plausible but invented.
- **The hiring process stages and promises.** It's a proposed process.
- **Pay transparency.** This is a decision for leadership, not a fact.
- **Scoreboard metrics:** which ones we'd actually publish, and the real numbers.
- **What We Got Wrong:** the real lessons, chosen by leadership.
- **Proof points:** taken from the brand guidelines, so check they're cleared for this use.
- **The values names.** The context pack lists Open, Decisive, Together, Pioneering, but the Culture Code uses Together, Open, Proactive. The new sections follow the Culture Code.
- **The US package details:** dental and vision, and 401(k) eligibility.

## Running it

```
npm run dev
```

Then open http://localhost:3000 and scroll past The Promise, or click Part 6 on the side rail.

QA: `node scripts/qa/external-sections.mjs 1440 900 qa-out/external` screenshots and exercises every new section (add `reduce` for reduced motion).

## Research sources

- [Recruitics: what top candidates research before they apply](https://info.recruitics.com/blog/4-things-top-candidates-research-before-they-apply-and-where-your-brand-might-be-failing-them)
- [Patriot Software: pay transparency survey 2026](https://www.patriotsoftware.com/blog/payroll/pay-transparency-hiring-survey/)
- [Monster: job search dealbreakers](https://www.monster.com/career-advice/research/job-search-dealbreakers)
- [CareerPlug: why candidates turn down offers](https://www.careerplug.com/reasons-candidates-turn-down-job-offers)
- [HC Mag: top reasons employees reject job offers](https://www.hcamag.com/au/news/general/top-reasons-employees-are-rejecting-job-offers/553994)
- [DMi Partners on Ad Age Best Places to Work](https://www.dmipartners.com/blog/what-today-s-ad-age-s-best-places-to-work-award-means-to-me/)
- [Digiday WorkLife Awards](https://digiday.com/announcement/awards/carmichael-lynch-wins-two-digiday-worklife-awards)
