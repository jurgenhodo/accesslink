# accesslink
Multilingual NYC resource navigator for recent immigrants


## Run locally

Use a supported Node.js LTS version. Run `npm ci`, then `npm run dev` and open http://localhost:3000. For a production check, run `npm run lint` and `npm run build`.

The directory is public. Its data and official sources are in `src/data/resources.ts`. Voice search and read-aloud use browser features; typed search and all resource links remain available without them. Browser speech recognition may send audio to the browser provider. AccessLink does not collect microphone recordings.

See [AUTH.md](AUTH.md) for Google sign-in setup. Do not place provider credentials in Git.
