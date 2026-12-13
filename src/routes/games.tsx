import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useQueryClient } from '@tanstack/react-query';
import { useTonAddress, useTonConnectUI } from '@tonconnect/ui-react';
import { toast } from 'sonner';
import { ArrowRight, History, LoaderCircle, Star, Store, Ticket, TicketCheck, Zap } from '@/components/flint/SamuraiIcons';
import { SamuraiHorseIcon } from '@/components/flint/SamuraiHorseIcon';
import { ChestArtwork } from '@/components/flint/ChestArtwork';
import { FlintShell } from '@/components/flint/FlintShell';
import { BigButton, Chip, FlintCard, FlintKicker, FlintSheet, FlintTitle } from '@/components/flint/primitives';
import { claimDailyTicket, openLuckBox, spinLuckWheel } from '@/lib/luckbox.functions';
import { createShopOrder, verifyLuckOrderFn } from '@/lib/shop.functions';
import { GRAM_DAILY_CAP, BOX_DAILY_CAP, dayKey, paidBoxCount } from '@/lib/mining';
import { BOX_ODDS, BOX_TIERS, SPIN_SEGMENTS, SPIN_TICKET_COST, SPIN_TON_COST, boxCost, boxTonCost, isTonOnlyBox, type BoxRarity, type BoxTier, type PrizeCurrency } from '@/lib/luckbox';
import { type LuckProductId } from '@/lib/shop';
import { useMining } from '@/hooks/use-mining';
import { getWebApp } from '@/lib/telegram';
import { userErrorMessage } from "@/lib/user-errors";
import { FLINT_CAST, FLINT_CHARACTERS, FLINT_COIN } from '@/lib/flint-characters';
import { GramIcon } from '@/components/gram/GramIcon';

export const Route = createFileRoute('/games')({
  head: () => ({ meta: [
    { title: 'Luck Boxes & Spins — Neon Horse' }, { name: 'description', content: 'Claim a free ticket every day, open six luck boxes and spin the lucky wheel to win NEIGH and GRAM. Server-rolled, capped at 20 NEIGH and 2 GRAM a day.' },
    { property: 'og:title', content: 'Luck Boxes & Spins — Neon Horse' }, { property: 'og:description', content: 'Daily free tickets. Six luck boxes. A lucky spin wheel. NEIGH and GRAM prizes, rolled on the server.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: GamesPage,
});

const RARITY_TONE: Record<BoxRarity, "plain" | "red" | "gold" | "green"> = {
  Common: 'plain',
  Rare: 'green',
  Epic: 'gold',
  Legendary: 'red',
};

/** Gold bar colour per rarity for the odds board. */
const RARITY_BAR: Record<BoxRarity, string> = {
  Common: 'var(--muted-foreground)',
  Rare: 'var(--success)',
  Epic: 'var(--poster-yellow)',
  Legendary: 'var(--primary)',
};

import boxWooden from '@/assets/neon/cutouts/chest-wooden.webp.asset.json';
import boxBronze from '@/assets/neon/cutouts/chest-bronze.webp.asset.json';
import boxSilver from '@/assets/neon/cutouts/chest-silver.webp.asset.json';
import boxGold from '@/assets/neon/cutouts/chest-gold.webp.asset.json';
import boxDiamond from '@/assets/neon/cutouts/chest-diamond.webp.asset.json';
import boxMythic from '@/assets/neon/cutouts/chest-mythic.webp.asset.json';
import ticketArt from '@/assets/neon/cutouts/ticket.webp.asset.json';
import '../styles-shop8.css';

const BOX_ART: Record<BoxTier, string> = { wooden: boxWooden.url, bronze: boxBronze.url, silver: boxSilver.url, gold: boxGold.url, diamond: boxDiamond.url, mythic: boxMythic.url };

/** Every box is buyable with TON; Diamond/Mythic have no ticket price. */
const TON_BOX_PRODUCT: Record<string, LuckProductId> = { wooden: 'wooden-box', bronze: 'bronze-box', silver: 'silver-box', gold: 'gold-box', diamond: 'diamond-box', mythic: 'mythic-box' };

/** Wheel segment colours, in SPIN_SEGMENTS order. */
const WHEEL_SEG_STYLE: { bg: string; fg: string }[] = [
  { bg: 'var(--poster-yellow)', fg: 'var(--poster-ink)' }, // 1 NEIGH
  { bg: 'var(--accent)', fg: 'var(--accent-foreground)' }, // 3 NEIGH
  { bg: 'var(--primary)', fg: 'var(--primary-foreground)' }, // 5 NEIGH
  { bg: 'var(--poster-violet)', fg: 'var(--poster-ink)' }, // 10 NEIGH
  { bg: 'var(--success)', fg: 'var(--poster-ink)' }, // 0.05 GRAM
  { bg: 'var(--poster-sky)', fg: 'var(--poster-ink)' }, // 0.1 GRAM
  { bg: 'var(--poster-blue)', fg: 'var(--poster-cream)' }, // 2 Tickets
  { bg: 'var(--card)', fg: 'var(--poster-cream)' }, // 0.5 GRAM
];

/** Wheel geometry: 320 viewBox, 8 wedges of 45°, 0° = top, clockwise. */
const WHEEL_CX = 160, WHEEL_CY = 160, WHEEL_R = 150, WHEEL_LABEL_R = 102;
const wheelPoint = (deg: number, r: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [WHEEL_CX + r * Math.sin(a), WHEEL_CY - r * Math.cos(a)];
};
/** Wedge i spans [i*45-22.5, i*45+22.5] so its centre sits at i*45 — the label angle. */
const wedgePath = (i: number): string => {
  const [x0, y0] = wheelPoint(i * 45 - 22.5, WHEEL_R);
  const [x1, y1] = wheelPoint(i * 45 + 22.5, WHEEL_R);
  return `M ${WHEEL_CX} ${WHEEL_CY} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${WHEEL_R} ${WHEEL_R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
};

type Reveal = {
  kind: 'box' | 'spin';
  box?: BoxTier;
  rarity?: BoxRarity;
  currency: PrizeCurrency | 'TICKET';
  amount: number;
  ticketsLeft: number;
  label?: string;
};

function GamesPage() {
  const { state, now } = useMining(), client = useQueryClient(), navigate = useNavigate();
  const claim = useServerFn(claimDailyTicket), open = useServerFn(openLuckBox), spin = useServerFn(spinLuckWheel);
  const createOrder = useServerFn(createShopOrder), verifyLuck = useServerFn(verifyLuckOrderFn);
  const [tonConnectUI] = useTonConnectUI();
  const address = useTonAddress();
  const signed = now > 0 && !!getWebApp()?.initData;
  const initData = getWebApp()?.initData ?? '';
  const today = dayKey(now);
  const claimedToday = now > 0 && state.ticketsDay === today;
  const openedToday = state.boxesDay === today ? state.boxesOpenedToday : 0;
  const earnedToday = state.boxesDay === today ? state.boxesEarnedToday : 0;
  const gramEarnedToday = (state.gramDay ?? state.boxesDay) === today ? (state.gramEarnedToday ?? 0) : 0;
  const earnedRatio = Math.min(1, earnedToday / BOX_DAILY_CAP);
  const gramRatio = Math.min(1, gramEarnedToday / GRAM_DAILY_CAP);
  const spinsToday = (state.spinsDay ?? state.boxesDay) === today ? (state.spinsToday ?? 0) : 0;
  const freeSpinAvailable = now > 0 && (state.spinFreeDay ?? '') !== today;
  const [claiming, setClaiming] = useState(false);
  const [openingTier, setOpeningTier] = useState<BoxTier | null>(null);
  const [opening, setOpening] = useState(false);
  const [buying, setBuying] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [wheelDeg, setWheelDeg] = useState(0);
  const [landedSegment, setLandedSegment] = useState<number | null>(null);
  const [reveal, setReveal] = useState<Reveal | null>(null);

  const refreshMining = () => client.invalidateQueries({ queryKey: ['lumi-mining'] });

  const doClaim = async () => {
    if (!signed || claimedToday || claiming) return;
    setClaiming(true);
    try {
      const next = await claim({ data: { initData } });
      client.setQueryData(['lumi-mining'], next);
      toast.success('Daily ticket claimed. Come back tomorrow for another.');
    } catch (error) {
      toast.error(userErrorMessage(error, "Could not claim your ticket. Please try again."));
    } finally {
      setClaiming(false);
    }
  };

  /** Buy a TON luck product (box credit or spin credit) with a verified TON payment. */
  const buyLuck = async (product: LuckProductId): Promise<boolean> => {
    if (!signed) { toast.error('Open Neon Horse from Telegram to buy with TON.'); return false; }
    if (!address) { await tonConnectUI.openModal(); return false; }
    setBuying(product);
    try {
      const order = await createOrder({ data: { initData, product } });
      await tonConnectUI.sendTransaction(order.transaction);
      toast.info("Payment sent. We're checking it now…");
      // Indexing lags a few seconds: retry the check instead of failing on
      // the first not-yet-indexed attempt.
      let result: Awaited<ReturnType<typeof verifyLuck>> | null = null;
      let lastError: unknown = null;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          // Pass the connected wallet so the server can also confirm a
          // transfer whose comment payload never reached the chain (sender
          // + exact amount + order window).
          result = await verifyLuck({ data: { initData, orderId: order.id, sender: address || undefined } });
          lastError = null;
          if (result.paid) break;
        } catch (e) {
          lastError = e;
          result = null;
        }
        if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 4000));
      }
      if (lastError) throw lastError;
      if (!result) throw new Error('Purchase not completed.');
      if (!result.paid) {
        toast.info("Payment sent. We're checking it now — check again in a few seconds.");
        return false;
      }
      await refreshMining();
      return true;
    } catch (error) {
      toast.error(
        userErrorMessage(error, "Something went wrong with your purchase. Please try again."),
      );
      return false;
    } finally {
      setBuying(null);
    }
  };

  /** Open a box, paying with tickets or a paid TON open. At open time the player chooses. */
  const doOpen = async (tier: BoxTier, payment: 'tickets' | 'ton' = 'tickets') => {
    if (!signed || opening) return;
    if (payment === 'tickets' && state.tickets < boxCost(tier)) return;
    if (payment === 'ton' && paidBoxCount(state, tier) < 1) return;
    setOpeningTier(tier);
    setOpening(true);
    try {
      const result = await open({ data: { initData, box: tier, payment } });
      client.setQueryData(['lumi-mining'], result.state);
      // Let the shake play, then reveal the prize.
      window.setTimeout(() => {
        setReveal({ kind: 'box', box: tier, rarity: result.rarity, currency: result.currency, amount: result.amount, ticketsLeft: result.ticketsLeft });
        setOpening(false);
      }, 900);
    } catch (error) {
      setOpening(false);
      setOpeningTier(null);
      toast.error(userErrorMessage(error, "Could not open the box. Please try again."));
    }
  };

  const buyAndOpen = async (tier: BoxTier) => {
    const product = TON_BOX_PRODUCT[tier];
    if (!product) return;
    const ok = await buyLuck(product);
    if (ok) void doOpen(tier, 'ton');
  };

  const doSpin = async (payment: 'free' | 'tickets' | 'ton') => {
    if (!signed || spinning) return;
    if (payment === 'tickets' && state.tickets < SPIN_TICKET_COST) return;
    if (payment === 'ton' && (state.paidSpins ?? 0) < 1) {
      const ok = await buyLuck('spin');
      if (!ok) return;
    }
    setSpinning(true);
    setLandedSegment(null);
    try {
      const result = await spin({ data: { initData, payment } });
      client.setQueryData(['lumi-mining'], result.state);
      // Spin the wheel so the winning segment's centre lands under the pointer.
      const target = 360 * 5 + (360 - result.segment * 45);
      setWheelDeg((deg) => deg - (deg % 360) + target);
      window.setTimeout(() => {
        setLandedSegment(result.segment);
        setReveal({ kind: 'spin', currency: result.currency, amount: result.amount, ticketsLeft: result.state.tickets, label: result.label });
        setSpinning(false);
      }, 3400);
    } catch (error) {
      setSpinning(false);
      toast.error(userErrorMessage(error, "Could not spin the wheel. Please try again."));
    }
  };

  return <FlintShell>
    {/* ===== HERO v7 — poster stage: headline, horse art, ticket wallet, daily caps ===== */}
    <section className="flint-poster luck7-hero" data-flint-enter>
      <div className="luck7-hero-top">
        <div>
          <FlintKicker>NEON HORSE / LUCK — VOL. 07</FlintKicker>
          <FlintTitle className="mt-2 text-5xl">A little<br />luck awaits.</FlintTitle>
          <p className="mt-2 max-w-xs text-sm opacity-85">Six vaults. One wheel. NEIGH and GRAM inside — up to {BOX_DAILY_CAP} NEIGH and {GRAM_DAILY_CAP} GRAM every day.</p>
        </div>
        <img src={FLINT_CHARACTERS.imperial.url} alt="Imperial Samurai Horse emblem" className="luck7-hero-avatar" />
      </div>

      <div className="luck7-hero-art">
        <img src={FLINT_CHARACTERS.fox.url} alt="Solar Samurai Horse guarding the luck vaults" width={720} height={900} fetchPriority="high" className="flint-float" />
        <span className="luck7-hero-stamp">UP TO 500 NEIGH</span>
      </div>

    {/* Lucky Spin stays directly under the hero so it is visible before the vaults. */}
    <section className="wheel7-stage wheel7-stage-priority" data-flint-enter>
      <FlintKicker className="text-primary">Spin the wheel</FlintKicker>
      <h2 className="font-display mt-1 text-4xl">LUCKY SPIN.</h2>
      <p className="mt-1 text-sm opacity-75">Eight prizes. NEIGH, GRAM and tickets — rolled on the server. {spinsToday} spin{spinsToday === 1 ? '' : 's'} today.</p>
      <div className="wheel7-wrap">
        <div className="wheel7-pointer" aria-hidden="true"><span className="wheel7-pointer-tip" /></div>
        <div className="wheel7-rim">
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return <span key={i} className="wheel7-bulb" style={{ left: `${50 + 47.5 * Math.sin(a)}%`, top: `${50 - 47.5 * Math.cos(a)}%`, animationDelay: `${i * 0.18}s` }} />;
          })}
          <div className="wheel7-rotor" style={{ transform: `rotate(${wheelDeg}deg)` }}>
            <svg viewBox="0 0 320 320" role="img" aria-label="Lucky spin wheel">
              {SPIN_SEGMENTS.map((seg, i) => {
                const [lx, ly] = wheelPoint(i * 45, WHEEL_LABEL_R);
                const style = WHEEL_SEG_STYLE[i]!;
                return (
                  <g key={seg.label}>
                    <path d={wedgePath(i)} fill={style.bg} stroke="var(--poster-ink)" strokeWidth="1.5" className={landedSegment === i ? 'wheel7-seg-win' : undefined} />
                    <text x={lx} y={ly} fill={style.fg} textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="800" transform={`rotate(${i * 45} ${lx} ${ly})`}>{seg.label}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <span className="wheel7-hub"><img src={FLINT_COIN.url} alt="Samurai Horse coin" /></span>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2">
        <BigButton className="luck7-pay-btn" variant="cream" disabled={!signed || spinning || !freeSpinAvailable} onClick={() => doSpin('free')}>
          {spinning ? <LoaderCircle className="mr-1 inline size-4 animate-spin" /> : <SamuraiHorseIcon variant="luck" className="mr-1 inline size-4" />}
          {freeSpinAvailable ? 'Free spin' : 'Free used'}
        </BigButton>
        <BigButton className="luck7-pay-btn" disabled={!signed || spinning || state.tickets < SPIN_TICKET_COST} onClick={() => doSpin('tickets')}>
          <Ticket className="mr-1 inline size-4" />{SPIN_TICKET_COST} tickets
        </BigButton>
        <BigButton className="luck7-pay-btn" disabled={!signed || spinning || buying !== null} onClick={() => doSpin('ton')}>
          {buying === 'spin' ? <LoaderCircle className="mr-1 inline size-4 animate-spin" /> : <Zap className="mr-1 inline size-4" />}
          {buying === 'spin' ? 'Paying…' : `${SPIN_TON_COST} TON`}
        </BigButton>
      </div>
      <p className="mt-3 text-center text-xs opacity-60">One free spin every day · spin prizes count toward the daily {BOX_DAILY_CAP} NEIGH / {GRAM_DAILY_CAP} GRAM caps.</p>
    </section>

      <div className="luck7-wallet">
        <img src={ticketArt.url} alt="Ticket" className="luck7-wallet-ticket" />
        <div className="min-w-0 flex-1">
          <p className="luck7-wallet-num">{state.tickets}</p>
          <p className="text-[10px] font-bold tracking-[0.3em] opacity-80">TICKET{state.tickets === 1 ? '' : 'S'} IN HAND</p>
        </div>
        <div className="w-40 shrink-0">
          <BigButton variant="cream" disabled={!signed || claimedToday || claiming} onClick={doClaim}>
            {claiming ? <LoaderCircle className="mr-2 inline size-5 animate-spin" /> : <SamuraiHorseIcon variant="luck" className="mr-2 inline size-5" />}
            {claimedToday ? 'Claimed' : 'Free ticket'}
          </BigButton>
        </div>
      </div>

      <div className="luck7-caps">
        <div className="luck7-cap">
          <div className="flex items-baseline justify-between text-[11px] font-bold tracking-wide">
            <span className="flex items-center gap-1.5"><img src={FLINT_COIN.url} alt="" className="size-4 rounded-full object-cover" />NEIGH TODAY</span>
            <span>{earnedToday.toFixed(0)} / {BOX_DAILY_CAP}</span>
          </div>
          <div className="luck7-cap-track mt-1.5">
            <div className="luck7-cap-fill" style={{ width: `${Math.max(earnedRatio * 100, earnedToday > 0 ? 4 : 0)}%`, background: 'var(--poster-yellow)' }} />
          </div>
        </div>
        <div className="luck7-cap">
          <div className="flex items-baseline justify-between text-[11px] font-bold tracking-wide">
            <span className="flex items-center gap-1.5"><GramIcon className="size-4" />GRAM TODAY</span>
            <span>{gramEarnedToday.toFixed(2)} / {GRAM_DAILY_CAP}</span>
          </div>
          <div className="luck7-cap-track mt-1.5">
            <div className="luck7-cap-fill" style={{ width: `${Math.max(gramRatio * 100, gramEarnedToday > 0 ? 4 : 0)}%`, background: 'var(--success)' }} />
          </div>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] opacity-80"><History className="size-3.5" />{openedToday} box{openedToday === 1 ? '' : 'es'} opened · {spinsToday} spin{spinsToday === 1 ? '' : 's'} today · caps reset daily.</p>
      </div>
      {!signed && <p className="mt-3 flex items-center gap-2 text-xs opacity-90"><img src={FLINT_CHARACTERS.penguin.url} alt="" className="size-8 rounded-full object-cover" />Open Neon Horse from Telegram to claim tickets and open boxes.</p>}
    </section>

    <section className="samurai-roster" aria-labelledby="samurai-roster-title" data-flint-enter>
      <FlintKicker>NEON HORSE / ARMOR COLLECTION</FlintKicker>
      <h2 id="samurai-roster-title" className="font-display mt-2 text-3xl">SAMURAI HORSES.</h2>
      <p className="mt-2 text-sm text-muted-foreground">Nine original warriors. Ice, fire, moonlight and storm — armor from the world of NEON HORSE.</p>
      <div className="samurai-roster-grid">
        {FLINT_CAST.map(id => {
          const warrior = FLINT_CHARACTERS[id];
          return <figure key={id} className="samurai-warrior" data-tone={warrior.tone}>
            <img src={warrior.url} alt={warrior.alt} width={768} height={960} loading="lazy" />
            <figcaption><small>{warrior.element}</small><h3>{warrior.name}</h3></figcaption>
          </figure>;
        })}
      </div>
    </section>

    {/* ===== THE VAULTS — 2-column grid, one vault per tier ===== */}
    <div className="luck7-stage-head" data-flint-enter>
      <div>
        <FlintKicker>Pick a vault</FlintKicker>
        <h2 className="font-display mt-1 text-3xl">Six chests.<br />Find your next surprise.</h2>
      </div>
      <span className="luck7-ticket-pill"><Ticket className="size-3.5" />{state.tickets} tickets</span>
    </div>

    <div className="luck7-grid" data-flint-enter>
      {BOX_TIERS.map((info) => {
        const tonOnly = isTonOnlyBox(info.tier);
        const cost = boxCost(info.tier);
        const ton = boxTonCost(info.tier);
        const credits = paidBoxCount(state, info.tier);
        const affordTickets = !tonOnly && state.tickets >= cost;
        const shaking = opening && openingTier === info.tier;
        const maxPrize = info.ranges.Legendary[1];
        const maxGram = info.gramRanges.Legendary[1];
        const buyingThis = buying === TON_BOX_PRODUCT[info.tier];
        return (
          <article key={info.tier} className={`luck7-box ${tonOnly ? 'luck7-box-ton' : ''} ${info.tier === 'mythic' ? 'luck7-box-featured' : ''}`}>
            <div className={`luck7-box-art ${shaking ? 'luck-shake luck-glow' : ''}`}>
              <ChestArtwork src={BOX_ART[info.tier]} name={info.name} opening={shaking} />
              {info.tier === 'gold' && <span className="luck7-tag"><SamuraiHorseIcon variant="collection" className="size-3.5" />BEST VALUE</span>}
              {info.tier === 'mythic' && <span className="luck7-tag"><SamuraiHorseIcon variant="collection" className="size-3.5" />TOP PRIZE</span>}
              {info.tier === 'diamond' && <span className="luck7-tag"><Zap className="size-3.5" />TON ONLY</span>}
              <span className="luck7-cost shop8-cost">
                {tonOnly ? (
                  <span className="shop8-cost-row"><Zap />{ton} TON</span>
                ) : (
                  <>
                    <span className="shop8-cost-row"><Ticket className="size-3" />{cost} ticket{cost === 1 ? '' : 's'}</span>
                    <span className="shop8-cost-or">OR</span>
                    <span className="shop8-cost-row"><Zap />{ton} TON</span>
                  </>
                )}
              </span>
            </div>
            <div className="luck7-box-body">
              <h3 className="font-display text-2xl">{info.name}</h3>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{info.tagline}</p>
              <p className="luck7-max"><img src={FLINT_COIN.url} alt="" className="mr-1 inline-block size-6 rounded-full object-cover align-[-4px]" />{maxPrize} <span className="text-base">NEIGH</span></p>
              <p className="text-[11px] text-muted-foreground">or up to {maxGram} GRAM · 70% NEIGH / 30% GRAM</p>
              {credits > 0 && <p className="mt-1.5 text-xs font-bold text-accent">{credits} paid open{credits === 1 ? '' : 's'} ready</p>}
              <div className="shop8-pay">
                {tonOnly ? (
                  <BigButton className="luck7-pay-btn" disabled={!signed || opening || buying !== null} onClick={() => (credits > 0 ? void doOpen(info.tier, 'ton') : void buyAndOpen(info.tier))}>
                    {buyingThis ? <LoaderCircle className="mr-2 inline size-5 animate-spin" /> : shaking ? <LoaderCircle className="mr-2 inline size-5 animate-spin" /> : <SamuraiHorseIcon variant="luck" className="mr-2 inline size-5" />}
                    {buyingThis ? 'Confirming…' : shaking ? 'Opening…' : credits > 0 ? `Open ${info.name}` : `Buy · ${ton} TON`}
                  </BigButton>
                ) : (
                  <>
                    <BigButton className="luck7-pay-btn" disabled={!signed || !affordTickets || opening} onClick={() => doOpen(info.tier, 'tickets')}>
                      {shaking ? <LoaderCircle className="mr-2 inline size-5 animate-spin" /> : <SamuraiHorseIcon variant="luck" className="mr-2 inline size-5" />}
                      {shaking ? 'Opening…' : !affordTickets ? `Need ${cost} ticket${cost === 1 ? '' : 's'}` : 'Open'}
                    </BigButton>
                    <BigButton className="luck7-pay-btn" variant="cream" disabled={!signed || opening || buying !== null} onClick={() => (credits > 0 ? void doOpen(info.tier, 'ton') : void buyAndOpen(info.tier))}>
                      {buyingThis ? <LoaderCircle className="mr-2 inline size-5 animate-spin" /> : <Zap className="mr-2 inline size-5" />}
                      {buyingThis ? 'Confirming…' : credits > 0 ? 'Open · paid' : `Buy · ${ton} TON`}
                    </BigButton>
                  </>
                )}
              </div>
              {!tonOnly && <p className="shop8-pay-note">Your choice at open time — tickets or TON.</p>}
            </div>
          </article>
        );
      })}
    </div>

    <div className="mt-4 flex items-center justify-between gap-3" data-flint-enter>
      <p className="text-xs text-muted-foreground">Out of tickets? Ticket packs live in the shop.</p>
      <Link to="/shop" className="flex shrink-0 items-center gap-1 text-sm font-bold text-primary"><Store className="size-4" />Get tickets<ArrowRight className="size-4" /></Link>
    </div>

    {/* ===== ODDS v7 — rarity cards, not rows ===== */}
    <FlintCard className="mt-6 p-5" data-flint-enter>
      <h2 className="font-display flex items-center gap-2 text-2xl"><SamuraiHorseIcon variant="luck" className="size-6 text-primary" />WHAT&rsquo;S INSIDE</h2>
      <p className="mt-1 text-xs text-muted-foreground">Every box and spin is rolled on the server. Prizes are NEIGH (70%) or GRAM (30%), capped at {BOX_DAILY_CAP} NEIGH and {GRAM_DAILY_CAP} GRAM won per day. GRAM prizes are in-app balances only — never an on-chain payout.</p>
      <div className="luck7-odds-grid">
        {BOX_ODDS.map(({ rarity, chance }) => (
          <div key={rarity} className="luck7-odds-card">
            <span className="luck7-odds-bar" style={{ background: RARITY_BAR[rarity] }} />
            <Chip tone={RARITY_TONE[rarity]}>{rarity === 'Legendary' ? <><Star className="mr-1 inline size-3" />Legendary</> : rarity}</Chip>
            <p className="luck7-odds-num">{chance}%</p>
            <p className="text-[11px] text-muted-foreground">up to {Math.max(...BOX_TIERS.map((t) => t.ranges[rarity][1]))} NEIGH · up to {Math.max(...BOX_TIERS.map((t) => t.gramRanges[rarity][1]))} GRAM</p>
          </div>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><img src={FLINT_COIN.url} alt="" className="size-4 shrink-0 rounded-full object-cover" />Prizes land in your NEIGH or GRAM balance instantly. Legendary hits are rare — 3 out of every 100 boxes.</p>
    </FlintCard>

    {/* ===== REVEAL v7 — the win moment ===== */}
    <FlintSheet open={reveal !== null} onClose={() => { setReveal(null); setOpeningTier(null); }} title={reveal ? (reveal.kind === 'box' ? `${BOX_TIERS.find((t) => t.tier === reveal.box)?.name} opened` : 'Lucky spin') : 'Prize won'}>
      {reveal && <div className="pb-2 text-center">
        <div className="luck7-reveal-art luck-burst samurai-reward-stage">
          <img src={reveal.rarity === 'Legendary' ? FLINT_CHARACTERS.imperial.url : reveal.rarity === 'Epic' ? FLINT_CHARACTERS.eclipse.url : reveal.rarity === 'Rare' ? FLINT_CHARACTERS.crystal.url : FLINT_CHARACTERS.lunar.url} alt="Samurai Horse reward illustration" width={720} height={900} />
          <p className="samurai-reward-label">ARMOR REVEAL / {reveal.rarity ?? 'LUCKY SPIN'}</p>
        </div>
        {reveal.kind === 'box' && reveal.rarity && <div className="mt-4"><Chip tone={RARITY_TONE[reveal.rarity]}>{reveal.rarity === 'Legendary' ? <><Star className="mr-1 inline size-3" />Legendary</> : reveal.rarity}</Chip></div>}
        <div className="luck7-reveal-prize luck-burst">
          {reveal.currency === 'NEIGH' && <img src={FLINT_COIN.url} alt="" className="size-16 rounded-full object-cover" />}
          {reveal.currency === 'GRAM' && <span className="flex size-16 items-center justify-center rounded-full bg-primary/15"><GramIcon className="size-10" /></span>}
          {reveal.currency === 'TICKET' && <span className="flex size-16 items-center justify-center rounded-full bg-primary/15"><TicketCheck className="size-9 text-primary" /></span>}
        </div>
        <p className="luck7-reveal-amount luck-burst mt-3">+{reveal.amount} {reveal.currency === 'TICKET' ? 'TICKETS' : reveal.currency}</p>
        <p className="mt-2 text-xs text-muted-foreground">The warrior is reward artwork, not an extra collectible. Your prize is the balance shown above.</p>
        {reveal.label && <p className="mt-1 text-sm text-muted-foreground">{reveal.label}</p>}
        <p className="mt-2 text-sm text-muted-foreground">{reveal.ticketsLeft} ticket{reveal.ticketsLeft === 1 ? '' : 's'} left{reveal.ticketsLeft === 0 ? ' — grab a pack in the shop' : ''}</p>
        <div className="mt-5 flex gap-3">
          <BigButton onClick={() => { setReveal(null); setOpeningTier(null); }}>Keep going<ArrowRight className="ml-2 inline size-5" /></BigButton>
          {reveal.ticketsLeft === 0 && <BigButton variant="dark" onClick={() => { setReveal(null); setOpeningTier(null); navigate({ to: '/shop' }); }}>Get tickets</BigButton>}
        </div>
      </div>}
    </FlintSheet>
  </FlintShell>;
}
