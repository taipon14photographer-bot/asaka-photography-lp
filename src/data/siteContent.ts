import aboutImage from "../assets/photos/about/photographer-camera-forest.jpg";
import worksWedding from "../assets/photos/works/wedding-lifecycle-start.jpg";
import worksMaternity from "../assets/photos/works/maternity-before-birth.jpg";
import worksNewborn from "../assets/photos/works/newborn-family-gaze.jpg";
import worksOmiyamairi from "../assets/photos/works/omiyamairi-first-prayer.jpg";
import worksShichigosan from "../assets/photos/works/shichigosan-siblings-growth.jpg";
import worksFamily from "../assets/photos/works/family-day-camp.jpg";

import { localize, type Locale } from "./locales";

const instagramHandle = "taiki_izu.photo";

export const siteLinks = {
  line: "https://lin.ee/pD6G7lq",
  instagram: `https://www.instagram.com/${instagramHandle}/`,
  instagramDm: `https://ig.me/m/${instagramHandle}`,
  note: "https://note.com/asaka_photo/n/nc8f7413e9012",
};

export const navItems = [
  { label: "About", href: "/about/" },
  { label: "Works", href: "/works/" },
  { label: "Price", href: "/price/" },
  { label: "Flow", href: "/flow/" },
  { label: "FAQ", href: "/faq/" },
];

export const serviceAreas = [
  {
    prefecture: { ja: "静岡県", en: "Shizuoka Prefecture" },
    places: [
      { ja: "下田市", en: "Shimoda" }, { ja: "伊東市", en: "Ito" }, { ja: "熱海市", en: "Atami" }, { ja: "伊豆の国市", en: "Izunokuni" },
      { ja: "東伊豆町", en: "Higashiizu" }, { ja: "三島市", en: "Mishima" }, { ja: "沼津市", en: "Numazu" }, { ja: "御殿場市", en: "Gotemba" },
      { ja: "小山町", en: "Oyama" }, { ja: "富士市", en: "Fuji" }, { ja: "富士宮市", en: "Fujinomiya" }, { ja: "静岡市", en: "Shizuoka City" },
      { ja: "焼津市", en: "Yaizu" }, { ja: "牧之原市", en: "Makinohara" }, { ja: "浜松市", en: "Hamamatsu" },
    ],
  },
  {
    prefecture: { ja: "山梨県", en: "Yamanashi Prefecture" },
    places: [{ ja: "富士河口湖町", en: "Fujikawaguchiko" }, { ja: "甲斐市", en: "Kai" }],
  },
  {
    prefecture: { ja: "神奈川県の一部", en: "parts of Kanagawa Prefecture" },
    places: [{ ja: "小田原市", en: "Odawara" }, { ja: "箱根町", en: "Hakone" }, { ja: "鎌倉市", en: "Kamakura" }],
  },
];

export function getServiceAreaText(locale: Locale) {
  const groups = serviceAreas.map(({ prefecture, places }) =>
    locale === "en"
      ? `${prefecture.en} (${places.map((place) => place.en).join(", ")} and more)`
      : `${prefecture.ja}（${places.map((place) => place.ja).join("・")}など）`);
  return locale === "en" ? `Main areas: ${groups.join(", ")}.` : `主な撮影エリアは、${groups.join("、")}です。`;
}

export function getSiteContent(locale: Locale) {
  const t = localize(locale);
  return {
    meta: {
      title: t("ASAKA Photography | 静岡・伊豆の出張撮影", "ASAKA Photography | Shizuoka & Izu Photographer"),
      description:
        t("静岡・伊豆を中心に、山梨・神奈川も相談できる出張撮影。前撮り、マタニティフォト、ニューボーンフォト、お宮参り、七五三、家族写真を撮影します。", "On-location photography in Shizuoka and Izu, with inquiries welcome for Yamanashi and Kanagawa. Pre-wedding, maternity, newborn, family and shrine milestone sessions."),
    },
    hero: {
      image: {
        desktop: "/images/hero/susuki-sunset-desktop.jpg",
        mobile: "/images/hero/susuki-sunset-mobile.jpg",
        alt: t("夕日のすすき野で寄り添う新郎新婦の後ろ姿", "A wedding couple standing close in silver grass at sunset, seen from behind"),
      },
      title: t("何年後かに見返したとき、今日の幸せまで思い出せるように。", "Years from now, may these photos bring you back to the joy of today."),
      titleLines: [t("何年後かに見返したとき、", "Years from now,"), t("今日の幸せまで", "may these photos bring you back"), t("思い出せるように。", "to the joy of today.")],
      ctaNote: t("日程や場所がまだ決まっていなくても大丈夫です。", "You can get in touch before you have a date or location in mind."),
    },
    philosophy: {
      title: t("写真に残したいのは、出来事だけではありません。", "There’s more to remember than what happened."),
      body: [
        t("写真は、その日の出来事を記録するためだけのものではないと思っています。", "I think a photograph can hold more than a record of the day."),
        t("一緒に笑ったこと。少し緊張していたこと。子どもが泣いてしまったこと。夕日を待ちながら、何気なく話したこと。", "The laughter you shared. A moment of nerves. A child who cried. The little things you talked about while waiting for the sun to set."),
        t("何年後かに写真を見返したとき、写っている姿だけでなく、その時間まで思い出せるものを残したい。", "Years later, I want the photos to bring back how it felt to be there."),
        t("だからASAKA Photographyでは、写真の綺麗さだけではなく、撮影している時間そのものを大切にしています。", "That’s why I care about how you spend the session as much as I care about the photographs."),
      ],
      statement: [t("綺麗に整えること。", "Making the frame feel right."), t("その人らしい時間を待つこと。", "Giving genuine moments time to happen."), t("その両方を大切にしています。", "Both matter to me.")],
    },
    about: {
      image: {
        src: aboutImage,
        alt: t("森の中で笑顔でカメラを構えるフォトグラファー", "The photographer smiling with a camera in the woods"),
      },
      title: t("撮る前に、人を見る。", "It starts with getting to know you."),
      body: [
        t("はじめまして。ASAKA Photographyです。撮影では、ポーズを決める前に、お二人やご家族の空気を見ています。", "Hello, I’m the photographer behind ASAKA Photography. Before I suggest a pose, I take a moment to see how you are together."),
        t("どんなふうに笑うのか。どんな距離感で話すのか。緊張すると、手や肩にどんな力が入るのか。お子さんが誰のそばにいると安心するのか。", "How you laugh and how close you stand when you talk. Whether nerves show up in your hands or shoulders. Who your child turns to when they want to feel safe."),
        t("写真に残したいのは、上手に写った姿だけではありません。その人たちの関係性や、撮影している時間の安心感まで、あとから思い出せるように残したいと思っています。", "I hope the photos bring back the closeness you share and how it felt to spend that time together."),
        t("だから、無理に作り込まず、必要なところだけ少し整えます。写真が苦手な方や、小さなお子さんがいる撮影でも、その場のペースを見ながら進めます。", "I offer a little direction where it helps. If you feel awkward in front of a camera or are bringing young children, we can take things at a pace that feels right for you."),
        t("WeddingからMaternity、Newborn、お宮参り、七五三、Familyへ。人生の節目ごとに、長く相談してもらえる写真家でありたいです。", "From weddings and maternity to newborn days, Omiyamairi, Shichi-Go-San and family photographs, I hope to be someone you can turn to as life changes."),
      ],
      note:
        t("写真が苦手でも、最初から上手に写ろうとしなくて大丈夫です。お二人やご家族のペースを見ながら、必要なところはこちらで声をかけて整えていきます。", "It’s okay to take a little time to feel comfortable in front of the camera."),
      profile: {
        title: "Profile",
        name: "ASAKA Photography",
        role: "Photographer",
        body: [
          t("静岡・伊豆を中心に、山梨・神奈川エリアもご相談いただきながら、Wedding・Maternity・Newborn・お宮参り・七五三・Familyの出張撮影をしています。", "I photograph pre-wedding, maternity, newborn and family sessions, including Omiyamairi and Shichi-Go-San, mainly in Shizuoka and Izu. You’re welcome to ask about locations in Yamanashi and Kanagawa."),
          t("急性期病院で看護師として働きながら、二児の父として、子どものペースや家族の空気感を大切にしています。", "I work as a nurse at an acute-care hospital and am a father of two. Both roles have taught me to pay attention to children’s rhythms and how each family is together."),
          t("初めての撮影でも安心して過ごせるように、無理に作り込みすぎず、その日らしい表情や関係性を残します。", "I keep the session relaxed so that even first-timers have space to settle in, and I look for the expressions and connections that feel like you."),
        ],
        tags: [t("看護師", "Nurse"), t("二児の父", "Father of two"), t("撮影実績80件以上", "80+ sessions photographed")],
      },
    },
    voice: {
      title: t("はじめての撮影でも、安心して任せられたという声をいただいています。", "Kind words from my clients"),
      body:
        t("写真の仕上がりだけでなく、相談のしやすさ、当日の声かけ、家族への配慮まで評価していただくことが多いです。", "Clients often tell me they appreciated how easy it was to talk things through, the guidance on the day and the care shown to their families."),
      note: t("※いただいた口コミをもとに、内容が伝わりやすいよう一部要約しています。", "Summarized from feedback shared by clients, and translated from Japanese."),
      cta: {
        title: t("撮影がはじめてでも大丈夫です。", "First time having photos taken?"),
        body: t("気になることから、LINEでご相談ください。", "Tell me what’s on your mind on LINE."),
      },
      items: [
        {
          rating: "★★★★★",
          genre: "Wedding",
          title: t("写真が苦手でも、自然に笑えました。", "I usually feel awkward in photos, but I could smile naturally."),
          quote:
            t("初めての撮影で緊張していましたが、声かけやポーズの提案が丁寧で、楽しく撮影できました。", "I was nervous about my first session. The photographer talked me through it and offered gentle suggestions for poses, so I ended up enjoying it."),
        },
        {
          rating: "★★★★★",
          genre: "Wedding",
          title: t("下見までしてくれて、当日も安心でした。", "The photographer checked the location beforehand, which put us at ease."),
          quote:
            t("撮影場所や流れを事前に考えてくださり、限られた時間でもスムーズに撮影できました。", "Everything had been thought through, from the location to the order of the shoot. It went smoothly even with the time we had."),
        },
        {
          rating: "★★★★★",
          genre: "Maternity",
          title: t("体調面まで気遣ってもらえました。", "I felt cared for throughout."),
          quote:
            t("妊娠中の撮影でしたが、体調を気遣いながら進めてもらえて安心でした。", "I was pregnant at the time and appreciated how the photographer kept checking how I was feeling."),
        },
        {
          rating: "★★★★★",
          genre: "Family",
          title: t("子どもにも優しく接してくれました。", "The photographer was lovely with our child."),
          quote:
            t("子どものペースを見ながら、家族の自然な姿を残してもらえました。", "We could go at our child’s pace, and the photos looked like our family really is."),
        },
        {
          rating: "★★★★★",
          genre: t("お宮参り", "Omiyamairi"),
          title: t("大切にしたい思いを汲んでくれました。", "What mattered to us came through."),
          quote:
            t("事前に雰囲気や希望を相談できたので、安心して当日を迎えられました。", "We were able to talk about what we wanted and how we hoped the photos would feel, so we felt at ease on the day."),
        },
        {
          rating: "★★★★★",
          genre: t("七五三", "Shichi-Go-San"),
          title: t("希望に沿って、丁寧に撮影してくれました。", "The session was thoughtfully shaped around our wishes."),
          quote:
            t("事前のやり取りから丁寧で、撮影場所や雰囲気も希望に合わせて進めてもらえました。", "From our first messages, the photographer took time to listen. The location and feel of the photos were just what we’d discussed."),
        },
      ],
    },
    works: {
      title: t("人生の節目を、写真でたどる。", "Life’s milestones, in photographs."),
      body:
        t("前撮り・マタニティ・ニューボーンから、お宮参り・七五三・家族写真まで。人生の流れに沿って、出張撮影の写真を並べています。気になる撮影ジャンルから、ご覧ください。", "From pre-wedding portraits to family days, browse the galleries for the moments you’d like to remember."),
      preview: [
        {
          label: "Wedding",
          slug: "wedding",
          title: t("ふたりで始まる、家族の時間", "The beginning of your life together"),
          image: worksWedding,
          focus: "58% 48%",
          alt: t("すすき野で見つめ合いながら寄り添う新郎新婦", "A couple standing close and looking at each other in a field of silver grass"),
        },
        {
          label: "Maternity",
          slug: "maternity",
          title: t("まだ会えない子と過ごす時間", "Waiting to meet someone you already love"),
          image: worksMaternity,
          focus: "50% 48%",
          alt: t("お腹の赤ちゃんに家族で寄り添うマタニティの時間", "A family gathered around an expectant mother’s belly"),
        },
        {
          label: "Newborn",
          slug: "newborn",
          title: t("家族になったばかりのまなざし", "The way you look at your newborn"),
          image: worksNewborn,
          focus: "50% 50%",
          alt: t("生まれたばかりの赤ちゃんを両親が見つめる家族の時間", "Parents looking at their newborn baby"),
        },
        {
          label: t("お宮参り", "Omiyamairi"),
          slug: "omiyamairi",
          title: t("はじめて、家族で祈る日", "Your baby’s first shrine visit"),
          image: worksOmiyamairi,
          focus: "50% 45%",
          alt: t("神社で赤ちゃんを連れて歩くお宮参りの家族", "A family walking with their baby at a shrine"),
        },
        {
          label: t("七五三", "Shichi-Go-San"),
          slug: "753",
          title: t("少し大きくなった今を、家族で見つめる日", "Celebrating how much they’ve grown"),
          image: worksShichigosan,
          focus: "50% 44%",
          alt: t("七五三の着物姿できょうだいが笑い合う時間", "Siblings laughing together in kimono at their Shichi-Go-San celebration"),
        },
        {
          label: "Family",
          slug: "family",
          title: t("何気ない日にも、残したい幸せがある", "The joy in an ordinary day"),
          image: worksFamily,
          focus: "50% 50%",
          alt: t("キャンプ場で子どもを囲んで笑い合う家族", "A family laughing together with their child at a campsite"),
        },
      ],
    },
    flow: {
      title: t("相談から納品まで、迷わないように。", "From your first message to your finished photos"),
      body:
        t("はじめての撮影でも大丈夫です。LINE相談から納品まで、迷わず進めるようにまとめました。", "Here’s how a session works, from getting in touch on LINE to receiving your photographs."),
      steps: [
        {
          label: t("LINEで相談", "Get in touch on LINE"),
          text: [
            t("撮影したい時期やジャンル、場所のイメージをお聞かせください。", "Tell me when you’re thinking of having a session, what kind of photos you’d like and any location you have in mind."),
            t("まだ具体的に決まっていなくても大丈夫です。", "A rough idea is plenty to start with."),
          ],
        },
        {
          label: t("ヒアリング", "Talk through the details"),
          text: t("希望日、場所、撮りたい雰囲気をお伺いします。", "We’ll discuss your preferred date, location and how you’d like the photographs to feel."),
        },
        {
          label: t("プラン決定", "Choose a plan"),
          text: [
            t("撮影内容に合わせて、無理のないプランを一緒に決めます。", "We’ll find a plan that suits what you want to photograph."),
            t("必要に応じて、事前相談も可能です。", "We can talk through the details ahead of the session if needed."),
          ],
        },
        {
          label: t("撮影", "Your session"),
          text: t("無理に作り込まず、その日らしい空気や自然な表情を大切に撮影します。", "I’ll keep things relaxed and look for natural expressions and moments that feel true to the day."),
        },
        {
          label: t("編集", "Editing"),
          text: t("写真の雰囲気を大切にしながら、一枚ずつ丁寧に整えます。", "I’ll edit the images individually, keeping the atmosphere of the day in mind."),
        },
        {
          label: t("納品", "Delivery"),
          text: [
            t("セレクト・編集後、データで納品します。", "I’ll select and edit the photos, then deliver them digitally."),
            t("プリントやお急ぎ納品もご相談できます。", "You can also ask about prints or faster delivery."),
          ],
        },
      ],
    },
    faq: {
      title: t("問い合わせ前の小さな不安に。", "Questions before you book"),
      items: [
        ...(locale === "en" ? [
          {
            question: "Do you speak English?",
            answer: [
              "I mainly speak Japanese, but international guests are very welcome!",
              "I use translation apps to help us communicate, and we can look at example photos together on my iPhone to make sure I understand the kinds of photos you’d like.",
              "We can also discuss your ideas in writing before the session, so you can feel comfortable and prepared.",
            ],
          },
          {
            question: "Can you help arrange photography permission at the location?",
            answer: [
              "Yes! I can check the location's photography rules and, where possible, contact the venue or apply for permission on your behalf.",
              "Some locations require guests to apply directly, while others may not allow professional photography.",
              "Venue permit fees and any additional coordination fees are charged separately. I’ll explain the requirements and costs before you confirm your booking.",
              "All photography is subject to the venue's rules and approval.",
            ],
          },
        ] : []),
        {
          question: t("写真を撮られるのが苦手でも大丈夫ですか？", "What if I feel awkward in front of a camera?"),
          answer:
            t("大丈夫です。最初から上手に写ろうとしなくて構いません。会話しながら少しずつ慣れていけるように進め、必要なところだけ立ち位置や手元を整えます。", "That’s fine. We’ll talk as we go so you can settle in. I’ll offer small suggestions, like where to stand or what to do with your hands, whenever they help."),
        },
        {
          question: t("写真が苦手なパートナーがいても大丈夫ですか？", "What if my partner dislikes being photographed?"),
          answer:
            t("大丈夫です。無理にテンションを上げたり、たくさんポーズを求めたりはしません。苦手な方のペースも見ながら、ふたりで過ごしている時間が自然に残るように撮影します。", "We’ll go at a pace that works for both of you. I’ll keep the directions light and focus on the time you spend together."),
        },
        {
          question: t("子どもが泣いたり動き回ったりしても大丈夫ですか？", "What if my child cries or won’t sit still?"),
          answer:
            t("大丈夫です。泣いてしまうことや動き回ることも、その年齢らしい大切な姿です。無理に止めすぎず、抱っこや休憩を挟みながら、お子さんとご家族のペースに合わせて進めます。", "That’s perfectly fine. Those moments are part of childhood, too. We can pause for a cuddle or a break and go at your family’s pace."),
        },
        {
          question: t("撮影場所が決まっていなくても相談できますか？", "Can I get in touch before choosing a location?"),
          answer:
            t("もちろん大丈夫です。残したい雰囲気、移動のしやすさ、季節や光の時間帯も含めて一緒に考えます。場所が未定のまま、気になることからLINEで相談していただいて大丈夫です。", "Of course. We can think through the look you want, how easy it is to get there, the season and when the light will be best. Feel free to message me on LINE while you’re still deciding."),
        },
        {
          question: t("雨の日はどうなりますか？", "What happens if it rains?"),
          answer:
            t("天候に不安がある場合は、事前に相談しながら判断します。小雨で撮影できる場合もありますが、無理はせず、日程変更や場所の調整も含めてご案内します。", "If the forecast looks uncertain, we’ll talk it through in advance. Light rain may be workable. We can also discuss a different date or location."),
        },
        {
          question: t("家族や祖父母も参加できますか？", "Can relatives and grandparents join?"),
          answer:
            t("参加できます。お宮参りや七五三、家族写真では、ご祖父母との写真も大切に残せます。人数が増える場合は、当日の流れを整えやすいように事前にLINEで教えてください。", "Yes. Grandparents are welcome in family, Omiyamairi and Shichi-Go-San photographs. If more people will be joining, let me know on LINE ahead of time so I can plan the session."),
        },
        {
          question: t("衣装や小物の相談はできますか？", "Can we ask about outfits and props?"),
          answer:
            t("できます。衣装の色味、季節感、小物を持ち込むかどうかなど、写真全体の雰囲気に関わる部分も一緒に考えられます。決まりきっていない状態で相談していただいて大丈夫です。", "Yes. We can talk about colors, what suits the season and whether to bring any props while you’re still deciding."),
        },
        {
          question: t("どのプランを選べばいいか分かりません。", "How do I choose a plan?"),
          answer:
            t("迷ったままで大丈夫です。撮影したい時期、場所、人数、残したい雰囲気をLINEで聞かせてください。必要な内容を確認しながら、合いそうなプランを一緒に考えます。", "Tell me your rough dates, location, group size and the kind of photos you have in mind on LINE. We’ll talk through what you need and find a plan that fits."),
        },
        {
          question: t("交通費はかかりますか？", "Are there travel fees?"),
          answer:
            t("主な撮影エリア（静岡県のほぼ全域、山梨県の南部〜中部、神奈川県の一部）では、交通費はかかりません。それ以外の遠方は、撮影場所に応じて事前にご案内します。場所が決まっている場合も未定の場合も、LINEでお気軽にご相談ください。", "There’s no travel fee within my main areas (nearly all of Shizuoka Prefecture, southern to central Yamanashi and parts of Kanagawa). For locations farther away, I’ll let you know about any travel fee in advance, depending on the location. Feel free to ask on LINE at any stage."),
        },
        {
          question: t("撮影エリアはどこまで対応していますか？", "Where are sessions available?"),
          answer:
            t(`静岡・伊豆を中心に出張撮影をしています。${getServiceAreaText("ja")}それ以外の地域も、日程や撮影内容に合わせてご相談いただけます。前撮り、お宮参り、七五三、マタニティフォト、ニューボーンフォトなど、まずは希望の場所をLINEで教えてください。`, `I mainly photograph in Shizuoka and Izu. ${getServiceAreaText("en")} Other locations can be discussed depending on the date and type of shoot. Send me your preferred location on LINE.`),
        },
        {
          question: t("納品枚数はどのくらいですか？", "How many photos will I receive?"),
          answer: [
            t("プランごとに最低納品枚数を設定しています。詳しくは料金ページをご確認ください。", "Each plan lists a minimum number of photos. See the pricing page for details."),
            t("通常の撮影では、記載の枚数以上をセレクト・編集して納品します。枚数だけを目的にせず、その日の記憶として残したい写真を一枚ずつ丁寧に整えています。", "For a typical session, I select and edit at least the stated number of images, choosing the ones that help tell the story of your day."),
          ],
        },
        {
          question: t("納品方法はどうなりますか？", "How will I receive my photos?"),
          answer:
            t("基本はオンラインでデータ納品します。スマホやパソコンから確認でき、ご家族とも共有しやすい形でお渡しします。プリントをご希望の場合もご相談ください。", "I usually deliver digital photos online. You can view them on a phone or computer and share them with family. You’re welcome to ask about prints."),
        },
        {
          question: t("納品までどのくらいかかりますか？", "When will my photos be ready?"),
          answer: [
            t("通常は撮影日から2週間以内を目安に納品しています。", "I usually aim to deliver within two weeks of the session."),
            t("お急ぎ納品（1週間以内）や特急納品（3日以内）にも対応していますので、必要な日程がある場合は事前にご相談ください。", "If you need your photos by a specific date, ask in advance about rush delivery within one week or priority delivery within three days."),
          ],
        },
        {
          question: t("支払い方法はどうなりますか？", "How do I pay?"),
          answer:
            t("撮影当日に現金、または撮影後1週間以内に銀行振込でお願いしています（振込手数料はお客様のご負担となります）。詳しいお支払い方法は、ご予約内容が決まったあとにLINEでご案内します。", "You can pay in cash on the day, by bank transfer within one week after the session (please cover any transfer fees), or by PayPal. I’ll send the details on LINE once your booking is confirmed."),
        },
        {
          question: t("キャンセルや日程変更はできますか？", "Can I reschedule or cancel?"),
          answer:
            t("できます。予約金・キャンセル料はいただいていません。日程変更やキャンセルの際は、お早めにLINEでご連絡ください。", "Yes. There’s no deposit and no cancellation fee. If you need to reschedule or cancel, please let me know on LINE or Instagram as soon as you can."),
        },
        {
          question: t("写真掲載は必須ですか？", "Do I have to agree to my photos being shared publicly?"),
          answer:
            t("必須ではありません。Instagramやこのホームページへの掲載は、事前に掲載可否を確認し、許可をいただいたお写真のみ使用します。掲載不可の場合も問題ありません。", "Sharing is optional. I only use photos on Instagram or this website with your permission. You’re welcome to keep your photos private."),
        },
        {
          question: t("予約前にLINE相談だけでもできますか？", "Can I ask questions on LINE before booking?"),
          answer:
            t("もちろん大丈夫です。相談したからといって、すぐに予約を決める必要はありません。日程や場所が決まっていなくても、まずは気になっていることから聞いてください。", "Of course. You can ask questions without committing to a session, even while you’re still deciding on a date or location."),
        },
      ],
    },
    finalCta: {
      title: t("大切に残したい時間を、聞かせてください。", "Tell me what you’d like to remember."),
      body:
        t("撮影場所や日程、どんな写真を残したいか。まだ何も決まっていなくても大丈夫です。", "Tell me where you’d like to go, when you’re available or what you’d like to photograph. A rough idea is enough to get started."),
      note: t("言葉になっていないイメージからでも、ゆっくり一緒に考えます。", "We can take our time and work out the details together."),
    },
    social: {
      title: t("撮影を考え始めた方へ", "If you’re thinking about a session"),
      body:
        t("写真の雰囲気や撮影への考え方を見ながら、気になることからご相談ください。", "See how I photograph and what matters to me during a session. If you have a question, I’d be happy to hear from you."),
      links: [
        {
          label: "Instagram",
          href: siteLinks.instagram,
          text: t("写真の雰囲気を見る", "See more photographs"),
        },
        {
          label: "note",
          href: siteLinks.note,
          text: t("撮影への考え方を読む", "Read about my approach (in Japanese)"),
        },
        {
          label: "LINE",
          href: siteLinks.line,
          text: t("撮影を相談する", "Ask about a session"),
        },
      ],
    },
  };
}

export const siteContent = getSiteContent("ja");

export function getPricingContent(locale: Locale) {
  const t = localize(locale);
  const price = (yen: number) => {
    const amount = yen.toLocaleString("en-US");
    return t(`${amount}円`, `JPY ${amount}`);
  };
  const duration = (hours: number, maxHours?: number) =>
    t(`約${hours}${maxHours ? `〜${maxHours}` : ""}時間`, `About ${hours}${maxHours ? `–${maxHours}` : ""} ${hours === 1 && !maxHours ? "hour" : "hours"}`);
  const delivery = (count: number, unit = "枚") => t(`${count}${unit}以上納品`, `${count}+ photos`);
  const option = (yen: number, ja: string, en: string) => `${price(yen)} / ${t(ja, en)}`;

  const weddingComparison = {
    title: "Wedding Plan",
    lead:
      t("ウェディングは、どんな一日として残したいかで選びやすいようにまとめています。迷ったら、まずはEssentialを基準に考えてください。", "Choose a wedding plan based on how you’d like to spend the day. If you’re unsure where to start, take a look at Essential."),
    plans: [
      {
        key: "casual",
        name: "Casual",
        price: price(40_000),
        duration: duration(1.5),
        locations: t("1ロケーション", "1 location"),
        delivery: delivery(50),
        outfit: t("衣装チェンジなし", "No outfit change"),
        consultation: t("LINE相談", "Consultation on LINE"),
        recommended: false,
        summary: t("1か所で、記念としてきちんと残したい方へ。", "A session at one location to mark the occasion."),
      },
      {
        key: "essential",
        name: "Essential",
        price: price(50_000),
        duration: duration(2.5),
        locations: t("2ロケーション", "2 locations"),
        delivery: delivery(100),
        outfit: t("衣装チェンジ相談可", "Ask about an outfit change"),
        consultation: t("LINE＋必要時オンライン", "LINE, with an online consultation if needed"),
        summary: t("移動や雰囲気の違いも残したい方へ。迷ったらこのプランを基準に。", "Time to travel between locations and capture a different atmosphere at each. A good starting point if you’re still deciding."),
        recommended: true,
      },
      {
        key: "signature",
        name: "Signature",
        price: price(65_000),
        duration: duration(4),
        locations: t("2ロケーション基本。3ロケーション目は事前相談", "2 locations as standard. Please ask in advance about a third."),
        delivery: delivery(150),
        outfit: t("衣装チェンジ対応", "Outfit changes available"),
        consultation: t("LINE＋オンライン相談可", "LINE, with an online consultation available"),
        recommended: false,
        summary: t("移動や衣装チェンジも含めて、ふたりの一日をゆっくり残したい方へ。", "A slower-paced session with time to move between locations and change outfits."),
      },
    ],
    rows: [
      { label: t("撮影時間", "Session length"), key: "duration" as const },
      { label: t("ロケーション", "Locations"), key: "locations" as const },
      { label: t("納品枚数", "Photos delivered"), key: "delivery" as const },
      { label: t("衣装チェンジ", "Outfit changes"), key: "outfit" as const },
      { label: t("事前相談", "Planning consultation"), key: "consultation" as const },
    ],
  };

  const newbornServiceTerms = {
    durationLabel: t("所要時間", "Visit length"),
    durationNote: t("表示時間は訪問全体の所要時間です。撮影準備・片付け、授乳やおむつ交換、休憩などの時間も含まれます。", "Times are for the full home visit, including setup, packing up, feeding, diaper changes and breaks."),
    artDeliveryNote: t("編集済みの完成写真をお渡しします。", "You’ll receive finished, edited photographs."),
    storyLifestyleNote: t("授乳や沐浴など、ご家族の日常のひとコマも、ご希望に応じて追加料金なしで撮影できます。赤ちゃんとご家族のペースを大切にしながら、所要時間内で無理なく進めます。なお、当日の様子によって撮影できる場面は異なります。", "On request, everyday moments like feeding or bathing can be photographed at no extra charge during the visit. We’ll go at your baby’s and family’s pace. What we can photograph depends on how the day goes."),
  };

  const otherPlanCategories = [
    {
      key: "maternity",
      title: "Maternity",
      description: t("生まれる前から家族だった時間を、静かに残します。", "Remember the time when your family was already growing, before your baby arrived."),
      plans: [
        {
          key: "maternity-plan",
          name: "Maternity",
          price: price(30_000),
          duration: duration(1, 1.5),
          delivery: delivery(50),
          details: [t("パートナー・上のお子さまとの撮影にも対応", "Your partner and older children are welcome in the photos")],
          notes: [],
        },
      ],
    },
    {
      key: "family",
      title: "Family",
      subtitle: t("家族写真・お宮参り・七五三・バースデー", "Family portraits, Omiyamairi, Shichi-Go-San and birthdays"),
      description: t("特別な日だけでなく、何気ない日にも残したい幸せがあります。", "From special occasions to ordinary days, there’s plenty worth remembering."),
      plans: [
        {
          key: "family-plan",
          name: "Family",
          price: price(30_000),
          duration: duration(1.5),
          delivery: delivery(50),
          details: [],
          notes: [],
        },
      ],
    },
    {
      key: "newborn",
      title: "Newborn",
      description: t("赤ちゃんのペースに合わせて、生まれたての小さな時間を残します。", "Remember these first days with a session that follows your baby’s pace."),
      plans: [
        {
          key: "lifestyle-newborn",
          name: "Lifestyle Newborn",
          summary: t("抱っこやふれあいなど、ご家族の自然な姿を中心に。", "Holding your baby, spending time together and being yourselves as a family."),
          price: price(30_000),
          duration: duration(2),
          delivery: delivery(50),
          details: [t("赤ちゃんとご家族の自然な時間を中心に撮影", "Natural moments with your baby and family")],
          notes: [],
        },
        {
          key: "art-newborn",
          name: "Art Newborn",
          summary: t("おくるみや小物を使い、新生児期の姿を作品として。", "Styled portraits of your newborn using wraps and props."),
          price: price(50_000),
          duration: duration(3),
          delivery: delivery(30, "カット"),
          details: [t("ご自宅への出張撮影", "On-location photography at your home"), t("おくるみ・カゴ・クッション・パーツカット", "Wraps, baskets, cushions and close-ups"), t("家族写真・兄弟写真", "Family and sibling photos")],
          notes: [t("赤ちゃんの状態を優先します。すべてのポージングの実施を保証するものではありません。", "Your baby’s comfort comes first. Which poses are possible depends on how your baby is doing that day.")],
        },
        {
          key: "newborn-story",
          name: "Newborn Story",
          summary: t("Art作品に加え、抱っこや日常の場面まで幅広く。", "Styled Art portraits along with cuddles and everyday moments at home."),
          price: price(60_000),
          duration: duration(3, 4),
          delivery: delivery(100),
          details: [t("Art作品と、自然な家族のふれあい・暮らしの場面", "Art portraits, natural family interactions and scenes at home"), t("家族・兄弟姉妹写真を含む", "Includes family and sibling photos")],
          notes: [newbornServiceTerms.storyLifestyleNote],
        },
      ],
    },
  ];

  const additionalCosts = {
    guestPaid: [t("撮影許可料", "Photography permit fees"), t("施設使用料", "Venue fees"), t("入場料", "Admission fees"), t("撮影場所で発生する駐車場代", "Parking fees at the session location")],
    travel: t("主な撮影エリア（静岡県のほぼ全域、山梨県の南部〜中部、神奈川県の一部）では、交通費はかかりません。それ以外の遠方は、撮影場所に応じて事前にご案内します。", "There’s no travel fee within my main areas (nearly all of Shizuoka Prefecture, southern to central Yamanashi and parts of Kanagawa). For locations farther away, any travel fee depends on the session location and will be communicated in advance."),
    note: t("追加費用は撮影料金とは別に、お客様のご負担となります。予約前に、必要な費用を分かりやすくご案内します。", "The following costs aren’t included in the session fee and are paid separately. I’ll let you know about any applicable charges before you book."),
  };

  const options = [
    { title: t("お急ぎ納品", "Rush delivery"), text: option(5_500, "1週間以内", "within 1 week") },
    { title: t("特急納品", "Priority delivery"), text: option(11_000, "3日以内", "within 3 days") },
    { title: t("A3プリント", "A3 print"), text: option(3_300, "枚", "per print"), note: t("写真を、飾れる一枚として。", "A favorite photograph to put on display.") },
  ];
  return { weddingComparison, newbornServiceTerms, otherPlanCategories, additionalCosts, options };
}

export const { weddingComparison, newbornServiceTerms, otherPlanCategories, additionalCosts, options } = getPricingContent("ja");

export const genrePriceSections: Record<string, string> = {
  wedding: "wedding",
  maternity: "maternity",
  newborn: "newborn",
  omiyamairi: "family",
  "753": "family",
  family: "family",
};
