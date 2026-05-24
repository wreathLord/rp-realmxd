type Thread = {
  title: string;
  author: string;
  lastReply: string;
};

const threads: Thread[] = [
  {
    title: "[OOC] Looking for Plot Connections",
    author: "Seraphina Vale",
    lastReply: "2 hours ago",
  },
  {
    title: "[Event] Ashfall Over the Western Gate",
    author: "Archivist Morrow",
    lastReply: "5 hours ago",
  },
  {
    title: "[Wanted] Rivalry Thread for Court Defectors",
    author: "Caelum Thorne",
    lastReply: "Yesterday",
  },
  {
    title: "[OOC] Mana Stone Market Rumors",
    author: "Mira Fen",
    lastReply: "2 days ago",
  },
];

export default function ForumPage() {
  return (
    <main className="mx-auto max-w-[1080px] px-5 py-8 sm:px-8 sm:py-10 lg:px-8">
      <article className="space-y-10">
        <header className="space-y-5 border-b border-accent-secondary pb-8 sm:pb-10">
          <h2 className="font-headings text-[2rem] tracking-[0.04em] sm:text-[2.25rem]">
            Bulletin Board
          </h2>
          <p className="max-w-[42rem] text-[0.96rem] leading-8 text-accent-secondary">
            Current calls, event notices, and open invitations circulating
            around the community.
          </p>
        </header>

        <ul className="border-t border-accent-secondary">
          {threads.map((thread) => (
            <li
              key={thread.title}
              className="flex flex-col justify-between gap-4 border-b border-accent-secondary py-5 md:flex-row md:items-center md:gap-8"
            >
              <div className="space-y-1">
                <h3 className="font-headings text-[1.15rem] tracking-[0.02em]">
                  {thread.title}
                </h3>
                <p className="text-sm leading-7 text-accent-secondary">
                  Started by {thread.author}
                </p>
              </div>
              <p className="shrink-0 text-sm text-accent-secondary">
                Last Reply: {thread.lastReply}
              </p>
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
