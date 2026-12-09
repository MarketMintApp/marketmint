// app/guides/platinum-melt-value/page.tsx  (Guide 6)
import { B, Ext, GuidePage, guideMetadata, H2, P, Table, Tip, UL } from "../guide-ui";

const SLUG = "platinum-melt-value";
export const metadata = guideMetadata(SLUG);

export default function Page() {
  return (
    <GuidePage slug={SLUG}>
      <P>
        Most platinum jewelry is 95% pure, so almost all of its weight counts toward melt value. Same formula
        as gold and silver: weight in troy ounces × purity × spot price.
      </P>

      <H2>Reading platinum stamps</H2>
      <P>
        US rules set what each stamp means (
        <Ext href="https://www.ftc.gov/business-guidance/resources/advertising-platinum-jewelry">FTC</Ext>):
      </P>

      <Table
        head={["Stamp", "Pure platinum", "Purity (decimal)"]}
        rows={[
          ["Platinum, PLAT, 950 Pt, PT950", "95% or more", "0.950"],
          ["900 Pt or 900 Plat", "90%", "0.900"],
          ["850 Pt or 850 Plat", "85%", "0.850"],
          ["600Pt 350Ir (and similar)", "The first number ÷ 1,000", "e.g. 0.600"],
        ]}
      />

      <P>
        Anything under 50% platinum can’t be called platinum at all (
        <Ext href="https://www.ftc.gov/node/60183">FTC</Ext>).
      </P>

      <H2>Worked example</H2>
      <P>
        Let’s say you have an 8-gram ring stamped PT950 and platinum is at $1,000 per troy ounce (just an
        example, not today’s price). 8 ÷ 31.1035 = 0.25721 oz, × 0.95 = 0.24435 oz of pure platinum, × $1,000 ={" "}
        <B>$244.35 melt value</B>.
      </P>

      <H2>Don’t mix these up</H2>
      <UL>
        <li>
          <B>White gold</B> looks like platinum, but it’s stamped with a karat like 14K or 18K. Value it as
          gold.
        </li>
        <li>
          <B>Palladium</B> is stamped Pd or PALL, often “950 Pd.” It’s a different metal with its own price.
        </li>
        <li>
          <B>Platinum plate</B> is just a thin coating, with almost no melt value.
        </li>
      </UL>
      <P>
        Platinum is denser than gold, so it feels heavier for its size. If a “platinum” ring feels light,
        take a closer look.
      </P>

      <Tip>
        Someone might pick platinum over gold for its natural white color, higher purity and density,
        hypoallergenic properties, and long-term durability.
      </Tip>
    </GuidePage>
  );
}
