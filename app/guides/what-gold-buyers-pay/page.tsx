// app/guides/what-gold-buyers-pay/page.tsx  (Guide 3)
import { Ext, GuidePage, guideMetadata, H2, OL, P, Table, Tip } from "../guide-ui";

const SLUG = "what-gold-buyers-pay";
export const metadata = guideMetadata(SLUG);

export default function Page() {
  return (
    <GuidePage slug={SLUG}>
      <P>
        Depending on who you sell to, you’ll get anywhere from about 30% to 95% of melt value for scrap
        gold. On a single chain, the difference between a pawn shop and a real gold buyer can be hundreds
        of dollars.
      </P>

      <Table
        head={["Buyer", "Typical offer (% of melt)", "Best for"]}
        rows={[
          ["Refiner", "About 95%, sometimes higher", "Large lots; some want $10,000 of pure metal per lot"],
          [
            "Gold buyer or bullion dealer",
            "About 75–90% on jewelry, higher on bullion coins",
            "Plain scrap jewelry and bullion",
          ],
          ["Jeweler", "About 75–85% on ordinary pieces", "Signed, antique or resellable pieces"],
          ["Pawn shop", "About 30–60%", "Fast cash or a short-term loan"],
        ]}
      />

      <P>
        These are rough ranges from published seller guides, not quotes. Every shop has its own formula, so
        ask (<Ext href="https://bulliontradingllc.com/blog/best-place-to-sell-gold/">Bullion Trading</Ext>,{" "}
        <Ext href="https://meltvalue.com/how-to-sell-gold">MeltValue</Ext>).
      </P>

      <H2>Why no one pays 100%</H2>
      <P>
        Buyers have to test, refine and resell the metal, and they need to make a profit. Refiners also
        charge assay and processing fees. On top of that, stones, steel clasps and solder lower the gold
        weight, and buyers deduct for them (
        <Ext href="https://learn.apmex.com/selling-guide/where-to-sell-scrap-gold/">APMEX</Ext>).
      </P>

      <H2>How to get a fair offer</H2>
      <OL>
        <li>Check today’s melt value on MarketMint before you go anywhere.</li>
        <li>Sort your pieces by karat stamp. Leave the plated stuff at home.</li>
        <li>Weigh each pile on a gram scale.</li>
        <li>Ask every buyer two things: what percent of melt is this, and what are you deducting?</li>
        <li>Have them test the gold in front of you and tell you the reading.</li>
        <li>Get at least three offers on the same day. Gold prices move daily.</li>
      </OL>
      <P>If an offer is under about half of melt value, walk away and try someone else.</P>

      <Tip>Always do your research before soliciting offers.</Tip>
    </GuidePage>
  );
}
