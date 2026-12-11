// app/prices/karat-pages.ts
// Content for the per-karat price pages (/prices/<slug>). Edit wording here:
// the page template (app/prices/[slug]/page.tsx), the sitemap and the
// "Other purities" links all read from this one list.
//
// Prices are computed on the page as spot × purity, so nothing here changes
// with the market. Keep copy factual: reuse what the guides already say.

export type KaratMetal = "gold" | "silver" | "platinum";

export type KaratFaq = { q: string; a: string };

export type KaratPage = {
  slug: string;
  metal: KaratMetal;
  /** Short name, used in sentences and the "Other purities" links. */
  label: string;
  /** Fraction of pure metal (0–1). Price = spot per troy oz × purity. */
  purity: number;
  /** Stamps you'll find on the piece. */
  stamps: string;
  /** Page H1. */
  h1: string;
  /** Full <title> (used as-is, no " — MarketMint" suffix added). */
  title: string;
  metaDescription: string;
  /** 2–3 short sentences, unique to this purity. */
  intro: string;
  /** 2–3 questions unique to this purity (plain HTML, no FAQ structured data). */
  faq: KaratFaq[];
};

export const KARAT_PAGES: KaratPage[] = [
  {
    slug: "10k-gold",
    metal: "gold",
    label: "10K gold",
    purity: 10 / 24,
    stamps: "10K, 417",
    h1: "10K Gold Price Per Gram Today",
    title: "10K Gold Price Per Gram Today | MarketMint",
    metaDescription:
      "10K gold price per gram today, from the live spot price. 10K is 41.7% gold (stamped 10K or 417). See melt value by weight and what buyers typically pay.",
    intro:
      "10K gold is 41.7% gold, or 10 parts out of 24. You’ll see it on class rings and budget jewelry. It has more alloy than 14K or 18K, so it’s harder and holds up to daily wear, but its color is paler.",
    faq: [
      {
        q: "Is 10K real gold?",
        a: "Yes. 10K is solid gold mixed with other metals, not plated or filled. Its melt value is its weight times 41.7% purity.",
      },
      {
        q: "What does a 417 stamp mean?",
        a: "417 is the European way of writing 10K: 417 parts gold per thousand. In the US, a karat stamp can only be off by 3 parts per thousand, or up to 7 on pieces with solder.",
      },
      {
        q: "How do I value a 10K class ring?",
        a: "Weigh it on a gram scale and find the closest weight in the table above. Class rings often have a stone, and buyers deduct for it, so only the gold weight counts.",
      },
    ],
  },
  {
    slug: "14k-gold",
    metal: "gold",
    label: "14K gold",
    purity: 14 / 24,
    stamps: "14K, 585",
    h1: "14K Gold Price Per Gram Today",
    title: "14K Gold Price Per Gram Today | MarketMint",
    metaDescription:
      "14K gold price per gram today, from the live spot price. 14K is 58.3% gold (stamped 14K or 585). See per-gram, per-dwt and per-ounce prices plus typical buyer offers.",
    intro:
      "14K gold is 58.3% gold, or 14 parts out of 24. It’s the karat you’ll see on most US jewelry, from chains to rings to earrings. It keeps a warm gold color while having enough alloy to stand up to everyday wear.",
    faq: [
      {
        q: "Why does my 14K ring say 585?",
        a: "That’s the European way of writing 14K: 585 parts gold per thousand, or 58.5%. It’s a hair above 14/24 (58.3%), which is what this page uses, so the difference in melt value is tiny.",
      },
      {
        q: "How much is a 14K gold chain worth?",
        a: "Weigh it in grams and multiply by the 14K price per gram above. That’s the melt value. A gold buyer will typically offer about 75–90% of it.",
      },
      {
        q: "Is 14K white gold worth the same as yellow?",
        a: "For melt value, yes. White gold is stamped with a karat like 14K, so value it as gold. Only the other metals in the mix are different.",
      },
    ],
  },
  {
    slug: "18k-gold",
    metal: "gold",
    label: "18K gold",
    purity: 18 / 24,
    stamps: "18K, 750",
    h1: "18K Gold Price Per Gram Today",
    title: "18K Gold Price Per Gram Today | MarketMint",
    metaDescription:
      "18K gold price per gram today, from the live spot price. 18K is 75% gold (stamped 18K or 750). See melt value for common weights and what buyers typically pay.",
    intro:
      "18K gold is 75% gold, or 18 parts out of 24. You’ll see it in fine and European jewelry. It has a richer yellow color than 14K, but it’s softer and scratches more easily.",
    faq: [
      {
        q: "What does 750 mean on gold?",
        a: "750 is the European way of writing 18K: 750 parts gold per thousand, the same as 18/24.",
      },
      {
        q: "Is 18K worth more than 14K?",
        a: "Per gram, yes. 18K is 75% gold and 14K is 58.3%, so the same weight of 18K has about 29% more melt value.",
      },
      {
        q: "Should I sell an 18K piece for scrap?",
        a: "Check first. A signed or antique piece can be worth more as jewelry than as metal, so show it to a jeweler before you sell it for melt.",
      },
    ],
  },
  {
    slug: "22k-gold",
    metal: "gold",
    label: "22K gold",
    purity: 22 / 24,
    stamps: "22K, 916",
    h1: "22K Gold Price Per Gram Today",
    title: "22K Gold Price Per Gram Today | MarketMint",
    metaDescription:
      "22K gold price per gram today, from the live spot price. 22K is 91.7% gold (stamped 22K or 916). See melt value by weight and typical buyer offers.",
    intro:
      "22K gold is 91.7% gold, or 22 parts out of 24. You’ll see it in gold coins and South Asian jewelry. It has a deep yellow color and is soft, so it dents and scratches more easily than lower karats.",
    faq: [
      {
        q: "What does 916 mean on gold?",
        a: "916 is the stamp for 22K gold. It means 916 parts gold per thousand, which is 22/24 rounded down.",
      },
      {
        q: "Are 22K gold coins only worth melt value?",
        a: "Not always. For coins, melt is the floor, not the price. Rare dates and good condition can make a coin worth a lot more to collectors, so check before you sell.",
      },
      {
        q: "How do I check that 22K jewelry is real?",
        a: "Look for a 22K or 916 stamp first. To actually confirm the karat, you need an acid test or a dealer’s XRF scan. Most local shops or jewelers will test for free.",
      },
    ],
  },
  {
    slug: "24k-gold",
    metal: "gold",
    label: "24K gold",
    purity: 0.999,
    stamps: "24K, 999",
    h1: "24K Gold Price Per Gram Today",
    title: "24K Gold Price Per Gram Today | MarketMint",
    metaDescription:
      "24K gold price per gram today, from the live spot price. 24K is 99.9% pure gold (stamped 24K or 999). See melt value by weight and typical buyer offers.",
    intro:
      "24K is pure gold, 99.9% fine. You’ll mostly see it as bullion bars and coins, not jewelry. Pure gold is very soft and has the deepest yellow color of any karat.",
    faq: [
      {
        q: "What does 999 mean on gold?",
        a: "999 means 999 parts gold per thousand, or 99.9% gold. That’s what 24K means in practice, so almost all of the weight counts toward melt value.",
      },
      {
        q: "Why is the 24K price per ounce a little under spot?",
        a: "Spot is the price of one troy ounce of pure gold. This page uses 99.9% purity for 24K, so its per-ounce price is 0.1% below spot.",
      },
      {
        q: "Do buyers pay more for 24K bullion than for jewelry?",
        a: "Usually, yes. Gold buyers and bullion dealers typically pay a higher percent of melt on bullion coins than on jewelry. The 75–90% range in the table above is for scrap jewelry.",
      },
    ],
  },
  {
    slug: "sterling-silver",
    metal: "silver",
    label: "Sterling silver",
    purity: 0.925,
    stamps: "925, Sterling",
    h1: "Sterling Silver Price Per Gram Today",
    title: "Sterling Silver Price Per Gram Today | MarketMint",
    metaDescription:
      "Sterling silver price per gram today, from the live spot price. Sterling is 92.5% silver (stamped 925 or Sterling). See melt value by weight and typical buyer offers.",
    intro:
      "Sterling silver is 92.5% silver and 7.5% other metals, usually copper. You’ll see it in jewelry, flatware and tea sets. The added metal makes it harder than fine silver, but it tarnishes over time.",
    faq: [
      {
        q: "What does 925 mean on silver?",
        a: "925 means 92.5% silver. It’s the standard mark for sterling, and some pieces say “Sterling” instead.",
      },
      {
        q: "Is silver plate worth the same as sterling?",
        a: "No. Silver plate, EP, EPNS and Sheffield plate mean a thin layer of silver over base metal, with little melt value. German silver and nickel silver contain no silver at all.",
      },
      {
        q: "How do I value weighted sterling?",
        a: "Candlesticks and bowls marked “weighted” are filled with cement or resin. Only the thin outer shell is silver, so weighing the whole piece will overstate its silver.",
      },
    ],
  },
  {
    slug: "platinum-950",
    metal: "platinum",
    label: "Platinum 950",
    purity: 0.95,
    stamps: "PT950, 950 Pt, PLAT",
    h1: "Platinum 950 Price Per Gram Today",
    title: "Platinum 950 Price Per Gram Today | MarketMint",
    metaDescription:
      "Platinum 950 price per gram today, from the live spot price. PT950 is 95% platinum, the grade most platinum jewelry uses. See melt value by weight and typical buyer offers.",
    intro:
      "Platinum 950 is 95% platinum. Most platinum jewelry is made from it, so almost all of a ring’s weight counts toward melt value. It has a natural white color and is denser than gold, so it feels heavier for its size.",
    faq: [
      {
        q: "Which stamps mean platinum 950?",
        a: "Look for Platinum, PLAT, 950 Pt or PT950. Under US rules, these mean 95% or more platinum. Stamps like 900 Pt or 850 Pt mean 90% or 85%.",
      },
      {
        q: "Is my ring platinum or white gold?",
        a: "White gold looks similar but is stamped with a karat like 14K or 18K, so value it as gold. If a “platinum” ring feels light for its size, take a closer look.",
      },
      {
        q: "Does 950 Pd mean platinum?",
        a: "No. Pd or PALL means palladium, a different metal with its own price. These platinum prices don’t apply to it.",
      },
    ],
  },
];

export function karatPageBySlug(slug: string): KaratPage | undefined {
  return KARAT_PAGES.find((p) => p.slug === slug);
}

export const karatPagePath = (p: Pick<KaratPage, "slug">) => `/prices/${p.slug}`;
