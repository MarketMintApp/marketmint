// app/guides/faq/page.tsx  (Guide 7)
import type { ReactNode } from "react";
import { Ext, GuidePage, GuideRef, guideMetadata, Int, P } from "../guide-ui";

const SLUG = "faq";
export const metadata = guideMetadata(SLUG);

function QA({ q, children }: { q: string; children: ReactNode }) {
  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold text-white">{q}</h2>
      <p className="mt-2">{children}</p>
    </div>
  );
}

export default function Page() {
  return (
    <GuidePage slug={SLUG}>
      <P>Quick answers to the questions people ask most about melt value and selling.</P>

      <QA q="What’s worth more, gold or silver?">
        Gold, by far. An ounce of gold is worth many times an ounce of silver. You can see both live on the{" "}
        <Int href="/prices">Prices page</Int>.
      </QA>

      <QA q="How often do MarketMint’s prices update?">
        About every six hours, from MetalCharts. Spot prices move all day, so a buyer may be quoting off a
        slightly newer price.
      </QA>

      <QA q="Is the calculator’s number an offer?">
        No. It’s the melt value, which is the most scrap metal is worth. Real offers will be lower. See{" "}
        <GuideRef n={3} />.
      </QA>

      <QA q="Why does a dealer charge more than spot for a coin but pay less than spot for mine?">
        Dealers sell above spot and buy below it. The spread covers their costs and profit. It works the
        same way as a currency exchange booth at the airport.
      </QA>

      <QA q="What scale should I use?">
        A digital scale that reads grams to 0.01 g. Kitchen scales round too much for small jewelry.
      </QA>

      <QA q="Why does my 14K ring say 585?">
        That’s the European way of writing 14K: 585 parts gold per thousand. Same idea for 750 (18K) and 375
        (9K).
      </QA>

      <QA q="Should I include the stones when I weigh?">
        No. Melt value only counts the metal. Buyers will either pull the stones or deduct for them, and most
        diamonds and gems need their own appraisal.
      </QA>

      <QA q="Is gold-filled or gold-plated jewelry worth anything?">
        Not much as metal. Gold-filled has a small amount of gold, and plated has almost none. See{" "}
        <GuideRef n={2} />.
      </QA>

      <QA q="Are old coins only worth their melt value?">
        Not always. Melt is the floor. Rare dates and good condition can make a coin worth a lot more to
        collectors, so check before you sell.
      </QA>

      <QA q="Do I owe tax when I sell?">
        Possibly. The IRS taxes gains on collectibles like coins at up to 28% (
        <Ext href="https://www.irs.gov/taxtopics/tc409">IRS</Ext>), and gold and silver bullion gains are
        generally taxed the same way (
        <Ext href="https://bulliontradingllc.com/blog/best-place-to-sell-gold/">Bullion Trading</Ext>). Keep
        your receipts and talk to a tax professional.
      </QA>
    </GuidePage>
  );
}
