export type Lang = "ar" | "en";
type Text = Record<Lang, string>;
const t = (ar: string, en: string): Text => ({ ar, en });

export const SITE_URL = "https://ahmedassaf-eco.vercel.app";
export const PHONE = "201551441247";
export const wa = (message: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export const SOCIALS = {
  facebook: "https://facebook.com/a7md3ssaf",
  instagram: "https://instagram.com/a7md3ssaf",
};

export const META = {
  title: t(
    "أحمد عساف | إعلانات Meta وتطوير متاجر Shopify",
    "Ahmed Assaf | Meta Ads and Shopify stores",
  ),
  description: t(
    "ببدأ معاك من تسعير المنتج والعرض وزوايا البيع، وبعدها الكرييتف والمتجر وإعلانات Meta. أكتر من 70 مليون جنيه مبيعات لبراندات في مصر. شوف النتائج باللقطات.",
    "I start with your pricing, offer and selling angles, then handle creative, the Shopify store and Meta Ads. Over EGP 70M in sales for brands in Egypt. See results with screenshots.",
  ),
};

export const UI = {
  name: t("أحمد عساف", "Ahmed Assaf"),
  skip: t("انتقل للمحتوى", "Skip to content"),
  nav: [
    { href: "#work", label: t("طريقة الشغل", "How I work") },
    { href: "#results", label: t("النتائج", "Results") },
    { href: "#stores", label: t("تطوير وتصميم متاجر", "Store design & development") },
    { href: "#auto-commerce", label: t("Auto-Commerce", "Auto-Commerce") },
    { href: "#profit", label: t("احسب ربحك", "Profit calculator") },
    { href: "#about", label: t("عني", "About") },
  ],
  menu: t("القائمة", "Menu"),
  close: t("إغلاق", "Close"),
  whatsapp: t("كلمني على واتساب", "Message me on WhatsApp"),
  waDefault: t(
    "أهلًا أحمد، شفت البورتفوليو بتاعك وعايز أكلمك عن متجري.",
    "Hi Ahmed, I saw your portfolio and want to talk about my store.",
  ),
};

export const HERO = {
  title: t(
    "ببني لبراندك ماكينة بيع، من زاوية المنتج لحد الأوردر المتأكد.",
    "I build your brand's sales machine, from product angle to confirmed order.",
  ),
  typed: t(
    "أنا أحمد عساف. ببدأ من منتجك: سعره، وعرضه، ومشكلة العميل اللي بيحلها. وبعدها الكرييتف والمتجر وإعلانات Meta، وبقيس كل ده بربحك.",
    "I'm Ahmed Assaf. I start with your product: its price, its offer and the problem it solves. Then come creative, the store and Meta Ads, all measured by your profit.",
  ),
  typing: t("أحمد بيكتب", "Ahmed is typing"),
  primary: t("ابعتلي لينك متجرك", "Send me your store link"),
  secondary: t("شوف النتائج", "See the results"),
  message: t(
    "أهلًا أحمد، ده لينك متجري: ",
    "Hi Ahmed, here is my store link: ",
  ),
};

export const STATS = [
  { value: 70, suffix: "M+", label: t("جنيه مبيعات للبراندات اللي اشتغلت معاها", "EGP in sales for the brands I've worked with") },
  { value: 4125, suffix: "", label: t("عملية شراء ظاهرة في لقطات مدير الإعلانات هنا", "purchases visible in the Ads Manager screenshots here") },
  { value: 65, suffix: "x", label: t("أعلى عائد إعلانات وصلتله (ROAS)", "my highest return on ad spend (ROAS)") },
  { value: 15, suffix: "", label: t("براند بين إعلانات ومتاجر", "brands, across ads and stores") },
];

const ads = t("إعلانات Meta", "Meta Ads");
const shop = t("متجر Shopify", "Shopify store");
const cro = t("CRO وإعلانات Meta", "CRO and Meta Ads");
const both = t("متجر Shopify وإعلانات Meta", "Shopify store and Meta Ads");

/** `w`/`h` are the logo file's size; brands without a logo file show their name. */
export const BRANDS: { id: string; name: string; role: Text; w?: number; h?: number }[] = [
  { id: "outlet90", name: "Outlet 90", role: ads, w: 420, h: 144 },
  { id: "torath", name: "Torath", role: cro, w: 177, h: 180 },
  { id: "emirates", name: "Emirates Perfumes", role: t("متجر Shopify وإعلانات Meta وAuto-Commerce", "Shopify store, Meta Ads and Auto-Commerce"), w: 420, h: 162 },
  { id: "fatima", name: "Fatima Home", role: cro, w: 420, h: 170 },
  { id: "manar", name: "Manar Pharmacy", role: shop, w: 420, h: 70 },
  { id: "noses", name: "Noses", role: ads, w: 420, h: 71 },
  { id: "nature", name: "Nature", role: ads, w: 297, h: 180 },
  { id: "tallah", name: "Tallah", role: ads, w: 165, h: 180 },
  { id: "freezy", name: "Freezy Bites", role: t("متجر Shopify وAuto-Commerce", "Shopify store and Auto-Commerce"), w: 195, h: 180 },
  { id: "rayan", name: "New Rayan Pharmacy", role: shop, w: 152, h: 180 },
  { id: "orvan", name: "Orvan Perfumes", role: shop, w: 420, h: 126 },
  { id: "oplus", name: "O Plus Coffee", role: shop, w: 176, h: 180 },
  { id: "artexpo", name: "Art Expo", role: shop, w: 202, h: 180 },
  { id: "asia", name: "Asia Dates", role: both },
  { id: "palace", name: "Perfume Palace", role: cro },
];

export const BRANDS_HEAD = {
  title: t("البراندات اللي اشتغلت معاها", "Brands I've worked with"),
  intro: t("عملاء وثقوا فينا", "Clients who trusted us"),
};

export const WORK = {
  title: t("مش برفع حملات وخلاص. أنا معاك من المنتج نفسه.", "I don't just upload campaigns. I start with your product."),
  intro: t(
    "إنت هتكمّل معايا لما تكسب، فربحك هو الرقم اللي بشتغل عليه. وده اللي بنعمله سوا، بالترتيب.",
    "You'll keep working with me when you make money, so your profit is the number I work on. Here is what we do together, in order.",
  ),
  get: t("هتاخد", "You get"),
  steps: [
    {
      name: t("المنتج والعرض", "Product and offer"),
      problem: t("منتجك كويس، بس السعر والعرض مش بيقنعوا.", "Your product is good, but the price and offer don't convince."),
      action: t(
        "بنحسب تكلفتك، ونحدد سعر يسيبلك ربح بعد الإعلان والشحن والمرتجع. وبعدها نبني العرض: باندل، هدية، أو «اشتري 2 وخد 1».",
        "We work out your costs and set a price that leaves you a profit after ads, shipping and returns. Then we build the offer: a bundle, a gift, or buy two get one.",
      ),
      get: t("سعر وعروض محسوبة قبل ما تدفع جنيه في الإعلانات.", "Pricing and offers worked out before you spend on ads."),
    },
    {
      name: t("العميل والزوايا", "Customer and angles"),
      problem: t("إعلانك بيتكلم عن المنتج، مش عن مشكلة العميل.", "Your ads talk about the product, not the customer's problem."),
      action: t(
        "بنحدد مين بيشتري، وإيه اللي مضايقه، وإيه اللي بيخليه يتردد. كل مشكلة بتطلع منها زاوية، وكل زاوية بتطلع منها أفكار فيديوهات وصور.",
        "We define who buys, what bothers them and what makes them hesitate. Each pain point becomes an angle, and each angle becomes video and image ideas.",
      ),
      get: t("زوايا بيع وأفكار كرييتف جاهزة للتصوير.", "Selling angles and creative ideas, ready to shoot."),
    },
    {
      name: t("المتجر", "Store"),
      problem: t("الزيارات بتيجي، والأوردرات قليلة.", "Visits arrive, but few of them order."),
      action: t(
        "بجرّب أشتري منك زي أي عميل، وبكتب كود الأجزاء الناقصة بنفسي: زرار شراء ثابت، باندل، شريط شحن مجاني، وصفحة منتج بترد على تردد العميل.",
        "I go through a purchase like any customer, then code what's missing myself: a sticky buy button, bundles, a free shipping bar and a product page that answers doubts.",
      ),
      get: t("متجر أسهل في الشراء على الموبايل.", "A store that is easier to buy from on a phone."),
    },
    {
      name: t("الإعلان والتكبير", "Ads and scaling"),
      problem: t("إعلان واحد شايل البيع كله، ولما يقف كل حاجة تقف.", "One ad carries every sale, and when it stops, everything stops."),
      action: t(
        "بختبر الزوايا والعروض على Meta، وبحكم على الإعلان بربحك مش بعدد الضغطات. الناجح بتزيد ميزانيته بالتدريج، والضعيف بيقف، والكرييتف الجديد بيجهز قبل ما القديم يضعف.",
        "I test the angles and offers on Meta and judge each ad by your profit, not by clicks. Winners get more budget step by step, weak ads stop, and new creative is ready before the old one fades.",
      ),
      get: t("ميزانية رايحة للإعلان اللي بيبيع، وتعرف كل إعلان جاب إيه.", "Budget that goes to the ads that sell, and you know what each one brought in."),
    },
  ],
};

export const FUNNEL = {
  title: t("الماكينة اللي بتحوّل إعلانك لفلوس", "The machine that turns your ads into money"),
  intro: t(
    "العميل مش بيشتري من أول نظرة. بمشّيه على فانل AIDA من 4 مراحل، وكل مرحلة ليها كرييتف ورسالة ورقم بتابعه. فلو البيع وقف، بنعرف وقف فين.",
    "Customers rarely buy at first sight. I take them through a four-stage AIDA funnel, and each stage has its own creative, message and number to watch. If sales stop, we know where.",
  ),
  pick: t("شوف الفانل على منتج", "See the funnel on a product"),
  example: t("مثال:", "Example:"),
  watch: t("بتابع:", "I watch:"),
  products: [
    {
      id: "perfume", label: t("عطر", "Perfume"),
      lines: [
        t("«عطرك بيختفي قبل ما توصل الشغل؟»", "“Does your perfume fade before you reach work?”"),
        t("حد بيرش العطر الصبح، ونرجعله بالليل نسأل اللي حواليه.", "Someone sprays it in the morning, and we ask the people around them at night."),
        t("اشتري 2 وخد 1، وجنبها تقييمات عملاء حقيقيين.", "Buy two get one, next to reviews from real customers."),
        t("يختار الـ 3 عطور في خطوة، ويدفع عند الاستلام.", "They pick all three in one step and pay on delivery."),
      ],
    },
    {
      id: "bag", label: t("شنطة", "Bag"),
      lines: [
        t("«شنطتك شكلها قِدم بعد شهرين؟»", "“Does your bag look old after two months?”"),
        t("لقطة قريبة للخياطة والسوستة، وكل اللي بيدخل جواها.", "A close shot of the stitching and zip, and everything that fits inside."),
        t("شنطة ومحفظة سوا بسعر أوفر من شرا كل واحدة لوحدها.", "A bag and wallet together, for less than buying them apart."),
        t("يختار اللون من الصورة، ويأكد أوردره على واتساب.", "They choose the colour from the photo and confirm on WhatsApp."),
      ],
    },
    {
      id: "gift", label: t("هدايا شركات", "Corporate gifts"),
      lines: [
        t("«محتار تهادي عملاءك بإيه السنة دي؟»", "“Not sure what to give your clients this year?”"),
        t("العلبة من كل ناحية، والكارت مكتوب عليه اسم الشركة.", "The box from every side, with the company name on the card."),
        t("سعر العلبة بيقل كل ما العدد يزيد.", "The price per box drops as the quantity goes up."),
        t("يكتب العدد ومعاد التسليم، وعرض السعر يوصله على واتساب.", "They enter quantity and date, and get a quote on WhatsApp."),
      ],
    },
  ],
  stages: [
    {
      name: t("الانتباه", "Attention"),
      body: t("أول 3 ثواني في الفيديو بتبدأ من مشكلة العميل، عشان يقف ويكمّل.", "The first three seconds open with the customer's problem, so they stop and keep watching."),
      watch: t("كام واحد وقف يتفرج.", "how many people stop to watch."),
    },
    {
      name: t("الاهتمام", "Interest"),
      body: t("بنوريله إزاي منتجك بيحل المشكلة، بالتجربة مش بالكلام.", "We show how your product solves it, with a demonstration instead of claims."),
      watch: t("كام واحد دخل المتجر، والزيارة بكام.", "how many reach the store, and the cost per visit."),
    },
    {
      name: t("الرغبة", "Desire"),
      body: t("عرض محسوب، وتقييمات حقيقية، ورد على كل سبب بيخليه يتردد.", "A worked-out offer, real reviews, and an answer to each reason they hesitate."),
      watch: t("كام واحد ضاف للسلة.", "how many add to cart."),
    },
    {
      name: t("الشراء", "Action"),
      body: t("دفع سهل على الموبايل، وتأكيد على واتساب، ورسالة للي ساب السلة.", "An easy mobile checkout, WhatsApp confirmation, and a message to anyone who left their cart."),
      watch: t("الأوردر كلّفك كام، وكسّبك كام.", "what the order cost you, and what it earned you."),
    },
  ],
  ask: t("عايز تعرف البيع عندك بيقف فين؟", "Want to know where your sales stop?"),
  cta: t("ابعتلي لينك متجرك", "Send me your store link"),
  message: t("أهلًا أحمد، عايز أعرف الفانل عندي بيقف فين. ده لينك متجري: ", "Hi Ahmed, I'd like to know where my funnel stops. Here is my store link: "),
};

export type Chart =
  | { kind: "bars"; unit: string; rows: { label: string; value: number }[] }
  | { kind: "funnel"; rows: { label: Text; value: number }[] }
  | { kind: "line"; points: { label: Text; value: number }[] };

export type Case = {
  id: string;
  name: Text;
  field: Text;
  headline: { value: string; label: Text };
  story: Text;
  metrics: { value: string; label: Text }[];
  chartTitle: Text;
  chartNote: Text;
  chart: Chart;
  proof: { src: string; w: number; h: number; label: Text }[];
};

const meta = t("مدير إعلانات Meta", "Meta Ads Manager");
const shopify = t("لوحة Shopify", "Shopify dashboard");

export const RESULTS = {
  title: t("النتائج، ومعاها اللقطات", "The results, with the screenshots"),
  intro: t(
    "5 براندات من شغلي، ومعاهم لقطات من مدير الإعلانات وShopify. اختار براند، ودوس على أي لقطة تكبّرها.",
    "Five brands from my work, with Ads Manager and Shopify screenshots. Pick a brand, and select any screenshot to enlarge it.",
  ),
  proof: t("اللقطات الأصلية", "Original screenshots"),
  open: t("كبّر لقطة", "Enlarge screenshot:"),
  table: t("اعرض الأرقام في جدول", "Show the numbers as a table"),
  cases: [
    {
      id: "torath",
      name: t("تراث", "Torath"),
      field: t("حوامل مصاحف وهدايا إسلامية", "Quran stands and Islamic gifts"),
      headline: { value: "7.2M", label: t("جنيه مبيعات على متجرين", "EGP in sales across two stores") },
      story: t(
        "ماسك CRO للمتجر وإعلانات Meta. أربع حملات صرفت 225 ألف جنيه وجابت 2.32 مليون في حوالي شهرين.",
        "I handle CRO for the store and the Meta Ads. Four campaigns spent EGP 225K and brought in 2.32M in about two months.",
      ),
      metrics: [
        { value: "10.28x", label: t("عائد الإعلانات", "Return on ad spend") },
        { value: "963", label: t("عملية شراء", "Purchases") },
        { value: "2,407", label: t("جنيه متوسط الأوردر", "EGP average order") },
      ],
      chartTitle: t("مبيعات Shopify كل شهر، بالألف جنيه", "Monthly Shopify sales, EGP thousands"),
      chartNote: t(
        "قيم الشهور تقريبية ومقروءة من رسم Shopify. الإجمالي في اللقطة 4.876 مليون.",
        "Monthly values are approximate, read off the Shopify graph. The total in the screenshot is 4.876M.",
      ),
      chart: {
        kind: "line",
        points: [
          { label: t("أكتوبر", "Oct"), value: 5 },
          { label: t("نوفمبر", "Nov"), value: 140 },
          { label: t("ديسمبر", "Dec"), value: 1010 },
          { label: t("يناير", "Jan"), value: 690 },
          { label: t("فبراير", "Feb"), value: 1420 },
          { label: t("مارس", "Mar"), value: 1050 },
          { label: t("أبريل", "Apr"), value: 310 },
          { label: t("مايو", "May"), value: 230 },
        ],
      },
      proof: [
        { src: "/proof/torath-meta.webp", w: 1643, h: 442, label: meta },
        { src: "/proof/torath-shopify.webp", w: 1242, h: 1254, label: shopify },
      ],
    },
    {
      id: "outlet",
      name: t("Outlet 90", "Outlet 90"),
      field: t("ملابس وشنط وساعات", "Fashion, bags and watches"),
      headline: { value: "10M+", label: t("جنيه مبيعات", "EGP in sales") },
      story: t(
        "حملات منفصلة لكل قسم بدل حملة واحدة للموقع كله، فالميزانية بتروح للقسم اللي بيبيع.",
        "Separate campaigns per category instead of one for the whole site, so budget follows the category that sells.",
      ),
      metrics: [
        { value: "796", label: t("عملية شراء في 20 يوم", "Purchases in 20 days") },
        { value: "122", label: t("جنيه متوسط تكلفة الشراء", "EGP average cost per purchase") },
        { value: "97K", label: t("جنيه صرف", "EGP ad spend") },
      ],
      chartTitle: t("عمليات الشراء لكل حملة", "Purchases per campaign"),
      chartNote: t("من 15 أغسطس لـ 3 سبتمبر 2026.", "15 August to 3 September 2026."),
      chart: {
        kind: "bars",
        unit: "",
        rows: [
          { label: "All except watches", value: 334 },
          { label: "Bags & School (test)", value: 186 },
          { label: "Bags & School", value: 172 },
          { label: "Watches", value: 104 },
        ],
      },
      proof: [
        { src: "/proof/outlet-meta-1.webp", w: 1280, h: 207, label: meta },
        { src: "/proof/outlet-meta-2.webp", w: 1280, h: 275, label: meta },
      ],
    },
    {
      id: "emirates",
      name: t("عطور الإمارات", "Emirates Perfumes"),
      field: t("عطور وهدايا", "Perfume and gifts"),
      headline: { value: "2M", label: t("جنيه مبيعات على متجرين", "EGP in sales across two stores") },
      story: t(
        "متجر Shopify وإعلانات Meta. أقوى حملة جابت 202 عملية شراء بقيمة 758 ألف جنيه.",
        "Shopify store and Meta Ads. The strongest campaign brought 202 purchases worth EGP 758K.",
      ),
      metrics: [
        { value: "16.65x", label: t("أعلى عائد لحملة", "Best campaign return") },
        { value: "480", label: t("عملية شراء من 5 حملات", "Purchases from 5 campaigns") },
        { value: "3,753", label: t("جنيه متوسط أوردر أقوى حملة", "EGP average order, best campaign") },
      ],
      chartTitle: t("العائد على كل جنيه إعلانات", "Return per EGP of ad spend"),
      chartNote: t("كل عمود حملة، من يناير لمايو 2026.", "Each bar is one campaign, January to May 2026."),
      chart: {
        kind: "bars",
        unit: "x",
        rows: [
          { label: "Dkhon, May", value: 16.65 },
          { label: "Warm, Feb", value: 14.9 },
          { label: "Sales, Mar", value: 14.61 },
          { label: "Sales, Jan", value: 9.58 },
          { label: "ABO, Mar", value: 9.17 },
        ],
      },
      proof: [
        { src: "/proof/emirates-meta.webp", w: 1650, h: 225, label: meta },
        { src: "/proof/emirates-shopify.webp", w: 1242, h: 1253, label: shopify },
      ],
    },
    {
      id: "asia",
      name: t("تمور آسية", "Asia Dates"),
      field: t("تمور وهدايا شركات", "Dates and corporate gifts"),
      headline: { value: "1.87M", label: t("جنيه مبيعات على Shopify", "EGP in Shopify sales") },
      story: t(
        "متجر عربي بباندل يختار منه العميل، وحملات اتجمّع الناجح منها في حملة واحدة جابت 723 عملية شراء.",
        "An Arabic store with a build-your-own bundle. The winning ads were merged into one campaign that brought 723 purchases.",
      ),
      metrics: [
        { value: "8.45x", label: t("عائد آخر حملتين", "Return, last two campaigns") },
        { value: "113", label: t("جنيه تكلفة الشراء", "EGP cost per purchase") },
        { value: "1,761", label: t("عملية شراء من 8 حملات", "Purchases from 8 campaigns") },
      ],
      chartTitle: t("العائد على كل جنيه إعلانات", "Return per EGP of ad spend"),
      chartNote: t("أكبر 5 حملات من حيث المبيعات.", "The five largest campaigns by sales."),
      chart: {
        kind: "bars",
        unit: "x",
        rows: [
          { label: "CBO winners, May", value: 8.5 },
          { label: "Dec 19", value: 6.38 },
          { label: "Jan 23", value: 6.29 },
          { label: "Feb 1", value: 5.37 },
          { label: "Jan 12", value: 5.27 },
        ],
      },
      proof: [
        { src: "/proof/asia-meta-1.webp", w: 1651, h: 338, label: meta },
        { src: "/proof/asia-meta-2.webp", w: 1793, h: 542, label: meta },
        { src: "/proof/asia-shopify.webp", w: 1242, h: 1236, label: shopify },
      ],
    },
    {
      id: "palace",
      name: t("Perfume Palace", "Perfume Palace"),
      field: t("براند عطور جديد", "A new perfume brand"),
      headline: { value: "9.51x", label: t("عائد الإعلانات", "Return on ad spend") },
      story: t(
        "براند في بدايته. اختبرت عرض «اشتري 2 وخد 1» وفيديوهات مختلفة، وعدّلت تجربة الشراء في المتجر.",
        "A brand just starting out. I tested a buy-two-get-one offer and several videos, and improved the buying experience.",
      ),
      metrics: [
        { value: "125", label: t("عملية شراء", "Purchases") },
        { value: "177", label: t("جنيه تكلفة الشراء", "EGP cost per purchase") },
        { value: "5.87%", label: t("أعلى نسبة ضغط", "Best click-through rate") },
      ],
      chartTitle: t("من السلة لحد الشراء", "From cart to purchase"),
      chartNote: t("إجمالي 4 حملات. 42% من اللي بدأوا الدفع كمّلوا الشراء.", "Total of 4 campaigns. 42% of those who started checkout bought."),
      chart: {
        kind: "funnel",
        rows: [
          { label: t("ضافوا للسلة", "Added to cart"), value: 676 },
          { label: t("بدأوا الدفع", "Started checkout"), value: 300 },
          { label: t("اشتروا", "Purchased"), value: 125 },
        ],
      },
      proof: [{ src: "/proof/palace-meta.webp", w: 1672, h: 356, label: meta }],
    },
  ] as Case[],
};

export const STORES = {
  title: t("تطوير وتصميم متاجر", "Store design and development"),
  intro: t("المتجر الحلو لسه لازم يبيع. عشان كده ببنيه حوالين رحلة العميل لحد الشراء. اختار متجر، أو اسحب الموبايلات.", "A good-looking store still has to sell, so I build it around the customer's path to buying. Pick a store, or drag the phones."),
  prev: t("المتجر السابق", "Previous store"),
  next: t("المتجر التالي", "Next store"),
  visit: t("زور المتجر", "Visit the store"),
  items: [
    {
      id: "manar", url: "https://07zfhr-k6.myshopify.com/",
      name: t("صيدلية د. منار", "Dr. Manar Pharmacy"),
      desc: t("16 قسم رئيسي و115 قسم فرعي، فلتر متعدد الاختيارات، وعربي وإنجليزي بالكامل.", "16 main categories and 115 subcategories, multi-select filters, fully Arabic and English."),
    },
    {
      id: "fatima", url: "https://fatimahomeeg.com/",
      name: t("Fatima Home", "Fatima Home"),
      desc: t("تحسين تجربة الشراء على Shopify، ومعاها إدارة إعلانات Meta.", "Conversion work on Shopify, alongside managing the Meta Ads."),
    },
    {
      id: "torath", image: "torath-store", url: "https://torath.co/",
      name: t("تراث", "Torath"),
      desc: t("ماسك تحسين معدل التحويل (CRO) وإعلانات Meta.", "I handle conversion rate optimisation (CRO) and Meta Ads."),
    },
    {
      id: "emirates", url: "https://emirates-perfumes.com/",
      name: t("عطور الإمارات", "Emirates Perfumes"),
      desc: t("تغليف هدايا اختياري جوه السلة بيتضاف للإجمالي، وعطور مقترحة مع بعض.", "Optional gift wrapping inside the cart, and perfumes suggested together."),
    },
    {
      id: "rayan", url: "https://newrayanpharmacy.com/",
      name: t("صيدلية نيوريان", "New Rayan Pharmacy"),
      desc: t("تسوق حسب الحالة، وبيانات طبية لكل منتج: المادة الفعالة والاستخدام والموانع.", "Shop by condition, with medical data per product: ingredients, uses and warnings."),
    },
    {
      id: "freezy", url: "https://freezybites.store/",
      name: t("Freezy Bites", "Freezy Bites"),
      desc: t("العميل بيكوّن البوكس بنفسه، وبياخد 3% خصم لما يكمّله.", "Customers build their own box and unlock 3% off when it's full."),
    },
    {
      id: "oplus", url: "https://opluscoffee.com/",
      name: t("O Plus Coffee", "O Plus Coffee"),
      desc: t("تصفح بالبراند، عدّاد عروض، وشراء سريع من غير ما تفتح المنتج.", "Browse by brand, an offer countdown and quick buy from the listing."),
    },
    {
      id: "orvan", url: "https://orvan-perfumes.com/",
      name: t("عطور أورڤان", "Orvan Perfumes"),
      desc: t("متجر عطور فاخرة، ودلوقتي في مرحلة قايمة انتظار الإطلاق.", "A luxury perfume store, currently collecting its launch waitlist."),
    },
    {
      id: "artexpo", url: "https://artexpo.art/",
      name: t("Art Expo", "Art Expo"),
      desc: t("تصميم هادي بيسيب المساحة للوحات، وصور كبيرة بتفتح بسرعة.", "A quiet layout that leaves room for the artwork, built around large images."),
    },
  ],
};

export const PROFIT = {
  title: t("الأوردر الواحد بيكسّبك كام؟", "How much does one order really earn you?"),
  intro: t(
    "دي أول حسبة بنعملها سوا قبل أي حملة. حرّك الأرقام على متجرك، وهتعرف أقصى مبلغ تدفعه في الإعلان عشان تجيب أوردر من غير ما تخسر.",
    "This is the first thing we work out together, before any campaign. Set the sliders to match your store and see the most you can pay in ads for one order without losing money.",
  ),
  fields: {
    price: t("سعر البيع", "Selling price"),
    cost: t("تكلفة المنتج", "Product cost"),
    ship: t("الشحن والتغليف", "Shipping and packing"),
    delivered: t("نسبة الأوردرات اللي بتتسلّم", "Orders that get delivered"),
    ads: t("تكلفة الأوردر من الإعلان", "Ad cost per order"),
  },
  currency: t("ج.م", "EGP"),
  collected: t("اللي بتحصّله", "You collect"),
  profit: t("الربح", "Profit"),
  loss: t("الخسارة", "Loss"),
  max: t("أقصى تكلفة إعلان للأوردر", "Highest ad cost per order"),
  none: t("المتجر بيخسر قبل الإعلانات. ابدأ بالسعر أو التكلفة.", "The store loses money before ads. Start with price or cost."),
  note: t(
    "الأرقام متوسط لكل أوردر اتطلب، والشحن محسوب عليك حتى لو الأوردر رجع. الأرقام المبدئية مثال.",
    "Figures are the average per order placed. Shipping counts even when an order comes back. Starting values are an example.",
  ),
};

export const AUTO = {
  title: t("Auto-Commerce، النظام اللي بنيته لتجار الدفع عند الاستلام", "Auto-Commerce, the system I built for cash-on-delivery stores"),
  intro: t(
    "لوحة واحدة مربوطة بـ Shopify وواتساب وشركة الشحن. بتأكد الأوردر بصورته، وتعرّفك العميل بيستلم ولا بيلغي، وتطلب ديبوزت من اللي بيلغي كتير، وتبعت المؤكد للشحن. شغالة دلوقتي على متجرين: Freezy Bites وعطور الإمارات.",
    "One dashboard connected to Shopify, WhatsApp and your shipping company. It confirms each order with its picture, tells you whether the customer usually accepts or cancels, asks frequent cancellers for a deposit, and sends confirmed orders to shipping. It's live on two stores: Freezy Bites and Emirates Perfumes.",
  ),
  cta: t("عايزه على متجري", "I want it on my store"),
  message: t("أهلًا أحمد، عايز أعرف أكتر عن Auto-Commerce لمتجري.", "Hi Ahmed, I'd like to know more about Auto-Commerce for my store."),
  sample: t("اللوحة الحقيقية، ببيانات تجريبية", "The real dashboard, with sample data"),
  screens: [
    { id: "home", label: t("الرئيسية", "Home"), note: t("مبيعاتك المؤكدة ونسبة التأكيد، وقايمة باللي محتاج منك رد النهارده.", "Your confirmed sales and confirmation rate, with a list of what needs you today.") },
    { id: "orders", label: t("الأوردرات", "Orders"), note: t("كل أوردر جنبه سجل العميل مع شركة الشحن، وهو وصل لفين.", "Each order shows the customer's record with the shipping company and how far it has got.") },
    { id: "order", label: t("تفاصيل الأوردر", "Order details"), note: t("رحلة الأوردر وآخر رد من العميل، وزراير التأكيد والإلغاء والديبوزت في نفس المكان.", "The order's journey and the customer's last reply, with confirm, cancel and deposit buttons in one place.") },
    { id: "risk", label: t("الريسك والديبوزت", "Risk and deposits"), note: t("جدول بتحدد منه مين يدفع ديبوزت ومين يتأكد عادي. ضغطة على الخانة بتغيّر القاعدة.", "A grid where you decide who pays a deposit and who confirms normally. Click a cell to change the rule.") },
    { id: "shipping", label: t("الشحن", "Shipping"), note: t("زرار واحد يبعت الأوردرات المؤكدة لبوسطة لوحدها، وكل شحنة بحالتها ورقم التتبع.", "One switch sends confirmed orders to Bosta by itself, and each parcel shows its status and tracking number.") },
    { id: "inbox", label: t("المحادثات", "Inbox"), note: t("رسايل واتساب كلها هنا، وأوردر العميل ظاهر جنب المحادثة.", "All WhatsApp chats in one place, with the customer's order beside the conversation.") },
    { id: "auto", label: t("الرسايل التلقائية", "Automations"), note: t("إنت اللي بتحدد إيه يتبعت لوحده، وبعد كام ساعة، وبأنهي رسالة.", "You choose what sends by itself, after how many hours, and with which message.") },
    { id: "profit", label: t("الأرباح", "Profit"), note: t("اللي بيفضلك بعد تكلفة المنتج والشحن والمرتجع، وهدف ربح للشهر.", "What you keep after product cost, shipping and returns, with a monthly profit goal.") },
  ],
  journey: {
    title: t("رحلة الأوردر من Shopify لباب العميل", "An order's journey from Shopify to the customer's door"),
    steps: [
      { icon: "bag", title: t("الأوردر ينزل", "The order comes in"), body: t("النظام بيراجع Shopify كل دقيقة، فالأوردر الجديد بيظهر على طول.", "The system checks Shopify every minute, so new orders appear right away.") },
      { icon: "user", title: t("العميل يتراجع", "The customer is checked"), body: t("بيشوف نسبة استلامه عند بوسطة، وسجله في متجرك.", "It looks at how many Bosta parcels they accepted and at their history in your store.") },
      { icon: "photo", title: t("صورة الأوردر توصله", "They get the order's picture"), body: t("صورة بالمنتجات والكميات بتتعمل لوحدها وتوصله على واتساب.", "A picture of the products and quantities is made automatically and sent on WhatsApp.") },
      { icon: "check", title: t("يأكد أو يدفع ديبوزت", "They confirm or pay a deposit"), body: t("المضمون بيتأكد بضغطة. واللي بيلغي كتير بيتطلب منه ديبوزت الأول.", "Reliable customers confirm in one tap. Frequent cancellers are asked for a deposit first.") },
      { icon: "truck", title: t("يروح للشحن", "It goes to shipping"), body: t("المؤكد بيتبعت لبوسطة، ومبلغ التحصيل محسوب.", "Confirmed orders go to Bosta with the amount to collect already worked out.") },
      { icon: "bell", title: t("العميل يتابع", "The customer follows it"), body: t("رسالة لما الشحنة تتحرك، ولما المندوب يخرج، ولو ما لحقوش.", "A message when the parcel moves, when the courier is out, and if they miss each other.") },
    ],
  },
  demo: {
    title: t("جرّبه كأنك العميل", "Try it as the customer"),
    body: t(
      "اختار نوع العميل، وبعدها دوس تأكيد في المحادثة. هتشوف إمتى الأوردر يتأكد على طول، وإمتى النظام يطلب ديبوزت.",
      "Choose a type of customer, then tap confirm in the chat. You'll see when an order confirms right away and when the system asks for a deposit.",
    ),
    carrier: t("سجله مع شركة الشحن", "Record with the shipping company"),
    carriers: [
      { id: "bad", label: t("بيرجّع كتير", "Often refuses") },
      { id: "mid", label: t("بيستلم أحيانًا", "Sometimes accepts") },
      { id: "good", label: t("بيستلم", "Accepts") },
      { id: "none", label: t("مفيش سجل", "No record") },
    ],
    store: t("سجله في متجرك", "Record in your store"),
    stores: [
      { id: "risky", label: t("بيلغي", "Cancels") },
      { id: "new", label: t("أول مرة", "First order") },
      { id: "average", label: t("متوسط", "Mixed") },
      { id: "great", label: t("بيأكد دايمًا", "Always confirms") },
    ],
    deposit: t("هيتطلب منه ديبوزت قبل ما الأوردر يتأكد", "Asked for a deposit before the order is confirmed"),
    normal: t("أوردره هيتأكد عادي من غير ديبوزت", "Confirms normally, with no deposit"),
    note: t("دي القواعد المبدئية، وتقدر تغيّر كل واحدة فيهم من اللوحة.", "These are the starting rules. You can change each one from the dashboard."),
  },
  all: {
    title: t("كل اللي جوه النظام", "Everything inside"),
    groups: [
      {
        icon: "check", title: t("تأكيد الأوردر", "Order confirmation"), items: [
          t("صورة الأوردر بتتعمل تلقائي: كل منتج بصورته واسمه وكميته", "The order's picture is made automatically, with each product's photo, name and quantity"),
          t("تأكيد أو تعديل أو إلغاء بزرار واحد", "Confirm, edit or cancel with one button"),
          t("تذكير للي ما ردش، في الساعات اللي تحددها", "A reminder for anyone who didn't answer, within the hours you set"),
          t("اللي ما ردش خالص بينزل في قايمة متابعة، أو يتلغي لوحده لو فعّلت ده", "If they never answer, the order moves to a follow-up list, or cancels itself if you turn that on"),
          t("العميل يختار معاد التوصيل ويعدّل عنوانه من المحادثة", "Customers choose a delivery time and update their address in the chat"),
        ],
      },
      {
        icon: "shield", title: t("الريسك والديبوزت", "Risk and deposits"), items: [
          t("نسبة استلام العميل من سجله عند بوسطة مع كل المتاجر", "The customer's acceptance rate from their Bosta record across all stores"),
          t("تقييم تاني من سجله في متجرك إنت", "A second rating from their history in your own store"),
          t("طلب الديبوزت بيتبعت لوحده على واتساب، والمبلغ إنت اللي بتحدده", "The deposit request goes out on WhatsApp by itself, for the amount you set"),
          t("الدفع بإنستا باي أو فودافون كاش أو لينك دفع، وصورة الإيصال بتتسجل على الأوردر", "Payment by InstaPay, Vodafone Cash or a payment link, with the receipt photo saved on the order"),
          t("اللي بيلغي كذا مرة بيدخل القايمة السودا لوحده، ويتحسب عميل ريسك", "Repeat cancellers go on the blacklist by themselves and are treated as risky"),
        ],
      },
      {
        icon: "truck", title: t("شركة الشحن", "Shipping company"), items: [
          t("الأوردر المؤكد يروح لبوسطة لوحده، أو بضغطة منك", "Confirmed orders go to Bosta by themselves, or when you click"),
          t("بيحدد المنطقة، ويحسب مبلغ التحصيل، ويمنع الشحنة المكررة", "It finds the area, works out the amount to collect and blocks duplicate parcels"),
          t("حالة الشحنة بتتحدث في اللوحة وبتوصل للعميل على واتساب", "Parcel status updates in the dashboard and reaches the customer on WhatsApp"),
          t("تنبيه لو العميل غيّر الأوردر بعد ما اتبعت للشحن", "An alert if the customer changes an order that already went to shipping"),
          t("شركات الشحن التانية تقدر تبعت حالة الشحنة للوحة", "Other shipping companies can send parcel status to the dashboard"),
        ],
      },
      {
        icon: "cart", title: t("مبيعات أكتر", "More sales"), items: [
          t("رسالة للي ساب السلة، بصور المنتجات اللي اختارها", "A message to people who left their cart, with photos of what they chose"),
          t("عرض منتج مكمّل بعد التأكيد على طول", "A matching product offered right after confirmation"),
          t("شرائح عملاء جاهزة وحملات واتساب", "Ready customer segments and WhatsApp campaigns"),
          t("تذكير بإعادة الشراء لما المنتج يقرب يخلص", "A reminder to reorder when the product is about to run out"),
          t("تقييم من العميل بعد الاستلام", "A rating from the customer after delivery"),
        ],
      },
      {
        icon: "target", title: t("الإعلانات والأرباح", "Ads and profit"), items: [
          t("الأوردر المؤكد والملغي بيتبعتوا لـ Meta، فالإعلان يدوّر على ناس بتأكد", "Confirmed and cancelled orders are sent to Meta, so ads look for people who confirm"),
          t("كل إعلان جاب كام أوردر، وكام واحد منهم اتأكد", "How many orders each ad brought, and how many were confirmed"),
          t("ربحك بعد تكلفة المنتج والشحن والمرتجع والرسايل", "Your profit after product cost, shipping, returns and messages"),
          t("هدف ربح للشهر، ومقارنة بالفترة اللي فاتت", "A monthly profit goal and a comparison with the previous period"),
          t("قسم حسابات منفصل للمصاريف والأرباح", "A separate finance workspace for costs and profit"),
        ],
      },
      {
        icon: "sliders", title: t("التحكم في إيدك", "You stay in control"), items: [
          t("زرار تشغيل وقفل للرسايل التلقائية والديبوزت والإرسال للشحن", "On/off switches for automatic messages, deposits and sending to shipping"),
          t("مكتبة رسايل جاهزة بالمصري، وتقدر تكتب رسايلك", "A library of ready messages in Egyptian Arabic, or write your own"),
          t("تعمل أوردر جديد أو تعدّل أوردر موجود من اللوحة", "Create a new order or edit an existing one from the dashboard"),
          t("قايمة بالرسايل اللي ما اتبعتتش، وسبب كل واحدة", "A list of messages that didn't send, with the reason for each"),
          t("وضع تجربة، فمفيش رسالة توصل لعميل قبل ما تفعّله", "Test mode, so no customer gets a message until you go live"),
        ],
      },
    ],
  },
};

export const CHAT = {
  demo: t("مثال توضيحي", "Example"),
  store: t("متجرك", "Your store"),
  photo: t("صورة الأوردر اللي النظام عملها: فواكه مجففة وحلوى مجففة", "The order picture made by the system: freeze-dried fruits and freeze-dried candy"),
  message: t(
    "أهلًا سارة، وصلنا طلبك رقم 5347. الإجمالي 620 ج.م شامل الشحن. نأكده؟",
    "Hi Sara, we received order 5347. The total is EGP 620 including shipping. Shall we confirm it?",
  ),
  hint: t("دوس على زرار وشوف الرد", "Tap a button to see the reply"),
  tag: t("حالة الأوردر في اللوحة", "Order status in the dashboard"),
  waiting: t("في انتظار التأكيد", "Waiting for confirmation"),
  replies: [
    { button: t("تأكيد الأوردر", "Confirm order"), answer: t("تم التأكيد. طلبك بيتجهز للشحن.", "Confirmed. We're preparing your order for shipping."), status: t("مؤكد", "Confirmed") },
    { button: t("تعديل الأوردر", "Edit order"), answer: t("تمام. ابعتلنا التعديل وهنظبطه قبل الشحن.", "Sure. Send us the change and we'll update it before shipping."), status: t("محتاج تعديل", "Needs an edit") },
    { button: t("إلغاء الأوردر", "Cancel order"), answer: t("اتلغى الأوردر. لو غيّرت رأيك إحنا موجودين.", "Your order is cancelled. We're here if you change your mind."), status: t("ملغي", "Cancelled") },
  ],
  deposit: {
    ask: t("عشان نأكد طلبك محتاجين ديبوزت 100 ج.م على إنستا باي أو فودافون كاش. بعد التحويل ابعتلنا صورة الإيصال هنا.", "To confirm your order we need an EGP 100 deposit by InstaPay or Vodafone Cash. Send us a photo of the receipt here after the transfer."),
    status: t("في انتظار الديبوزت", "Waiting for the deposit"),
    send: t("ابعت صورة الإيصال", "Send the receipt photo"),
    sent: t("صورة الإيصال", "Receipt photo"),
    thanks: t("وصلتنا صورة الإيصال. هنراجعها ونأكد طلبك.", "We got your receipt. We'll check it and confirm your order."),
    review: t("الإيصال وصل، وفريقك بيراجعه", "Receipt received, your team is checking it"),
  },
  again: t("ابدأ من الأول", "Start again"),
};

export const ABOUT = {
  title: t("شريك في البيع، مش حد بيرفع حملات", "A partner in your sales, not a campaign uploader"),
  body: [
    t(
      "أي حد يقدر يفتح مدير الإعلانات ويرفع حملة. اللي بيفرق هو اللي قبلها: منتجك بيحل إيه، ولمين، وبكام، وبأنهي عرض.",
      "Anyone can open Ads Manager and upload a campaign. What matters comes before it: what your product solves, for whom, at what price and with which offer.",
    ),
    t(
      "بشتغل معاك على كل ده، وبعده المتجر والإعلانات. ولو الإعلان بيجيب زيارات ومفيش بيع، بفتح صفحة المنتج وأعدّل الكود بنفسي بدل ما نستنى حد تاني.",
      "I work on all of that with you, then on the store and the ads. If an ad brings visits without sales, I open the product page and change the code myself instead of waiting on someone else.",
    ),
    t(
      "وعايزك تكسب عشان نكمّل. البراند اللي بيكبر بيفضل معايا، وده أحسن ليا وليك من شغل شهر واحد.",
      "I want you to make money so we keep going. A brand that grows stays with me, and that's better for both of us than a one-month job.",
    ),
  ],
  tools: ["Meta Ads", "Shopify", "Liquid", "JavaScript", "WooCommerce", "EasyOrders", "WhatsApp Cloud API", "Cloudflare Workers"],
  toolsLabel: t("الأدوات اللي بشتغل بيها", "Tools I work with"),
};

export const FAQ = {
  title: t("أسئلة قبل ما نبدأ", "Before we start"),
  items: [
    { q: t("إيه الفرق بينك وبين أي ميديا باير؟", "How are you different from any media buyer?"), a: t("بدخل قبل الحملة: التسعير، والعرض، والزوايا، ومشاكل العميل. وبعدها بنفّذ المتجر والإعلانات. فلو البيع وقف بدوّر على السبب في الرحلة كلها، مش في إعدادات الحملة بس.", "I come in before the campaign: pricing, offer, angles and customer pain points. Then I build the store and run the ads. If sales stop, I look for the cause across the whole journey, not only in the campaign settings.") },
    { q: t("ممكن تشتغل على الإعلانات بس، أو المتجر بس؟", "Can you do only the ads, or only the store?"), a: t("أيوه. اشتغلت مع براندات على الإعلانات بس، وبراندات على المتجر بس. لو المشكلة في الناحية التانية هقولك.", "Yes. Some brands hire me only for ads and others only for the store. If the problem is on the other side, I'll tell you.") },
    { q: t("محتاج مني إيه عشان تبدأ؟", "What do you need from me to start?"), a: t("لينك المتجر، وصلاحية على حساب الإعلانات، وتكلفة المنتج والشحن. من غير التكلفة مش هنعرف الإعلان كسبان ولا لأ.", "Your store link, access to the ad account, and your product and shipping costs. Without the costs we can't tell whether an ad is profitable.") },
    { q: t("متجري مش على Shopify، ينفع؟", "My store isn't on Shopify. Is that a problem?"), a: t("ينفع. شغلي الأساسي في الكود على Shopify، وبشغّل إعلانات لمتاجر على WooCommerce وEasyOrders كمان.", "No. Most of my code work is on Shopify, and I also run ads for stores on WooCommerce and EasyOrders.") },
    { q: t("بتضمن نتيجة معينة؟", "Do you guarantee a result?"), a: t("لأ. النتيجة بتعتمد على المنتج والسعر والمخزون كمان. اللي أقدر أوعدك بيه إنك تعرف كل جنيه راح فين.", "No. Results also depend on the product, price and stock. What I can promise is that you'll know where each pound went.") },
    { q: t("التكلفة كام؟", "How much does it cost?"), a: t("حسب حجم الشغل. ابعتلي لينك متجرك واللي محتاجه، وهتعرف السعر قبل ما نبدأ أي حاجة.", "It depends on the work. Send me your store link and what you need, and you'll know the price before anything starts.") },
  ],
};

export const CONTACT = {
  title: t("احكيلي عن متجرك", "Tell me about your store"),
  body: t("اختار اللي محتاجه، والرسالة هتتكتب لوحدها. إنت اللي بتبعتها من واتساب.", "Choose what you need and the message writes itself. You send it from WhatsApp."),
  needs: [
    t("تسعير وعروض وزوايا للمنتج", "Pricing, offers and angles"),
    t("أوردرات أكتر من الإعلانات", "More orders from ads"),
    t("متجر Shopify جديد", "A new Shopify store"),
    t("تحسين متجري الحالي", "Improve my current store"),
    t("تأكيد الأوردرات على واتساب", "WhatsApp order confirmation"),
  ],
  link: t("لينك المتجر (لو موجود)", "Store link (if you have one)"),
  preview: t("رسالتك", "Your message"),
  greeting: t("أهلًا أحمد،", "Hi Ahmed,"),
  need: t("محتاج:", "I need:"),
  store: t("المتجر:", "Store:"),
  fallback: t("عايز أكلمك عن متجري.", "I'd like to talk about my store."),
  submit: t("افتح واتساب", "Open WhatsApp"),
};
