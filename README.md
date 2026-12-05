# Autumn

Autumn buys a small amount of tokenized gold (Tether Gold, XAUt0) with USD₮ on
Celo every day or every week, from an [Altana](https://altana.network) wallet
that only your passkey controls. The agent works from a session key whose
limits are stored onchain: a USD₮ cap per period, a short allowlist of calls
and an expiry. Anyone can read them, and only your passkey can add or revoke a
key. Built for the Celo "Agents Open for Business" hackathon, Altana Agent
Wallets track. Live app: https://autumngold.app (wallets made before
23 Nov 2026 open at https://autumn-gold.onrender.com, the same deployment;
see [docs/passkeys.md](docs/passkeys.md))

| | |
|---|---|
| Demo video | [95 s walkthrough on YouTube](https://youtu.be/qRJ0cZLqL8I): plan, limits, purchases, refusals, revoke |
| Judges' guide | [JUDGES.md](JUDGES.md): what to check, in order, with links |
| Agent wallet | [`0x0b5B…a9Dd`](https://celoscan.io/address/0x0b5B7ec235F2291396c63F4afc96599B4F70a9Dd), ERC-8004 [Agent #10098](https://8004scan.io/agents/celo/10098) |
| Contract | `GoldBuyer` [`0xB279…B6A0`](https://celoscan.io/address/0xB279c4380557b319C42ef3B023Ac8C8b2d64B6A0) |
| Usage | [docs/usage.md](docs/usage.md), generated from Celo mainnet |
| Tests | More than 350, no secrets needed ([Run it yourself](#run-it-yourself)) |

## What it does, for whom, and why

**Autumn buys a little gold for you every day or week, from your own
passkey wallet, through an agent that can only do that.** It is for people
who already save by buying gold a little at a time, as many families in
Turkey do, and want it to happen on its own without handing anyone their
money.

How it compares with the ways this is done today:

| | Buying by hand (exchange or jeweller) | A trading bot with your key | Autumn |
|---|---|---|---|
| Who remembers to buy | You, every time | The bot | The agent, on your schedule |
| Who holds the money | The exchange, or cash at home | The bot can move everything | Your own wallet; the agent's key is capped and expires |
| What the agent can do | Nothing | Anything the key allows | Approve USD₮ and call `GoldBuyer.buy`, up to your cap per day or week |
| Stopping it | Stop buying | Revoke an API key or move funds | One passkey tap revokes the key onchain |
| Cost per purchase | Exchange or shop spread | Varies | The pool's 0.3% plus Altana's fee (at most the 0.05 USD₮ allowance per buy); Autumn pays the gas |

## Who uses it

Autumn is built in Van, Turkey, where buying a few grams of gold at a time
is how many people save. Its first users outside the team already saved in
gold. Talking to us, they described gold as the money they trust most over
the long run, and buying a little at a time, rather than all at once, as the
better way to build savings. Autumn does that for them: each created their
own passkey wallet in the app, funded it from their own addresses (none of
them a team wallet), and granted the agent a capped key; the gold goes to
their wallet, not ours.

The job the agent does for them: it buys their gold on schedule, so they no
longer open an exchange, watch the price or remember to buy. One passkey
approval replaces a purchase by hand every day or week for 12 weeks.

| User | Wallet | What the chain shows |
|---|---|---|
| Musab ([@lynchinozoglu](https://x.com/lynchinozoglu)) | [`0x65B6…1140`](https://celoscan.io/address/0x65B6Be7f24aB649267A4F2e5Ac4fBf1b16B31140) | Five purchases, 22 to 25 November |
| GhostCrypto ([@sayghostgirl_](https://x.com/sayghostgirl_), [LinkedIn](https://www.linkedin.com/in/enis-%C3%A7avu%C5%9Fo%C4%9Flu-6a2229404/)) | [`0xe632…9A0e`](https://celoscan.io/address/0xe6327047575F4565a33c8F2d3FF4600493129A0e) | A purchase every day from 24 November |
| azaztrader ([@azaztrader01](https://x.com/azaztrader01), [LinkedIn](https://www.linkedin.com/in/ozan-%C3%BCrper-b36080213/)) | [`0x3B89…A4f7`](https://celoscan.io/address/0x3B891415513d4Ac18E671D4733a8f11A0Fb6A4f7) | Two purchases, 23 and 24 November |
| Duygu Sergi ([@duygusergi](https://x.com/duygusergi), [LinkedIn](https://www.linkedin.com/in/duygusergi/)) | [`0x132c…57d1`](https://celoscan.io/address/0x132cB6f36f69ca96E5aEb84988DF03184F2957d1) | A purchase every day from 1 December: 8 USD₮ on her first plan ([`0xa018…5d42`](https://celoscan.io/tx/0xa018c500c6111950d6e163a988abeebc638e842d299bd7555aa2dc0558cd5d42)), then 12 USD₮ a day on a new plan from 2 December |

Every purchase, with its date, amount and whether Celo's `verifyTx` credits
it to our tag, is in [docs/usage.md](docs/usage.md).

What that has meant for them so far (5 Dec 2026, computed from
[docs/usage.md](docs/usage.md)):

- **No missed day.** GhostCrypto has a purchase on each of 11 consecutive
  days and Duygu Sergi on each of 5: 100% of the days their plans covered.
- **One approval, many purchases.** GhostCrypto's current plan has bought 9
  times on a single passkey approval. A full 12-week daily plan is 84
  purchases for that one approval.
- **Low cost.** Fees took 0.45% of the 56 USD₮ Duygu Sergi spent: 0.15% to
  Altana's relay and the pool's 0.3%. Autumn paid the gas.

## How it works

1. You create an Altana wallet with a passkey and deposit USD₮, plus CELO for
   Altana's KeyStore registration (about 20 CELO for the first plan, which
   registers two keys, and about half that for each later plan; 10% of what
   is sent is refunded). The app reads the fee from Celo.
2. You choose how much gold to buy per day or per week, for 12 weeks: 1, 5 or
   10 USD₮, or any amount from 1 to 100 USD₮ in steps of 0.01 (for example
   4.50 USD₮ a day).
   Confirming grants the agent a session key limited to:
   - a USD₮ cap per period (UTC day, or week from Monday 00:00 UTC) equal to
     the amount plus a 0.05 USD₮ fee allowance per purchase; relay fees come
     out of the same cap (it is sized for two purchases if you turn on the
     optional dip rule);
   - an allowlist of `USD₮.approve`, `GoldBuyer.buy`, and the entry for
     Altana's Orchestrator that Altana's SDK adds to every session key (it
     adds no way to move funds beyond the cap; see
     [docs/direct-submit.md](docs/direct-submit.md#the-orchestrator-entry));
   - an expiry 12 weeks out.

   A second passkey prompt registers the agent's ERC-8004 identity.
3. The agent buys on schedule through `GoldBuyer`, a 73-line contract with no
   owner that swaps USD₮ for XAUt0 and sends the gold to the caller. For
   each purchase Altana's relay prepares and prices the intent, the session
   key signs it, and Autumn's agent wallet
   [`0x0b5B…a9Dd`](https://celoscan.io/address/0x0b5B7ec235F2291396c63F4afc96599B4F70a9Dd)
   sends it to Altana's Orchestrator with our ERC-8021 tag as the last bytes
   of the calldata. Your wallet pays Altana's fee in USD₮, inside the cap;
   the agent wallet pays the gas in CELO, so Autumn sponsors that gas. The
   agent refuses a purchase when Altana's fee is above the allowance.
4. You can stop the agent at any time with one revoke transaction, approved
   with your passkey.
5. "Send out" moves USD₮, XAUt0 or CELO to any Celo address, with your
   passkey, whether the agent runs or not.
6. "Convert" swaps between the wallet's CELO, USD₮ and gold in any
   direction, so a wallet funded only with CELO can start a plan. You sign it
   with your passkey and Altana's relay sends it: an exact approval of the
   asset sold and one swap on Uniswap v3 (CELO/USD₮ 0.01% pool, USD₮/XAUt0
   0.3% pool, both via USD₮ for CELO ↔ gold), with at most 1% slippage.
   Autumn refuses it when the quote is more than 3% below the reference price
   (Celo's CELO rate, the gold pool's 30-minute average), and Max keeps the
   CELO the next plan's registration needs. Gold bought this way is yours, not
   an agent purchase, and does not touch the agent's limit.

Grants, revokes, identity registration, "Send out" and conversions are signed with your
passkey and sent by Altana's relay. The schedule rules, the fee allowance,
who signs, sends and pays for what, how the server checks what the wallet
granted, and how it holds the keys are in
[docs/architecture.md](docs/architecture.md).

## Hackathon track requirements

All transactions below are on Celo mainnet, from the runs of 22 Nov 2026
([docs/mainnet-results.md](docs/mainnet-results.md)).

| Requirement | Evidence |
|---|---|
| Agent wallet and its ERC-8004 identity | Agent wallet [`0x0b5B…a9Dd`](https://celoscan.io/address/0x0b5B7ec235F2291396c63F4afc96599B4F70a9Dd), the address registered with the hackathon entry and the sender of every purchase since the live deployment switched to `direct-prepared`. Agent id 10098, registered from that wallet in [`0x66a0…182b`](https://celoscan.io/tx/0x66a0295db77343c5f0b05f50609f5014df5501802e71640f8230f3d127c2182b), https://8004scan.io/agents/celo/10098 |
| Agent purchase credited to our tag | [`0x3497…53a9`](https://celoscan.io/tx/0x34972329dfa9f0011cacf8e56ace9d7b45de40ffa174f158ccc4f798bd3953a9), sent by the agent wallet for wallet [`0x88De…14db`](https://celoscan.io/address/0x88DeB13766F676C70cC27770d1fEd5c3Eb2414db) (grant [`0x4ad6…603e`](https://celoscan.io/tx/0x4ad6e1bc7edd078da19bed54d9b315f9e6341165decbc166a7bb0c677af8603e), cap 1.05 USD₮ per day): 1 USD₮ in, 0.00028 XAUt0 out, Altana's fee 0.016328 USD₮ paid to its recipient, tag at the end of the outer calldata; `verifyTx` returns `celo_c24c5a65e5a3`. Over-cap and outside-allowlist attempts were refused by the relay when asked to prepare them (`ExceededSpendLimit`, `UnauthorizedCall`); nothing was sent. Revoke [`0x7f30…f692`](https://celoscan.io/tx/0x7f30def994b3bdcd789a8768a484d145a30268191362adb0625f41491391f692), after which a purchase was refused |
| Altana wallet on Celo mainnet | Wallet [`0xA177…683C`](https://celoscan.io/address/0xA177651FC7F9BfF0804ad123c4fdb8aa6625683C), upgraded to the Altana account by the grant [`0xfef8…263b`](https://celoscan.io/tx/0xfef8bc0df856fdecdd66788c48a3c702fb6957bfd601060a8fc30f717beb263b). A wallet whose only admin key is a passkey, [`0x1585…5429`](https://celoscan.io/address/0x15855ae2E04Fd00eFA45cB70D2C29E5777925429), granted a session key with its passkey ([`0xd1f9…be75`](https://celoscan.io/tx/0xd1f9795a68fc683499615b3afa1099b1ebecc7aaf95bf0a04a101a9e3d0bbe75)), had the agent buy ([`0x21cc…32ca`](https://celoscan.io/tx/0x21ccf27b7a1a644415ef8f3b8c42348254ea61e73a4867a1a2cca368269e32ca)) and revoked the key ([`0x67fc…1dce`](https://celoscan.io/tx/0x67fc22a957a6cc97ae27d57752c233124f7bc36c3770e91a0eed7b81c11b1dce)) |
| Session key with spend cap, allowlist and expiry | Grant [`0xfef8…263b`](https://celoscan.io/tx/0xfef8bc0df856fdecdd66788c48a3c702fb6957bfd601060a8fc30f717beb263b): cap 1.05 USD₮ per day, allowlist `approve`, `buy` and the Orchestrator entry, expiry 12 weeks. Agent purchase [`0xe6f4…c785`](https://celoscan.io/tx/0xe6f4f902d68a8897be76c11eae1a96e483e749624ff3f103b749399fd75cc785). An over-cap purchase was refused (`spend_limit_exceeded`, the relay's `ExceededSpendLimit`) and a call outside the allowlist was refused (`call_not_permitted`, the relay's `UnauthorizedCall`); neither sent a transaction |
| Revoke stops the agent | Revoke [`0xd447…72f5`](https://celoscan.io/tx/0xd447908bd5e96c246ec46435c462a5f41309794588c15ecc5a6f841629f672f5); the key is gone from the account and the KeyStore, the server stopped the plan, and a purchase attempted afterwards was refused |
| ERC-8004 identity per wallet | Agent id 10096, [`0xe99e…e2e9`](https://celoscan.io/tx/0xe99e01a60e12f3f18e7d9b1601d7eac618f163b2195fea6ce7478a9866dae2e9), https://8004scan.io/agents/celo/10096. The passkey wallet registered agent id 10097, [`0x446c…aabe`](https://celoscan.io/tx/0x446c0bd4f4bb5cb2ee5b50141e3a1a2a1864b4d55fd70bff736f865c0d15aabe), https://8004scan.io/agents/celo/10097. The second end-to-end wallet registered agent id 10099, [`0xf1d1…015a`](https://celoscan.io/tx/0xf1d1127007f054064c1bdf12d218a4ef741eb74eed9fb13ec1bccc907be9015a) |

## Onchain usage

Every purchase through GoldBuyer is a public `Bought` event.
[docs/usage.md](docs/usage.md) lists them all with totals, generated from
Celo mainnet; regenerate it with `node scripts/proof.mjs`. It shows who sent
each purchase and whether `verifyTx` credits it. Purchases by the team's own
wallets are flagged and not counted as users, and the agent wallet is a
sender, not a buyer. Wallets outside the team appear there as independent
buyers, each of them with two or more purchases. The session key each of
them granted is in [docs/sessions.md](docs/sessions.md).

## Deployed on Celo mainnet

| What | Address |
|---|---|
| `GoldBuyer` (source verified on Sourcify) | [`0xB279c4380557b319C42ef3B023Ac8C8b2d64B6A0`](https://celoscan.io/address/0xB279c4380557b319C42ef3B023Ac8C8b2d64B6A0), block 83,395,551 |

The USD₮/XAUt0 pool kept one price observation, so GoldBuyer's 30-minute
average price check was often unavailable. Two transactions raised its
capacity to 1,800 observations
([`0x3058…b4d7`](https://celoscan.io/tx/0x3058feaf6c9a19b850b868a31f951e748535c91e78e50bec47a504de7d41b4d7),
[`0x657b…934c`](https://celoscan.io/tx/0x657b695b7ad16ab3d11fa5171ffb21b9b2964772fd0708c94cbb9e847b59934c)).

## Status and known limits

- **Converting.** A conversion is an owner action, not an agent action:
  the session key cannot do it. Its price checks run in the browser (the
  pool's quote against the reference price, then a 1% floor the router
  enforces). CELO → USD₮ has run with real passkeys on mainnet; the other
  directions were tested on a mainnet fork and by read-only calls only. The
  gold pool is small: larger gold amounts are refused as moving its price,
  and gold conversions are unavailable while the pool cannot report a
  30-minute average.
- **GoldBuyer is unaudited.** It has no owner and is fork-tested against
  Celo mainnet (`contracts/`).
- **Relay dependency.** Altana's relay prepares every purchase and sends
  grants, revokes and "Send out". If it is down, the agent cannot buy (it
  retries) and the app cannot send; funds stay in the wallet.
- **Attribution.** Celo's `verifyTx` reads the tag only at the end of the
  outer calldata, and the hackathon counts a transaction only when it is
  also sent from the registered agent wallet. The live deployment therefore
  runs `AUTUMN_SUBMITTER=direct-prepared`
  ([docs/direct-submit.md, section 5](docs/direct-submit.md)), and
  `verifyTx` credits purchase `0x3497…53a9`. The first two agent purchases,
  `0x21cc…32ca` and `0xe6f4…c785`, were sent by the relay with the tag only
  in the inner calls. `@celo/attribution-tags` 0.5.0, which
  `scripts/proof.mjs` uses, returns null for them; 0.6.0 and later also read
  tags in Orchestrator intents and credit them. Background:
  https://github.com/celo-org/attribution-tags/issues/30. The result for
  every purchase is the "Credited by `verifyTx`" column in
  [docs/usage.md](docs/usage.md).
- **Purchase gas.** The agent wallet pays it in CELO: 339,272 gas, 0.0687 CELO
  (about 0.0037 USD₮) for `0x3497…53a9`. If it runs out of CELO, the agent
  cannot buy.
- **Fees relative to small buys.** Each buy pays the pool's 0.3% and Altana's
  fee. When the relay sends, it lowers the fee at sending time (0.0097 and
  0.0075 USD₮ on the two relay-sent purchases). A self-submitted intent pays
  the amount the relay prepared, which is the signed maximum: 0.016328 USD₮
  on `0x3497…53a9`, so about 1.9% on a 1 USD₮ buy. The first plan's KeyStore
  registration cost 18.49 CELO (about 1 USD₮ at the time).
- **Copied intents.** Anyone may submit a signed intent. Someone who copies
  ours from the mempool could send it first: the purchase still happens once,
  but without our tag, and they could redirect the unsigned fee, up to the
  signed maximum, to themselves. The wallet pays the same. Whether Celo's
  mempool is public was not checked.
- **Price check.** If the pool's oldest stored observation is younger than
  30 minutes, GoldBuyer reverts; the agent skips and retries later in the
  period.
- **Custody of the session key.** The server holds it encrypted with
  AES-256-GCM under `AUTUMN_KEY_ENCRYPTION_KEY`. Someone with the database
  and that key can spend up to the cap until you revoke.
- **Device-bound passkeys.** On Android the app makes a passkey that lives on
  that phone only. If the phone is reset or the passkey deleted, the wallet
  cannot sign again; see [docs/passkeys.md](docs/passkeys.md).

## Repository layout

| Path | Contents |
|---|---|
| `web/` | The app (Next.js), its API routes and the in-process scheduler |
| `contracts/` | `GoldBuyer`, offline unit tests and mainnet-fork tests (Foundry) |
| `core/` | Chain constants, the grant a plan asks for, calldata, quotes and chain readers |
| `agent/` | The purchase runner, plan service, Postgres storage and CLI |
| `scripts/` | `proof.mjs` (read-only usage report) and `e2e-mainnet.mjs` (funded end-to-end run) |
| `docs/` | Architecture, passkeys, deployment, mainnet runbook and results, research notes |

## Run it yourself

You need Node 22 and a Postgres database. Everything runs against Celo
mainnet; reading needs no funds.

```bash
cd core && npm ci && npm run build && cd ..
cd agent && npm ci && npm run build && cd ..
cd web && npm ci
cp .env.example .env.local   # fill it in; see the comments in the file
npm run migrate              # create the tables
npm run dev                  # http://localhost:3000
```

Put the GoldBuyer address and block from
[Deployed on Celo mainnet](#deployed-on-celo-mainnet) in both the `AUTUMN_…`
and `NEXT_PUBLIC_AUTUMN_…` lines, and use `NEXT_PUBLIC_AUTUMN_RP_ID=localhost`
locally (a deployment that serves more than one domain lists them in
`NEXT_PUBLIC_AUTUMN_RP_IDS`; see [docs/passkeys.md](docs/passkeys.md#which-domain-a-passkey-belongs-to)). Leave
`AUTUMN_EXECUTION=dry-run` to see decisions without spending; `live` sends
purchases. `AUTUMN_SUBMITTER` chooses who sends them: `relay` (the default)
or `direct-prepared` (the live deployment), which needs
`AUTUMN_DIRECT_SUBMITTER_KEY` for an agent wallet that holds CELO for gas
([docs/deploy.md](docs/deploy.md)). `NEXT_PUBLIC_AUTUMN_PREVIEW=1` shows the
screens with no wallet or chain. Run the agent once (what the scheduler does every hour):

```bash
curl -H "Authorization: Bearer $CRON_SECRET" http://localhost:3000/api/cron/tick
# or, from agent/: node --env-file=../web/.env.local dist/cli.js tick
```

Tests:

```bash
cd core && npm ci && npm test && npm run test:integration   # the second reads Celo mainnet
cd ../agent && npm ci && npm test   # builds core first if needed; add TEST_DATABASE_URL for the Postgres tests
cd ../web && npm ci && npm test && npm run typecheck   # builds core and agent first if needed
cd ../contracts && forge test                     # fork tests need a Celo RPC; offline they are skipped and the unit tests still run
```

## Docs

- [docs/architecture.md](docs/architecture.md): schedule, fee allowance, the Orchestrator entry, server trust model, key custody
- [docs/passkeys.md](docs/passkeys.md): device-bound passkeys, the backup code, recovery without our deployment
- [docs/deploy.md](docs/deploy.md): deploying on a Node host, and the Cloudflare Workers alternative
- [docs/mainnet-results.md](docs/mainnet-results.md): the 22 Nov 2026 mainnet runs, relay-sent and self-submitted
- [docs/mainnet-run.md](docs/mainnet-run.md): runbook for the funded end-to-end run and the manual passkey checklist
- [docs/usage.md](docs/usage.md): every purchase through GoldBuyer (generated)
- [docs/sessions.md](docs/sessions.md): the session key each user granted
- [docs/direct-submit.md](docs/direct-submit.md): submitting the Altana intent from the agent wallet, and the Orchestrator entry
- [docs/altana-spike/RESULTS.md](docs/altana-spike/RESULTS.md): research before the build

## Licence

MIT
