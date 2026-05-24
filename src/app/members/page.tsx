import Link from "next/link";

type Member = {
  name: string;
  slug: string;
  descriptor: string;
};

type MemberCategory = {
  title: string;
  members: Member[];
};

const categories: MemberCategory[] = [
  {
    title: "✨ Angels",
    members: [
      {
        name: "Arsa Magustine",
        slug: "arsa-magustine",
        descriptor: "Exiled rogue prince with a talent for asymmetrical violence.",
      },
      {
        name: "Seraphina Vale",
        slug: "seraphina-vale",
        descriptor: "A court archivist whose miracles always demand an exchange.",
      },
      {
        name: "Caelum Thorne",
        slug: "caelum-thorne",
        descriptor: "A battlefield emissary carrying doctrine into ruined states.",
      },
    ],
  },
  {
    title: "🐲 Dragons",
    members: [
      {
        name: "Ignis Marrow",
        slug: "ignis-marrow",
        descriptor: "An elder wyrm masking territorial ambition as diplomacy.",
      },
      {
        name: "Veyra Coil",
        slug: "veyra-coil",
        descriptor: "A hoardkeeper broker trading relics for sworn silence.",
      },
      {
        name: "Ruin Ashwing",
        slug: "ruin-ashwing",
        descriptor: "A scarred drake-lord circling the western gates after sundown.",
      },
    ],
  },
  {
    title: "👤 Followers",
    members: [
      {
        name: "Mira Fen",
        slug: "mira-fen",
        descriptor: "A roadside seer gathering omens from failed crossings.",
      },
      {
        name: "Tomas Reed",
        slug: "tomas-reed",
        descriptor: "A courier whose letters rarely reach the intended court.",
      },
      {
        name: "Elowen Pryce",
        slug: "elowen-pryce",
        descriptor: "A shrine-tender cataloguing names the clergy would prefer forgotten.",
      },
    ],
  },
];

export default function MembersPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <article className="space-y-10">
        <header className="space-y-4 border-b border-accent-secondary pb-8">
          <h2 className="font-headings text-2xl tracking-[0.08em] md:text-3xl">
            Character Registry
          </h2>
          <p className="max-w-3xl text-accent-secondary">
            A growing index of principal figures, faction-aligned players, and
            recurring names in circulation across the setting.
          </p>
        </header>

        {categories.map((category) => (
          <section key={category.title} className="space-y-6">
            <h3 className="font-headings text-xl tracking-[0.08em]">
              {category.title}
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {category.members.map((member) => (
                <article
                  key={member.slug}
                  className="flex flex-col justify-between gap-4 rounded-sm border border-accent-secondary p-4"
                >
                  <div className="space-y-2">
                    <h4 className="font-headings text-lg tracking-[0.04em]">
                      {member.name}
                    </h4>
                    <p>{member.descriptor}</p>
                  </div>
                  <Link
                    href={`/members/${member.slug}`}
                    className="font-headings text-sm tracking-[0.08em] text-accent-primary"
                  >
                    View Profile -&gt;
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}
      </article>
    </main>
  );
}
