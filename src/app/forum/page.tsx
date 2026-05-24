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
    <main className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="space-y-8 sm:space-y-10">
        <header className="space-y-4 border-b border-accent-secondary pb-6 sm:space-y-5 sm:pb-8">
          <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.64rem]">
            BULLETIN INDEX
          </p>
          <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.2rem]">
            Bulletin Board
          </h2>
          <p className="max-w-[42rem] text-[0.84rem] leading-6 text-accent-secondary sm:text-[0.92rem] sm:leading-7">
            Current calls, event notices, and open invitations circulating
            around the community.
          </p>
        </header>

        <ul className="border-t border-accent-secondary">
          {threads.map((thread) => (
            <li
              key={thread.title}
              className="grid gap-3 border-b border-accent-secondary py-4 sm:py-5 md:grid-cols-[1fr_auto] md:items-center md:gap-6"
            >
              <div className="space-y-1">
                <p className="font-headings text-[0.56rem] tracking-[0.2em] text-accent-secondary sm:text-[0.6rem]">
                  THREAD ENTRY
                </p>
                <h3 className="font-headings text-[1.02rem] tracking-[0.01em] sm:text-[1.12rem]">
                  {thread.title}
                </h3>
              </div>
              <div className="flex items-center justify-between gap-4 text-[0.72rem] leading-6 text-accent-secondary sm:text-[0.78rem] md:flex-col md:items-end md:justify-center md:text-right">
                <p>{thread.author}</p>
                <p>{thread.lastReply}</p>
              </div>
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
