import Image from "next/image";
import Link from "next/link";
import evarionMap from "./world/evarion-map.jpg";

type ArchiveEntry = {
  href: string;
  title: string;
  description: string;
  note: string;
};

const foundationalEntries: ArchiveEntry[] = [
  {
    href: "/world/magic-system",
    title: "Magic System",
    description:
      "A foundational doctrine file covering the three-phase casting loop, Mana and Prism, the Nine Circles, overuse consequences, and lateral caster classes.",
    note: "Systems primer",
  },
  {
    href: "/world/arcflow-combat",
    title: "Arcflow Combat System",
    description:
      "Turn flow, attack and defense resolution, spell scaling, rune resistance, armor, status effects, and encounter scaling.",
    note: "Field manual",
  },
  {
    href: "/world/statistics",
    title: "Statistic System",
    description:
      "Core character statistics, experience conversion, sub-type speed handling, and the mechanical role of Mana outside standard spellcasting.",
    note: "Mechanics dossier",
  },
];

const dossierEntries: ArchiveEntry[] = [
  {
    href: "/world/runic-vagrants",
    title: "Runic Vagrants",
    description:
      "A class dossier on ancient Words, conceptual depth, compound runes, resistance through mana capacity, and why the class is feared by anyone who understands it.",
    note: "Class dossier",
  },
];

const peopleEntries: ArchiveEntry[] = [
  {
    href: "/world/races",
    title: "Playable Races — Elves",
    description:
      "Working race reference covering High Elves, Wood Elves, and Dark Elves as the first published peoples index inside the archive.",
    note: "Playable peoples",
  },
];

const worldSections: ArchiveEntry[] = [
  {
    href: "/world/magic-system#the-nine-circles",
    title: "The Nine Circles",
    description:
      "Reference progression from Novice to Ascendant, including the Refinement threshold and the shift from Mana to Prism.",
    note: "Hierarchy",
  },
  {
    href: "/world/magic-system#the-six-other-caster-classes",
    title: "Other Caster Classes",
    description:
      "Survey of Sorcerers, Warlocks, Alchemists, Dark Mages, Necromancers, and Runesmiths as lateral magical disciplines.",
    note: "Taxonomy",
  },
];

function EntryCard({ entry }: { entry: ArchiveEntry }) {
  return (
    <Link
      href={entry.href}
      className="group rounded-sm border border-accent-secondary px-4 py-4 sm:px-5 sm:py-5"
    >
      <p className="font-headings text-[0.58rem] tracking-[0.2em] text-accent-secondary sm:text-[0.62rem]">
        {entry.note}
      </p>
      <h4 className="mt-2 font-headings text-[1.1rem] tracking-[0.01em] sm:text-[1.22rem]">
        {entry.title}
      </h4>
      <p className="mt-3 max-w-[30rem] text-[0.83rem] leading-6 sm:text-[0.88rem] sm:leading-7">
        {entry.description}
      </p>
      <p className="mt-4 font-headings text-[0.58rem] tracking-[0.18em] text-accent-primary sm:text-[0.62rem]">
        OPEN ENTRY -&gt;
      </p>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="space-y-12 sm:space-y-14">
        <header className="space-y-4 border-b border-accent-secondary pb-6 sm:space-y-5 sm:pb-8">
          <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.64rem]">
            WORLD ARCHIVE
          </p>
          <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.2rem]">
            World Lore &amp; Cosmology
          </h2>
          <p className="max-w-[42rem] text-[0.84rem] leading-6 text-accent-secondary sm:text-[0.92rem] sm:leading-7">
            A working archive for cosmology, magical doctrine, combat
            resolution, playable peoples, and class dossiers circulating
            through The Crow RP Wiki.
          </p>
        </header>

        <section className="space-y-4 sm:space-y-5">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              ATLAS PANEL
            </p>
            <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
              World Atlas
            </h3>
          </div>
          <div className="rounded-sm border border-accent-secondary p-4 sm:p-5">
            <div className="space-y-3 border-b border-accent-secondary pb-4 sm:space-y-4 sm:pb-5">
              <p className="font-headings text-[0.58rem] tracking-[0.2em] text-accent-secondary sm:text-[0.62rem]">
                PRIMARY REFERENCE
              </p>
              <h4 className="font-headings text-[1.15rem] tracking-[0.01em] sm:text-[1.32rem]">
                Evarion
              </h4>
              <p className="max-w-[34rem] text-[0.8rem] leading-6 text-accent-secondary sm:text-[0.88rem] sm:leading-7">
                Primary continental reference for the known world. Use this map
                as the central spatial anchor for regional lore, routes,
                climate, and faction positioning.
              </p>
            </div>
            <figure className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
              <div className="overflow-hidden rounded-sm border border-accent-secondary">
                <Image
                  src={evarionMap}
                  alt="Map of Evarion"
                  className="h-auto w-full"
                  priority
                />
              </div>
              <figcaption className="max-w-[48rem] text-[0.72rem] leading-6 text-accent-secondary sm:text-[0.8rem] sm:leading-7">
                Evarion spans fractured coastlines, glacial reaches, volcanic
                territories, inland deserts, and temperate greenlands divided
                by rivers, island chains, and unstable political boundaries.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="space-y-4 sm:space-y-5">
          <div className="space-y-2 border-t border-accent-secondary pt-6 sm:pt-8">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              FOUNDATIONAL SYSTEMS
            </p>
            <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
              Foundational Archive
            </h3>
          </div>
          <p className="max-w-[44rem] text-[0.84rem] leading-6 sm:text-[0.9rem] sm:leading-7">
            Begin here for the doctrine-level material that governs how magic
            works, where its costs come from, how combat resolves, and how
            characters are measured inside the system.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2 lg:gap-5">
            {foundationalEntries.map((entry) => (
              <EntryCard key={entry.href} entry={entry} />
            ))}
          </div>
        </section>

        <section className="space-y-4 sm:space-y-5">
          <div className="space-y-2 border-t border-accent-secondary pt-6 sm:pt-8">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              PLAYABLE PEOPLES
            </p>
            <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
              Peoples Index
            </h3>
          </div>
          <p className="max-w-[44rem] text-[0.84rem] leading-6 sm:text-[0.9rem] sm:leading-7">
            Working taxonomy for playable peoples, beginning with the current
            Elven reference and structured to expand as the archive grows.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:max-w-[34rem] lg:gap-5">
            {peopleEntries.map((entry) => (
              <EntryCard key={entry.href} entry={entry} />
            ))}
          </div>
        </section>

        <section className="space-y-4 sm:space-y-5">
          <div className="space-y-2 border-t border-accent-secondary pt-6 sm:pt-8">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              CLASS DOSSIERS
            </p>
            <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
              Specialized Entries
            </h3>
          </div>
          <p className="max-w-[44rem] text-[0.84rem] leading-6 sm:text-[0.9rem] sm:leading-7">
            Focused mechanical dossiers for disciplines that require their own
            internal logic rather than a brief taxonomy note.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:max-w-[34rem] lg:gap-5">
            {dossierEntries.map((entry) => (
              <EntryCard key={entry.href} entry={entry} />
            ))}
          </div>
        </section>

        <section className="space-y-4 sm:space-y-5">
          <div className="space-y-2 border-t border-accent-secondary pt-6 sm:pt-8">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              REFERENCE TRAILS
            </p>
            <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
              Indexed References
            </h3>
          </div>
          <p className="max-w-[44rem] text-[0.84rem] leading-6 sm:text-[0.9rem] sm:leading-7">
            The WORLD navigation should function as a readable archive, not a
            dumping ground. Keep the entry points narrow, then let each page
            handle its own internal depth.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:gap-5">
            {worldSections.map((entry) => (
              <EntryCard key={entry.href} entry={entry} />
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
