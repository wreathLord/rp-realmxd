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
    <main className="mx-auto max-w-5xl p-8">
      <article className="space-y-8">
        <header className="space-y-4 border-b border-accent-secondary pb-8">
          <h2 className="font-headings text-2xl tracking-[0.08em] md:text-3xl">
            Bulletin Board
          </h2>
          <p className="max-w-3xl text-accent-secondary">
            Current calls, event notices, and open invitations circulating
            around the community.
          </p>
        </header>

        <ul className="border-t border-accent-secondary">
          {threads.map((thread) => (
            <li
              key={thread.title}
              className="flex flex-col justify-between gap-4 border-b border-accent-secondary py-4 md:flex-row md:items-center"
            >
              <div className="space-y-1">
                <h3 className="font-headings text-base tracking-[0.04em]">
                  {thread.title}
                </h3>
                <p className="text-sm text-accent-secondary">
                  Started by {thread.author}
                </p>
              </div>
              <p className="text-sm text-accent-secondary">
                Last Reply: {thread.lastReply}
              </p>
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
