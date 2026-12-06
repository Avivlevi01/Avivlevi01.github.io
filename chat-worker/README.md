# Chat assistant server

A small Cloudflare Worker behind the chat button on the site. The browser never sees the API key: it sends the conversation here, and this server checks it, adds the facts about Aviv (`src/facts.js`), calls the Claude API and returns the answer.

```
browser (chat button) -> Worker (checks, facts, secret key) -> Claude API
```

## Guards

| Guard | Where |
|---|---|
| Only the site's origin may call it | `ALLOWED_ORIGINS` in `src/index.js` |
| Request size, message count and length capped, roles validated | `cleanMessages` |
| 8 questions per minute per visitor | `[[ratelimits]]` in `wrangler.toml` |
| Site-wide daily cap (default 250), then the bot stops | `DAILY_LIMIT`, KV counter, fails closed |
| Short answers | `MAX_OUTPUT_TOKENS` |
| Answers only from the facts, declines other topics | system prompt in `src/index.js` |
| Monthly spend limit | set in the Anthropic console (not in code) |

## Test (no network, no key)

```
npm install
npm test
```

## Deploy (one time)

```
npx wrangler login
npx wrangler kv namespace create KV      # paste the printed id into wrangler.toml
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler deploy                      # prints the https://aviv-chat.<name>.workers.dev URL
```

Then put that URL in `CHAT_ENDPOINT` in `script.js` and push. While it is empty the chat button stays hidden.

Change the facts in `src/facts.js` (public facts only) and run `npx wrangler deploy` again.
