// app/guides/gold-melt-value/page.tsx  (Guide 1)
import { B, Formula, GuidePage, GuideRef, guideMetadata, H2, Int, OL, P, Tip, UL } from "../guide-ui";

const SLUG = "gold-melt-value";
export const metadata = guideMetadata(SLUG);

export default function Page() {
  return (
    <GuidePage slug={SLUG}>
      <P>
        Melt value is what the pure gold in your item is worth at today’s spot price. Think of it as the
        ceiling. It’s the most anyone would pay for scrap, not what you’ll actually walk away with.
      </P>

      <H2>The formula</H2>
      <Formula />
      <UL>
        <li>
          <B>Weight</B>: Gold is priced in troy ounces, and 1 troy ounce = 31.1035 grams. Don’t use a
          kitchen-scale ounce (28.35 grams). Mix them up and you’ll undervalue your gold by about 9%.
        </li>
        <li>
          <B>Purity</B>: How much of the item is actually pure gold. 14K is 58.3% gold, so you’d use 0.583.{" "}
          <GuideRef n={2} /> has the full karat chart.
        </li>
        <li>
          <B>Spot price</B>: The live market price for one troy ounce of pure gold. You can find it on the{" "}
          <Int href="/">MarketMint homepage</Int> and in the <Int href="/gold">gold calculator</Int>.
        </li>
      </UL>
      <P>Some jewelers weigh in pennyweight (dwt) instead. 1 dwt = 1.555 grams, and 20 dwt = one troy ounce.</P>

      <H2>Real example</H2>
      <P>
        Let’s say you have a 10-gram 14K chain and gold is at $4,000 per troy ounce (just an example, not
        today’s price).
      </P>
      <OL>
        <li>Grams to troy ounces: 10 ÷ 31.1035 = 0.32151 oz.</li>
        <li>Times purity: 0.32151 × 0.583 = 0.18744 oz of pure gold.</li>
        <li>
          Times spot: 0.18744 × $4,000 = <B>$749.76 melt value</B>.
        </li>
      </OL>
      <P>
        Or skip the math. The <Int href="/gold">MarketMint calculator</Int> does all three steps with the live
        price.
      </P>

      <H2>What melt value doesn’t cover</H2>
      <UL>
        <li>
          <B>Stones and non-gold parts.</B> Only weigh the gold. Otherwise expect the buyer to deduct for
          stones, clasps and springs.
        </li>
        <li>
          <B>Design and brand.</B> A signed or antique piece can be worth more as jewelry than as metal.
        </li>
        <li>
          <B>Collector value.</B> Rare coins can sell way above melt. For coins, melt is the floor, not the
          price.
        </li>
        <li>
          <B>The buyer’s cut.</B> No one pays 100% of melt. <GuideRef n={3} /> covers what to expect.
        </li>
      </UL>

      <Tip>
        You’ll usually see the purity stamped on the clasp. Always check what your jewelry is worth before
        you go to a pawn shop or dealer.
      </Tip>
    </GuidePage>
  );
}
