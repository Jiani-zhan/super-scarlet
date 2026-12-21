import { useState } from "react";

// Each pair is [published menu entries, distinct item IDs]. The week includes all meal periods.
const halls = [
  ["104West!",200,109,110,66,90,65],
  ["Becker House",812,245,233,99,264,124],
  ["Cook House",341,161,28,28,185,118],
  ["Jansen’s at Bethe",448,216,130,78,154,97],
  ["Keeton House",152,116,17,17,121,94],
  ["Morrison",881,235,292,114,350,144],
  ["North Star",389,186,31,31,277,140],
  ["Okenshields",431,201,292,157,139,86],
  ["Risley",326,105,166,77,160,77],
  ["Rose House",273,124,26,26,191,100]
] as const;

export function DiningStudy({ zh }: { zh: boolean }) {
  const [meal, setMeal] = useState(0);
  const [metric, setMetric] = useState(0);
  const pick = (en: string, cn: string) => zh ? cn : en;
  const value = (row: typeof halls[number]) => Number(row[2 + meal * 2 - metric]);
  const order = [...halls].sort((a,b) => value(b) - value(a));
  const modes = zh ? ["不同菜名","菜单条目"] : ["Distinct names","Entries"];
  const toggle = (labels: string[], current: number, select: (index: number) => void, label: string) => (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1">
      {labels.map((text,i) => <button type="button" key={text} aria-pressed={current === i}
        className="border border-black/20 px-3 py-2 text-sm focus-visible:outline-2"
        style={{background:current===i?"#111":"white",color:current===i?"#d4ff00":"#111"}}
        onClick={() => select(i)}>{text}</button>)}
    </div>
  );
  return <article className="border border-black/15 bg-white p-5 md:col-span-2 md:p-7" id="cornell-dining">
    <div className="grid gap-7 lg:grid-cols-2">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest">Power BI · Cornell Dining · 19–25 Oct 2026</p>
        <h3 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">{pick("Which dining hall has the most variety?","哪家食堂的选择最多？")}</h3>
        <p className="mt-4 leading-7">{pick("Morrison listed 881 entries across the week, but Becker offered 245 distinct names, ten more than Morrison. Counting repeats changed the winner.","一周内 Morrison 的菜单条目最多，共 881 条。按菜名去重后，Becker 以 245 种居首，比 Morrison 多 10 种。是否计入重复条目，改变了排名。")}</p>
        <p className="mt-4 text-sm leading-6 text-black/70">{pick("I linked five tables in Power BI and used DAX to count entries, distinct items and scheduled meals. Switch metrics to see how repeat listings affect the ranking.","我在 Power BI 中关联五张表，用 DAX 统计菜单条目、不同菜名和计划供餐场次。切换指标，比较重复出现的菜品如何影响排名。")}</p>
        <div className="mt-5 flex flex-wrap gap-3">{toggle(zh?["全部餐次","午餐","晚餐"]:["All meals","Lunch","Dinner"],meal,setMeal,pick("Meal period","餐次"))}{toggle(modes,metric,setMetric,pick("Metric","指标"))}</div>
        <p className="mt-5 text-xs leading-5 text-black/60">{pick("Source: Cornell Dining Now. Of 159 scheduled meals, 157 had menu entries. Counts include drinks and condiments. Schedules differ by hall. These are planned offerings, not sales.","来源为 Cornell Dining Now。159 场计划供餐中有 157 场列出菜单，含饮品和调味品。各食堂供餐场次不同，数据仅代表计划供应，不能推断销量。")}</p>
      </div>
      <div className="bg-[#f2f1ea] p-4 sm:p-6">
        <p className="mb-4 font-mono text-xs uppercase tracking-wider" aria-live="polite">{modes[metric]} · {order[0][0]} · {value(order[0])}</p>
        <ol className="space-y-3">{order.map(row=><li key={row[0]} style={{display:"grid",gridTemplateColumns:"minmax(80px, 34%) 1fr 3ch",alignItems:"center",gap:"8px"}} className="text-xs sm:text-sm">
          <span>{row[0]}</span><span aria-hidden="true" style={{width:(100*value(row)/value(order[0]))+"%",height:12,background:value(row)===value(order[0])?"#d4ff00":"#222",border:"1px solid #222"}}/><span className="text-right font-mono">{value(row)}</span>
        </li>)}</ol>
      </div>
    </div>
  </article>;
}

export function CatalogShift({ zh }: { zh: boolean }) {
  return <section className="mb-6 border border-black/15 bg-white p-5">
    <p className="font-mono text-xs uppercase tracking-widest">Tableau · 2019 → 2020</p>
    <h4 className="my-3 font-display text-2xl font-bold">{zh?"新增内容减少，变化来自哪里？":"What drove the drop in additions?"}</h4>
    <div className="overflow-x-auto">
      <table className="w-full text-right text-sm tabular-nums">
        <thead><tr><th className="text-left">{zh?"类型":"Format"}</th><th>2019</th><th>2020</th><th>{zh?"变化":"Change"}</th></tr></thead>
        <tbody>{[[zh?"电影":"Movies","1,424","1,284","−140"],[zh?"剧集":"TV shows","592","595","+3"],[zh?"合计":"Total","2,016","1,879","−137"]].map(([label,a,b,delta])=><tr className="border-t border-black/15" key={label}><th scope="row" className="py-2 text-left">{label}</th><td>{a}</td><td>{b}</td><td><strong style={{background:"#d4ff00",color:"#111",padding:"0 4px"}}>{delta}</strong></td></tr>)}</tbody>
      </table>
    </div>
    <p className="mt-3 text-sm leading-6">{zh?"按上架年份统计，电影少了 140 部，剧集多了 3 部，因此总数减少 137 部。数据来自 2021 年 9 月的片库快照，不含下架历史，不能用来推断净增长或观众偏好。":"Movie additions fell by 140 while TV additions rose by three. This comparison counts titles by date added in the September 2021 snapshot. It cannot tell us how many titles left the catalog or what people watched."}</p>
  </section>;
}
