// Approved A revision. Tone changes are baked into dedicated Web copies;
// the original photos and Newborn service-page assets remain unchanged.
import family from "../assets/photos/works-gallery/newborn/01-riri-66.jpg";
import basket from "../assets/photos/newborn-preview/art-basket.jpg";
import hands from "../assets/photos/works-newborn/newborn-hands-tone.jpg";
import bath from "../assets/photos/works-gallery/newborn/02-riri-160.jpg";
import wrapped from "../assets/photos/newborn-preview/art-wrapped.jpg";
import cushion from "../assets/photos/newborn-preview/art-cushion.jpg";
import siblings from "../assets/photos/works-gallery/newborn/04-arii-213.jpg";
import shoulder from "../assets/photos/works-newborn/newborn-shoulder-tone.jpg";
import feeding from "../assets/photos/works-newborn/newborn-feeding-tone.jpg";

import { localize, type Locale } from "./locales";

export function getWorksNewbornImages(locale: Locale) {
  const t = localize(locale);
  return [
    { src: family, alt: t("赤ちゃんを両親が見つめるニューボーンフォト", "Parents looking at their newborn baby"), caption: t("家族になったばかりの、まなざし。", "The way you look at your baby in those first days.") },
    { src: basket, alt: t("灰色のおくるみとカゴのニューボーン作品", "A baby in a gray wrap resting in a basket"), caption: t("Art ／ 小さな姿を、布とカゴの質感とともに。", "Art · A tiny form framed by fabric and woven textures.") },
    { src: hands, alt: t("赤ちゃんの小さな体に家族の手が添えられた写真", "Family hands resting gently on a newborn"), caption: t("小さな手に、みんなの時間が集まる。", "Little hands, held by the whole family.") },
    { src: bath, alt: t("家族で赤ちゃんを沐浴するニューボーンフォト", "A family bathing their newborn"), caption: t("お世話をしている時間も、家族のはじまり。", "Everyday care, at the beginning of family life.") },
    { src: wrapped, alt: t("落ち着いた背景でおくるみに包まれた赤ちゃん", "A newborn in a wrap against a muted background"), caption: t("Art ／ 生まれたての丸みと、静かな余白。", "Art · A curled-up newborn in a quiet frame.") },
    { src: cushion, alt: t("白いクッションに頬を添えて眠る赤ちゃんの作品", "A newborn sleeping with their cheek against a white cushion"), caption: t("Art ／ やわらかな光の中に、小さな表情を。", "Art · A small expression in soft light.") },
    { src: siblings, alt: t("きょうだいと赤ちゃんが一緒に写るニューボーンフォト", "A newborn lying beside their sibling"), caption: t("きょうだいになった日の、少し不思議な距離。", "Getting used to being siblings.") },
    { src: shoulder, alt: t("赤ちゃんを肩に抱くニューボーンフォト", "A newborn being held against a family member’s shoulder"), caption: t("眠る重さまで、思い出せるように。", "The weight of a sleeping baby, held close.") },
    { src: feeding, alt: t("赤ちゃんの授乳時間を残したニューボーンフォト", "A newborn being fed"), caption: t("いつものお世話も、今だけの風景。", "A familiar routine that will soon change.") },
  ];
}

export const worksNewbornImages = getWorksNewbornImages("ja");
