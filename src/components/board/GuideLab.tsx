"use client";

import { useState } from "react";

const panel = "mt-8 scroll-mt-28 rounded-2xl border border-lime-300 bg-lime-50/50 p-5 sm:p-7";
const reset = "mt-4 min-h-10 rounded-full border border-zinc-300 bg-white px-4 text-sm font-semibold hover:border-zinc-800";

export function CacheLab() {
  const [hits, setHits] = useState(40);
  const [fee, setFee] = useState(10);
  const [extra, setExtra] = useState(0);
  // 100 lookups × fee / 100 points. Keep the arithmetic in integer points.
  const total = 100 - hits + fee + extra;
  const delta = 100 - total;
  return (
    <section id="lab" className={panel} aria-labelledby="cost-title">
      <p className="text-xs font-bold uppercase tracking-wider text-lime-800">HongLabAI 실습 · 가상 요청 100건</p>
      <h2 id="cost-title" className="mt-2 text-xl font-bold">몇 건을 재사용해야 이득일까요?</h2>
      <p className="mt-3 text-sm leading-6 text-zinc-700">모델을 한 번 부를 때 1점으로 가정합니다. 100건 모두 캐시를 조회하되, 올바른 답을 재사용할 수 없으면 모델을 다시 부릅니다. 금액이나 실제 운영 통계가 아닙니다.</p>
      <div className="my-5 grid gap-4">
        <label className="text-sm font-semibold">올바르게 재사용한 요청: {hits}건
          <input type="range" min="0" max="100" value={hits} onChange={e => setHits(Number(e.target.value))} className="mt-1 block h-7 w-full accent-lime-800" />
        </label>
        <label className="text-sm font-semibold">건당 조회 비용: {(fee / 100).toFixed(2)}점
          <input type="range" min="0" max="100" value={fee} aria-valuetext={`${(fee / 100).toFixed(2)}점`} onChange={e => setFee(Number(e.target.value))} className="mt-1 block h-7 w-full accent-lime-800" />
        </label>
        <label className="text-sm font-semibold">저장·검토 등 추가 비용 합계: {extra}점
          <input type="range" min="0" max="100" value={extra} onChange={e => setExtra(Number(e.target.value))} className="mt-1 block h-7 w-full accent-lime-800" />
        </label>
      </div>
      <div role="status" className="rounded-xl bg-zinc-950 p-5 text-white">
        <p className="text-sm text-zinc-200">미사용 100점 · 사용 시 {100 - hits}점(호출) + {fee}점(조회) + {extra}점(추가)</p>
        <p className="mt-2 text-xl font-bold text-lime-200">총 {total}점 · {delta === 0 ? "비용 동일" : `${Math.abs(delta)}점 ${delta > 0 ? "절약" : "증가"}`}</p>
        <p className="mt-2 text-sm">{fee + extra >= 100 ? "이 비용 구조에서는 모두 재사용해도 더 저렴해지지 않습니다." : `최소 ${fee + extra + 1}건을 정확히 재사용해야 총비용이 줄어듭니다.`}</p>
      </div>
      <button type="button" className={reset} onClick={() => { setHits(40); setFee(10); setExtra(0); }}>예제 값으로 되돌리기</button>
    </section>
  );
}

export function RankLab() {
  const [second, setSecond] = useState("cb");
  const [k, setK] = useState(60);
  const results = ["a", "b", "c"].map(id => {
    const ranks = ["ab", second].map(list => list.indexOf(id) + 1);
    return { id, ranks, score: ranks.reduce((sum, rank) => sum + (rank ? 1 / (k + rank) : 0), 0) };
  }).filter(row => row.score > 0).sort((a,b) => b.score - a.score || a.id.localeCompare(b.id));
  return (
    <section id="lab" className={panel} aria-labelledby="rank-title">
      <p className="text-xs font-bold tracking-wider text-lime-800">HongLabAI 실습 · RRF 순위 결합</p>
      <h2 id="rank-title" className="mt-2 text-xl font-bold">두 목록의 2위가 1위를 이길까요?</h2>
      <p className="mt-3 text-sm leading-6 text-zinc-700">키워드 검색은 A → B로 고정합니다. 의미 검색의 순서를 바꿔 보세요. 각 목록에서 1 ÷ (k + 순위)를 더하고, 목록에 없으면 0점을 더합니다. 동점은 문서 이름순입니다.</p>
      <div className="my-5 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">의미 검색 순서
          <select className="mt-2 block w-full rounded-lg border border-zinc-300 bg-white p-3" value={second} onChange={e => setSecond(e.target.value)}>
            {['cb', 'ca', 'bc', 'ab', 'ba', 'c'].map(order => <option key={order} value={order}>{order.toUpperCase().split("").join(" → ")}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">순위 상수 k: {k}
          <input type="range" min="0" max="100" value={k} onChange={e => setK(Number(e.target.value))} className="mt-2 block h-10 w-full accent-lime-800" />
        </label>
      </div>
      <table className="w-full text-left text-sm tabular-nums">
        <caption className="mb-2 text-left font-bold" aria-live="polite">결합 결과: {results.map(r => r.id.toUpperCase()).join(" → ")}</caption>
        <thead><tr className="border-b border-zinc-400"><th scope="col" className="py-2">문서</th><th scope="col">키워드</th><th scope="col">의미</th><th scope="col" className="text-right">합계</th></tr></thead>
        <tbody>{results.map(row => <tr key={row.id} className="border-b border-zinc-200"><th scope="row" className="py-3">{row.id.toUpperCase()}</th>{row.ranks.map((rank, i) => <td key={i}>{rank ? `${rank}위` : "없음"}</td>)}<td className="text-right font-mono">{row.score.toFixed(5)}</td></tr>)}</tbody>
      </table>
      <p className="mt-4 text-sm leading-6 text-zinc-700">C → B에서 k를 0으로 내리면 B의 ½ + ½과 A, C의 단독 1위가 모두 1점입니다. 순위가 바뀌어도 문서가 질문에 답하는지는 별도 확인해야 합니다.</p>
      <button type="button" className={reset} onClick={() => { setSecond("cb"); setK(60); }}>예제 값으로 되돌리기</button>
    </section>
  );
}
