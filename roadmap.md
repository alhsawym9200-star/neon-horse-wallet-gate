# Roadmap

## Final interface and launch
- [ ] Deliver a circular-crop-safe Samurai Horse bot profile image.
- [x] Remove all legacy community missions; keep NeonHorseClub and six requested bot missions, invalidate persisted task list.
- [ ] Repair wallet connection: production manifest returns 404 until first publish; verify public JSON and wallet selection after publish.
- [x] Add distinct animated page backgrounds and two new mounted samurai gate guardians.
- [x] Match dock colors to the armor cast and verify visible motion.
- [x] Audit payment destination and add admin-only withdrawal review requests (real transfer needs owner wallet approval).
- [x] Show popular STON market price beside $TONY without creating new user balances.
- [x] Select a lesser-known STON.fi price reference: $TONY, keeping the NEIGH app currency.
- [x] Replace existing bot missions with the six requested bots, server-record Open → Verify → one-time Claim at 3 NEIGH each.
- [x] Fix mission and store text overflow at phone widths and soften copy across screens.
- [x] Add animated chest opening previews without granting rewards.
- [x] Make navigation a calm rounded rectangle and verify page motion.
- [ ] Update app, wallet and bot photo links; publish and verify public reachability.
- [ ] Update Telegram webhook/menu and verify a real photo welcome delivery.

## Redesign — ANIME poster, full games, FLINT (branch `redesign/anime-full-games`, not merged)
- [x] Merchant TON address changed to the owner-provided address; payment tests updated and passing.
- [x] Currency renamed STON/HPO → FLINT (FLNT); app name stays STONE. Price query key now includes "FLNT" plus both contract addresses so cached prices cannot cross currencies.
- [x] ANIME/Mikasa poster redesign: vivid red `#e10600`, cream type, black ink, gold accent via shared tokens; game start/pause/game-over screens use the red poster field.
- [x] All 15 arcade games rebuilt as full games: 3 lives, levels, enemies/obstacles, pickups, combos, start/pause/game-over screens, best scores. Seeded replay verification unchanged.
- [x] Exposed Telegram bot token removed from README (rotate it in BotFather — it was public); `.env` untracked and gitignored.
- [ ] Complete a real wallet connection and TON transfer — blocked: requires the owner's wallet approval and funded TON balance.

- [x] Repair wallet connection configuration and verify the wallet selection flow.
- [x] Repair broken game cover images and verify all fifteen covers load.
- [x] Review TON transfer construction and run payment validation tests (40 tests passed).
- [ ] Complete a real wallet connection and TON transfer — blocked: requires the owner's wallet approval and funded TON balance.

- [x] Replace the shared design and page layouts with clean editorial red/cream/black typography inspired by the three uploaded references.
- [x] Show the new nine duck collectible posters with clear prices and honest pending-payment states.
- [x] Add and exercise fifteen distinct canvas arcade games, with seeded server replay and capped rewards.
- [x] Enforce one verified, single-use games ad before each rewarded start; keep paid/practice access clearly separated.
- [x] Show the global withdrawal date: 10 December 2026 at 04:19 UTC (three days after the owner clarification); never imply that fees guarantee a payout.
- [ ] Verify admin task add/edit/delete end-to-end — blocked: no authorized session can be supplied for this external Supabase project; validation and permission tests pass.
- [x] Check phone/desktop pages, media, relevant tests and save changes.

- [x] Replace the merchant TON address with the owner-provided address across all payment flows and test the exact destination.

## External blockers
- Existing Monetag zone retained; provider confirmation is not configured, so rewarded play stays inactive and only practice is available.
- Live Telegram rewards, funded TON payments and NFT/payout delivery need authorized real-service sessions; do not claim tested without them.

## NEON HORSE rebrand (Dec 13)
- [x] Rename app to NEON HORSE and coin to NEIGH; price follows STON (STON.fi) token.
- [x] Payments and wallet verification go to the owner's new TON address; verification fee 0.09 TON.
- [x] Bot @CrimsonStallionBot, community @NeonHorseClub.
- [x] Electric-jade/cream/ink samurai poster design, sharp corners, new characters and icons.
- [x] Replace every old tiger chest, store and collectible image with matching samurai-horse art.
- [x] Remove remaining tiger/duck wording from pages and bot messages; keep prices and rewards unchanged.
- [x] Verify the updated home, luck, collection, store and bot artwork in the preview.
- [x] Put the uploaded character at the top of Luck — replace the banknote completely in the samurai style while preserving the face and wink.
- [x] Add a lightweight looping background video and layered 3D movement, with reduced-motion support.
- [x] Reproduce and repair broken images reported on Wallet, then scan every route for failed media.
- [ ] Check why /start did not answer, publish the current app, and point the bot to the new public app and webhook.
- [x] Extend animated backgrounds and 3D motion across every page.
- [x] Replace shared navigation and prominent UI icons with a coordinated samurai-horse icon set.
- [x] Make bottom navigation a floating transparent glass bar over the animated background, preserving the sharp-corner samurai style.
- [x] Make all in-app artwork and store media translucent so the animated page background remains visible.
- [x] Replace the red accent with a distinctive electric-jade NEON HORSE palette across semantic tokens and shared UI.
- [x] Give all five bottom-bar icons clearly different silhouettes and finish the coordinated Luck artwork update.
- [x] Rebalance the app with a coordinated multi-color palette, improve the Luck hero image, and move Lucky Spin above the vault grid.
- [x] Replace the samurai cast with original X-Suit-inspired glacial, solar, storm and shadow horse warriors from the uploaded references; show all four in Luck and verify image loading.
- [x] Coordinate the bot colors with the four warriors and rewrite welcome/community messages around Samurai Horse (live delivery awaits publishing below).
- [x] Extend subtle movement to artwork, cards and controls across the app, with reduced-motion support and stable readable text.
- [x] Replace the flat background color with a persistent animated four-color aurora behind pages and the glass navigation.
- [ ] Set the bot webhook to the published app URL — waits on publishing.
- [ ] Admin @HASSAWY: open the bot first (first player becomes admin) or add numeric id to TELEGRAM_ADMIN_IDS.
- [ ] Import existing players — waits on data export.

## Transparent armor redesign (current)
- [x] Apply soft iOS-style glass cards, rounded controls and a floating pill navigation; remove angular square clipping.
- [x] Replace all page action icons with recognizable Samurai Horse crests, not only navigation icons.
- [x] Replace rejected aurora with a moving illustrated Samurai Horse scene shared by all pages.
- [x] Replace rejected Luck banknote and make character artwork truly transparent.
- [x] Expand the original armored horse cast to nine characters and distribute them across every screen.
- [x] Restyle chest reward reveals with armor artwork without changing reward amounts or odds.
- [x] Coordinate every page and navigation with the owner’s chosen X-Suit armor colors: icy silver-blue, fiery gold, violet storm and shadow accents.
- [x] Check all screens and image transparency on phone and desktop.
- [x] Prioritize motion across all artwork, chests, controls and navigation, keeping copy stable and honoring reduced-motion preferences.
