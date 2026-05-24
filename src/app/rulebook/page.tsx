const tocItems = [
  { href: "#general-conduct", label: "I. General Conduct" },
  { href: "#posting-expectations", label: "II. Posting Expectations" },
  { href: "#combat-mechanics", label: "III. Combat Mechanics" },
] as const;

export default function RulebookPage() {
  return (
    <main className="mx-auto max-w-[1160px] px-5 py-8 sm:px-8 sm:py-10 lg:px-8">
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
        <aside className="h-fit w-full space-y-4 lg:sticky lg:top-24 lg:w-[24%]">
          <h2 className="font-headings text-[2rem] tracking-[0.04em] sm:text-[2.25rem]">
            Server Rulebook
          </h2>
          <div className="rounded-sm border border-accent-secondary p-6">
            <p className="font-headings text-sm tracking-[0.12em] text-accent-secondary">
              TABLE OF CONTENTS
            </p>
            <ul className="mt-4 space-y-3">
              {tocItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-text-primary">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <article className="w-full space-y-10 lg:w-[76%]">
          <section
            id="general-conduct"
            className="space-y-4 border-b border-accent-secondary pb-8"
          >
            <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">
              I. General Conduct
            </h3>
            <p>
              Treat every out-of-character interaction as part of the shared
              infrastructure of the server. Courtesy is not ornamental here; it
              is what allows heavy themes, ambitious plotting, and long-form
              collaboration to remain sustainable.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Respect player boundaries and ask before escalating tone.</li>
              <li>Separate in-character hostility from out-of-character conduct.</li>
              <li>Do not weaponize lore knowledge against players.</li>
            </ul>
          </section>

          <section
            id="posting-expectations"
            className="space-y-4 border-b border-accent-secondary pb-8"
          >
            <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">
              II. Posting Expectations
            </h3>
            <p>
              Posts should advance scene logic, reveal character intent, or
              deepen the shared atmosphere. Length may vary, but clarity and
              responsiveness matter more than ornamental density.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Give scene partners enough material to answer meaningfully.</li>
              <li>Flag delays when a thread will be inactive for an extended period.</li>
              <li>Keep formatting readable and avoid overdesigned post templates.</li>
            </ul>
          </section>

          <section id="combat-mechanics" className="space-y-4">
            <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">
              III. Combat Mechanics
            </h3>
            <p>
              Combat is collaborative adjudication, not unilateral victory
              writing. Players should frame actions with enough specificity to
              create consequence while leaving room for response, counterplay,
              and moderation when necessary.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Do not auto-resolve another character&apos;s injuries or defeat.</li>
              <li>State unusual abilities, magical costs, and environmental risks clearly.</li>
              <li>Escalated conflict may be paused for staff review if disputed.</li>
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
