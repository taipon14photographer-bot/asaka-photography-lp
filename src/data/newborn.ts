import family from "../assets/photos/works-gallery/newborn/01-riri-66.jpg";
import lifestyleIntro from "../assets/photos/newborn-preview/lifestyle-family-together.jpg";
import bath from "../assets/photos/works-gallery/newborn/02-riri-160.jpg";
import siblings from "../assets/photos/works-gallery/newborn/04-arii-213.jpg";
import parents from "../assets/photos/works-gallery/newborn/05-ao-birth-319.jpg";
import shoulder from "../assets/photos/works-gallery/newborn/06-riri-55.jpg";
import feeding from "../assets/photos/works-gallery/newborn/07-riri-36.jpg";
import basket from "../assets/photos/newborn-preview/art-basket.jpg";
import wrapped from "../assets/photos/newborn-preview/art-wrapped.jpg";
import cushion from "../assets/photos/newborn-preview/art-cushion.jpg";
import embrace from "../assets/photos/newborn-preview/story-embrace.jpg";
import { localize, type Locale } from "./locales";
import { getPricingContent } from "./siteContent";

export const photos = {
  family: { src: family, alt: "赤ちゃんを抱き、顔を寄せて見つめるご両親", altEn: "Parents holding their newborn and bringing their faces close" },
  lifestyleIntro: { src: lifestyleIntro, alt: "横になった赤ちゃんを、そばで見つめるご両親", altEn: "Parents looking at their baby lying beside them" },
  bath: { src: bath, alt: "窓辺で赤ちゃんを沐浴させる家族の時間", altEn: "A family bathing their newborn beside a window" },
  siblings: { src: siblings, alt: "並んで寝転ぶ赤ちゃんと上のお子さま", altEn: "A newborn lying beside an older sibling" },
  parents: { src: parents, alt: "赤ちゃんを腕に抱き、笑顔を交わすご両親", altEn: "Parents smiling at each other while holding their newborn" },
  shoulder: { src: shoulder, alt: "家族の肩に抱かれ、顔をのぞかせる赤ちゃん", altEn: "A newborn peeking over a family member’s shoulder" },
  feeding: { src: feeding, alt: "家族に抱かれ、哺乳びんでミルクを飲む赤ちゃん", altEn: "A newborn bottle-feeding in a family member’s arms" },
  basket: { src: basket, alt: "灰色のおくるみに包まれ、カゴの中で眠る赤ちゃん", altEn: "A newborn asleep in a basket, wrapped in gray fabric" },
  wrapped: { src: wrapped, alt: "落ち着いた無地の背景で、淡いピンクのおくるみに包まれた赤ちゃん", altEn: "A newborn wrapped in pale pink against a muted background" },
  cushion: { src: cushion, alt: "白い布の上で、頬を前腕に添えて眠る赤ちゃんの作品写真", altEn: "A newborn asleep on white fabric with their cheek resting on their forearm" },
  embrace: { src: embrace, alt: "おくるみの赤ちゃんを支え、そっと額を寄せるお母さん", altEn: "A mother holding her wrapped newborn and leaning her forehead close" },
};
export function getNewbornPlans(locale: Locale) {
  const t = localize(locale);
  const currentNewbornPlans = getPricingContent(locale).otherPlanCategories.find(c => c.key === "newborn")!.plans;
  const currentLifestyle = currentNewbornPlans.find(p => p.key === "lifestyle-newborn")!;
  const currentArt = currentNewbornPlans.find(p => p.key === "art-newborn")!;
  const currentStory = currentNewbornPlans.find(p => p.key === "newborn-story")!;
  const summary = (plan: typeof currentLifestyle) => "summary" in plan && typeof plan.summary === "string" ? plan.summary : "";
  return [
    { key: "lifestyle_newborn", name: currentLifestyle.name, label: t("家族の、いつもの時間", "Everyday moments with your family"), price: currentLifestyle.price.replace("円", ""), duration: currentLifestyle.duration, delivery: currentLifestyle.delivery, intro: t("抱っこや家族のふれあいを中心に。自然体の表情と、ご自宅の空気を残します。", "Hold your baby and spend time together as you normally would. The photographs will reflect your family and the feel of your home."), detail: summary(currentLifestyle), href: "/newborn/lifestyle/", image: photos.lifestyleIntro },
    { key: "art_newborn", name: currentArt.name, label: t("生まれたての姿を、一枚に", "A portrait of your baby’s first days"), price: currentArt.price.replace("円", ""), duration: currentArt.duration, delivery: currentArt.delivery, intro: t("おくるみ・カゴ・クッションなどで、生まれたての姿を作品に。家族・兄弟写真も含む撮影です。", "Wrapped, in a basket or on a cushion, your newborn is the focus of these styled portraits. Family and sibling photos are included."), detail: summary(currentArt), href: "/newborn/art/", image: photos.basket },
    { key: "newborn_story", name: currentStory.name, label: t("作品も、暮らしの場面も", "Styled portraits and moments at home"), price: currentStory.price.replace("円", ""), duration: currentStory.duration, delivery: currentStory.delivery, intro: t("Art撮影に、抱っこや日常のふれあいを重ねて。", "Combine Art portraits with cuddles and natural moments at home."), detail: summary(currentStory), href: "/newborn/#story", image: photos.embrace },
  ];
}

export function getNewbornFaq(locale: Locale) {
  const t = localize(locale);
  return [
    { q: t("家族やきょうだいも一緒に撮れますか？", "Can family and siblings be in the photos?"), a: t("はい。Lifestyleに加え、Art・Storyにも家族・兄弟姉妹写真を含みます。残したい組み合わせや場面を事前に伺い、赤ちゃんとご家族の様子に合わせて進めます。", "Yes. Lifestyle, Art and Story all include family and sibling photos. Tell me ahead of time who you’d like in the photos and what moments you’re hoping to keep. We’ll follow your baby’s and family’s pace.") },
    { q: t("撮影する部屋は、どう準備すればよいですか？", "How should we prepare the room?"), a: t("撮影場所や光の入り方は、事前に相談できます。ご希望の撮影内容を伺いながら、撮影しやすい場所や必要な準備を一緒に確認します。", "We can talk in advance about where to set up and how the light comes in. I’ll ask what you’d like photographed, then we’ll work out which space would suit and what needs to be ready.") },
    { q: t("出産前で、プランが決まっていなくても相談できますか？", "Can I get in touch before my baby is born or before choosing a package?"), a: t("はい。出産予定日とお住まいの地域、気になっている写真をお知らせください。撮影日やプランが決まっていなくても、まずはご希望を伺います。", "Yes. Tell me your due date, where you live and the kinds of photos you’re drawn to. We can start with that, even if you don’t have a date or package in mind.") },
    { q: t("泣いてしまったり、眠らなかったりしたら？", "What if my baby cries or won’t sleep?"), a: t("授乳や抱っこ、休憩を挟み、赤ちゃんの状態を最優先に進めます。無理なポーズは行わず、ご家族と相談して撮影内容を調整します。当日の状態によっては、ご家族と相談のうえ日程変更もご提案します。特定のカットはお約束できません。", "We can pause for feeding, cuddles or a break. Your baby’s needs come first, and I’ll talk with you about adapting the session as needed. Depending on how your baby is doing, we may discuss rescheduling. Specific shots can’t be promised.") },
    { q: t("交通費や駐車場代は別にかかりますか？", "Are travel and parking costs extra?"), a: t("主な撮影エリア（静岡県のほぼ全域、山梨県の南部〜中部、神奈川県の一部）では、交通費はかかりません。それ以外の遠方は、場所に応じて事前にご案内します。撮影場所で発生する駐車場代などは別途ご負担をお願いします。必要な費用は予約前にお伝えします。", "There’s no travel fee within my main areas (nearly all of Shizuoka Prefecture, southern to central Yamanashi and parts of Kanagawa). For locations farther away, I’ll let you know about any travel fee in advance. Parking at the session location and similar expenses are paid separately. I’ll share any applicable costs before you book.") },
    { q: t("写真の掲載は必須ですか？", "Do I have to agree to my photos being shared publicly?"), a: t("必須ではありません。LPやInstagramには、事前に許可をいただいたお写真のみ使用します。掲載をご希望でない場合も、遠慮なくお知らせください。", "Sharing is optional. I only use photos on this website or Instagram with prior permission. You’re welcome to keep them private.") },
  ];
}
