const speedSubtypes = [
  ["Attack Speed", "How fast an attack travels once launched"],
  ["Combat Speed", "How fast the character moves during active fighting"],
  ["Reaction Speed", "How fast the character responds to incoming events"],
  ["Travel Speed", "Ground movement — running, sprinting, marching"],
  ["Flight Speed", "Aerial movement, if applicable"],
] as const;

const statistics = [
  {
    title: "Strength",
    body: "Physical power. Governs melee damage output, maximum carry weight, and hit point threshold. Some armor and weapons carry minimum Strength requirements to equip.",
  },
  {
    title: "Speed",
    body: "How fast a character moves and acts. Divided into five sub-types:",
  },
  {
    title: "Durability",
    body: "The ability to absorb and endure wear, pressure, and damage without breaking down. Governs how much punishment a character can take before their performance degrades.",
  },
  {
    title: "Stamina",
    body: "Capacity for sustained and repeated physical action. High Stamina means a character maintains their effectiveness deep into a prolonged fight. Low Stamina means performance drops sharply after early exchanges.",
  },
  {
    title: "Mana",
    body: "The measure of a character's magical power and reserves. Different spells and abilities consume different amounts. Non-casters still have a Mana stat — it represents latent magical resistance and presence, relevant to rune resistance checks and magical defenses.",
  },
] as const;

export default function StatisticsPage() {
  return (
    <main className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="space-y-10 sm:space-y-12">
        <header className="space-y-4 border-b border-accent-secondary pb-6 sm:space-y-5 sm:pb-8">
          <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.64rem]">
            MECHANICS DOSSIER
          </p>
          <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.2rem]">
            Statistic System
          </h2>
        </header>

        <section className="space-y-4 sm:space-y-5">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              FOUNDATION
            </p>
            <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
              What Are Statistics?
            </h3>
          </div>
          <p className="max-w-[48rem] text-[0.83rem] leading-6 sm:text-[0.9rem] sm:leading-7">
            Every character — magical or otherwise — has five core statistics
            that measure their capabilities. Stats are not fixed. They grow
            through experience earned in combat and conflict.
          </p>
          <div className="rounded-sm border border-accent-secondary px-4 py-4 sm:px-5 sm:py-5">
            <p className="text-[0.83rem] leading-6 sm:text-[0.9rem] sm:leading-7">
              <span className="text-accent-primary">
                10 Experience Points = 1 Stat Point
              </span>
              , freely distributed across any statistic.
            </p>
            <p className="mt-2 text-[0.78rem] leading-6 text-accent-secondary sm:text-[0.84rem]">
              Experience is earned by defeating enemies or hostile characters.
            </p>
          </div>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:space-y-5 sm:pt-8">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              CORE VALUES
            </p>
            <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
              The Five Statistics
            </h3>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {statistics.map((entry) => (
              <section
                key={entry.title}
                className="space-y-3 rounded-sm border border-accent-secondary px-4 py-4 sm:px-5 sm:py-5"
              >
                <h4 className="font-headings text-[1.08rem] tracking-[0.01em] sm:text-[1.18rem]">
                  {entry.title}
                </h4>
                <p className="max-w-[48rem] text-[0.83rem] leading-6 sm:text-[0.9rem] sm:leading-7">
                  {entry.body}
                </p>
                {entry.title === "Speed" ? (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[32rem] border-collapse border border-accent-secondary">
                        <thead>
                          <tr>
                            <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">
                              Sub-type
                            </th>
                            <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">
                              Definition
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {speedSubtypes.map(([title, definition]) => (
                            <tr key={title}>
                              <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">
                                {title}
                              </td>
                              <td className="border border-accent-secondary px-4 py-3 align-top">
                                {definition}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[0.78rem] leading-6 text-accent-secondary sm:text-[0.84rem]">
                      Your stat value applies equally across all five sub-types
                      unless a specific ability modifies one.
                    </p>
                  </>
                ) : null}
              </section>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
