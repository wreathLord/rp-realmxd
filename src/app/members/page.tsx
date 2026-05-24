import Link from "next/link";

type Member = {
  name: string;
  slug: string;
  descriptor: string;
};

type MemberCategory = {
  title: string;
  note: string;
  members: Member[];
};

const categories: MemberCategory[] = [
  {
    title: "\u2728 Angels",
    note: "Faction-aligned principals",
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
    note: "Territorial powers and hoardkeepers",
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
    note: "Witnesses, messengers, and surviving names",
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
    <main className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="space-y-12 sm:space-y-14">
        <header className="space-y-4 border-b border-accent-secondary pb-6 sm:space-y-5 sm:pb-8">
          <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.64rem]">
            REGISTRY INDEX
          </p>
          <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.2rem]">
            Character Registry
          </h2>
          <p className="max-w-[42rem] text-[0.84rem] leading-6 text-accent-secondary sm:text-[0.92rem] sm:leading-7">
            A growing index of principal figures, faction-aligned players, and
            recurring names in circulation across the setting.
          </p>
        </header>

        {categories.map((category) => (
          <section key={category.title} className="space-y-4 sm:space-y-5">
            <div className="space-y-2 border-t border-accent-secondary pt-6 sm:pt-8">
              <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
                {category.note}
              </p>
              <h3 className="font-headings text-[1.38rem] tracking-[0.01em] sm:text-[1.58rem]">
                {category.title}
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
              {category.members.map((member) => (
                <article
                  key={member.slug}
                  className="flex min-h-[11.25rem] flex-col justify-between gap-4 rounded-sm border border-accent-secondary px-4 py-4 sm:min-h-[12.5rem] sm:px-5 sm:py-5"
                >
                  <div className="space-y-2">
                    <p className="font-headings text-[0.56rem] tracking-[0.2em] text-accent-secondary sm:text-[0.6rem]">
                      DOSSIER ENTRY
                    </p>
                    <h4 className="font-headings text-[1.08rem] tracking-[0.01em] sm:text-[1.22rem]">
                      {member.name}
                    </h4>
                    <p className="text-[0.8rem] leading-6 sm:text-[0.86rem] sm:leading-7">
                      {member.descriptor}
                    </p>
                  </div>
                  <Link
                    href={`/members/${member.slug}`}
                    className="font-headings text-[0.58rem] tracking-[0.18em] text-accent-primary sm:text-[0.62rem]"
                  >
                    OPEN DOSSIER -&gt;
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
