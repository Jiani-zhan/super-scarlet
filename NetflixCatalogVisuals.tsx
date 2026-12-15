import type { ReactNode } from "react";
import { useLang } from "./i18n";
import {
  NETFLIX_CATEGORIES,
  NETFLIX_CATEGORY_ROW_TOTAL,
  NETFLIX_COUNTRY_CREDITS,
  NETFLIX_COUNTRY_ROW_TOTAL,
  NETFLIX_FORMAT_COUNTS,
  NETFLIX_RATINGS,
  NETFLIX_TITLE_TOTAL,
  NETFLIX_YEAR_ADDED,
} from "./netflixCatalogData";

const number = (value: number) => value.toLocaleString("en-US");
const maxCountry = NETFLIX_COUNTRY_CREDITS[0].value;
const maxCategory = NETFLIX_CATEGORIES[0].value;
const maxRating = NETFLIX_RATINGS[0].value;
const yearPlot = {
  left: 26,
  right: 714,
  top: 16,
  bottom: 214,
  max: 2200,
};

function RankingBars({
  entries,
  max,
  unit,
  ariaLabel,
}: {
  entries: { name: string; value: number }[];
  max: number;
  unit: string;
  ariaLabel: string;
}) {
  return (
    <ol aria-label={ariaLabel} className="mt-5 space-y-3">
      {entries.map((entry) => (
        <li
          key={entry.name}
          title={`${entry.name}: ${number(entry.value)} ${unit}`}
          className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)_auto] items-center gap-2 sm:gap-3"
        >
          <span className="break-words text-xs leading-4 text-black/80 sm:text-sm">{entry.name}</span>
          <span aria-hidden="true" className="h-3 min-w-0 overflow-hidden bg-black/5">
            <span
              className="block h-full border-r border-black/30 bg-primary"
              style={{ width: `${Math.max(1, (entry.value / max) * 100)}%` }}
            />
          </span>
          <strong className="min-w-10 text-right font-mono text-xs tabular-nums sm:text-sm">{number(entry.value)}</strong>
        </li>
      ))}
    </ol>
  );
}

function ChartFigure({
  title,
  question,
  unit,
  takeaway,
  children,
}: {
  title: string;
  question: string;
  unit: string;
  takeaway: string;
  children: ReactNode;
}) {
  return (
    <figure className="min-w-0 border border-black/10 bg-white p-4 md:p-6">
      <figcaption>
        <h4 className="font-display text-lg font-bold md:text-xl">{title}</h4>
        <p className="mt-1 text-sm font-medium leading-6 text-black/80">{question}</p>
        <p className="text-xs leading-5 text-[#666]">{unit}</p>
      </figcaption>
      {children}
      <p className="mt-5 border-l-2 border-primary pl-3 text-sm leading-6 text-[#444]">{takeaway}</p>
    </figure>
  );
}

export function NetflixCatalogVisuals() {
  const { t, lang } = useLang();
  const formats = NETFLIX_FORMAT_COUNTS.map((item) => ({
    label: t(item.key),
    value: item.value,
  }));
  const countries = NETFLIX_COUNTRY_CREDITS.map((item) => ({
    name: t(item.key),
    value: item.value,
  }));
  const categories = NETFLIX_CATEGORIES.map((item) => ({
    name: t(item.key),
    value: item.value,
  }));
  const points = NETFLIX_YEAR_ADDED.map((entry, index) => {
    const x = yearPlot.left + (index / (NETFLIX_YEAR_ADDED.length - 1)) * (yearPlot.right - yearPlot.left);
    const y = yearPlot.bottom - (entry.value / yearPlot.max) * (yearPlot.bottom - yearPlot.top);
    return { ...entry, x, y };
  });
  const yearPath = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  const ticks = [0, 1000, 2000];
  const yearXAxisTicks = [2008, 2012, 2016, 2021];

  return (
    <section aria-labelledby="netflix-findings-heading" className="border-t border-black/10 pt-7">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <h3 id="netflix-findings-heading" className="font-display text-xl font-bold md:text-2xl">{t("netflix_findings_label")}</h3>
        <span className="font-mono text-xs text-[#666]">
          {lang === "zh"
            ? `${number(NETFLIX_TITLE_TOTAL)}${t("netflix_total_label")}`
            : `${t("netflix_total_label")}: ${number(NETFLIX_TITLE_TOTAL)}`}
        </span>
      </div>
      <p className="mb-6 max-w-3xl text-sm leading-6 text-[#555]">{t("netflix_chart_caption")}</p>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ChartFigure
          title={t("netflix_format_title")}
          question={t("netflix_format_question")}
          unit={t("netflix_format_subtitle")}
          takeaway={t("netflix_format_takeaway")}
        >
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <svg
              viewBox="0 0 160 160"
              role="img"
              aria-label={t("netflix_format_chart_aria")}
              className="h-44 w-44 max-w-full"
            >
              <circle cx="80" cy="80" r="58" fill="none" stroke="#a3a3a3" strokeWidth="26" />
              <circle
                cx="80"
                cy="80"
                r="58"
                fill="none"
                stroke="#d4ff00"
                strokeWidth="26"
                strokeDasharray={`${2 * Math.PI * 58 * (formats[0].value / NETFLIX_TITLE_TOTAL)} ${2 * Math.PI * 58 * (1 - formats[0].value / NETFLIX_TITLE_TOTAL)}`}
                transform="rotate(-90 80 80)"
              />
              <title>{t("netflix_format_chart_aria")}</title>
            </svg>
            <ul className="space-y-3">
              {formats.map((entry, index) => (
                <li key={entry.label} className="flex items-start gap-2 text-sm leading-6">
                  <span aria-hidden="true" className={`mt-1.5 h-3 w-3 shrink-0 border border-black ${index === 0 ? "bg-primary" : "bg-neutral-400"}`} />
                  <span>{entry.label}: <strong>{number(entry.value)}</strong> · {((entry.value / NETFLIX_TITLE_TOTAL) * 100).toFixed(1)}%</span>
                </li>
              ))}
            </ul>
          </div>
        </ChartFigure>

        <ChartFigure
          title={t("netflix_year_title")}
          question={t("netflix_year_question")}
          unit={t("netflix_year_subtitle")}
          takeaway={t("netflix_year_takeaway")}
        >
          <div className="mt-5">
            <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2">
              <div className="relative text-right" aria-hidden="true">
                {ticks.map((tick) => {
                  const y = yearPlot.bottom - (tick / yearPlot.max) * (yearPlot.bottom - yearPlot.top);
                  return (
                    <span
                      key={tick}
                      className="absolute right-0 -translate-y-1/2 font-mono text-[10px] leading-none tabular-nums text-[#666]"
                      style={{ top: `${(y / 240) * 100}%` }}
                    >
                      {number(tick)}
                    </span>
                  );
                })}
              </div>
              <svg
                viewBox="0 0 740 240"
                role="img"
                aria-label={t("netflix_year_chart_aria")}
                className="block h-auto min-w-0 w-full"
              >
                <title>{t("netflix_year_chart_aria")}</title>
                {ticks.map((tick) => {
                  const y = yearPlot.bottom - (tick / yearPlot.max) * (yearPlot.bottom - yearPlot.top);
                  return <line key={tick} x1={yearPlot.left} y1={y} x2={yearPlot.right} y2={y} stroke="#111111" strokeOpacity="0.12" />;
                })}
                <line x1={yearPlot.left} y1={yearPlot.bottom} x2={yearPlot.right} y2={yearPlot.bottom} stroke="#111111" strokeOpacity="0.55" />
                <path d={yearPath} fill="none" stroke="#111111" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
                {points.map((point) => (
                  <circle
                    key={point.year}
                    cx={point.x}
                    cy={point.y}
                    r={point.year >= 2019 ? 6 : 4.5}
                    fill="#d4ff00"
                    stroke="#111111"
                    strokeWidth="1.5"
                  >
                    <title>{`${point.year}${point.year === 2021 ? "*" : ""}: ${number(point.value)} ${t("netflix_added_title_count")}`}</title>
                  </circle>
                ))}
              </svg>
            </div>
            <div className="mt-1 grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2">
              <div aria-hidden="true" />
              <div className="relative h-4 font-mono text-[10px] tabular-nums text-[#666]" aria-hidden="true">
                {yearXAxisTicks.map((year) => {
                  const point = points.find((item) => item.year === year);
                  if (!point) return null;
                  const translate = year === 2008 ? "translateX(0)" : year === 2021 ? "translateX(-100%)" : "translateX(-50%)";
                  return (
                    <span
                      key={year}
                      className="absolute top-0 whitespace-nowrap"
                      style={{ left: `${(point.x / 740) * 100}%`, transform: translate }}
                    >
                      {year}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
          <ol aria-label={t("netflix_year_values_aria")} className="mt-3 grid grid-cols-7 gap-y-2 border-t border-black/10 pt-3">
            {NETFLIX_YEAR_ADDED.map((entry) => (
              <li key={entry.year} className="min-w-0 text-center font-mono text-[10px] leading-4 tabular-nums sm:text-xs">
                <span className="block text-black/55">{entry.year}{entry.year === 2021 ? "*" : ""}</span>
                <strong className="block">{number(entry.value)}</strong>
              </li>
            ))}
          </ol>
        </ChartFigure>

        <ChartFigure
          title={t("netflix_country_title")}
          question={t("netflix_country_question")}
          unit={`${t("netflix_country_subtitle")} · ${number(NETFLIX_COUNTRY_ROW_TOTAL)} ${t("netflix_source_rows")}`}
          takeaway={t("netflix_country_takeaway")}
        >
          <RankingBars
            entries={countries}
            max={maxCountry}
            unit={t("netflix_country_credits")}
            ariaLabel={t("netflix_country_chart_aria")}
          />
        </ChartFigure>

        <ChartFigure
          title={t("netflix_category_title")}
          question={t("netflix_category_question")}
          unit={`${t("netflix_category_subtitle")} · ${number(NETFLIX_CATEGORY_ROW_TOTAL)} ${t("netflix_source_rows")}`}
          takeaway={t("netflix_category_takeaway")}
        >
          <RankingBars
            entries={categories}
            max={maxCategory}
            unit={t("netflix_category_assignments")}
            ariaLabel={t("netflix_category_chart_aria")}
          />
        </ChartFigure>

        <ChartFigure
          title={t("netflix_rating_title")}
          question={t("netflix_rating_question")}
          unit={t("netflix_rating_subtitle")}
          takeaway={t("netflix_rating_takeaway")}
        >
          <RankingBars
            entries={NETFLIX_RATINGS.map((entry) => ({
              name: entry.rating === "Unknown" ? t("netflix_unknown_rating") : entry.rating,
              value: entry.value,
            }))}
            max={maxRating}
            unit={t("netflix_title_count")}
            ariaLabel={t("netflix_rating_chart_aria")}
          />
        </ChartFigure>
      </div>
      <p className="mt-5 text-sm leading-6 text-[#555]">{t("netflix_source_note")}</p>
    </section>
  );
}
