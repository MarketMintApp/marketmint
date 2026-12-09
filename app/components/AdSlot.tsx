"use client";

export type AdPlacement = "prices_mid" | "gold_calc_mid";

/**
 * Map our internal placement names -> AdSense ad unit IDs
 * (the numeric ID you copied from AdSense for that unit).
 * gold_calc_mid has no unit yet.
 */
export const AD_SLOTS: Partial<Record<AdPlacement, string>> = {
  prices_mid: "4718619332",
};

type AdSlotProps = {
  placement: AdPlacement;
  className?: string;
};

/**
 * Reserved ad placement. Renders NOTHING for now.
 *
 * It used to render a gray "Advertisement" box when NEXT_PUBLIC_ADS_ENABLED
 * was true, which looked broken to visitors and ad reviewers. When real
 * AdSense units are wired up, render an <ins className="adsbygoogle"> here
 * using AD_SLOTS[placement] (the AdSense script is already loaded in the
 * root layout) and keep returning null when there is no unit ID.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function AdSlot(_props: AdSlotProps) {
  return null;
}
