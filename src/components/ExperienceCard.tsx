export type ExperienceEntry = {
  role: string;
  duration: string;
};

export default function ExperienceCard({ role, duration }: ExperienceEntry) {
  return (
    <div className="grid gap-3 rounded px-4 py-2 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <p className="text-eyebrow pt-1">{duration}</p>
      <h3 className="font-bold text-zinc-900">{role}</h3>
    </div>
  );
}
