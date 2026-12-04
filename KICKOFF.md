# Kick-off: first Claude Code session

## One-time setup (Windows)

1. Install Node.js LTS (https://nodejs.org) and Git (https://git-scm.com).
2. Install Claude Code: see https://docs.claude.com/en/docs/claude-code for the current install command.
3. Open a terminal in this folder (`wesoly-dev`) and run `claude`.

## First prompt (paste into Claude Code)

```
Read CLAUDE.md and open the mock-ups in design-reference/.
Then set up the project in this folder:
1. Create the Astro site from the AstroPaper template here, keeping CLAUDE.md, KICKOFF.md, design-reference/ and public/images/.
2. Apply the design tokens and fonts from CLAUDE.md (self-hosted via @fontsource).
3. Build the pages to match the mock-ups, starting with Home.
4. Add public/_headers and public/.well-known/security.txt per the security baseline.
5. Initialise git and make the first commit.
Explain your plan before you start, and stop after each numbered step so I can check the preview.
```

## After it runs locally

1. Create a public GitHub repo named `wesoly-dev` and push to it.
2. In Cloudflare, go to Workers & Pages → Create → Pages → Connect to Git and pick the repo. Choose the Astro preset (build command `npm run build`, output folder `dist`).
3. Under Custom domains, add `wesoly.dev` and `www.wesoly.dev`.
4. Check the live site at securityheaders.com.
