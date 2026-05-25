import Link from "next/link";

type ThreeColumnRow = {
  col1: string;
  col2: string;
  col3: string;
};

type FourColumnRow = {
  col1: string;
  col2: string;
  col3: string;
  col4: string;
};

type TensionRow = {
  build: string;
  result: string;
};

type HarmStage = {
  title: string;
  description: string;
};

type ClassEntry = {
  title: string;
  description: string;
};

const coreLoop: ThreeColumnRow[] = [
  {
    col1: "Action",
    col2: "The cast - Invocation, Visualization, Imposition fire simultaneously",
    col3: "Caster's stats",
  },
  {
    col1: "Reaction",
    col2: "The spell manifests and collides with reality/target",
    col3: "Spell's circle, target's resistance",
  },
  {
    col1: "Consequence",
    col2: "The cost extracted from the caster",
    col3: "Overuse risk, mana depletion",
  },
];

const tensionRows: TensionRow[] = [
  {
    build: "High Capacity / Low Control",
    result: "Massive output, catastrophic collateral. A walking natural disaster.",
  },
  {
    build: "High Control / Low Comprehension",
    result: "Technically flawless casting, permanently capped at lower circles.",
  },
  {
    build: "High Comprehension / Low Capacity",
    result: "Knows every Circle 9 theory. Can't cast Circle 3. The worst kind of hell.",
  },
  {
    build: "Balanced all three",
    result: "Archmage material. Extremely rare.",
  },
];

const circles: FourColumnRow[] = [
  { col1: "1", col2: "Novice", col3: "Mana", col4: "Basic elemental contact, weak wards" },
  { col1: "2", col2: "Apprentice", col3: "Mana", col4: "Sustained effects, simple constructs" },
  { col1: "3", col2: "Mage", col3: "Mana", col4: "Dual-element work, minor enchantments" },
  { col1: "4", col2: "Arcanist", col3: "Mana", col4: "Silent casting unlocked. Spell layering begins." },
  { col1: "5", col2: "Magnus", col3: "Mana", col4: "Upper limit of ambient mana. Specialists peak here." },
  { col1: "-", col2: "The Refinement", col3: "-", col4: "Mana -> Prism transition. Many don't survive." },
  { col1: "6", col2: "Archmage", col3: "Prism", col4: "Fundamental force manipulation. Planar theory access." },
  { col1: "7", col2: "Grand Sage", col3: "Prism", col4: "Reality-adjacent effects. Time-adjacent spells." },
  { col1: "8", col2: "Grand Paragon", col3: "Prism", col4: "Spells with world-scale Reactions. Extreme Consequence toll." },
  { col1: "9", col2: "Ascendant", col3: "Prism", col4: "Theoretical. Possibly mythological. One confirmed in recorded history." },
];

const harmStages: HarmStage[] = [
  { title: "1. Mana Sickness", description: "Acute. Nausea, exhaustion, channels inflamed. Rest cures it." },
  {
    title: "2. Hallucinations",
    description:
      "The boundary between the caster's mental Visualization and external reality starts bleeding. Dangerous during active casting.",
  },
  {
    title: "3. Memory Loss",
    description:
      "The mana begins consuming cognitive architecture - usually earliest memories first, then skill memory, then identity.",
  },
  {
    title: "4. Internal Mana Decay",
    description:
      "Chronic and progressive. Channels calcify and collapse from the inside outward. Functions like cancer. Treatable if caught early. Incurable past a threshold.",
  },
  {
    title: "5. Mana Fracture",
    description:
      "Permanent. The channels shatter. The caster can never hold or cast magic again. Some survive this. Many do not want to.",
  },
  { title: "6. Death", description: "The Consequence completes itself." },
];

const casterClasses: ClassEntry[] = [
  {
    title: "Sorcerers / Sorceresses",
    description:
      "Draw magic from Fey sources - nature spirits, wind intelligences, elemental entities. They do not cast so much as negotiate. Their spells are requests the spirit world agrees to fulfill. Can command Familiars and minor spirits directly. Ceiling is bounded by the spirits they have relationships with - a sorcerer with weak spiritual connections is severely limited. One with deep covenant bonds can achieve effects that rival Circle 7.",
  },
  {
    title: "Warlocks",
    description:
      "Spells built entirely on binding contracts with higher magical beings - dragons, deities, ancient constructs, entities that predate the current world. The contract specifies what power is borrowed and what is owed. Warlocks can theoretically access Circle 8-9 effects without personally reaching those circles - but the debt accrues. What higher beings ask for in return is rarely comfortable. A Warlock who defaults on a contract typically doesn't survive long enough to regret it.",
  },
  {
    title: "Alchemists",
    description:
      "Material magic. Potions, antidotes, and spell-inscribed scrolls that contain pre-cast spells in suspended Reaction state - any literate person can trigger a scroll, but only an Alchemist can write one correctly. The Consequence of a spell is baked into the material cost rather than extracted from the user's body, making Alchemy the safest form of magic for the caster personally. The trade-off: it is slow, expensive, and non-adaptive. You cannot improvise an Alchemical spell mid-combat.",
  },
  {
    title: "Dark Mages / Witches",
    description:
      "Practitioners of the dark arts - curses, blood magic, poison-infused spellwork, and reality-bending hexes. Their craft treats the Consequence deliberately: many dark spells redirect part of their cost onto the target rather than absorbing it fully themselves. Blood magic uses the caster's own body as fuel - more flexible, immediately available, extremely dangerous in overuse. The magical establishment generally classifies them as illegal or heretical depending on the jurisdiction.",
  },
  {
    title: "Necromancers",
    description:
      "Death-domain specialists. They do not create life - they extend the function of what life left behind. Reanimation, soul-binding, spectral channeling, and death-sense. High-circle Necromancers can hold genuine conversations with the dead and, theoretically, delay death in a living subject. The Consequence for Necromancers is gradual - their own life force is the currency the magic skims from. Long-practicing Necromancers age noticeably faster than their actual years.",
  },
  {
    title: "Runesmiths",
    description:
      "Magic encoded into physical material - carved runes, branded sigils, inked inscription. No verbal casting, no real-time Visualization. A Runesmith constructs the spell before it is needed, locking it into an object that holds the Reaction in suspension. The Invocation is the act of carving. The Visualization happened days or weeks ago. The Imposition is structural - built into the geometry of the rune itself. This makes Runesmiths the premier enchanters, trap-setters, and infrastructure builders. Their magic persists after they die. Their weakness: they cannot adapt in the moment and their work requires time and tools to prepare.",
  },
];

const sources = [
  "Water - Flow, adaptation, erosion, stasis",
  "Fire - Destruction, acceleration, transformation, warmth",
  "Wind - Speed, invisibility, sound, pressure",
  "Earth - Weight, endurance, growth, sealing",
  "Nature - Life force, healing, poison, cycles",
] as const;

function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h3 id={id} className="font-headings text-[1.7rem] tracking-[0.02em]">
      {children}
    </h3>
  );
}

export default function MagicSystemPage() {
  return (
    <main className="mx-auto max-w-[1080px] px-5 py-8 sm:px-8 sm:py-10 lg:px-8">
      <article className="space-y-10">
        <header className="space-y-5 border-b border-accent-secondary pb-8 sm:pb-10">
          <h2 className="font-headings text-[2rem] tracking-[0.04em] sm:text-[2.25rem]">
            Magic System
          </h2>
          <p className="max-w-[46rem] text-[0.96rem] leading-8 text-accent-secondary">
            Foundational doctrine for casting, fuel, magical hierarchy, overuse,
            and the lateral disciplines that exist beside conventional mages.
          </p>
        </header>

        <section className="space-y-5">
          <SectionHeading id="the-core-loop">The Core Loop</SectionHeading>
          <p>Every spell follows a three-phase cycle. No exceptions.</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Phase</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Definition</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Key Variable</th>
                </tr>
              </thead>
              <tbody>
                {coreLoop.map((row) => (
                  <tr key={row.col1}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The Consequence phase is non-negotiable. Even a Circle 1 cantrip
            costs something. The debate is always how much and from where.
          </p>
        </section>

        <section className="space-y-5">
          <SectionHeading id="the-two-fuels">The Two Fuels</SectionHeading>
          <p>
            <span className="text-accent-primary">Mana</span> - Raw, ambient
            magical energy drawn from the world and filtered through the
            caster&apos;s body. Unstable at high concentrations. Accessible to
            anyone with even minimal Capacity. Fuels Circle 1-5 spells.
          </p>
          <p>
            <span className="text-accent-primary">Prism</span> - Mana that has
            been internally refined to its purest crystalline state inside the
            caster&apos;s own channels. It does not come from outside - it is
            made from mana already inside you. Fewer impurities mean
            exponentially higher output, but holding Prism long-term puts
            structural stress on your magical channels. Fuels Circle 6-9 spells.
          </p>
          <blockquote className="border-l-4 border-accent-secondary pl-5 italic leading-8 text-accent-secondary">
            The Refinement - The threshold moment between Circle 5 and Circle 6
            where a caster&apos;s internal mana undergoes a fundamental
            irreversible transformation into Prism. Most casters who attempt it
            without sufficient Comprehension suffer Mana Fracture or worse. It
            is not a test you study for. It is a test your whole existence
            either passes or fails.
          </blockquote>
        </section>

        <section className="space-y-5">
          <SectionHeading id="the-three-stats">The Three Stats</SectionHeading>
          <p>
            <span className="text-accent-primary">CAPACITY</span> - How large
            your tank is - how much Mana or Prism your body can hold before it
            starts leaking or burning you from the inside.
          </p>
          <p>
            <span className="text-accent-primary">CONTROL</span> - Precision.
            How cleanly you channel what you have. High Capacity + Low Control =
            a loaded weapon with no trigger discipline.
          </p>
          <p>
            <span className="text-accent-primary">COMPREHENSION</span> -
            Theoretical ceiling. Determines the highest Circle you can access
            and whether you can construct original magic. You cannot cast what
            you cannot understand.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Build</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Result</th>
                </tr>
              </thead>
              <tbody>
                {tensionRows.map((row) => (
                  <tr key={row.build}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.build}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <blockquote className="border-l-4 border-accent-secondary pl-5 italic leading-8 text-accent-secondary">
            Arsa: near-zero Capacity, off-chart Comprehension, refined Control.
            He knows how every spell in existence works and cannot cast a single
            one of them.
          </blockquote>
        </section>

        <section className="space-y-5">
          <SectionHeading id="the-nine-circles">The Nine Circles</SectionHeading>
          <p>
            Circles measure magical prowess and knowledge simultaneously. You
            cannot brute-force your way into a higher circle - Comprehension
            gates it.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Circle</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Title</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Fuel</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Notes</th>
                </tr>
              </thead>
              <tbody>
                {circles.map((row) => (
                  <tr key={`${row.col1}-${row.col2}`}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.col1}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col2}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col3}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.col4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-5">
          <SectionHeading id="the-three-pillars-of-casting">
            The Three Pillars of Casting
          </SectionHeading>
          <p>
            All three pillars fire during the Action phase. Stronger casters can
            reduce or eliminate pillars - but the weight transfers to the
            remaining ones.
          </p>
          <p>
            <span className="text-accent-primary">Invocation</span> - Verbal
            commands, chants, named declarations. The most accessible pillar.
            Structures the spell&apos;s shape before it leaves the caster.
            Removes Invocation and Visualization must be flawless or the spell
            collapses mid-cast. Telegraphs intent to anyone who knows the chant
            language.
          </p>
          <p>
            <span className="text-accent-primary">Visualization</span> -
            Perfectly imagining the spell&apos;s target state before it exists.
            Not the process - the outcome. The more precise the mental image,
            the more precisely the Reaction matches the caster&apos;s intent.
            Imperfect Visualization produces imperfect spells. Corrupted
            Visualization from mana sickness or hallucinations produces
            dangerous ones.
          </p>
          <p>
            <span className="text-accent-primary">Imposition</span> - The will
            pillar. Forcing reality to accept that the magical event is
            happening. Not believing it - demanding it. The hardest to teach
            because it cannot be faked. High Imposition with low Comprehension
            produces reckless casting. High Comprehension with low Imposition
            produces a theorist who cannot execute under pressure.
          </p>
          <blockquote className="border-l-4 border-accent-secondary pl-5 italic leading-8 text-accent-secondary">
            Silent casting requires Circle 4+. Thoughtform casting requires
            Circle 6+. Ascendant-level casters allegedly cast using Imposition
            alone.
          </blockquote>
        </section>

        <section className="space-y-5">
          <SectionHeading id="mana-overuse-progression-of-harm">
            Mana Overuse - Progression of Harm
          </SectionHeading>
          <p>
            Ordered by severity. Each stage can be entered directly depending on
            how badly the caster overdraws.
          </p>
          <ol className="space-y-4">
            {harmStages.map((stage) => (
              <li key={stage.title}>
                <span className="text-accent-primary">{stage.title}</span>
                {" - "}
                <span>{stage.description}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-5">
          <SectionHeading id="unique-personal-magic">Unique / Personal Magic</SectionHeading>
          <p>
            Anyone with sufficient Comprehension - typically Arcanist (Circle 4)
            and above - can develop magic that exists nowhere in any grimoire.
            The prerequisite is complete self-knowledge: understanding exactly
            how your mana behaves, what resonance it naturally carries, and
            what shape it wants to take.
          </p>
          <p>
            Personal magic is not invented. It is recognized. A mage does not
            decide their unique affinity - they discover it after enough
            introspection and failure.
          </p>
          <ul className="space-y-2 pl-6">
            <li>More efficient for the individual caster (lower Consequence)</li>
            <li>Impossible or extremely difficult to replicate by others</li>
            <li>Often the thing that defines a mage&apos;s historical legacy</li>
          </ul>
        </section>

        <section className="space-y-5">
          <SectionHeading id="the-six-other-caster-classes">
            The Six Other Caster Classes
          </SectionHeading>
          <p>
            These are not weaker than mages - they are lateral. Different
            access routes to magic with different costs and ceilings.
          </p>
          <div className="space-y-6">
            {casterClasses.map((entry) => (
              <section key={entry.title} className="space-y-2">
                <h4 className="font-headings text-[1.35rem] tracking-[0.02em]">
                  {entry.title}
                </h4>
                <p>{entry.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <SectionHeading id="the-five-basic-sources-personal-resonance">
            The Five Basic Sources + Personal Resonance
          </SectionHeading>
          <p>
            The five foundational magic sources exist in the world&apos;s
            ambient field:
          </p>
          <ul className="space-y-2">
            {sources.map((source) => (
              <li key={source}>
                <span className="text-accent-primary">{source.split(" - ")[0]}</span>
                {" - "}
                <span>{source.split(" - ")[1]}</span>
              </li>
            ))}
          </ul>
          <p>
            These are starting points, not limits. A mage with high enough
            Comprehension can synthesize across them or step outside them
            entirely into personal resonance territory. The most dangerous and
            most unique magic in the world sits at the intersection of personal
            resonance and high Prism. It has no counterspell in any existing
            grimoire because no grimoire anticipated it.
          </p>
        </section>

        <section className="space-y-5 border-t border-accent-secondary pt-6 sm:pt-8">
          <SectionHeading id="combat-application">Combat Application</SectionHeading>
          <p>
            The material above governs doctrine: how casting works, what fuels
            it, where its consequences emerge, and what conceptual limits define
            a mage. It is not the full turn-by-turn combat reference.
          </p>
          <p>
            For practical battle resolution, including resources, attack and
            defense charts, spell scaling, rune resistance, armor, status
            effects, enemy scaling, and quick-turn sequencing, consult the
            Arcflow Combat System field manual.
          </p>
          <p>
            <Link
              href="/world/arcflow-combat"
              className="font-headings text-[0.64rem] tracking-[0.18em] text-accent-primary sm:text-[0.68rem]"
            >
              OPEN ARCFLOW COMBAT SYSTEM -&gt;
            </Link>
          </p>
        </section>
      </article>
    </main>
  );
}
