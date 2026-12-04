import HighlightedResearch from "@/components/HighlightedResearch";
import { Badge } from "@/components/ui/badge";
import { profile, publications } from "@/lib/data";
import { ExternalLink, Mail, MapPin } from "lucide-react";
import { useMemo } from "react";

const CUTOFF_YEAR = 2024;
const fundingProjects = [
  { title: "国家自然科学基金面上项目，面向跨域流行度偏差的公平推荐方法研究（62676004），2027.01—2030.12，主持" },
  { title: "国家自然科学基金青年项目，面向多源异构图推荐的鲁棒性增强方法研究（62206002），2022.01—2025.12，主持" },
  { title: "安徽省自然科学基金，基于异构图神经网络学习的鲁棒性推荐方法研究（2208085QF195），2022-2023，主持" },
  { title: "教育部产学合作协同育人项目，大数据人才培养和实践基地建设项目，主持" },
  { title: "澳大利亚ARC Linkage Projects，Knowledge Discovery and Recommendation of Multimedia Data in Healthcare（LP210100129），参与", singleLine: true },
];

const sections = [
  { id: "about", label: "About" },
  { id: "research-interests", label: "Research Interests" },
  { id: "funding", label: "Funding" },
  { id: "highlighted-research", label: "Highlighted Research" },
  { id: "publications", label: "Publications" },
];

export default function Home() {
  // Group publications by year
  const publicationsByYear = useMemo(() => {
    const grouped: Record<number, typeof publications> = {};
    publications.forEach(pub => {
      if (!grouped[pub.year]) {
        grouped[pub.year] = [];
      }
      grouped[pub.year].push(pub);
    });
    // Sort years descending
    return Object.entries(grouped).sort((a, b) => Number(b[0]) - Number(a[0]));
  }, []);

  // Recent years (2024 and later) stay grouped by year
  const recentYears = useMemo(
    () => publicationsByYear.filter(([year]) => Number(year) >= CUTOFF_YEAR),
    [publicationsByYear]
  );
  // Earlier papers (2023 and before) are merged into one flat list, sorted by year descending
  const earlierPubs = useMemo(
    () =>
      publicationsByYear
        .filter(([year]) => Number(year) < CUTOFF_YEAR)
        .flatMap(([, pubs]) => pubs),
    [publicationsByYear]
  );

  const renderPub = (pub: (typeof publications)[number]) => (
    <div key={pub.id} className="flex items-start gap-3 rounded-md bg-muted/60 hover:bg-muted/90 transition-colors px-2 py-1 -mx-2">
      {/* 左侧：PDF图标 + paper/code 链接，纵向排列 */}
      <div className="flex flex-col items-center gap-1 shrink-0 pt-0.5" style={{ minWidth: '42px' }}>
        {/* PDF 图标 */}
        {pub.pdfUrl ? (
          <a
            href={pub.pdfUrl}
            target="_blank"
            rel="noreferrer"
            title="Download PDF"
            className="group flex flex-col items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 30" className="w-7 h-8 group-hover:opacity-80 transition-opacity">
              <rect x="1" y="1" width="22" height="28" rx="2" fill="#fff" stroke="#dc2626" strokeWidth="1.5"/>
              <rect x="1" y="1" width="22" height="10" rx="2" fill="#dc2626"/>
              <text x="12" y="8.5" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="bold" fontFamily="Arial, sans-serif">PDF</text>
              <line x1="5" y1="16" x2="19" y2="16" stroke="#ccc" strokeWidth="1"/>
              <line x1="5" y1="19" x2="19" y2="19" stroke="#ccc" strokeWidth="1"/>
              <line x1="5" y1="22" x2="14" y2="22" stroke="#ccc" strokeWidth="1"/>
            </svg>
          </a>
        ) : (
          <div className="w-7 h-8 opacity-30">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 30" className="w-7 h-8">
              <rect x="1" y="1" width="22" height="28" rx="2" fill="#fff" stroke="#999" strokeWidth="1.5"/>
              <rect x="1" y="1" width="22" height="10" rx="2" fill="#999"/>
              <text x="12" y="8.5" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="bold" fontFamily="Arial, sans-serif">PDF</text>
              <line x1="5" y1="16" x2="19" y2="16" stroke="#ccc" strokeWidth="1"/>
              <line x1="5" y1="19" x2="19" y2="19" stroke="#ccc" strokeWidth="1"/>
              <line x1="5" y1="22" x2="14" y2="22" stroke="#ccc" strokeWidth="1"/>
            </svg>
          </div>
        )}
        {/* paper 链接 */}
        {pub.officialUrl && (
          <a
            href={pub.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[11px] text-blue-600 hover:text-blue-800 hover:underline font-medium leading-none"
          >
            link
          </a>
        )}
        {/* code 链接 */}
        {pub.codeUrl && (
          <a
            href={pub.codeUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[11px] text-blue-600 hover:text-blue-800 hover:underline font-medium leading-none"
          >
            code
          </a>
        )}
      </div>

      {/* 右侧：论文信息（不再包含链接） */}
      <div className="flex flex-col gap-0 min-w-0">
        {/* 标题 */}
        <div className="font-bold text-foreground leading-tight">
          {pub.title}
        </div>

        {/* 作者 */}
        <div className="text-foreground/80 leading-tight text-sm">
          {pub.authors.map((author, i) => (
            <span key={i} className={author.includes("Lei Sang") || author.includes("Sang Lei") || author.includes("桑磊") ? "font-bold text-foreground" : ""}>
              {author}{i < pub.authors.length - 1 ? ", " : ""}
            </span>
          ))}
        </div>

        {/* 期刊/会议 + 年份 + 标签 */}
        <div className="text-sm text-foreground/70 leading-tight flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="italic">{pub.venue}</span>
          {pub.year < CUTOFF_YEAR && (
            <span className="text-muted-foreground">({pub.year})</span>
          )}
          {pub.tags?.map(tag => (
            <Badge key={tag} variant="outline" className="h-4 px-1 text-[10px] font-normal rounded-sm border-muted-foreground/30 text-muted-foreground">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground font-sans text-[15px] leading-snug">
      <header className="border-b border-border bg-[#f1f5f9] sm:sticky sm:top-0 sm:z-20 dark:bg-slate-900">
        <nav aria-label="Page sections" className="container flex flex-wrap items-center gap-x-4 sm:gap-x-7">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-foreground/80 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      <div className="container mx-auto py-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">

          {/* Desktop offset includes the navigation row, its border, and the grid's top padding. */}
          <aside
            className="space-y-4 lg:[--profile-top:calc(2.75rem+1px+3rem)] lg:sticky lg:top-[var(--profile-top)] lg:self-start lg:max-h-[calc(100dvh-var(--profile-top)-1rem)] lg:overflow-y-auto"
          >
            <div className="w-56 max-w-full border border-border shadow-sm lg:w-60">
              <img
                src={profile.avatar}
                alt={profile.name}
                width={799}
                height={1071}
                className="block h-auto w-full object-contain"
              />
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl font-bold text-foreground">
                {profile.name}<span lang="zh-CN">（{profile.chineseName}）</span>
              </h1>
              <p className="text-sm font-medium pt-1">
                {profile.title}
              </p>
            </div>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="leading-tight">{profile.affiliation}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <a href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </div>
              {[
                { label: "Google Scholar", href: profile.social?.googleScholar },
                { label: "DBLP", href: profile.social?.dblp },
                { label: "ORCID", href: profile.social?.orcid },
              ].map(({ label, href }) => href && (
                <div key={label} className="flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <a href={href} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </div>
              ))}
            </div>
          </aside>

          {/* Right Content Area - Compact */}
          <main className="min-w-0 space-y-8">

            {/* About Section */}
            <section id="about" className="scroll-mt-4 sm:scroll-mt-16 space-y-2">
              <h2 className="text-lg font-bold border-b border-border pb-1 mb-3 uppercase tracking-wide">About</h2>
              <p className="text-justify text-foreground/90 whitespace-pre-line">
                {profile.bio.map((part, index) =>
                  typeof part === "string" ? part : (
                    <a key={index} href={part.href} className="text-primary underline underline-offset-2">
                      {part.text}
                    </a>
                  )
                )}
              </p>
            </section>

            <section
              id="opening-position"
              lang="en"
              aria-labelledby="opening-position-heading"
              className="scroll-mt-4 space-y-2 border border-red-200 border-l-4 border-l-red-700 bg-red-50 px-4 py-4 text-red-800 sm:scroll-mt-16 sm:px-5 dark:border-red-900 dark:border-l-red-400 dark:bg-red-950 dark:text-red-200"
            >
              <h2 id="opening-position-heading" className="text-xl font-bold leading-tight sm:text-[22px]">
                【Opening Position】
              </h2>
              <p className="leading-relaxed">
                I am looking forward Ph.D. students for <em>LLM-based recommendation</em>. I am looking forward self-motivated students to join us. If you are interested in my research, feel free to contact me.
              </p>
            </section>

            {/* Research Interests */}
            <section id="research-interests" className="scroll-mt-4 sm:scroll-mt-16 space-y-2">
              <h2 className="text-lg font-bold border-b border-border pb-1 mb-3 uppercase tracking-wide">Research Interests</h2>
              <div className="flex flex-wrap gap-2">
                {profile.researchInterests.map((interest, i) => (
                  <span key={interest} className="text-foreground/90">
                    {interest}{i < profile.researchInterests.length - 1 ? " • " : ""}
                  </span>
                ))}
              </div>
            </section>

            <section id="funding" aria-labelledby="funding-heading" className="scroll-mt-4 space-y-2 sm:scroll-mt-16">
              <h2 id="funding-heading" className="text-lg font-bold border-b border-border pb-1 mb-3 uppercase tracking-wide">Funding</h2>
              <ol lang="zh-CN" role="list" className="list-none space-y-2 font-bold text-foreground/90">
                {fundingProjects.map(({ title, singleLine }, index) => (
                  <li key={title} className="flex items-baseline gap-2">
                    <span aria-hidden="true" className="shrink-0 tabular-nums">({index + 1})</span>
                    <span
                      className={singleLine ? "min-w-0 overflow-x-auto whitespace-nowrap lg:text-sm" : undefined}
                      tabIndex={singleLine ? 0 : undefined}
                    >
                      {title}
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <HighlightedResearch />

            {/* Publications */}
            <section id="publications" className="scroll-mt-4 sm:scroll-mt-16 space-y-4">
              <h2 className="text-lg font-bold border-b border-border pb-1 mb-3 uppercase tracking-wide">Publications</h2>

              <div className="space-y-6">
                {/* 2024 年及之后：按年份分组 */}
                {recentYears.map(([year, pubs]) => (
                  <div key={year} className="space-y-3">
                    <h3 className="text-base font-bold text-foreground">In the Year of {year}:</h3>
                    <div className="space-y-0.5">
                      {pubs.map(renderPub)}
                    </div>
                  </div>
                ))}

                {/* 2023 年及之前：合并为一个列表，放在最后 */}
                {earlierPubs.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-foreground">Before {CUTOFF_YEAR}:</h3>
                    <div className="space-y-0.5">
                      {earlierPubs.map(renderPub)}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Footer */}
            <footer className="pt-8 pb-4 border-t border-border mt-12 text-xs text-muted-foreground text-center">
              <p>© {new Date().getFullYear()} {profile.name}. Last updated: {new Date().toLocaleDateString()}.</p>
            </footer>

          </main>
        </div>
      </div>
    </div>
  );
}
