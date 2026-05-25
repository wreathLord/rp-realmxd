const rules = [
  {
    label: "Rule 1 — No Godmoding (The Rule of Agency)",
    lead: "You control your character. You do not control anyone else's.",
    body: "Never dictate another character's actions, reactions, or injuries. Describe what your character attempts — not what succeeds. Whether an attack lands, a spell connects, or a hit is taken is always the other player's call. Violations of this rule break the most fundamental trust in collaborative fiction.",
  },
  {
    label: "Rule 2 — IC vs. OOC (The Rule of Separation)",
    lead: "Keep the narrative clean.",
    body: "All Out-Of-Character discussion, planning, and conversation belongs in the designated OOC channel or forum. If a quick OOC clarification is genuinely necessary inside a roleplay thread, wrap it in double brackets ((like this)) so it doesn't break immersion. The story and the people writing it are two separate things — treat them that way.",
  },
  {
    label: "Rule 3 — Communication (The Rule of Momentum)",
    lead: "Don't leave your partners without word.",
    body: "If you are in an active scene with another player and need to step away — even briefly — send a message in OOC. A \"stepping away\" or \"pausing here\" takes ten seconds and saves your partner from waiting indefinitely. Silence is not a neutral act when someone is waiting on you to continue a shared story.",
  },
] as const;

export default function RoleplayRulesPage() {
  return (
    <main className="mx-auto max-w-[980px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="space-y-10 sm:space-y-12">
        <header className="space-y-4 border-b border-accent-secondary pb-6 sm:space-y-5 sm:pb-8">
          <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.64rem]">
            PRACTICE GUIDE
          </p>
          <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.2rem]">
            Roleplay Rules
          </h2>
        </header>

        <div className="space-y-6 sm:space-y-7">
          {rules.map((rule) => (
            <section
              key={rule.label}
              className="space-y-3 rounded-sm border border-accent-secondary px-4 py-4 sm:px-5 sm:py-5"
            >
              <h3 className="font-headings text-[1.12rem] tracking-[0.01em] sm:text-[1.22rem]">
                {rule.label}
              </h3>
              <p className="text-[0.83rem] leading-6 text-accent-primary sm:text-[0.9rem] sm:leading-7">
                {rule.lead}
              </p>
              <p className="max-w-[48rem] text-[0.83rem] leading-6 sm:text-[0.9rem] sm:leading-7">
                {rule.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
