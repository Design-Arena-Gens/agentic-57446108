const characterTraits = [
  "Single consistent identity, 30-35 year old muscular Indian farmer.",
  "Sharp jawline, medium-long white beard, thick eyebrows, deep brown eyes.",
  "Extremely muscular with defined six-pack abs; traditional white dhoti and pagdi.",
  "Weathered hands from years of farming; resilient, determined expression."
];

const sceneBeats = [
  {
    label: "Setting",
    text: "Golden hour on a fertile riverside with shimmering blue-sky lighting."
  },
  {
    label: "Action",
    text: "He raises a woven fishing net, rotating to gauge the water's flow."
  },
  {
    label: "Mood",
    text: "Focused resolve mixed with the calm patience of a lifelong farmer."
  }
];

export function SceneDetails() {
  return (
    <section className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl md:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-white md:text-3xl">
          Character Continuity
        </h2>
        <ul className="space-y-3 text-slate-200">
          {characterTraits.map((trait) => (
            <li key={trait} className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-goldenSun" />
              <span className="leading-relaxed">{trait}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-6">
        <h3 className="text-xl font-medium text-white md:text-2xl">Scene Beat</h3>
        <ul className="space-y-4 text-slate-300">
          {sceneBeats.map((beat) => (
            <li key={beat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-goldenSun">{beat.label}</p>
              <p className="mt-2 leading-relaxed text-slate-100">{beat.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
