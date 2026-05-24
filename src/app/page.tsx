type FactionCard = {
  title: string;
  description: string;
};

const factionCards: FactionCard[] = [
  {
    title: "The Infernal Court",
    description:
      "A hierarchy of ash-crowned nobles, oath-bound tacticians, and displaced tyrants who still believe dominion is a birthright rather than a memory.",
  },
  {
    title: "The Sylvan Exiles",
    description:
      "Wardens, refugees, and scholars driven from older forests now carrying their lore across fractured borders in defense of what remains untouched.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-[1080px] px-5 py-8 sm:px-8 sm:py-10 lg:px-8">
      <article className="space-y-12">
        <header className="space-y-5 border-b border-accent-secondary pb-8 sm:pb-10">
          <h2 className="font-headings text-[2rem] tracking-[0.04em] sm:text-[2.25rem]">
            World Lore &amp; Cosmology
          </h2>
          <p className="max-w-[42rem] text-[0.96rem] leading-8 text-accent-secondary">
            A working archive for contested territories, unstable magic, and
            the factions attempting to survive the fracture between worlds.
          </p>
        </header>

        <section className="space-y-6">
          <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">
            Geography &amp; Domains
          </h3>
          <div className="space-y-5 text-[0.98rem] leading-8">
            <p className="max-w-[58rem]">
              The continent was not broken by war alone, but by old borders
              that failed to hold when the sky itself began to split. What was
              once a continuous imperial map now exists as a patchwork of
              fortified valleys, drowned roads, ash plains, and wooded enclaves
              whose loyalties shift with every failed harvest and every new
              rumor of a portal breach.
            </p>
            <p className="max-w-[58rem]">
              Every domain claims legitimacy through ancestry, conquest, or
              divine favor, yet none can maintain full control of its edges.
              Patrol lines blur into smuggler tracks, abandoned keeps become
              neutral meeting grounds, and border villages learn to swear
              allegiance twice before dusk. The world is organized less by clean
              sovereignty than by proximity to danger.
            </p>
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">
            Factions
          </h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {factionCards.map((faction) => (
              <article
                key={faction.title}
                className="rounded-sm border border-accent-secondary p-5 sm:p-6"
              >
                <h4 className="font-headings text-[1.4rem] tracking-[0.02em]">
                  {faction.title}
                </h4>
                <p className="mt-4 max-w-[28rem] text-[0.98rem] leading-8">
                  {faction.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">
            The Planar Barrier &amp; Magic
          </h3>
          <div className="space-y-5 text-[0.98rem] leading-8">
            <p className="max-w-[58rem]">
              Mana Stones are the most visible symptom of the thinning barrier:
              crystallized residue formed where one reality presses too long
              against another. They power healing, transport, artificing, and
              warfare, but every extraction deepens local instability and leaves
              the surrounding terrain vulnerable to strange weather, memory
              distortion, and sudden breaches.
            </p>
            <p className="max-w-[58rem]">
              Magic remains possible because the barrier has not yet collapsed
              completely. Casters borrow from pressure seams in the world and
              pay for that access with exhaustion, corruption, or debt to forces
              they rarely understand. The more valuable the stone, the more
              likely it is carrying a consequence no appraiser can measure at a
              glance.
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
