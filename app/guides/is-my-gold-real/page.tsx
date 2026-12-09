// app/guides/is-my-gold-real/page.tsx  (Guide 4)
import { B, Ext, GuidePage, guideMetadata, H2, P, Table, Tip, UL } from "../guide-ui";

const SLUG = "is-my-gold-real";
export const metadata = guideMetadata(SLUG);

export default function Page() {
  return (
    <GuidePage slug={SLUG}>
      <P>
        There’s no single home test that proves gold is real. The quick tests are good for catching obvious
        fakes. To actually confirm the karat, you need an acid test or a dealer’s XRF scan. Use a few tests
        together, and get it professionally tested before you sell anything valuable.
      </P>

      <Table
        head={["Test", "What it tells you", "Risk to the piece", "Who does it"]}
        rows={[
          ["Look for a stamp", "Claimed karat, or a plating mark like GP or GF", "None", "You"],
          ["Magnet", "Rules out steel and nickel fakes; a pass proves nothing", "None", "You, with a strong magnet"],
          ["Ceramic streak", "Gold leaves a gold streak; many fakes leave black", "Small scratch", "You"],
          ["Density (water)", "Whether the metal is as heavy as gold should be", "None", "You, with a gram scale"],
          ["Acid test", "Roughly which karat the gold is", "Small scratch on a test stone", "You with a kit, or a buyer"],
          ["XRF scan", "Metal content within a fraction of a percent", "None", "Dealers and refiners"],
        ]}
      />

      <H2>Where each test falls short</H2>
      <UL>
        <li>
          <B>Magnet.</B> Gold isn’t magnetic, but neither is brass or tungsten. Passing just means keep
          testing (<Ext href="https://www.bullionstar.com/blogs/bullionstar/how-to-test-gold/">BullionStar</Ext>
          ).
        </li>
        <li>
          <B>Streak.</B> Hard to read on low-karat gold, and it scratches the piece (
          <Ext href="https://meltvalue.com/how-to-tell-if-gold-is-real">MeltValue</Ext>).
        </li>
        <li>
          <B>Density.</B> Weigh the piece normally, then weigh it hanging in a cup of water. Divide the first
          weight by the difference between the two. Pure gold comes out around 19.3, and karat gold is lower.
          Watch out for tungsten: it’s almost as dense as gold, so gold-plated tungsten can pass.
        </li>
        <li>
          <B>XRF.</B> It only reads the surface. Really thick plating over another metal can read as solid
          gold (<Ext href="https://ims.evidentscientific.com/en/insights/gold-testing-webinar">Evident</Ext>).
        </li>
      </UL>
      <P>Don’t bother with the bite, vinegar or lighter tests. They aren’t reliable and can damage the piece.</P>

      <Tip>Most local shops or jewelers will test for free, just ask.</Tip>
    </GuidePage>
  );
}
