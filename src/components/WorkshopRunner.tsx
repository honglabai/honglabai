"use client";

import { useState } from "react";
import { exercises } from "@/domain/board/workshops";
import type { Workshop } from "@/domain/board/workshop-types";

export default function WorkshopRunner({slug}: {slug: string}) {
  const lab = exercises.find(x => x.slug === slug);
  return lab ? <Runner key={slug} lab={lab} /> : null;
}

function Runner({lab}: {lab: Workshop}) {
  const [index, select] = useState(0);
  const example = lab.cases[index];
  const [values, setValues] = useState(example.values);
  const original = values.every((value, i) => value === example.values[i]);
  const result = lab.run(values);
  return <div className="space-y-4 leading-7 text-zinc-800">
    <p className="text-sm font-bold text-lime-800">독립 실습 · 실제 앱의 실행 결과가 아닌 교육용 예시입니다.</p>
    <h2 className="text-2xl font-black tracking-tight">{lab.title}</h2>
    <p>{lab.question}</p>
    <p className="text-sm leading-6">{lab.method}</p>
    <fieldset className="min-w-0 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:p-6">
      <legend className="px-2 text-sm font-bold">사례를 고르거나 값을 바꿔 보세요</legend>
      <div className="flex flex-wrap gap-2">
        {lab.cases.map((item, i) => <button type="button" key={item.label} aria-pressed={original && index === i}
          className="min-h-11 rounded-xl border border-zinc-300 bg-white px-3 py-2 text-left text-sm font-semibold aria-pressed:bg-zinc-950 aria-pressed:text-lime-200"
          onClick={() => {select(i); setValues(item.values);}}>{item.label}</button>)}
      </div>
      <div className="my-4 grid gap-3 sm:grid-cols-2">
        {lab.fields.map((name, i) => <label key={name} className="block min-w-0 text-sm font-bold">{name}
          <input autoComplete="off" spellCheck={false} maxLength={256} value={values[i]}
            onChange={event => setValues(values.map((v, k) => k === i ? event.target.value : v))}
            className="mt-1 block min-h-11 w-full min-w-0 rounded-xl border border-zinc-300 bg-white px-3 text-base font-normal" />
        </label>)}
      </div>
      <div role="status" className="rounded-xl bg-zinc-950 p-4 text-lime-200">
        <p className="text-xs font-bold">{original ? '사례 결과' : '바꾼 값의 결과'}</p>
        <p className="mt-1 font-bold wrap-anywhere">{result}</p>
      </div>
      {original ? <p className="mt-4 text-sm leading-6">{example.why}</p> : <div className="mt-3 text-sm">
        <p>비교 기준 · {example.label}: {example.expected}</p>
        <button type="button" onClick={() => setValues(example.values)} className="min-h-11 font-semibold underline underline-offset-4">선택한 사례로 되돌리기</button>
      </div>}
    </fieldset>
    <p><strong>다시 볼 부분</strong> · {lab.pitfall}</p>
  </div>;
}
