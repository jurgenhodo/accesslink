# accesslink
Multilingual NYC resource navigator for recent immigrants


## Run locally

Use a supported Node.js LTS version. Run `npm ci`, then `npm run dev` and open http://localhost:3000. For a production check, run `npm run lint` and `npm run build`.

The directory is public. Its data and official sources are in `src/data/resources.ts`. Voice search and read-aloud use browser features; typed search and all resource links remain available without them. Browser speech recognition may send audio to the browser provider. AccessLink does not collect microphone recordings.

See [AUTH.md](AUTH.md) for Google sign-in setup. Do not place provider credentials in Git.

Use the language menu in the header to switch between English, Albanian, and Spanish. AccessLink remembers that choice on the current browser. Filters, labels, and listing summaries are translated; primary source links stay available, with supplemental official translated links where verified. Voice language support varies by browser and device, so typed search is always available. Review Albanian and Spanish service summaries with a fluent speaker before public release.
