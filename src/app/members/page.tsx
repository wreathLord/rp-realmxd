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
    title: "\u2728 Angels",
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
    title: "\u{1F432} Dragons",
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
    title: "\u{1F464} Followers",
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
    <main className="mx-auto max-w-[1080px] px-5 py-8 sm:px-8 sm:py-10 lg:px-8">
      <article className="space-y-12">
        <header className="space-y-5 border-b border-accent-secondary pb-8 sm:pb-10">
          <h2 className="font-headings text-[2rem] tracking-[0.04em] sm:text-[2.25rem]">
            Character Registry
          </h2>
          <p className="max-w-[42rem] text-[0.96rem] leading-8 text-accent-secondary">
            A growing index of principal figures, faction-aligned players, and
            recurring names in circulation across the setting.
          </p>
        </header>

        {categories.map((category) => (
          <section key={category.title} className="space-y-6">
            <h3 className="font-headings text-[1.7rem] tracking-[0.02em]">
              {category.title}
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {category.members.map((member) => (
                <article
                  key={member.slug}
                  className="flex min-h-[13rem] flex-col justify-between gap-5 rounded-sm border border-accent-secondary p-5"
                >
                  <div className="space-y-2">
                    <h4 className="font-headings text-[1.35rem] tracking-[0.02em]">
                      {member.name}
                    </h4>
                    <p className="text-[0.96rem] leading-8">{member.descriptor}</p>
                  </div>
                  <Link
                    href={`/members/${member.slug}`}
                    className="font-headings text-xs tracking-[0.14em] text-accent-primary"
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
