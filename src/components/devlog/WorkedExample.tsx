import type { WorkedExample as Example } from '@/domain/devlog/expansions';

export default function WorkedExample({ example }: { example: Example }) {
  return (
    <section id="worked-example" aria-labelledby="worked-example-title"
      className="mt-9 min-w-0 scroll-mt-28 space-y-5 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 wrap-anywhere sm:p-6">
      <header>
        <p className="text-xs font-bold text-lime-900">가상 입력으로 따라 하는 설계 실험</p>
        <h2 id="worked-example-title" className="mt-2 text-xl font-black tracking-tight sm:text-2xl">{example.title}</h2>
        <p className="mt-2 text-xs leading-5 text-zinc-600">아래 결과는 주어진 규칙으로 계산하거나 판정한 값입니다. 배포된 앱에서 관찰한 결과는 아닙니다.</p>
      </header>
      <div className="space-y-2 text-sm leading-7 text-zinc-800 sm:text-base">
        <h3 className="text-sm font-bold text-zinc-950">시작 조건</h3>
        <p>{example.setup}</p>
        <h3 className="pt-2 text-sm font-bold text-zinc-950">따라 하기</h3>
        <ol className="list-decimal space-y-1 pl-5 marker:font-bold">
          {example.steps.map(step => <li key={step}>{step}</li>)}
        </ol>
      </div>
      <div className="rounded-xl border border-lime-200 bg-lime-50 p-4 text-sm leading-7 text-zinc-800 sm:text-base">
        <h3 className="text-sm font-bold text-lime-950">기대 결과</h3>
        <p className="mt-1">{example.expected}</p>
      </div>
      <div className="text-sm leading-7 text-zinc-800 sm:text-base">
        <h3 className="text-sm font-bold text-zinc-950">조건이 달라지면</h3>
        <p className="mt-1">{example.edge}</p>
      </div>
    </section>
  );
}
