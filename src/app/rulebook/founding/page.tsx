export default function FoundingPage() {
  return (
    <main className="mx-auto max-w-[980px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <article className="space-y-10 sm:space-y-12">
        <header className="space-y-4 border-b border-accent-secondary pb-6 sm:space-y-5 sm:pb-8">
          <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.64rem]">
            CHARTER
          </p>
          <h2 className="font-headings text-[1.72rem] tracking-[0.02em] sm:text-[2rem] lg:text-[2.2rem]">
            Nation &amp; Guild Creation
          </h2>
          <p className="max-w-[44rem] text-[0.84rem] leading-6 text-accent-secondary sm:text-[0.92rem] sm:leading-7">
            Founding a Nation or Guild is a significant act. Two rules govern
            it without exception.
          </p>
        </header>

        <section className="space-y-4 sm:space-y-5">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              TERRITORY POLICY
            </p>
            <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
              Rule 1 — Territory Integrity
            </h3>
          </div>
          <p className="max-w-[48rem] rounded-sm border border-accent-secondary px-4 py-4 text-[0.83rem] leading-6 sm:px-5 sm:py-5 sm:text-[0.9rem] sm:leading-7">
            Do not place Nations or Guilds randomly or in overlap with an
            existing one. Every territory must be distinct and geographically
            deliberate.
          </p>
        </section>

        <section className="space-y-4 border-t border-accent-secondary pt-6 sm:space-y-5 sm:pt-8">
          <div className="space-y-2">
            <p className="font-headings text-[0.58rem] tracking-[0.22em] text-accent-secondary sm:text-[0.62rem]">
              FOUNDING THRESHOLD
            </p>
            <h3 className="font-headings text-[1.42rem] tracking-[0.01em] sm:text-[1.62rem]">
              Rule 2 — Founding Requirements
            </h3>
          </div>
          <div className="rounded-sm border border-accent-secondary px-4 py-4 sm:px-5 sm:py-5">
            <p className="text-[0.83rem] leading-6 sm:text-[0.9rem] sm:leading-7">
              A minimum of{" "}
              <span className="text-accent-primary">10 members</span> and{" "}
              <span className="text-accent-primary">1 Admin approval</span> are
              required before a Nation or Guild is considered official.
              Submissions without both will not be recognized.
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
