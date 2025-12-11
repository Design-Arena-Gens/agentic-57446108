type CharacterCanvasProps = {
  title: string;
  subtitle: string;
  description: string;
};

export function CharacterCanvas({ title, subtitle, description }: CharacterCanvasProps) {
  return (
    <section className="relative flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8 shadow-aurora md:flex-row md:items-stretch md:p-12">
      <div className="flex-1 space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-goldenSun">Scene 2</p>
        <h1 className="text-3xl font-bold text-white md:text-5xl">{title}</h1>
        <p className="text-lg font-semibold text-slate-300">{subtitle}</p>
        <p className="text-base leading-relaxed text-slate-400">{description}</p>
      </div>
      <div className="relative mt-8 flex w-full flex-1 items-center justify-center md:mt-0">
        <div className="absolute inset-0 -translate-x-3 translate-y-6 rounded-full bg-goldenSun/10 blur-3xl" />
        <div className="relative h-[340px] w-[240px] rounded-[4rem] bg-gradient-to-b from-wheatGlow via-skinWheat to-slate-800 shadow-2xl md:h-[420px] md:w-[280px]">
          <div className="absolute inset-x-6 top-10 h-10 rounded-full bg-white/15 blur-xl" />
          <div className="absolute inset-x-10 top-20 h-12 rounded-full bg-white/10 blur-xl" />
          <figure className="absolute inset-4 flex flex-col justify-end rounded-[3rem] border border-white/10 bg-gradient-to-b from-skySun via-transparent to-slate-950 p-6">
            <div className="relative mx-auto h-56 w-40 md:h-64 md:w-48">
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-radial from-goldenSun/60 via-transparent to-transparent blur-3xl" />
              <div className="absolute inset-0 flex flex-col items-center">
                <div className="h-24 w-24 rounded-full bg-gradient-to-b from-dhotiWhite via-white/90 to-dhotiWhite shadow-inner">
                  <div className="relative flex h-full w-full items-center justify-center">
                    <div className="absolute bottom-5 h-12 w-12 rounded-full bg-skinWheat" />
                    <div className="absolute bottom-2 h-5 w-16 rounded-full bg-skinWheat/80 blur-md" />
                    <div className="absolute top-5 h-6 w-20 rounded-full bg-white/70" />
                  </div>
                </div>
                <div className="mt-3 h-36 w-28 rounded-full bg-gradient-to-b from-skinWheat via-skinWheat/95 to-slate-900 shadow-[0_20px_45px_rgba(0,0,0,0.45)]">
                  <div className="absolute left-1/2 top-[38%] h-8 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-md" />
                  <div className="absolute left-1/2 top-[45%] h-4 w-16 -translate-x-1/2 rounded-full bg-white/10 blur-md" />
                  <div className="absolute left-1/2 top-[64%] h-5 w-10 -translate-x-1/2 rounded-full bg-white/15 blur-sm" />
                  <div className="absolute left-1/2 top-[70%] h-10 w-10 -translate-x-1/2 rounded-full bg-white/20 blur-md" />
                </div>
                <div className="mt-4 h-12 w-32 rounded-full border border-white/10 bg-gradient-to-r from-dhotiWhite/80 to-white shadow-lg">
                  <div className="absolute left-0 top-1/2 h-4 w-full -translate-y-1/2 bg-white/20 blur-md" />
                </div>
              </div>
            </div>
            <figcaption className="mt-6 text-center text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
              Master Farmer
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
