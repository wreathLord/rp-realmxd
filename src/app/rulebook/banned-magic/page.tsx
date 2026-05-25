type MagicTier = {
  heading: string;
  description: string;
  entries: readonly string[];
};

const generallyPowerful = [
  "Absorption (Absolute)",
  "Adaptation (Absolute)",
  "Affection Inducement (Absolute)",
  "Animation (Absolute)",
  "Auto-actions — Dodge, Hit, Block",
  "Bacterial Magic",
  "Body Manipulation (Absolute)",
  "Catalyst Magic (Absolute)",
  "Charm Magic (Absolute)",
  "Chemical Manipulation (Absolute)",
  "Clairvoyance",
  "Colossal Manipulation",
  "Concealing (Absolute)",
  "Copy Magic (Absolute)",
  "Crowd Control (Absolute)",
  "Curse Inducement",
  "Danger Sense",
  "Darkness Magic (Absolute)",
  "Dream Manipulation (Absolute)",
  "Dust Magic (Absolute)",
  "Ecological Empathy",
  "Fatality Inducement",
  "Fear Inducement (Absolute)",
  "Hormones Manipulation",
  "Illusion Magic (Absolute)",
  "Instant Possession",
  "Jester Magic (Absolute)",
  "Learning Outside Magics (Absolute)",
  "Lightning Magic (Absolute)",
  "Lunar Magic (Absolute)",
  "Mach Speed (Absolute)",
  "Madness Manipulation (Absolute)",
  "Memory Manipulation",
  "Mind Manipulation",
  "Mind Reading",
  "Necromancy (Absolute)",
  "Nightmare Inducement (Absolute)",
  "Perfect Cloning",
  "Power Mimicry",
  "Quick Regeneration",
  "Reanimation",
  "Resurrection (Absolute)",
  "Sealing Magic",
  "Seduction Magic (Absolute)",
  "Sensation Manipulation (Absolute)",
  "Shape Shifting (Absolute)",
  "Size Manipulation (Absolute)",
  "Sleeping Inducement",
  "Solar Manipulation",
  "Super Intelligence",
  "Swapping Magic (Absolute)",
  "Undead Manipulation (Absolute)",
  "Urban Legend Manipulation",
  "Weather Manipulation (Absolute)",
  "Widow Inducement",
  "Withering",
  "X-Ray Magic",
] as const;

const potentiallyUnfair = [
  "Black Magic (Absolute)",
  "Blood Manipulation",
  "Decay (Absolute)",
  "Dematerialization (Absolute)",
  "Destruction (Absolute)",
  "Domain Authority (Absolute)",
  "Ethereal Magic",
  "Fel Magic",
  "Force Control (Absolute)",
  "Gluttony Magic",
  "Hell Magic",
  "Limit Breaker (Absolute)",
  "Magnetism Control (Absolute)",
  "Potential Energy Manipulation",
  "Precise Accuracy",
  "Program Manipulation (Absolute)",
  "Psychokinesis (Absolute)",
  "Stand User / Stand Magic (Invulnerability)",
  "Teleportation (Absolute)",
] as const;

const transcendancy = [
  "Absolute Control",
  "Absolute Destructivity",
  "Absolute Magic",
  "Aether Manipulation",
  "All Elements Manipulation",
  "Almighty Power",
  "Astral Manipulation",
  "Boundary Manipulation",
  "Celestial / Cosmic Powers",
  "Chaos Magic",
  "Corruption Magic",
  "Death Manipulation",
  "Deity Control",
  "Destiny Manipulation",
  "Dimensional Travel (Absolute)",
  "Divinity Powers",
  "Elemental Mastery",
  "Energy Manipulation (Absolute)",
  "Essence Manipulation (Absolute)",
  "Fate Embodiment",
  "Gravity Manipulation (Absolute)",
  "Hacking Magic",
  "Immortality",
  "Impossibility Manipulation",
  "Imprisonment Magic (Absolute)",
  "Improbability Manipulation",
  "Infinity (on anything)",
  "Invisibility (Absolute)",
  "Invincibility",
  "Invulnerability",
  "Locking Magic",
  "Logic Manipulation",
  "Materialization (Absolute)",
  "Matter Ingestion",
  "Matter Manipulation (Absolute)",
  "Nullification / Negation",
  "Omnilock",
  "Omnipotence",
  "Omnipresence",
  "Omniscience",
  "One-Hit-Dead",
  "Order Manipulation",
  "Possibility Manipulation",
  "Power Erasure",
  "Prediction Magic",
  "Probability Manipulation",
  "Quantum Manipulation",
  "Reality Manipulation",
  "Reality Overwrite",
  "Summoning Absurd Entities",
  "Time Manipulation",
  "Transcendency",
  "Trapping Magic (Absolute)",
  "Ultra Violet Manipulation",
  "Vector Manipulation",
  "Void Magic",
  "Wish Magic",
] as const;

const tiers: MagicTier[] = [
  {
    heading: "➦ Generally Powerful",
    description: "High-impact abilities that significantly distort balance.",
    entries: generallyPowerful,
  },
  {
    heading: "➦ Potentially Unfair",
    description:
      "Abilities that create severe mechanical or narrative imbalance in most contexts.",
    entries: potentiallyUnfair,
  },
  {
    heading: "➦ Transcendancy",
    description:
      "Reality-adjacent, god-tier, or narrative-breaking abilities. Banned without exception.",
    entries: transcendancy,
  },
] as const;

export default function BannedMagicPage() {
  return (
    <main className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="space-y-10 sm:space-y-12">
        <header className="space-y-4 border-b border-accent-secondary pb-6 sm:space-y-5 sm:pb-8">
          <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.64rem]">
            RESTRICTION INDEX
          </p>
          <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.2rem]">
            Banned Magic List
          </h2>
          <p className="max-w-[48rem] text-[0.84rem] leading-6 text-accent-secondary sm:text-[0.92rem] sm:leading-7">
            Magic is expansive. Some of it is banned for competitive fairness,
            narrative balance, or because it functionally removes other
            players&apos; agency. The list below is organized alphabetically
            within three tiers.
          </p>
          <div className="rounded-sm border border-accent-secondary px-4 py-4 sm:px-5 sm:py-5">
            <p className="text-[0.83rem] leading-6 sm:text-[0.9rem] sm:leading-7">
              How to cite a banned magic in RP:
            </p>
            <p className="mt-2 font-headings text-[0.78rem] tracking-[0.14em] text-accent-primary sm:text-[0.84rem]">
              [(Tier) / (Power #)]
            </p>
            <p className="mt-2 text-[0.78rem] leading-6 text-accent-secondary sm:text-[0.84rem]">
              Multiple citations: stack them line by line.
            </p>
            <p className="mt-4 text-[0.78rem] leading-6 sm:text-[0.84rem] sm:leading-7">
              &quot;Absolute&quot; — Where this term appears, it denotes the
              enhanced, fully-realized version of that power. The base version
              may or may not be permitted separately.
            </p>
          </div>
        </header>

        <div className="space-y-8 sm:space-y-10">
          {tiers.map((tier) => (
            <section
              key={tier.heading}
              className="space-y-4 border-t border-accent-secondary pt-6 sm:space-y-5 sm:pt-8"
            >
              <div className="space-y-2">
                <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
                  BANNED TIER
                </p>
                <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
                  {tier.heading}
                </h3>
              </div>
              <p className="text-[0.82rem] italic leading-6 text-accent-secondary sm:text-[0.88rem] sm:leading-7">
                {tier.description}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[28rem] border-collapse border border-accent-secondary">
                  <thead>
                    <tr>
                      <th className="w-20 border border-accent-secondary px-4 py-3 text-left font-headings text-sm">
                        #
                      </th>
                      <th className="border border-accent-secondary px-4 py-3 text-left font-headings text-sm">
                        Magic
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tier.entries.map((entry, index) => (
                      <tr key={`${tier.heading}-${entry}`}>
                        <td className="border border-accent-secondary px-4 py-3 align-top text-accent-primary">
                          {index + 1}
                        </td>
                        <td className="border border-accent-secondary px-4 py-3 align-top">
                          {entry}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
