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
    href: "/world/runic-vagrants",
    title: "Runic Vagrants",
    description:
      "A class dossier on ancient Words, conceptual depth, compound runes, resistance through mana capacity, and why the class is feared by anyone who understands it.",
    note: "Class dossier",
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

export default function Home() {
  return (
    <main className="mx-auto max-w-[1080px] px-5 py-8 sm:px-8 sm:py-10 lg:px-8">
      <article className="space-y-12">
        <header className="space-y-5 border-b border-accent-secondary pb-8 sm:pb-10">
          <h2 className="font-headings text-[2rem] tracking-[0.04em] sm:text-[2.25rem]">
            World Lore &amp; Cosmology
          </h2>
          <p className="max-w-[42rem] text-[0.96rem] leading-8 text-accent-secondary">
            A working archive for cosmology, magical doctrine, and class
            dossiers circulating through The Crow RP Wiki.
          </p>
        </header>

        <section className="space-y-6">
          <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">World Atlas</h3>
          <div className="rounded-sm border border-accent-secondary p-5 sm:p-6">
            <div className="space-y-4 border-b border-accent-secondary pb-5">
              <h4 className="font-headings text-[1.4rem] tracking-[0.02em]">
                Evarion
              </h4>
              <p className="max-w-[44rem] text-[0.96rem] leading-8 text-accent-secondary">
                Primary continental reference for the known world. Use this map
                as the central spatial anchor for regional lore, routes,
                climate, and faction positioning.
              </p>
            </div>
            <figure className="mt-5 space-y-4">
              <div className="overflow-hidden rounded-sm border border-accent-secondary">
                <Image
                  src={evarionMap}
                  alt="Map of Evarion"
                  className="h-auto w-full"
                  priority
                />
              </div>
              <figcaption className="text-sm leading-7 text-accent-secondary">
                Evarion spans fractured coastlines, glacial reaches, volcanic
                territories, inland deserts, and temperate greenlands divided
                by rivers, island chains, and unstable political boundaries.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">Foundational Archive</h3>
          <div className="space-y-5 text-[0.98rem] leading-8">
            <p className="max-w-[58rem]">
              Begin here for the doctrine-level material that governs how magic
              works, where its costs come from, and why certain classes sit
              outside conventional mage hierarchies.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {foundationalEntries.map((entry) => (
              <Link
                key={entry.href}
                href={entry.href}
                className="rounded-sm border border-accent-secondary p-5 sm:p-6"
              >
                <p className="font-headings text-xs tracking-[0.18em] text-accent-secondary">
                  {entry.note}
                </p>
                <h4 className="mt-3 font-headings text-[1.4rem] tracking-[0.02em]">
                  {entry.title}
                </h4>
                <p className="mt-4 max-w-[28rem] text-[0.98rem] leading-8">
                  {entry.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">Indexed References</h3>
          <div className="space-y-5 text-[0.98rem] leading-8">
            <p className="max-w-[58rem]">
              The WORLD navigation should function as a readable archive, not a
              dumping ground. Keep the entry points narrow, then let each page
              handle its own internal depth.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {worldSections.map((entry) => (
              <Link
                key={entry.href}
                href={entry.href}
                className="rounded-sm border border-accent-secondary p-5 sm:p-6"
              >
                <p className="font-headings text-xs tracking-[0.18em] text-accent-secondary">
                  {entry.note}
                </p>
                <h4 className="mt-3 font-headings text-[1.4rem] tracking-[0.02em]">
                  {entry.title}
                </h4>
                <p className="mt-4 max-w-[28rem] text-[0.98rem] leading-8">
                  {entry.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
