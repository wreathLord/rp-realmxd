import { notFound } from "next/navigation";

type OverviewRow = {
  label: string;
  value: string;
};

type DetailItem = {
  term: string;
  description: string;
};

type LoreSection = {
  title: string;
  body: string;
};

type Profile = {
  slug: string;
  name: string;
  quote: string;
  overview: OverviewRow[];
  personality: string;
  strengths: DetailItem[];
  weaknesses: DetailItem[];
  skills: DetailItem[];
  abilities: DetailItem[];
  lore: LoreSection[];
};

const profiles: Record<string, Profile> = {
  "arsa-magustine": {
    slug: "arsa-magustine",
    name: "Arsa Magustine",
    quote:
      "You see a petty thief in a forest. I see a monarch in exile, biding his time until the portal opens.",
    overview: [
      {
        label: "Age",
        value:
          "106 - first 32 years as a Demon Lord; 74 years trapped in elven form",
      },
      { label: "Gender", value: "Male (MLM / BL dynamic)" },
      {
        label: "Race",
        value: "Wood Elf (Formerly Higher Imp / Demon / Human hybrid)",
      },
      { label: "Role", value: "Rogue / Outcast Prince" },
      {
        label: "Ambition",
        value:
          "Amass an elite hoard of Mana Stones, master their energy despite his physical limitations, and tear open a rift back to his original world to reunite with his rival-lover",
      },
    ],
    personality:
      "Arsa carries himself with the untouchable arrogance of a fallen absolute monarch - esteemed, theatrical, and deliberately insufferable. He possesses a sharp, biting intellect and regards the inhabitants of this world as charmingly provincial at best. His refined grace contrasts sharply with his underhanded rogue tactics, a contradiction he finds personally amusing. Underneath the haughty facade lies a burning desperation and quiet melancholy. He is fiercely homesick, trapped in a pristine world he despises, driven by an unfinished love story he refuses to let time bury.",
    strengths: [
      {
        term: "Asymmetrical Blade Mastery",
        description:
          "Lethal and deeply unpredictable with both short and longswords simultaneously. He blends elven agility with the vicious, pragmatic close-quarters instincts of his infernal past life, making his fighting style nearly impossible to read by conventional duelists.",
      },
      {
        term: "Unmatched Intellect",
        description:
          "A master tactician, political strategist, and foremost self-taught expert on planar mechanics and cross-dimensional magical theory. He has spent 74 years cataloguing the rules of a world he despises, which means he knows its exploits better than most natives.",
      },
      {
        term: "The Gold Collection",
        description:
          "An obsessive, almost pathological hoarder of wealth. He uses his accumulated riches as social infrastructure - buying influence, purchasing silence, and acquiring black-market relics that legitimate adventurers will never touch.",
      },
      {
        term: "Infernal Court Education",
        description:
          "He spent 32 years navigating a court populated by demons who viewed assassination as a primary political tool. Negotiation, manipulation, and reading intent behind false smiles are skills he operates with at an unconscious level. He is almost never surprised by betrayal.",
      },
      {
        term: "Predatory Patience",
        description:
          "A direct consequence of ruling long-term: he can wait. He has spent decades playing the role of a petty rogue while running a continent-spanning Mana Stone acquisition network in the background. He does not act until the outcome is already decided.",
      },
    ],
    weaknesses: [
      {
        term: "Severely Low MP (Magic Prowess)",
        description:
          "A cruel cosmic joke. His elven body possesses almost no natural mana reserves, leaving him entirely unable to cast standard spells despite his encyclopedic magical knowledge. He knows exactly what he cannot do, which makes it worse.",
      },
      {
        term: "Body Dissonance & Healing Penalties",
        description:
          "His body actively rejects the clean, nature-aligned magic of the elven world. Divine and druidic healing spells take twice as long to knit his flesh. Field medicine is often more reliable than a cleric for him.",
      },
      {
        term: "Photosensitivity",
        description:
          "His heat-signature-based thermoreception, built for pitch-black environments, makes him acutely vulnerable to sudden bright light. Direct daylight after darkness does not just daze him - it effectively blinds him for several disorienting seconds.",
      },
      {
        term: "Emotional Fixation",
        description:
          "His primary strategic weakness. Every plan, resource allocation, and risk calculation is filtered through one obsessive variable: returning to the Hero. He is fully aware this is irrational and continues anyway. A clever enough opponent can exploit it.",
      },
      {
        term: "Social Atrophy",
        description:
          "Seventy-four years of solitary rogue work has eroded the finer edges of his court-trained social presence. He can still perform aristocracy, but extended deep-cover manipulation is noticeably rustier than it once was. He fills the gap with money and intimidation.",
      },
    ],
    skills: [
      {
        term: "Pocket Dimensional Ring",
        description:
          "His personal vault. Stores his gold collection, stolen contraband, emergency weapons, and Mana Stones too volatile to carry openly. The ring's internal space has been incrementally expanded over decades through careful investment in black-market enchanting.",
      },
      {
        term: "Imp-Memory Acrobatics",
        description:
          "He retains the full muscle memory of his former smaller imp form. His elven body has been trained to honour those reflexes - contorting into impossible spaces, scaling sheer walls with erratic non-human speed, and dropping from heights that would shatter normal joints.",
      },
      {
        term: "Appraiser's Eye",
        description:
          "Can instantly discern the purity of precious metals and evaluate the exact resonance, quality, and remaining charge of any Mana Stone by sight or brief physical contact. Fakes and counterfeits register as an almost physical insult.",
      },
      {
        term: "Vibration Tracking",
        description:
          "Navigates by reading tectonic and structural vibrations through his feet or palms. A subterranean survival habit from 32 years underground, now adapted to surface environments - he can detect approaching footsteps through stone floors before hearing them.",
      },
      {
        term: "Shadowcraft Pickpocketing",
        description:
          "Not just theft, but an art form refined over seven decades of necessity. He can lift a target's personal effects, replicate the weight with mundane substitute objects, and exit without the spatial memory of the victim registering a disturbance.",
      },
    ],
    abilities: [
      {
        term: "Phantom Weight",
        description:
          "Can temporarily compress and redistribute his physical presence to approximate the feather-light mass of his former imp body. Allows him to sprint across pressure plates, traverse fragile tree canopies, and move through tripwire networks without triggering any weight-sensitive mechanisms.",
      },
      {
        term: "Residual Fire Resistance",
        description:
          "His infernal lineage grants highly resistant internal organs, muscle tissue, and circulatory system against extreme heat and thermal shock. His elven skin will still blister - the protection is internal. He can swallow embers without flinching and does not register scalding liquid as pain.",
      },
      {
        term: "Mana Siphon (Passive)",
        description:
          "His near-empty MP reserves function as a magical vacuum. In close physical proximity to raw or leaking Mana Stones, he unconsciously absorbs their ambient energy discharge. The effect temporarily spikes his physical speed and reflexes to inhuman levels - a borrowed power that dissipates once the source is removed.",
      },
      {
        term: "Night-Vision Inversion",
        description:
          "Possesses perfect heat-signature-based thermoreception in total darkness. He reads the world in thermal gradients rather than light in pitch-black environments. The inversion: sudden bright light after dark adaptation does not just blind him, it physically hurts.",
      },
      {
        term: "Ashen Blood",
        description:
          "His blood is a dark, faintly smoking ichor that is mildly toxic to organic plant matter. Wounds leave scorched, blackened marks on vegetation and soil. It serves as a constant, unwanted advertisement of his true nature and makes extended wilderness travel leave a faint but traceable path.",
      },
    ],
    lore: [
      {
        title: "The Infernal Monarch",
        body:
          "Born of a volatile bloodline - the child of a human and a higher imp descended from a half-demon king - Arsa was never meant to rule through brute force. He claimed the mantle of Demon Lord through tactical brilliance, surgical political assassinations, and an obsessive Mana Stone hoard that compensated for his inferior physical form. He ruled a realm of ash and brimstone that he vastly preferred to the suffocating, sun-drenched forest he currently inhabits.",
      },
      {
        title: "The Hero and the Villain",
        body:
          "His reign was defined entirely by his relationship with his childhood friend - a mortal champion who rose to become the Hero destined to end him. Their public war was a brutal, cataclysmic conflict that reshaped borders. Their private relationship was a hyper-fixated dance of mutual obsession. Bound by a complex, tragic MLM bond, they understood each other better than anyone in either realm ever could. Their battles carried an unspoken devotion - a silent pact that they belonged exclusively and destructively to one another.",
      },
      {
        title: "The Displacement",
        body:
          "During their final, climactic confrontation, a catastrophic magical interference - or a calculated betrayal by a third party - ruptured the fabric of reality. Instead of a decisive end to their duel, Arsa was torn from his world. His soul crossed dimensions and was forcibly housed in the body of a dying Wood Elf youth. He woke up screaming in a forest, surrounded by clean air and green things, with the mana capacity of a street lamp.",
      },
      {
        title: "The Grand Ambition",
        body:
          "For 74 years, Arsa has played the part of a rogue. Every coin stolen, every ruin raided, every Mana Stone acquired feeds the same singular machine. He does not simply want his throne back. He is terrified of what his absence has done to the Hero - terrified he will tear open the rift and find the man dead, or ancient, or twisted by the power vacuum Arsa left behind. That fear is the only thing that has ever made Arsa Magustine move faster than calculated.",
      },
    ],
  },
};

type MemberProfilePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function DetailList({
  heading,
  items,
}: {
  heading: string;
  items: DetailItem[];
}) {
  return (
    <section className="space-y-3">
      <div className="space-y-2">
        <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
          FIELD NOTES
        </p>
        <h4 className="font-headings text-[1.18rem] tracking-[0.01em] sm:text-[1.3rem]">
          {heading}
        </h4>
      </div>
      <ol className="space-y-3">
        {items.map((item, index) => (
          <li
            key={item.term}
            className="border-l border-accent-secondary pl-4"
          >
            <p className="font-headings text-[0.58rem] tracking-[0.18em] text-accent-secondary sm:text-[0.62rem]">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
              <span className="text-accent-primary">{item.term} - </span>
              <span>{item.description}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default async function MemberProfilePage({
  params,
}: MemberProfilePageProps) {
  const { slug } = await params;
  const profile = profiles[slug];

  if (!profile) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="space-y-10 sm:space-y-12">
        <header className="space-y-4 border-b border-accent-secondary pb-6 sm:space-y-5 sm:pb-8">
          <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.64rem]">
            ARCHIVE DOSSIER
          </p>
          <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.2rem]">
            Character Profile: {profile.name}
          </h2>
          <blockquote className="border-l-4 border-accent-secondary pl-4 italic text-[0.8rem] leading-6 text-accent-secondary sm:pl-5 sm:text-[0.88rem] sm:leading-7">
            &gt; {profile.quote}
          </blockquote>
        </header>

        <section className="space-y-4">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              IDENTIFIERS
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.58rem]">
              Overview
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[20rem] border-collapse">
              <tbody>
                {profile.overview.map((row) => (
                  <tr key={row.label}>
                    <th className="w-28 border border-accent-secondary px-3 py-3 text-left align-top font-headings text-[0.68rem] tracking-[0.14em] text-accent-secondary sm:w-40 sm:px-4 sm:text-xs">
                      {row.label}
                    </th>
                    <td className="border border-accent-secondary px-3 py-3 align-top text-[0.8rem] leading-6 sm:px-4 sm:text-[0.88rem] sm:leading-7">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:pt-8">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              TEMPERAMENT
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.58rem]">
              Personality
            </h3>
          </div>
          <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
            {profile.personality}
          </p>
        </section>

        <section className="space-y-6 border-t border-accent-secondary pt-6 sm:space-y-8 sm:pt-8">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              CAPABILITY INDEX
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.58rem]">
              Combat &amp; Attributes
            </h3>
          </div>
          <DetailList heading="Strengths" items={profile.strengths} />
          <DetailList heading="Weaknesses" items={profile.weaknesses} />
        </section>

        <section className="space-y-6 border-t border-accent-secondary pt-6 sm:space-y-8 sm:pt-8">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              PRACTICAL RECORD
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.58rem]">
              Skills &amp; Abilities
            </h3>
          </div>
          <DetailList heading="Skills" items={profile.skills} />
          <DetailList heading="Abilities" items={profile.abilities} />
        </section>

        <section className="space-y-5 border-t border-accent-secondary pt-6 sm:space-y-6 sm:pt-8">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              CHRONICLE
            </p>
            <h3 className="font-headings text-[1.4rem] tracking-[0.01em] sm:text-[1.58rem]">
              Lore: The Exile of the Ashen Prince
            </h3>
          </div>
          <div className="space-y-6">
            {profile.lore.map((section) => (
              <section
                key={section.title}
                className="space-y-3 border-l border-accent-secondary pl-4 sm:pl-5"
              >
                <h4 className="font-headings text-[1.08rem] tracking-[0.01em] sm:text-[1.2rem]">
                  {section.title}
                </h4>
                <p className="text-[0.82rem] leading-6 sm:text-[0.88rem] sm:leading-7">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
