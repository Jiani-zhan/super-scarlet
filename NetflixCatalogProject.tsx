import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CatalogShift } from "./AnalyticsStudies";
import { useLang } from "./i18n";
import { NetflixCatalogVisuals } from "./NetflixCatalogVisuals";
import {
  NETFLIX_FORMAT_COUNTS,
  NETFLIX_TITLE_TOTAL,
  NETFLIX_COUNTRY_ROW_TOTAL,
  NETFLIX_CATEGORY_ROW_TOTAL,
} from "./netflixCatalogData";

export function NetflixCatalogProject() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], summary, [tabindex]:not([tabindex="-1"])',
      );
      const items = focusable ? Array.from(focusable) : [];
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) {
        event.preventDefault();
      } else if (event.shiftKey && (document.activeElement === first || !dialogRef.current?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [open]);

  const formats = NETFLIX_FORMAT_COUNTS.map((item) => ({
    name: t(item.key),
    value: item.value,
  }));
  const movieShare = formats[0].value / NETFLIX_TITLE_TOTAL;
  const donutRadius = 58;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const movieArc = donutCircumference * movieShare;
  const renderFormatChart = (compact = false) => (
    <svg
      viewBox="0 0 160 160"
      role="img"
      aria-label={t("netflix_format_chart_aria")}
      className={compact ? "h-full w-full" : "h-[210px] w-full max-w-[320px]"}
    >
      <circle cx="80" cy="80" r={donutRadius} fill="none" stroke="#a3a3a3" strokeWidth="26" />
      <circle
        cx="80"
        cy="80"
        r={donutRadius}
        fill="none"
        stroke="#d4ff00"
        strokeWidth="26"
        strokeDasharray={`${movieArc} ${donutCircumference - movieArc}`}
        transform="rotate(-90 80 80)"
      />
    </svg>
  );

  return (
    <>
      <article className="flex h-full flex-col border border-black/10 bg-white p-5 transition-colors hover:border-primary md:p-6">
        <div className="mb-5 flex aspect-[16/10] items-center gap-2 overflow-hidden border border-black/10 bg-[#f2f1ea] p-3 sm:gap-4 sm:p-5">
          <div className="h-full min-w-0 basis-[46%]">
            {renderFormatChart(true)}
          </div>
          <div className="min-w-0 flex-1 border-l border-black/15 pl-3 sm:pl-5">
            <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.16em] text-black/50 sm:text-[10px]">{t("netflix_format_title")}</p>
            <div className="space-y-3">
              {formats.map((entry, index) => (
                <div key={entry.name} className="flex items-start gap-2">
                  <span aria-hidden="true" className={`mt-1 h-2.5 w-2.5 shrink-0 border border-black ${index === 0 ? "bg-primary" : "bg-neutral-400"}`} />
                  <span className="min-w-0 text-[10px] leading-4 text-black/70 sm:text-xs">
                    <strong className="block font-mono text-black">{((entry.value / NETFLIX_TITLE_TOTAL) * 100).toFixed(1)}%</strong>
                    {entry.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="border border-black/15 px-2.5 py-1 font-mono text-[10px] tracking-wide text-black/65">{t("netflix_academic_label")}</span>
          <span className="border border-black/15 px-2.5 py-1 font-mono text-[10px] tracking-wide text-black/65">{t("netflix_tableau_label")}</span>
        </div>
        <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">{t("netflix_project_title")}</h3>
        <p className="mt-3 flex-1 text-base leading-7 text-black/70">{t("netflix_card_summary")}</p>
        <button
          type="button"
          ref={openerRef}
          onClick={() => setOpen(true)}
          className="mt-6 flex w-full items-center justify-between gap-3 border border-black/20 px-4 py-3 text-left text-black/85 transition-colors hover:border-primary hover:bg-primary hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <span className="font-mono text-sm tracking-wide">{t("netflix_open_case")}</span>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
        </button>
      </article>

      <AnimatePresence>
        {open && (
          <motion.div
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 md:p-10"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              ref={dialogRef}
              aria-modal="true"
              aria-labelledby="netflix-case-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="max-h-[94vh] w-full max-w-6xl overflow-y-auto bg-white text-black"
              onClick={(event) => event.stopPropagation()}
            >
              <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-black/10 bg-white px-5 py-4 md:px-8">
                <div className="min-w-0">
                  <div className="flex flex-wrap gap-2">
                    <span className="border border-black/15 px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-[#666]">{t("netflix_tableau_label")}</span>
                    <span className="border border-black/15 px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-[#666]">{t("netflix_academic_label")}</span>
                  </div>
                  <h2 id="netflix-case-title" className="mt-1 font-display text-xl font-bold md:text-2xl">{t("netflix_project_title")}</h2>
                </div>
                <button
                  type="button"
                  ref={closeRef}
                  aria-label={t("netflix_close_case")}
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-black/15 font-mono text-sm transition-colors hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  ✕
                </button>
              </header>

              <div className="space-y-10 px-5 py-7 md:px-10 md:py-10">
                <section aria-labelledby="netflix-question-heading">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#666]">{t("netflix_question_label")}</p>
                  <h3 id="netflix-question-heading" className="mt-3 max-w-4xl font-display text-2xl font-bold leading-tight md:text-3xl">{t("netflix_question")}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#666]">{t("netflix_project_date")}</p>
                </section>

                <section aria-labelledby="netflix-my-work-heading" className="border-t border-black/10 pt-7">
                  <h3 id="netflix-my-work-heading" className="font-display text-xl font-bold">{t("netflix_my_work_label")}</h3>
                  <p className="mt-3 max-w-4xl text-base leading-7 text-[#333]">{t("netflix_my_work")}</p>
                </section>

                <CatalogShift zh={lang === "zh"} />
                <NetflixCatalogVisuals />

                <section aria-labelledby="netflix-interpretation-heading" className="grid grid-cols-1 gap-6 border-t border-black/10 pt-7 md:grid-cols-2">
                  <div>
                    <h3 id="netflix-interpretation-heading" className="font-display text-xl font-bold">{t("netflix_interpretation_label")}</h3>
                    <p className="mt-3 text-base leading-7 text-[#333]">{t("netflix_interpretation")}</p>
                    <p className="mt-4 border-l-2 border-primary pl-4 text-sm leading-6 text-[#555]">{t("netflix_limitations")}</p>
                  </div>
                  <div className="bg-black p-5 text-white md:p-6">
                    <h3 className="font-display text-xl font-bold text-primary">{t("netflix_next_questions_label")}</h3>
                    <p className="mt-3 text-base leading-7 text-white/85">{t("netflix_next_questions")}</p>
                  </div>
                </section>

                <section aria-labelledby="netflix-method-heading" className="border-t border-black/10 pt-7">
                  <div className="max-w-4xl">
                    <h3 id="netflix-method-heading" className="font-display text-xl font-bold md:text-2xl">{t("netflix_method_label")}</h3>
                    <p className="mt-3 text-base leading-7 text-[#333]">{t("netflix_method_intro")}</p>
                  </div>
                  <h4 className="mt-6 font-display text-base font-bold">{t("netflix_sources_label")}</h4>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                      { name: t("netflix_source_titles"), rows: NETFLIX_TITLE_TOTAL },
                      { name: t("netflix_source_countries"), rows: NETFLIX_COUNTRY_ROW_TOTAL },
                      { name: t("netflix_source_genres"), rows: NETFLIX_CATEGORY_ROW_TOTAL },
                    ].map((source) => (
                      <div key={source.name} className="border border-black/10 bg-[#f7f7f3] p-4">
                        <p className="text-sm font-medium text-[#555]">{source.name}</p>
                        <p className="mt-2 font-mono text-xl font-bold tabular-nums">{source.rows.toLocaleString("en-US")}</p>
                        <p className="text-xs text-[#666]">{t("netflix_source_rows")}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#666]">{t("netflix_method_separation")}</p>

                  <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="border border-black/10 p-4 md:p-5">
                      <h4 className="font-display font-bold">{t("netflix_formula_count_label")}</h4>
                      <code className="mt-3 block overflow-x-auto bg-black px-3 py-2 font-mono text-sm text-primary">COUNTD([show_id])</code>
                      <p className="mt-3 text-sm leading-6 text-[#555]">{t("netflix_formula_count_purpose")}</p>
                    </div>
                    <div className="border border-black/10 p-4 md:p-5">
                      <h4 className="font-display font-bold">{t("netflix_formula_year_label")}</h4>
                      <code className="mt-3 block overflow-x-auto bg-black px-3 py-2 font-mono text-sm text-primary">DATEPART('year', [date_added])</code>
                      <p className="mt-3 text-sm leading-6 text-[#555]">{t("netflix_formula_year_purpose")}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-[#555]">{t("netflix_method_filters")}</p>
                  <div className="mt-5 border-l-2 border-primary pl-4">
                    <h4 className="font-display font-bold">{t("netflix_workbook_label")}</h4>
                    <p className="mt-2 text-sm leading-6 text-[#555]">{t("netflix_workbook_detail")}</p>
                  </div>
                </section>

                <details className="group/netflix border border-black/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-mono text-sm font-bold tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                    {t("netflix_method_details")}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 rotate-90 text-primary transition-transform group-open/netflix:-rotate-90" />
                  </summary>
                  <div className="space-y-7 border-t border-black/10 p-5 md:p-7">
                    <section>
                      <h4 className="font-display text-lg font-bold">{t("netflix_data_preparation_label")}</h4>
                      <p className="mt-3 text-sm leading-6 text-[#444]">{t("netflix_data_preparation")}</p>
                      <p className="mt-3 text-sm leading-6 text-[#666]">{t("netflix_missing_data")}</p>
                    </section>
                    <section>
                      <h4 className="font-display text-lg font-bold">{t("netflix_more_findings_label")}</h4>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#444]">
                        <li>{t("netflix_genre_finding")}</li>
                        <li>{t("netflix_rating_finding")}</li>
                        <li>{t("netflix_year_finding")}</li>
                      </ul>
                    </section>
                  </div>
                </details>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
