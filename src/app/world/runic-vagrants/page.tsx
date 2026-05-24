type ExampleWord = {
  word: string;
  effect: string;
};

type DepthTier = {
  title: string;
  description: string;
};

type CompoundRune = {
  phrase: string;
  effect: string;
};

type PillarRow = {
  pillar: string;
  normalCaster: string;
  runicVagrant: string;
};

type ResistanceRow = {
  label: string;
  effect: string;
};

type StandingRow = {
  label: string;
  detail: string;
};

const exampleWords: ExampleWord[] = [
  { word: "PUSH / PULL", effect: "Directional force applied to matter" },
  { word: "SHATTER", effect: "Structural integrity of target fails" },
  { word: "RISE / SINK", effect: "Gravitational relationship of target inverts or amplifies" },
  { word: "HARDEN", effect: "Density and resistance of target increases" },
  { word: "BURN", effect: "Thermal energy introduced into target" },
  { word: "STILL", effect: "Motion in target ceases" },
  { word: "OPEN / SEAL", effect: "Barriers, locks, wounds, portals" },
  { word: "ENHANCE", effect: "A specific property of the target amplifies" },
];

const depthTiers: DepthTier[] = [
  {
    title: "SURFACE",
    description:
      'You can write or speak the rune correctly. The effect is weak, inconsistent, and narrow in scope. "PUSH" nudges.',
  },
  {
    title: "WORKING",
    description:
      'You understand the concept behind the word - what push means physically, directionally, in terms of force. "PUSH" shoves.',
  },
  {
    title: "DEEP",
    description:
      'You understand the word\'s full conceptual breadth - push as force, momentum, displacement, pressure. "PUSH" launches.',
  },
  {
    title: "COMPLETE",
    description:
      'You understand the word at a philosophical and metaphysical level - push as separation, rejection, departure, erasure of contact. "PUSH" can separate a soul from a body.',
  },
];

const compoundRunes: CompoundRune[] = [
  { phrase: "BURN + PUSH", effect: "Directed explosive force (a concussive fire blast)" },
  { phrase: "HARDEN + RISE", effect: "Object becomes dense and levitates (armored float)" },
  { phrase: "SHATTER + STILL", effect: "Target fractures but fragments freeze in place" },
  { phrase: "OPEN + BURN", effect: "Wounds on a target reopen and inflame" },
  { phrase: "ENHANCE + SEAL", effect: "A barrier with amplified properties" },
];

const pillarRows: PillarRow[] = [
  {
    pillar: "Invocation",
    normalCaster: "Chant or vocal command",
    runicVagrant:
      "The rune is the invocation. Writing, carving, or speaking it in the ancient tongue suffices.",
  },
  {
    pillar: "Visualization",
    normalCaster: "Mental image of the outcome",
    runicVagrant:
      "Must visualize the exact scope of the Word's meaning being applied - this is the depth test in real time.",
  },
  {
    pillar: "Imposition",
    normalCaster: "Force reality to comply",
    runicVagrant:
      "The ancient language carries native Imposition authority. The world already recognizes it. The Vagrant barely has to push.",
  },
];

const resistanceRows: ResistanceRow[] = [
  { label: "Low Capacity target", effect: "The Word lands cleanly. Full effect." },
  { label: "Medium Capacity target", effect: "Partial resistance. Effect is diminished." },
  { label: "High Capacity target", effect: "The signal drowns. The Word fails or misfires." },
  { label: "Prism-level caster", effect: "The Word doesn't reach them at all." },
];

const standingRows: StandingRow[] = [
  {
    label: "Best against",
    detail:
      "Mundane targets, terrain, objects, low-mana creatures, other Runic Vagrants, Alchemical constructs",
  },
  {
    label: "Worst against",
    detail:
      "High-Capacity mages, Warlocks with active contracts, Prism-level casters, anyone who can close distance fast",
  },
  {
    label: "Party role",
    detail:
      "Battlefield control, environmental manipulation, utility, support disruption, extremely precise single-target effects",
  },
  {
    label: "Reputation",
    detail:
      "Scholarly, reclusive, physically durable from necessity, habitually underestimated, occasionally terrifying",
  },
];

function SectionHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">{children}</h3>
  );
}

export default function RunicVagrantsPage() {
  return (
    <main className="mx-auto max-w-[1080px] px-5 py-8 sm:px-8 sm:py-10 lg:px-8">
      <article className="space-y-10">
        <header className="space-y-5 border-b border-accent-secondary pb-8 sm:pb-10">
          <h2 className="font-headings text-[2rem] tracking-[0.04em] sm:text-[2.25rem]">
            Class Mechanics: The Runic Vagrant
          </h2>
          <p className="max-w-[46rem] text-[0.96rem] leading-8 text-accent-secondary">
            A class dossier on ancient Words, conceptual authority, and the
            people who survive ruin expeditions long enough to speak to reality
            in its first language.
          </p>
        </header>

        <section className="space-y-5">
          <SectionHeading>The Philosophy</SectionHeading>
          <p>
            Every other caster class channels magic through themselves - their
            body is the medium. A Runic Vagrant does something fundamentally
            different.
          </p>
          <p>
            They speak to the world in its own first language, and the world
            complies.
          </p>
          <p>
            The ancient runes are not symbols representing magic. They are the
            original vocabulary of reality itself - the words used when the
            world was still being written. When a Runic Vagrant invokes a rune
            at sufficient depth of understanding, they are not casting a spell.
            They are issuing a command the universe is structurally obligated to
            recognize.
          </p>
          <blockquote className="border-l-4 border-accent-secondary pl-5 italic leading-8 text-accent-secondary">
            Core concept: To invoke a Word into reality is to make reality
            briefly agree that the Word&apos;s meaning is currently true.
          </blockquote>
          <p>
            &quot;PUSH&quot; is spoken. Reality agrees that a pushing force is
            currently occurring. The target moves.
          </p>
        </section>

        <section className="space-y-5">
          <SectionHeading>The Word System</SectionHeading>
          <p>
            Each rune is a single Word - a discrete, irreducible concept in the
            ancient tongue. Not metaphor, not approximation. Exact meaning.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">
                    Example Words
                  </th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">
                    Effect
                  </th>
                </tr>
              </thead>
              <tbody>
                {exampleWords.map((row) => (
                  <tr key={row.word}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">
                      {row.word}
                    </td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">
                      {row.effect}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The Word does exactly what it means. No more, no less. Precision is
            the class&apos;s entire identity.
          </p>
        </section>

        <section className="space-y-5">
          <SectionHeading>Depth of Understanding - The Real Power Gate</SectionHeading>
          <p>
            Possessing a rune letter is not enough. Reading it is not enough.
            The degree to which the Vagrant understands that Word determines
            what it actually does when invoked.
          </p>
          <div className="space-y-4">
            {depthTiers.map((tier) => (
              <div
                key={tier.title}
                className="rounded-sm border border-accent-secondary p-5"
              >
                <p className="font-headings text-sm tracking-[0.16em] text-accent-primary">
                  {tier.title}
                </p>
                <p className="mt-3">{tier.description}</p>
              </div>
            ))}
          </div>
          <p>
            Most Runic Vagrants sit permanently at Working on most of their
            Words. Deep is the mark of a serious practitioner. Complete
            understanding of even one Word is considered a lifetime achievement.
          </p>
        </section>

        <section className="space-y-5">
          <SectionHeading>Compound Runes - Sentences</SectionHeading>
          <p>
            The ceiling of the class. A Vagrant who achieves Deep understanding
            of two or more Words can combine them into a compound invocation - a
            phrase the world must parse as a single command.
          </p>
          <div className="rounded-sm border border-accent-secondary">
            {compoundRunes.map((row, index) => (
              <div
                key={row.phrase}
                className={`grid gap-3 px-5 py-4 md:grid-cols-[220px_1fr] ${
                  index < compoundRunes.length - 1 ? "border-b border-accent-secondary" : ""
                }`}
              >
                <p className="text-accent-primary">{row.phrase}</p>
                <p>{row.effect}</p>
              </div>
            ))}
          </div>
          <p>
            Requirement: Both component Words must be understood at Deep level
            independently before combining. Attempting a compound with a
            surface-level Word produces unpredictable effects - the sentence is
            grammatically broken.
          </p>
          <p>This is extremely rare. Most Vagrants never achieve it.</p>
        </section>

        <section className="space-y-5">
          <SectionHeading>How It Interacts With The Three Pillars</SectionHeading>
          <p>
            Runic casting rewrites the pillar requirements significantly:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-accent-secondary">
              <thead>
                <tr>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Pillar</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Normal Caster</th>
                  <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">Runic Vagrant</th>
                </tr>
              </thead>
              <tbody>
                {pillarRows.map((row) => (
                  <tr key={row.pillar}>
                    <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">{row.pillar}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.normalCaster}</td>
                    <td className="border border-accent-secondary px-4 py-3 align-top">{row.runicVagrant}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            This is why Runic Vagrants require almost no Mana Capacity. They
            are not channeling energy through their body. They are unlocking
            something that was already there, written into the structure of the
            world.
          </p>
          <blockquote className="border-l-4 border-accent-secondary pl-5 italic leading-8 text-accent-secondary">
            A Vagrant with near-zero magical aptitude but deep linguistic
            comprehension can outperform a Circle 4 Arcanist in the right
            context.
          </blockquote>
        </section>

        <section className="space-y-5">
          <SectionHeading>The Hard Counter - Mana Capacity</SectionHeading>
          <p>
            When a rune is invoked targeting a person directly, the mechanics
            change.
          </p>
          <p>
            The command reaches the target&apos;s body and encounters their
            internal mana field. A mana field is not passive - it&apos;s
            constant ambient interference, the magical equivalent of noise. The
            ancient rune is a clear signal. Mana Capacity is the volume of the
            noise.
          </p>
          <div className="rounded-sm border border-accent-secondary">
            {resistanceRows.map((row, index) => (
              <div
                key={row.label}
                className={`grid gap-3 px-5 py-4 md:grid-cols-[220px_1fr] ${
                  index < resistanceRows.length - 1 ? "border-b border-accent-secondary" : ""
                }`}
              >
                <p className="text-accent-primary">{row.label}</p>
                <p>{row.effect}</p>
              </div>
            ))}
          </div>
          <p>
            Implication: Runic Vagrants are apex predators against mundane
            targets, creatures, objects, terrain, and environmental magic. They
            are mediocre-to-useless in direct magical duels against
            high-Capacity casters. Their optimal role is always indirect -
            controlling the battlefield, eliminating everything around the
            high-capacity target, then dealing with the mage through physical or
            material means.
          </p>
        </section>

        <section className="space-y-5">
          <SectionHeading>Ancient Runes vs Self-Made Runes</SectionHeading>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-sm border border-accent-secondary p-6">
              <h4 className="font-headings text-[1.35rem] tracking-[0.02em]">
                Ancient Runes
              </h4>
              <p className="mt-4">
                Found only in pre-civilization ruins. The letters are fragments
                of the world&apos;s original vocabulary. A single letter
                recovered from a ruin might be half a Word, or a full Word, or -
                rarely - a compound fragment. The process of retrieving even one
                letter involves navigating ruins designed as trial systems,
                fighting whatever has nested inside them, and then spending
                months or years determining what the letter actually means. The
                academic effort and the physical danger are both non-trivial.
              </p>
            </article>
            <article className="rounded-sm border border-accent-secondary p-6">
              <h4 className="font-headings text-[1.35rem] tracking-[0.02em]">
                Self-Made Runes
              </h4>
              <p className="mt-4">
                A Vagrant who understands the structural logic of the ancient
                tongue well enough can attempt to construct new Words. These are
                not real ancient runes. They are the caster&apos;s own attempt
                to write a word in a language they are fluent in but did not
                grow up speaking - the accent is wrong, the authority is
                borrowed.
              </p>
              <div className="mt-5 space-y-3">
                <p><span className="text-accent-primary">Effective power ceiling:</span> ~40% of the equivalent ancient rune</p>
                <p><span className="text-accent-primary">Capacity resistance:</span> Lower - self-made runes are easier to resist</p>
                <p><span className="text-accent-primary">Advantage:</span> Can be tailored to specific, narrow applications that no ancient rune covers precisely</p>
                <p><span className="text-accent-primary">Cost:</span> Requires much higher Imposition from the caster to compensate for the missing native authority</p>
              </div>
            </article>
          </div>
          <p>
            Self-made runes are not shameful. They are a practical tool and a
            sign of deep linguistic understanding. But no Vagrant would choose
            one over an ancient equivalent if the ancient version exists.
          </p>
        </section>

        <section className="space-y-5">
          <SectionHeading>The Runic Vagrant - Identity &amp; Social Standing</SectionHeading>
          <p>The title is a mockery that became a proper noun.</p>
          <p>
            The general population&apos;s understanding of the class: wandering
            scholars who risk their lives in monster-infested ruins and come
            back with one letter they cannot always even identify. Years of
            effort for what looks, from the outside, like a vocabulary lesson.
            They return ragged, scarred, sometimes empty-handed. They trade
            individual letters with each other like currency. They beg
            archivists for translation access. To a Magnus who spent the same
            years refining Prism, the life of a Runic Vagrant looks like a
            long, elaborate joke.
          </p>
          <p>
            The general population&apos;s understanding is also completely
            wrong.
          </p>
          <p>
            A Runic Vagrant with twenty ancient Words at Working depth and five
            at Deep is a walking rewrite of local reality. They don&apos;t duel
            - they restructure the fight until winning is the only remaining
            option. The problem is that getting to twenty Words takes most of a
            lifetime and leaves visible marks: chronic injuries from ruin
            expeditions, the particular exhaustion of someone who has spent
            years in places they were not meant to survive, and a habit of
            looking at objects and terrain the way other people look at weapons.
          </p>
          <p>
            Most people mock them until they see one work. After that, they tend
            to give them a wide berth.
          </p>
        </section>

        <section className="space-y-5">
          <SectionHeading>Where They Sit in the World</SectionHeading>
          <div className="rounded-sm border border-accent-secondary">
            {standingRows.map((row, index) => (
              <div
                key={row.label}
                className={`grid gap-3 px-5 py-4 md:grid-cols-[180px_1fr] ${
                  index < standingRows.length - 1 ? "border-b border-accent-secondary" : ""
                }`}
              >
                <p className="text-accent-primary">{row.label}</p>
                <p>{row.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
