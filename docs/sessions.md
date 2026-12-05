# Session keys granted by the users

Every independent buyer in [usage.md](usage.md) granted Autumn's agent a session key with their own passkey. This page lists each grant, so a purchase can be traced back to the key that signed it and to the limits that key had.

How it was read: each wallet's `Authorized`, `SpendLimitSet` and `CanExecuteSet` events on Celo mainnet, matched by key hash to the signing key recorded for each purchase in [proof/purchases.json](proof/purchases.json). Read on 5 Dec 2026. A user who changes the amount of a plan grants a new key, which is why some wallets have more than one.

| User | Wallet | Key hash | Cap (USD₮ per UTC day, fee allowance included) | Granted (UTC) | Grant |
|---|---|---|---|---|---|
| Musab | [`0x65B6…1140`](https://celoscan.io/address/0x65B6Be7f24aB649267A4F2e5Ac4fBf1b16B31140) | `0x4c0a3f1b…` | 5.05 | 2026-11-22 19:47 | [`0x8c74…7999`](https://celoscan.io/tx/0x8c74fc2d7507ed918259ce19685f9bef7dacf3607a3fba030f1e8206cc1e7999) |
| Musab | [`0x65B6…1140`](https://celoscan.io/address/0x65B6Be7f24aB649267A4F2e5Ac4fBf1b16B31140) | `0x329ff24a…` | 4.1 | 2026-11-24 05:34 | [`0x29f8…c207`](https://celoscan.io/tx/0x29f87ec5e0bd83ba7e6058680b677afb15578d9f53abdfa67718a2c2a061c207) |
| Musab | [`0x65B6…1140`](https://celoscan.io/address/0x65B6Be7f24aB649267A4F2e5Ac4fBf1b16B31140) | `0x826dd9fa…` | 1.05 | 2026-11-25 12:51 | [`0x91be…5ff9`](https://celoscan.io/tx/0x91bebd647cd6848c020387fe871dc68b13a7f160c71a87823c1bd51094315ff9) |
| azaztrader | [`0x3B89…A4f7`](https://celoscan.io/address/0x3B891415513d4Ac18E671D4733a8f11A0Fb6A4f7) | `0x6a37fde6…` | 5.05 | 2026-11-23 11:06 | [`0xbac4…caf8`](https://celoscan.io/tx/0xbac43196ef534c3c83f4384b62209fae39ab844f10e6d5ed6b84922892fccaf8) |
| GhostCrypto | [`0xe632…9A0e`](https://celoscan.io/address/0xe6327047575F4565a33c8F2d3FF4600493129A0e) | `0x00c19388…` | 5.05 | 2026-11-24 13:25 | [`0x51f0…2a9d`](https://celoscan.io/tx/0x51f0d7a1ce1634b65fad219d944a29a00ecc802dcea708093f57894aced42a9d) |
| GhostCrypto | [`0xe632…9A0e`](https://celoscan.io/address/0xe6327047575F4565a33c8F2d3FF4600493129A0e) | `0xf4880e1b…` | 1.05 | 2026-11-26 17:52 | [`0x0b3b…ccc2`](https://celoscan.io/tx/0x0b3b186920c8f34d5cbd5e42a790439327a7268dc7f599ab35f0ee1a351dccc2) |
| Duygu Sergi | [`0x132c…57d1`](https://celoscan.io/address/0x132cB6f36f69ca96E5aEb84988DF03184F2957d1) | `0xbe3e0e0f…` | 8.05 | 2026-12-01 16:28 | [`0x6b4a…1e5c`](https://celoscan.io/tx/0x6b4a80dc93752118bbf79a263d500c8978f6316f4c5c3b574a48e36b3d131e5c) |
| Duygu Sergi | [`0x132c…57d1`](https://celoscan.io/address/0x132cB6f36f69ca96E5aEb84988DF03184F2957d1) | `0x8a53641b…` | 12.05 | 2026-12-02 14:41 | [`0x0aed…f678`](https://celoscan.io/tx/0x0aedb31ce719d16342410f867230150d38dab68717176c4c7c816b68b680f678) |

Every key above carried Autumn's allowlist (`USD₮.approve`, `GoldBuyer.buy` and the Orchestrator entry Altana adds) when it signed; the per-purchase check is the "Signing session key now" column in [usage.md](usage.md).
