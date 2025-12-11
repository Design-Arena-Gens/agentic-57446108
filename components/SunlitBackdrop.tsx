export function SunlitBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-skySun via-transparent to-slate-950" />
      <div className="absolute left-[-30%] top-[-20%] h-[480px] w-[480px] rotate-12 rounded-full bg-goldenSun/20 blur-[120px]" />
      <div className="absolute right-[-20%] top-[10%] h-[520px] w-[520px] -rotate-6 rounded-full bg-white/10 blur-[160px]" />
      <div className="absolute bottom-[-25%] left-1/2 h-[520px] w-[540px] -translate-x-1/2 rounded-full bg-wheatGlow/20 blur-[140px]" />
      <div className="absolute right-[10%] top-[40%] h-40 w-40 rounded-full border border-white/20 bg-white/10 blur-3xl" />
    </div>
  );
}
