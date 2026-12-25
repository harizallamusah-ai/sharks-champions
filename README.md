# Sharks champion system

6,000 full Sharks Quiz contests for first, second and third years. About six in ten maths questions come from Olympiad ideas, and they are mixed with Sharks types without a label. Science is written as long Protobowl clues. Every question has full working, a shortcut, the reason the shortcut works, and links to learn more.

The site is plain files. It needs no login, no server and no build step. It works offline after the first visit.

## Put it online (once)

1. Settings, Pages: choose "Deploy from a branch", then `main` and `/ (root)`, then Save.
2. After a few minutes the site is at https://harizallamusah-ai.github.io/sharks-champions/

## What is here

- `index.html`: the app
- `d5/`: contests, the shared sentence table and study notes (gzip, then base64)
- `books/`: the same contests as PDF books

## Sources

Question patterns come from real Sharks contests and published papers of MATHCOUNTS, AMO, Vanda, Hippo, IEO and the SAT. The questions are new. Some science terms are adapted from SciQ (Allen Institute for AI, CC BY-NC 3.0). Country, landmark and Nobel facts come from Wikidata and mledoze/countries.
