const elfEntries = [
  {
    title: "High Elves",
    body: "Highly intelligent and magically inclined. Heavily tied to scholarly arcane pursuits. Subtypes include the bronze-skinned Sun Elves and the pale-skinned Moon Elves, both known for their centuries-long pursuit of magical mastery and institutional knowledge.",
  },
  {
    title: "Wood Elves (Sylvan Elves)",
    body: "Reclusive and nature-attuned, with coppery or tan complexions. Masters of stealth, archery, and deep-forest survival. Less interested in arcane theory than lived instinct. They do not build empires — they outlast them.",
  },
  {
    title: "Dark Elves (Drow)",
    body: "Subterranean elves native to underground realms. Recognizable by obsidian skin and white hair. Associated with poison craft, shadow magic, and the worship of dark deities. Surface-world perception of them is rarely charitable — and rarely entirely wrong.",
  },
] as const;

export default function RacesPage() {
  return (
    <main className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="space-y-10 sm:space-y-12">
        <header className="space-y-4 border-b border-accent-secondary pb-6 sm:space-y-5 sm:pb-8">
          <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.64rem]">
            PLAYABLE PEOPLES
          </p>
          <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.2rem]">
            Playable Races — Elves
          </h2>
          <blockquote className="border-l-4 border-accent-secondary pl-4 italic text-[0.8rem] leading-6 text-accent-secondary sm:pl-5 sm:text-[0.88rem] sm:leading-7">
            This section is a working reference. Additional races to be added.
          </blockquote>
        </header>

        <section className="space-y-4 sm:space-y-5">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              ELVEN INDEX
            </p>
            <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
              Current Reference
            </h3>
          </div>
          <div className="space-y-4 sm:space-y-5">
            {elfEntries.map((entry) => (
              <section
                key={entry.title}
                className="space-y-2 rounded-sm border border-accent-secondary px-4 py-4 sm:px-5 sm:py-5"
              >
                <h4 className="font-headings text-[1.08rem] tracking-[0.01em] sm:text-[1.18rem]">
                  {entry.title}
                </h4>
                <p className="max-w-[48rem] text-[0.83rem] leading-6 sm:text-[0.9rem] sm:leading-7">
                  {entry.body}
                </p>
              </section>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
