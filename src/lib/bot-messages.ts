/**
 * The bot's reply to /start, plus the start-param parsing it depends on.
 * Kept as pure data so the wording can be tested without a Telegram call.
 */

import { APP_LINK, COMMUNITY_CHAT, MINI_APP_URL, inviteLink } from "./bot";
import { referralId } from "./referrals";
import { FLINT_CHARACTERS } from "./flint-characters";
import welcomeArt from "@/assets/neon/cutouts/welcome-samurai.jpg.asset.json";
const heroArt = FLINT_CHARACTERS.hero.url;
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
    title: "حصان الساموراي الجليدي يرحب بك",
    body: `درع جليدي وأجنحة مضيئة في عالم NEON HORSE. ابدأ جلسة التعدين لمدة ساعتين واجمع ${COIN_SYMBOL}.`,
  },
  {
    image: FLINT_CHARACTERS.fox.url,
    title: "حصان الساموراي الناري",
    body: "درع ذهبي ولهب متوهج. استكشف شخصيات الخيول واجمع مقتنياتك من داخل التطبيق.",
  },
  {
    image: FLINT_CHARACTERS.panther.url,
    title: "ساموراي العاصفة يدخل ساحة الحظ",
    body: `جرّب Lucky Spin أو افتح صناديق الحظ بتذاكرك. المكافآت احتمالية وتخضع للحدود اليومية.`,
  },
  {
    image: FLINT_CHARACTERS.penguin.url,
    title: "حصان الظل الفيروزي",
    body: `ادخل عالم الساموراي، راجع مهامك واجمع ${COIN_SYMBOL} داخل التطبيق.`,
  },
  {
    image: serverImages[4]?.url ?? heroArt,
    title: "كوّن عشيرة حصان الساموراي",
    body: `ادعُ أصدقاءك لاستكشاف NEON HORSE معك.`,
  },
  {
    image: serverImages[6]?.url ?? heroArt,
    title: "رحلتك مع حصان الساموراي",
    body: `راجع جلسة التعدين ورصيد ${COIN_SYMBOL} ومقتنياتك من داخل التطبيق.`,
  },
  {
    image: serverImages[8]?.url ?? heroArt,
    title: "الجليد والنار والعاصفة والظل",
    body: `تسع شخصيات أصلية لخيول الساموراي. افتح التطبيق وشاهد تفاصيل دروعها.`,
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
    `<b>Hello${name}, welcome to NEON HORSE — the world of the Samurai Horse.</b>`,
    "",
    "The gatekeepers are waiting for you: meet the Samurai Horses in their armor of ice, fire, storm and shadow.",
    `Open the NeonHorseClub missions and the six bots, start mining every two hours, collect ${COIN_SYMBOL} inside the app, and explore Lucky Spin, the Luck Boxes and the Horse Collectibles.`,
    "Luck rewards are chance-based with daily limits; your in-app balance is not a promise of cash payout.",
    "",
    "Tap <b>Enter NEON HORSE</b> and start your journey with the Samurai Horse, or join the community from the buttons below.",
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
    photo: new URL(welcomeArt.url, MINI_APP_URL).href,
    keyboard,
    fallbackKeyboard,
  };
};

/** Shown when someone writes anything other than /start. */
export const buildHintMessage = (): { text: string; keyboard: BotKeyboard } => ({
  text: `Send <b>/start</b> to enter the NEON HORSE Samurai Horse world, or tap the button below.`,
  keyboard: [[{ text: "Open the app", style: "success", url: APP_LINK }]],
});

export const firstPost = () => ({
  photo: new URL(heroArt, MINI_APP_URL).href,
  caption: `<b>NEON HORSE — عالم حصان الساموراي.</b>\n\nمحاربو الجليد والنار والعاصفة والظل بانتظارك.\n\n<b>اجمع ${COIN_SYMBOL}</b>\nابدأ جلسة تعدين، استكشف المهام ومقتنيات الخيول، وجرّب Lucky Spin.\n\nمكافآت الحظ احتمالية وتخضع للحدود اليومية، وليست وعدًا بدفع نقدي.\n\n<b>أهلًا بك في عشيرة الساموراي.</b>`,
  keyboard: [[{ text: "Open Neon Horse", url: APP_LINK }]] as BotKeyboard,
});
