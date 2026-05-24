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
    <main className="mx-auto max-w-5xl p-8">
      <article className="space-y-10">
        <header className="space-y-4 border-b border-accent-secondary pb-8">
          <h2 className="font-headings text-2xl tracking-[0.08em] md:text-3xl">
            World Lore &amp; Cosmology
          </h2>
          <p className="max-w-3xl text-accent-secondary">
            A working archive for contested territories, unstable magic, and
            the factions attempting to survive the fracture between worlds.
          </p>
        </header>

        <section className="space-y-6">
          <h3 className="font-headings text-xl tracking-[0.08em]">
            Geography &amp; Domains
          </h3>
          <div className="space-y-4">
            <p>
              The continent was not broken by war alone, but by old borders
              that failed to hold when the sky itself began to split. What was
              once a continuous imperial map now exists as a patchwork of
              fortified valleys, drowned roads, ash plains, and wooded enclaves
              whose loyalties shift with every failed harvest and every new
              rumor of a portal breach.
            </p>
            <p>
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
          <h3 className="font-headings text-xl tracking-[0.08em]">Factions</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {factionCards.map((faction) => (
              <article
                key={faction.title}
                className="rounded-sm border border-accent-secondary p-6"
              >
                <h4 className="font-headings text-lg tracking-[0.06em]">
                  {faction.title}
                </h4>
                <p className="mt-4">{faction.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="font-headings text-xl tracking-[0.08em]">
            The Planar Barrier &amp; Magic
          </h3>
          <div className="space-y-4">
            <p>
              Mana Stones are the most visible symptom of the thinning barrier:
              crystallized residue formed where one reality presses too long
              against another. They power healing, transport, artificing, and
              warfare, but every extraction deepens local instability and
              leaves the surrounding terrain vulnerable to strange weather,
              memory distortion, and sudden breaches.
            </p>
            <p>
              Magic remains possible because the barrier has not yet collapsed
              completely. Casters borrow from pressure seams in the world and
              pay for that access with exhaustion, corruption, or debt to
              forces they rarely understand. The more valuable the stone, the
              more likely it is carrying a consequence no appraiser can measure
              at a glance.
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
