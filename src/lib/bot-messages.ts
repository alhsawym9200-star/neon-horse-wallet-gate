/**
 * The bot's reply to /start, plus the start-param parsing it depends on.
 * Kept as pure data so the wording can be tested without a Telegram call.
 */

import { APP_LINK, COMMUNITY_CHAT, MINI_APP_URL, inviteLink } from "./bot";
import { referralId } from "./referrals";
import lordArt from "@/assets/neon/lord-jade.webp.asset.json";
const heroArt = lordArt.url;
import { serverImages } from "./server-images";
import { COIN_SYMBOL } from "./mining";

export type BotButton = (
  { text: string; web_app: { url: string } } | { text: string; url: string }
) & {
  style?: "primary" | "success" | "danger";
  icon_custom_emoji_id?: string;
};
export type BotKeyboard = BotButton[][];

export const withoutCustomEmoji = (text: string) =>
  text.replace(/<tg-emoji emoji-id="\d+">(.*?)<\/tg-emoji>/g, "$1");
export const withoutButtonEmoji = (keyboard: BotKeyboard): BotKeyboard =>
  keyboard.map((row) => row.map(({ icon_custom_emoji_id: _icon, ...button }) => button));

export interface StartMessage {
  text: string;
  /** Keyboard with a Mini App button — the one we try first. */
  keyboard: BotKeyboard;
  /** Same keyboard, but the app opens as a plain link if the Mini App button is refused. */
  fallbackKeyboard: BotKeyboard;
  /** Today's post image. */
  photo: string;
}

/** `/start r123` → 123, `/start` or an unknown payload → null. */
export const parseStartParam = (text: string): number | null => {
  const payload = text.trim().split(/\s+/).slice(1).join(" ");
  return referralId(payload);
};

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** One post per weekday; the same post goes to the community and opens /start. */
export const dailyPosts = [
  {
    image: heroArt,
    title: "Good morning, Neon Horse!",
    body: `A new day to mine ${COIN_SYMBOL}. Start your 2-hour session and keep your streak going.`,
  },
  {
    image: serverImages[0]?.url ?? heroArt,
    title: "Royal Horse is waiting",
    body: `Collect Horse NFTs to boost every mining session.`,
  },
  {
    image: serverImages[2]?.url ?? heroArt,
    title: "Feeling lucky?",
    body: `Open a luck box with your tickets and win ${COIN_SYMBOL}.`,
  },
  {
    image: serverImages[3]?.url ?? heroArt,
    title: "To the moon, Neon Horse",
    body: `New tasks are live. Finish them today for extra ${COIN_SYMBOL}.`,
  },
  {
    image: serverImages[4]?.url ?? heroArt,
    title: "Bring a friend",
    body: `Invite friends and grow your ${COIN_SYMBOL} balance together.`,
  },
  {
    image: serverImages[6]?.url ?? heroArt,
    title: "A little magic",
    body: `Claim your mining session and swap ${COIN_SYMBOL} in your wallet.`,
  },
  {
    image: serverImages[8]?.url ?? heroArt,
    title: "Weekend shine",
    body: `Rare Prism Horse is in the collection. Open the app and take a look.`,
  },
];

export const postForDay = (date: Date) => {
  const post = dailyPosts[date.getUTCDay() % dailyPosts.length] ?? dailyPosts[0];
  if (!post) throw new Error("Daily post is missing.");
  return {
    photo: new URL(post.image, MINI_APP_URL).href,
    caption: `<b>${post.title}</b>\n\n${post.body}\n\n<b>Neon Horse · ${COIN_SYMBOL}</b>`,
    keyboard: [[{ text: "Open the app", url: APP_LINK }]] as BotKeyboard,
  };
};

export const buildStartMessage = (
  firstName: string,
  referrerId: number | null,
  userId: number | null = null,
  date = new Date(),
): StartMessage => {
  const name = firstName.trim() ? `, ${escapeHtml(firstName.trim())}` : "";
  const post = postForDay(date);
  const lines = [
    `<b>Welcome${name} to NEON HORSE.</b>`,
    "",
    `Mine ${COIN_SYMBOL} every 2 hours, open luck vaults and collect nine samurai horses.`,
    "",
    "Tap <b>Enter NEON HORSE</b> to start, or join our community below.",
  ];
  if (referrerId != null) lines.push("", "You joined through a friend's invite.");
  const keyboard: BotKeyboard = [
    [{ text: "Enter NEON HORSE", style: "success", web_app: { url: MINI_APP_URL } }],
    [{ text: "Join NeonHorseClub", style: "primary", url: `https://t.me/${COMMUNITY_CHAT.slice(1)}` }],
    [
      {
        text: "Invite friends",
        style: "primary",
        url: `https://t.me/share/url?url=${encodeURIComponent(inviteLink(userId))}`,
      },
    ],
  ];
  const fallbackKeyboard: BotKeyboard = [
    [{ text: "Enter NEON HORSE", style: "success", url: APP_LINK }],
    ...keyboard.slice(1),
  ];
  return {
    text: lines.join("\n"),
    photo: new URL(heroArt, MINI_APP_URL).href,
    keyboard,
    fallbackKeyboard,
  };
};

/** Shown when someone writes anything other than /start. */
export const buildHintMessage = (): { text: string; keyboard: BotKeyboard } => ({
  text: `Send <b>/start</b> to open Neon Horse, or tap the button below.`,
  keyboard: [[{ text: "Open the app", style: "success", url: APP_LINK }]],
});

export const firstPost = () => ({
  photo: new URL(heroArt, MINI_APP_URL).href,
  caption: `<b>Neon Horse is here.</b>\n\nA new stable of nine samurai-horse collectibles.\n\n<b>Mine ${COIN_SYMBOL}</b>\nStart a fresh mining session.\n\n<b>Open luck boxes</b>\nTickets, luck boxes and nine horse collectibles.\n\n<b>Welcome to the community.</b>`,
  keyboard: [[{ text: "Open Neon Horse", url: APP_LINK }]] as BotKeyboard,
});
