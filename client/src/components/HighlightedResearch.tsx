import { publications } from "@/lib/data";

const highlightedPapers = publications
  .flatMap(paper => paper.highlight ? [{ paper, highlight: paper.highlight }] : [])
  .sort((a, b) => a.highlight.order - b.highlight.order);

export default function HighlightedResearch() {
  return (
    <section id="highlighted-research" aria-labelledby="highlighted-heading" className="scroll-mt-4 sm:scroll-mt-16">
      <h2 id="highlighted-heading" className="text-lg font-bold border-b border-border pb-1 mb-3 uppercase tracking-wide">
        Highlighted Research
      </h2>
      <div className="divide-y divide-border">
        {highlightedPapers.map(({ paper, highlight }) => (
          <article key={paper.id} className="space-y-3 py-5 first:pt-1 last:pb-0">
            <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-bold">{highlight.topic}</h3>
              <span className="text-sm font-semibold text-muted-foreground">{highlight.venue} {paper.year}</span>
            </header>
            <div className="grid items-start gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <a href={highlight.figure} target="_blank" rel="noreferrer"
                aria-label={`Open the full-size framework diagram for ${paper.title}`}
                className="block cursor-zoom-in border border-border bg-white p-2 shadow-md sm:self-center">
                <img src={highlight.figure} alt={highlight.figureAlt} width={highlight.width}
                  height={highlight.height} loading="lazy" className="block h-auto w-full" />
              </a>
              <div className="min-w-0 space-y-2">
                <h4 className="text-base font-semibold leading-snug">
                  <a href={paper.officialUrl} target="_blank" rel="noreferrer">{paper.title}</a>
                </h4>
                <p className="text-sm text-muted-foreground">
                  {paper.authors.map((author, index) => (
                    <span key={author}>
                      {index > 0 && ", "}
                      <span className={author.replace(/\*$/, "") === "Lei Sang" ? "font-semibold text-foreground" : undefined}>
                        {author.replace(/\*$/, "")}
                      </span>
                      {author.endsWith("*") && !["Yiwen Zhang*", "Min Xu*"].includes(author) && (
                        <sup title="Corresponding author">*</sup>
                      )}
                    </span>
                  ))}
                </p>
                <ul className="list-disc space-y-1 pl-5 leading-snug">
                  {highlight.points.map(point => <li key={point}>{point}</li>)}
                </ul>
                <div className="flex flex-wrap gap-x-4 text-sm font-medium">
                  {paper.pdfUrl && <a href={paper.pdfUrl} target="_blank" rel="noreferrer">PDF</a>}
                  {paper.codeUrl && <a href={paper.codeUrl} target="_blank" rel="noreferrer">Code</a>}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
