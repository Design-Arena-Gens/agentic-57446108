import { CharacterCanvas } from "@/components/CharacterCanvas";
import { SceneDetails } from "@/components/SceneDetails";
import { SunlitBackdrop } from "@/components/SunlitBackdrop";

export default function Page() {
  return (
    <main className="relative overflow-hidden">
      <SunlitBackdrop />
      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-12 px-6 py-16">
        <CharacterCanvas
          title="Decides to Fish"
          subtitle="Determined stance beneath the blue sky, gripping the fishing net."
          description="Our master farmer rises from the riverside soil, muscles illuminated by the sun. His dhoti and pagdi carry the textures of tradition as he commits to a new harvest from the water."
        />
        <SceneDetails />
      </div>
    </main>
  );
}
