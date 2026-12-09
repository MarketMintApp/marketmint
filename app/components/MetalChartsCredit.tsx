// app/components/MetalChartsCredit.tsx
// Required attribution for the MetalCharts free plan. Show wherever prices appear.
export default function MetalChartsCredit({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[11px] text-slate-500 ${className}`}>
      <a
        href="https://metalcharts.org/?via=6bf23272ea"
        target="_blank"
        rel="noopener"
        className="underline underline-offset-2 hover:text-slate-300"
      >
        Metal prices by MetalCharts
      </a>
    </p>
  );
}
