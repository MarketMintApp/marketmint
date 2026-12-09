// app/guides/silver-melt-value/page.tsx  (Guide 5)
import { B, Ext, GuidePage, guideMetadata, H2, P, Table, Tip, UL } from "../guide-ui";

const SLUG = "silver-melt-value";
export const metadata = guideMetadata(SLUG);

export default function Page() {
  return (
    <GuidePage slug={SLUG}>
      <P>
        Silver works the same way as gold: weight in troy ounces × purity × spot price. The main difference
        is how it’s marked. Silver usually uses parts per thousand, so “925” means 92.5% silver.
      </P>

      <Table
        head={["Mark", "Silver content", "Purity (decimal)", "Where you see it"]}
        rows={[
          ["999 or Fine", "99.9%", "0.999", "Bullion bars and rounds"],
          ["958 or Britannia", "95.8%", "0.958", "UK silver"],
          ["925 or Sterling", "92.5%", "0.925", "Jewelry, flatware, tea sets"],
          ["900 or Coin", "90.0%", "0.900", "Old US coins and early American flatware"],
          ["800", "80.0%", "0.800", "European flatware and jewelry"],
        ]}
      />

      <H2>Worked example</H2>
      <P>
        Let’s say you have 100 grams of sterling forks and silver is at $50 per troy ounce (just an example,
        not today’s price). 100 ÷ 31.1035 = 3.21507 oz, × 0.925 = 2.97394 oz of pure silver, × $50 ={" "}
        <B>$148.70 melt value</B>.
      </P>

      <H2>Silver coins (“junk silver”)</H2>
      <P>
        US dimes, quarters and half dollars from 1964 and earlier are 90% silver. Dealers usually price them
        by face value. Every $1 of face value has about 0.715 troy ounces of silver, which accounts for wear (
        <Ext href="https://goldsilver.com/industry-news/article/what-is-junk-silver/">GoldSilver</Ext>).
      </P>

      <Table
        head={["Coin", "Years", "Silver", "Silver per coin (troy oz)"]}
        rows={[
          ["Dime", "1964 and earlier", "90%", "0.0723"],
          ["Quarter", "1964 and earlier", "90%", "0.1808"],
          ["Half dollar", "1964 and earlier", "90%", "0.3617"],
          ["Kennedy half dollar", "1965–1970", "40%", "0.1479"],
          ["“War” nickel", "1942–1945", "35%", "0.0563"],
        ]}
      />

      <P>
        Before you sell any coin for scrap, check the date. Some are worth way more to collectors than the
        silver inside.
      </P>

      <H2>Marks that mean little or no silver</H2>
      <UL>
        <li>
          <B>Silver plate, EP, EPNS, Sheffield plate</B>: a thin layer of silver over base metal.
        </li>
        <li>
          <B>Weighted sterling</B>: candlesticks and bowls filled with cement or resin. Only the thin outer
          shell is silver, so weighing the whole thing will throw you off.
        </li>
        <li>
          <B>German silver or nickel silver</B>: no silver at all, despite the name.
        </li>
      </UL>

      <Tip>If you have a collection of old coins, go see a coin dealer first.</Tip>
    </GuidePage>
  );
}
