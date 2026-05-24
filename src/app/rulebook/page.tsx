const tocItems = [
  { href: "#general-conduct", label: "I. General Conduct" },
  { href: "#posting-expectations", label: "II. Posting Expectations" },
  { href: "#combat-mechanics", label: "III. Combat Mechanics" },
] as const;

export default function RulebookPage() {
  return (
    <main className="mx-auto max-w-[1160px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
        <aside className="w-full space-y-4 lg:sticky lg:top-24 lg:w-[24%]">
          <div className="space-y-3 border-b border-accent-secondary pb-5 lg:border-b-0 lg:pb-0">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.64rem]">
              CONDUCT INDEX
            </p>
            <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.1rem]">
              Server Rulebook
            </h2>
          </div>
          <div className="rounded-sm border border-accent-secondary px-4 py-4 sm:px-5 sm:py-5">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              TABLE OF CONTENTS
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {tocItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block border-l border-accent-secondary pl-3 text-[0.8rem] leading-6 text-text-primary sm:text-[0.85rem]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <article className="w-full space-y-8 sm:space-y-10 lg:w-[76%]">
          <section
            id="general-conduct"
            className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8"
          >
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              FOUNDATION
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.6rem]">
              I. General Conduct
            </h3>
            <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
              Treat every out-of-character interaction as part of the shared
              infrastructure of the server. Courtesy is not ornamental here; it
              is what allows heavy themes, ambitious plotting, and long-form
              collaboration to remain sustainable.
            </p>
            <ul className="space-y-3">
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Respect player boundaries and ask before escalating tone.
              </li>
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Separate in-character hostility from out-of-character conduct.
              </li>
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Do not weaponize lore knowledge against players.
              </li>
            </ul>
          </section>

          <section
            id="posting-expectations"
            className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8"
          >
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              PRACTICE
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.6rem]">
              II. Posting Expectations
            </h3>
            <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
              Posts should advance scene logic, reveal character intent, or
              deepen the shared atmosphere. Length may vary, but clarity and
              responsiveness matter more than ornamental density.
            </p>
            <ul className="space-y-3">
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Give scene partners enough material to answer meaningfully.
              </li>
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Flag delays when a thread will be inactive for an extended period.
              </li>
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Keep formatting readable and avoid overdesigned post templates.
              </li>
            </ul>
          </section>

          <section
            id="combat-mechanics"
            className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8"
          >
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              RESOLUTION
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.6rem]">
              III. Combat Mechanics
            </h3>
            <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
              Combat is collaborative adjudication, not unilateral victory
              writing. Players should frame actions with enough specificity to
              create consequence while leaving room for response, counterplay,
              and moderation when necessary.
            </p>
            <ul className="space-y-3">
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Do not auto-resolve another character&apos;s injuries or defeat.
              </li>
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                State unusual abilities, magical costs, and environmental risks clearly.
              </li>
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Escalated conflict may be paused for staff review if disputed.
              </li>
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
