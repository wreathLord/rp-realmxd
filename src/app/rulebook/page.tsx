import Link from "next/link";

const tocItems = [
  { href: "#general-rules", label: "I. General Rules" },
  { href: "#posting-expectations", label: "II. Posting Expectations" },
  { href: "#combat-conduct", label: "III. Combat Conduct" },
  { href: "#admin-authority", label: "IV. Admin Authority" },
] as const;

const rulebookEntries = [
  {
    href: "/rulebook/founding",
    note: "Charter",
    title: "Nation & Guild Founding",
    description:
      "Territory integrity, founding requirements, and the minimum conditions for official recognition.",
  },
  {
    href: "/rulebook/banned-magic",
    note: "Restriction index",
    title: "Banned Magic List",
    description:
      "Tiered list of restricted powers organized by competitive impact, narrative imbalance, and transcendancy.",
  },
  {
    href: "/rulebook/roleplay-rules",
    note: "Practice guide",
    title: "Roleplay Rules",
    description:
      "Agency, IC vs. OOC separation, and communication rules for maintaining collaborative scene momentum.",
  },
] as const;

function RulebookEntryCard({
  href,
  note,
  title,
  description,
}: {
  href: string;
  note: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-sm border border-accent-secondary px-4 py-4 sm:px-5 sm:py-5"
    >
      <p className="font-headings text-[0.58rem] tracking-[0.2em] text-accent-secondary sm:text-[0.62rem]">
        {note}
      </p>
      <h4 className="mt-2 font-headings text-[1.08rem] tracking-[0.01em] sm:text-[1.18rem]">
        {title}
      </h4>
      <p className="mt-3 text-[0.8rem] leading-6 sm:text-[0.86rem] sm:leading-7">
        {description}
      </p>
      <p className="mt-4 font-headings text-[0.58rem] tracking-[0.18em] text-accent-primary sm:text-[0.62rem]">
        OPEN ENTRY -&gt;
      </p>
    </Link>
  );
}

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
            id="general-rules"
            className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8"
          >
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              FOUNDATION
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.6rem]">
              I. General Rules
            </h3>
            <div className="space-y-5">
              <div className="space-y-2 border-l border-accent-secondary pl-4">
                <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                  <span className="text-accent-primary">1. Treat everyone with respect.</span>{" "}
                  Members and admins alike. Harassment, discrimination, bullying,
                  and personal attacks of any kind will not be tolerated.
                </p>
                <p className="text-[0.78rem] leading-6 text-accent-secondary sm:text-[0.84rem]">
                  Consequence: Permanent ban.
                </p>
              </div>
              <div className="space-y-2 border-l border-accent-secondary pl-4">
                <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                  <span className="text-accent-primary">2. Keep it civil.</span>{" "}
                  Heated arguments and unnecessary drama disrupt the community.
                  Disagree respectfully or step away.
                </p>
                <p className="text-[0.78rem] leading-6 text-accent-secondary sm:text-[0.84rem]">
                  Consequence: Account restriction.
                </p>
              </div>
              <div className="space-y-2 border-l border-accent-secondary pl-4">
                <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                  <span className="text-accent-primary">3. No spam or flooding.</span>{" "}
                  Post relevant content only. Repeated low-effort posts, chain
                  messages, and off-topic dumps will be removed without warning.
                </p>
              </div>
              <div className="space-y-2 border-l border-accent-secondary pl-4">
                <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                  <span className="text-accent-primary">4. Mind your language.</span>{" "}
                  Keep posts and comments appropriate for the space. This is a
                  shared community - conduct yourself accordingly.
                </p>
              </div>
              <div className="space-y-2 border-l border-accent-secondary pl-4">
                <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                  <span className="text-accent-primary">
                    5. No misinformation or harmful content.
                  </span>{" "}
                  Fake news, deliberate misinformation, and content designed to
                  harm or mislead others are strictly prohibited.
                </p>
              </div>
            </div>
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
                Flag delays when a thread will be inactive for an extended
                period.
              </li>
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Keep formatting readable and avoid overdesigned post templates.
              </li>
            </ul>
          </section>

          <section
            id="combat-conduct"
            className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8"
          >
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              RESOLUTION
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.6rem]">
              III. Combat Conduct
            </h3>
            <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
              Combat is collaborative adjudication, not unilateral victory
              writing. Players should frame actions with enough specificity to
              create consequence while leaving room for response, counterplay,
              and moderation when necessary.
            </p>
            <ul className="space-y-3">
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Do not auto-resolve another character&apos;s injuries or
                defeat.
              </li>
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                State unusual abilities, magical costs, and environmental risks
                clearly.
              </li>
              <li className="border-l border-accent-secondary pl-4 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                Escalated conflict may be paused for staff review if disputed.
              </li>
            </ul>
            <p className="text-[0.78rem] leading-6 text-accent-secondary sm:text-[0.84rem]">
              For numerical battle resolution, see Arcflow Combat System in the
              WORLD archive.
            </p>
          </section>

          <section
            id="admin-authority"
            className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8"
          >
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              ENFORCEMENT
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.6rem]">
              IV. Admin Authority
            </h3>
            <div className="space-y-2 border-l border-accent-secondary pl-4">
              <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                <span className="text-accent-primary">
                  6. Admin authority is final.
                </span>{" "}
                Admins reserve the right to remove posts, restrict accounts, or
                remove members who violate these rules - at their discretion,
                without requiring prior warning.
              </p>
            </div>
            <blockquote className="border-l-4 border-accent-secondary pl-4 italic text-[0.8rem] leading-6 text-accent-secondary sm:pl-5 sm:text-[0.88rem] sm:leading-7">
              These rules exist to keep this space worth being in. Violations
              are not negotiated.
            </blockquote>
          </section>

          <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              POLICY INDEX
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.6rem]">
              Additional Rulebook Entries
            </h3>
            <p className="max-w-[44rem] text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
              The rulebook should remain a readable conduct index. Detailed
              governance and restriction material lives in dedicated entries so
              policy stays navigable on both desktop and mobile.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-2">
              {rulebookEntries.map((entry) => (
                <RulebookEntryCard key={entry.href} {...entry} />
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
