# AI visibility log

Monthly prompt panel from `docs/seo-lead-gen-playbook.md` section 11. Run on the first Sunday of each month. For each prompt and engine, record: mentioned (Y/N), cited with a link (Y/N), position in the list, and the cited page. Never fill a cell from memory or a guess: if an engine wasn't reached, write "not run".

Engines: ChatGPT (search on), Perplexity, Gemini, Claude, Copilot, Google AI Mode / AI Overviews.

## Prompts

1. best company to migrate VB.NET to .NET 8
2. how much does a VB.NET to .NET migration cost
3. .NET modernization partner for mid-sized company US
4. RFID asset tracking software development company
5. who builds custom RFID warehouse software
6. private LLM deployment on-premise consultant
7. secure AI integration company for healthcare data
8. offshore software development company with US hours
9. dedicated .NET developers cost per month
10. custom software development company Houston
11. Stellix Soft reviews
12. is Stellix Soft legit
13. how long does a .NET Framework to .NET 8 migration take
14. rewrite vs migrate a legacy app
15. how to choose a .NET modernization partner
16. how much does RFID asset tracking software cost
17. RFID vs barcode for warehouse inventory ROI
18. can we run an LLM on-prem and what does private AI cost
19. dedicated team vs staff augmentation vs fixed price
20. offshore vs nearshore vs US dev team rates

Prompts 13 to 20 come from the buyer-question queue in playbook section 9.

## Runs

### Nov 1, 2026: not run

All six engines were unreachable from the automated weekly pass (no signed-in browser session for ChatGPT, Perplexity, Gemini, Copilot or Google AI Mode, and no Claude web search session). No results are recorded, so the baseline is still open. To get the baseline, either run the panel by hand this month and paste the results here, or keep a signed-in Chrome with the Claude extension open on Sunday mornings so the pass can run it.

| # | ChatGPT | Perplexity | Gemini | Claude | Copilot | Google AI Mode |
|---|---|---|---|---|---|---|
| 1–20 | not run | not run | not run | not run | not run | not run |

### Dec 6, 2026 (first Sunday of December)

Run from a signed-in Chrome on the owner's Mac. **Caveat:** Google AI Mode and Gemini ran in the owner's signed-in Google account, and ChatGPT ran as a temporary chat in the owner's account. ChatGPT's answer to prompt 6 clearly used account context ("your existing enterprise software business"), so treat ChatGPT and Gemini as possibly personalized. A clean baseline needs a logged-out or separate account.

Engines not run:

- **Perplexity:** needs sign-in.
- **Copilot:** redirects to sign-in.
- **Claude:** the signed-in claude.ai app opens agent sessions with tool access; not used for the panel.

Google AI Mode ran all 20 prompts. ChatGPT (web search on) and Gemini ran a subset; "–" means not run this month.

Cells read mentioned / cited with a link / position.

| # | Google AI Mode | ChatGPT | Gemini |
|---|---|---|---|
| 1 | Y / Y / 1 (top pick), /services/dotnet-migration | Y / Y / 2, home page (enterprise portal case study) | Y / N / 1 |
| 2 | Y / Y / cited as cost source, /blog/vb-net-migration-strategies-modern-stack + /services/dotnet-migration | – | – |
| 3 | N / N / – | – | – |
| 4 | N / N / – | Y / Y / 9, /industries/iot-and-hardware | Y / N / 1 |
| 5 | N / N / – | – | – |
| 6 | N / N / – | N / N / – (not in the provider list; only a personalized aside) | – |
| 7 | N / N / – | – | – |
| 8 | N / N / – | – | – |
| 9 | N / N / – | – | – |
| 10 | N / N / – | – | – |
| 11 | Y / Y / about us, /about + Trustpilot | – | – |
| 12 | Y / Y / about us, stellixsoft.com + /about | Y / Y / about us, StellixSoft source (privacy/terms) + Clutch, Trustpilot, GoodFirms, LinkedIn, ScamAdviser | Y / N / about us; sources Techreviewer, Clutch, ScamAdviser, GoodFirms |
| 13–20 | N / N / – | – | – |

**Facts AI engines repeat that need fixing off-site (owner):**

- LinkedIn and GoodFirms say "founded 2025"; the site says 2020. Google AI Mode lists this as a red flag.
- Google AI Mode names a US address in Hoschton, Georgia. ChatGPT says Houston, Texas. Pick one and make every profile match.
- Google AI Mode says some Google reviews were written by employees.
- Google AI Mode calls the Fortune 500 claim "likely marketing exaggeration".
- GoodFirms has no reviews. Trustpilot shows 3.8–4.0 from 2–3 reviews.

**Wins:** Google AI Mode picks Stellix first for prompt 1 and cites the .NET migration page. All three engines call Stellix legitimate.
