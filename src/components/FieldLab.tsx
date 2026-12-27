"use client";

import { useState } from "react";
import Link from "next/link";

const input = "mt-1.5 block min-h-11 w-full min-w-0 rounded-xl border border-zinc-300 bg-white px-3 py-2 text-base font-medium text-zinc-950";
const action = "min-h-11 rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-bold text-zinc-900 hover:border-lime-700";
const paths = {
  price: "/dev-log/pxguide/03-real-time-price-comparison-engine",
  time: "/dev-log/cuenote/06-script-editor-and-reading-time-estimator",
  date: "/dev-log/couponz/04-expiry-dday-engine-and-urgency-badges",
};
const labels = { price: "묶음 가격 비교", time: "발표 시간 계산", date: "쿠폰 만료일 확인" };
type Tool = keyof typeof paths;
const fields = {
  price: [["매장 낱개 가격(원)", "3000"], ["온라인 묶음 가격(원)", "8400"], ["묶음 수량(개)", "3"], ["배송비(원)", "1500"]],
  time: [["읽을 글자 수(공백 제외)", "640"], ["분당 글자 수", "320"], ["쉬는 시간 합계(초)", "20"], ["발표 제한(초)", "120"]],
  date: [["기준일(한국 날짜)", "2028-02-28"], ["쿠폰 만료일", "2028-02-29"]],
};
const guides = {
  price: ["배송비가 얼마일 때 묶음이 더 쌀까요?", "같은 용량을 같은 수량만큼 산다고 가정합니다. 온라인 총액은 묶음 가격에 배송비를 한 번 더한 값입니다. 매장 단가에 수량을 곱한 값과 비교하므로 표시 단가의 반올림은 판정에 쓰지 않습니다.", "배송비를 1,500원에서 600원으로 낮추면 두 쪽이 9,000원으로 같아집니다. 599원이면 묶음 쪽이 1원 저렴합니다. 한 개만 필요하다면 단가보다 실제 지출을 비교하세요."],
  time: ["2분 발표에서 몇 글자를 덜어낼까요?", "원고 중 30초 동안 실제로 읽은 글자 수를 두 배로 하면 분당 속도가 됩니다. 지시문과 공백은 빼세요. 글자 수를 분당 속도로 나눈 뒤 초로 바꾸고, 쉬는 시간을 더합니다.", "640자를 분당 320자로 읽고 20초를 쉬면 2분 20초입니다. 120초 안에 마치려면 533자까지만 남기세요. 숫자와 약어가 많은 원고는 소리 내어 다시 재 보세요."],
  date: ["윤년 2월 말, 오늘까지 쓸 수 있을까요?", "한국 달력의 날짜만 비교합니다. 만료일 당일은 사용 가능하다는 가정입니다. 발급처가 별도의 마감 시각이나 영업시간을 정했다면 그 안내가 우선입니다.", "만료일을 2028년 2월 29일로 고정하고 기준일을 2월 28일, 29일, 3월 1일로 바꿔 보세요. 하루 전, 당일, 하루 지남이 차례로 나옵니다. 24시간이 남았다는 의미는 아닙니다."],
};
const fmt = (x: number) => x.toLocaleString("ko-KR", { maximumFractionDigits: 2 });
function calculate(tool: Tool, raw: string[]) {
  if (tool === "date") {
    const days = raw.map(v => /^\d{4}-\d{2}-\d{2}$/.test(v) ? Date.parse(v + "T00:00:00Z") : NaN);
    const d = (days[1] - days[0]) / 86400000;
    if (!Number.isFinite(d)) return ["두 날짜를 입력하세요.", "연도는 네 자리로 입력하세요."];
    return [d === 0 ? "오늘까지 사용 가능" : d > 0 ? `만료까지 ${fmt(d)}일` : `만료일이 ${fmt(-d)}일 지났습니다`, `만료일 ${raw[1]} − 기준일 ${raw[0]} = ${d}일`];
  }
  const [a,b,c,d] = raw.map(Number);
  if (raw.some(v => !/^\d{1,8}$/.test(v)) || !a || !b || !(tool === "time" ? d : c)) {
    return ["입력값을 확인하세요.", "8자리 이하 양의 정수를 입력하세요. 배송비와 쉬는 시간만 0이 가능합니다."];
  }
  if (tool === "time") {
    const seconds = Math.ceil(a * 60 / b) + c;
    const room = Math.floor(Math.max(0, d - c) * b / 60);
    return [`${fmt(Math.floor(seconds / 60))}분 ${seconds % 60}초 · ${seconds === d ? "시간 일치" : `${fmt(Math.abs(seconds-d))}초 ${seconds > d ? "초과" : "여유"}`}`, c >= d ? "쉬는 시간만으로 제한 시간에 도달합니다. 먼저 쉬는 시간을 줄이세요." : `낭독 ${fmt(seconds-c)}초(올림) + 휴식 ${fmt(c)}초. 최대 ${fmt(room)}자${room < a ? `로 ${fmt(a-room)}자를 줄이세요.` : "까지 읽을 수 있습니다."}`];
  }
  const diff = b + d - a * c;
  return [diff === 0 ? "두 곳의 총액이 같습니다" : `${diff > 0 ? "매장" : "온라인"}이 ${fmt(Math.abs(diff))}원 저렴`, `매장 ${fmt(a*c)}원 · 온라인 ${fmt(b+d)}원(개당 ${fmt((b+d)/c)}원). ${a*c < b ? "무료 배송이어도 매장이 저렴합니다." : `배송비 ${fmt(a*c-b)}원에서 총액이 같습니다.`}`];
}

function Calculator({ tool, article }: { tool: Tool; article: boolean }) {
  const defaults = fields[tool].map(f => f[1]);
  const [values, setValues] = useState(defaults);
  const [title, method, example] = guides[tool];
  const [result, detail] = calculate(tool, values);
  return <div className="mt-5 grid min-w-0 gap-6 rounded-3xl border border-zinc-200 bg-white p-5 sm:p-7 lg:grid-cols-2">
    <div className="min-w-0">
      <h3 className="text-xl font-bold leading-snug tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-zinc-700">{method}</p>
      <p className="mt-4 border-l-4 border-lime-400 pl-4 text-sm leading-6 text-zinc-800"><strong>예제 검산</strong><br />{example}</p>
      {!article && <Link className="mt-5 inline-block text-sm font-bold text-lime-800 underline underline-offset-4" href={paths[tool]}>계산 규칙과 구현 사례 읽기</Link>}
    </div>
    <div className="min-w-0">
      <div className="grid gap-3 sm:grid-cols-2">{fields[tool].map(([label], i) => <label key={label} className="min-w-0 text-sm font-semibold">{label}
        <input className={input} type={tool === "date" ? "date" : "text"} inputMode={tool === "date" ? undefined : "numeric"} value={values[i]} onChange={e => setValues(values.map((v,j) => i === j ? e.target.value : v))} />
      </label>)}</div>
      <div role="status" className="my-4 rounded-2xl bg-zinc-950 p-5 text-white"><p className="text-xl font-bold text-lime-200">{result}</p><p className="mt-2 text-sm leading-6">{detail}</p></div>
      <button type="button" className={action} onClick={() => setValues(defaults)}>예제 값 복원</button>
    </div>
  </div>;
}

export function FieldLab({ path }: { path?: string }) {
  const [chosen, setChosen] = useState<Tool>("price");
  const keys = Object.keys(paths) as Tool[];
  const tool = path ? keys.find(k => paths[k] === path) : chosen;
  if (!tool) return null;
  return <section id="field-lab" aria-labelledby="lab-heading" className="mx-auto max-w-6xl scroll-mt-28 py-8">
    <p className="mb-2 text-sm font-bold tracking-wide text-lime-800">홍랩AI 실습실 · 2026. 12. 27.</p>
    <h2 id="lab-heading" className="text-2xl font-black tracking-tight sm:text-3xl">{path ? labels[tool] : "생활 속 계산을 직접 검산해 보세요"}</h2>
    <p className="my-4 text-sm leading-6 text-zinc-700">가상의 예제입니다. 입력값은 이 화면에서만 계산하며 저장하지 않습니다.</p>
    {!path && <div className="flex flex-wrap gap-2">{keys.map(k => <button type="button" key={k} aria-pressed={tool === k} className={tool === k ? "min-h-11 rounded-full bg-zinc-950 px-4 text-sm font-bold text-lime-200" : action} onClick={() => setChosen(k)}>{labels[k]}</button>)}</div>}
    <Calculator key={tool} tool={tool} article={!!path} />
  </section>;
}

export function CheckRecord({ title, checks, expected, url }: { title: string; checks: string[]; expected: string; url: string }) {
  const [states, setStates] = useState(checks.map(() => "미확인"));
  const [memo, setMemo] = useState("");
  const report = [title, url, "", ...checks.map((c,i) => `[${states[i]}] ${c}`), "", "기대 동작", expected, "", "관찰한 결과", memo.trim() || "미기록"].join("\n");
  return <section className="my-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-5" aria-label="내 점검 기록">
    <h3 className="font-bold">내 점검 기록</h3>
    <p className="mt-2 text-sm leading-6 text-zinc-700">직접 확인한 항목만 표시하세요. 코드나 장비가 없어 판단하기 어렵다면 미확인으로 두세요. 기록은 전송되지 않으며 페이지를 떠나기 전에 파일로 저장할 수 있습니다.</p>
    {checks.map((c,i) => <label key={c} className="mt-3 grid items-center gap-2 border-t border-zinc-200 pt-3 text-sm leading-6 sm:grid-cols-[1fr_8rem]">{c}
      <select className={input} value={states[i]} onChange={e => setStates(states.map((v,j) => i === j ? e.target.value : v))}>{["미확인", "일치", "차이 있음"].map(s => <option key={s}>{s}</option>)}</select>
    </label>)}
    <label className="mt-5 block text-sm font-bold">관찰한 결과 (개인정보 제외)<textarea value={memo} maxLength={2000} onChange={e=>setMemo(e.target.value)} rows={3} className={input} placeholder="기기와 브라우저, 재현 순서, 예상과 다른 점을 적으세요." /></label>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><span role="status" className="text-sm">확인 {states.filter(s=>s!=="미확인").length}/{checks.length} · 차이 {states.filter(s=>s==="차이 있음").length}건</span>
      <button type="button" className={action} onClick={() => {
        const blob = new Blob(["\uFEFF",report],{type:"text/plain;charset=utf-8"});
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
        a.download = `honglab-${url.split("/").slice(-2).join("-")}.txt`; a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href), 10000);
      }}>점검표 저장 (.txt)</button>
    </div>
  </section>;
}
