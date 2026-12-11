// app/guides/karat-purity-chart/page.tsx  (Guide 2)
import { B, Ext, GuidePage, guideMetadata, H2, Int, P, Table, Tip, UL } from "../guide-ui";

const SLUG = "karat-purity-chart";
export const metadata = guideMetadata(SLUG);

export default function Page() {
  return (
    <GuidePage slug={SLUG}>
      <P>
        Karats are just parts out of 24. So 14K means 14 parts gold and 10 parts other metals. Whatever’s
        stamped on the piece is the purity you plug into the melt formula.
      </P>

      <Table
        head={["Karat", "Gold content", "Purity (decimal)", "Common stamps", "Where you see it"]}
        rows={[
          [<Int key="24k" href="/prices/24k-gold">24K</Int>, "99.9%", "0.999", "24K, 999", "Bullion bars and coins"],
          [<Int key="22k" href="/prices/22k-gold">22K</Int>, "91.7%", "0.917", "22K, 916", "Gold coins, South Asian jewelry"],
          [<Int key="18k" href="/prices/18k-gold">18K</Int>, "75.0%", "0.750", "18K, 750", "Fine and European jewelry"],
          [<Int key="14k" href="/prices/14k-gold">14K</Int>, "58.3%", "0.583", "14K, 585", "Most US jewelry"],
          [<Int key="10k" href="/prices/10k-gold">10K</Int>, "41.7%", "0.417", "10K, 417", "Class rings, budget jewelry"],
          ["9K", "37.5%", "0.375", "9K, 375", "UK and older European jewelry"],
        ]}
      />

      <H2>How accurate is the stamp?</H2>
      <P>
        Pretty accurate. In the US, a karat stamp can only be off by 3 parts per thousand, or up to 7 parts
        per thousand on pieces with solder (
        <Ext href="https://cms.mjsa.org/publications/compliance-guides/marking-stamping-regulations">MJSA</Ext>
        ). Since 2018, the FTC also lets sellers call something under 10K “gold,” as long as the karat is
        listed just as clearly (
        <Ext href="https://www.federalregister.gov/documents/2018/08/16/2018-17454/guides-for-the-jewelry-precious-metals-and-pewter-industries">
          Federal Register
        </Ext>
        ).
      </P>

      <H2>Stamps that mean there’s barely any gold</H2>
      <P>
        These mean a thin layer of gold over another metal. The melt value is close to zero, so don’t run
        them through the calculator like they’re solid gold.
      </P>
      <UL>
        <li>
          <B>GP, GEP, HGE</B>: gold plated, gold electroplated, heavy gold electroplate
        </li>
        <li>
          <B>RGP</B>: rolled gold plate
        </li>
        <li>
          <B>GF, or a fraction like 1/20 12K GF</B>: gold filled, meaning a bonded gold layer that makes up
          1/20 of the weight
        </li>
        <li>
          <B>Vermeil</B>: gold over sterling silver. The silver underneath is still worth something.
        </li>
      </UL>

      <Tip>Stamps are usually on the inside of a ring or earring. On a bracelet or necklace, check the clasp.</Tip>
    </GuidePage>
  );
}
