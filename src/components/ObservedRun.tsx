import Image from "next/image";

const runs = {
  pxguide: {
    title: "‘23% 저렴’은 어느 가격을 기준으로 할까요?",
    source: "PX 구매 가이드 · 크라운제과 마이쮸 핑크리치 44g",
    url: "https://pxguide.honglabai.com/products/catalog-36722/",
    setup: "크라운제과 마이쮸 핑크리치 44g 상세 페이지를 열자마자 ‘가격 비교’ 칸을 읽고, 로딩이 끝난 뒤 같은 칸을 다시 봤습니다.",
    result: "처음에는 PX 450원, 쿠팡 699원이었습니다. 로딩 후 PX는 450원 그대로였고 쿠팡은 584원으로 바뀌었습니다. 이때 ‘23% 저렴 · 134원 차이’가 표시됐습니다.",
    images: [
      {
        src: "/workshops/unit-page.jpg",
        width: 342,
        height: 239,
        alt: "가격 비교 표에 PX가 450원, 쿠팡가 584원, 23% 저렴, 134원 차이라고 적힌 화면",
        caption: "로딩 후 가격 비교 화면입니다. 처음 본 699원은 이 캡처에 없습니다.",
      },
    ],
    calculation: "584원에서 450원을 빼면 134원입니다. 이 차액을 쿠팡가로 나누면 134 ÷ 584 × 100 ≈ 22.95%로, 정수로 반올림한 23%와 맞습니다. 처음 본 699원을 쓰면 약 35.6%가 됩니다.",
    limit: "화면만으로는 금액이 바뀐 원인을 알 수 없습니다. 이 기록은 실제 판매가나 재고를 보장하지 않습니다.",
    repeat: "같은 상품의 중량이 44g인지 확인한 뒤, 처음 보인 두 가격과 로딩 후 두 가격을 따로 적어 보세요. 각 시점의 차액을 그때의 쿠팡가로 나눠 화면의 비율과 비교하세요.",
  },
  cuenote: {
    title: "원고는 그대로인데 남은 시간이 6초에서 8초로 늘어난 이유",
    source: "큐노트 · 프롬프터",
    url: "https://cuenote.zeromorow.chatgpt.site/",
    setup: "예시 원고를 기본 글자 크기로 열고 읽는 위치는 ‘중앙’, 대기는 ‘바로’로 뒀습니다. 진행률 0%에서 속도만 바꿨습니다.",
    result: "‘예상 남은 시간’은 1.0x에서 6초, 0.75x에서 8초였습니다. 다시 1.0x로 돌리자 6초로 돌아왔습니다.",
    images: [
      {
        src: "/workshops/pace-base.jpg",
        width: 188,
        height: 30,
        alt: "예상 남은 시간 00:06",
        caption: "1.0x · 변경 전",
      },
      {
        src: "/workshops/pace-slow.jpg",
        width: 188,
        height: 30,
        alt: "예상 남은 시간 00:08",
        caption: "0.75x · 속도를 낮춘 뒤",
      },
    ],
    calculation: "같은 거리를 원래 속도의 75%로 움직인다고 보면 6초 ÷ 0.75 = 8초입니다. 속도는 25% 줄었지만 예상 시간은 약 33% 늘었습니다.",
    limit: "이 숫자는 프롬프터가 표시한 예상치입니다. 글자 수와 분당 낭독량으로 계산한 발표 시간도, 사람이 소리 내어 읽은 실측 시간도 아닙니다.",
    repeat: "브라우저 화면을 390 × 844px로 맞추고 같은 예시 원고를 맨 처음에 두세요. 재생하지 않은 채 1.0x → 0.75x → 1.0x 순서로 바꾸며 첫 값과 마지막 값이 같은지 확인하세요.",
  },
  miliyday: {
    title: "8월 31일을 입대일로 넣으면 윤년 2월을 어떻게 지날까요?",
    source: "슬기로운 병영생활 · 전역일 계산기",
    url: "https://miliyday.vercel.app/",
    setup: "프로필을 저장하지 않고 ‘전역일 계산기’에서 육군을 선택했습니다. 가상의 입대일은 2026년 8월 31일로 정했습니다.",
    result: "진행 막대 아래에 ‘전역일 2028.03.02 08:00 (한국)’이 표시됐습니다. 2028년 2월의 마지막 날인 29일에서 이틀 뒤입니다.",
    images: [
      {
        src: "/workshops/month-edge.jpg",
        width: 355,
        height: 265,
        alt: "육군, 입대일 2026년 8월 31일을 선택한 계산기 하단에 전역일 2028년 3월 2일 오전 8시(한국) 표시",
        caption: "남은 시간은 계속 바뀝니다. 비교할 값은 맨 아래의 날짜와 시각입니다.",
      },
    ],
    calculation: "시각을 빼고 달력 날짜만 비교하면 2027년 8월 31일까지 365일, 거기서 2028년 3월 2일까지 184일입니다. 두 날짜의 간격은 입대일을 세지 않고 549일입니다.",
    limit: "549일은 화면에 나온 두 날짜의 차이일 뿐입니다. 이 사례 하나로 월말 계산 규칙이나 개인의 공식 전역일을 확정할 수 없습니다. 실제 일정은 소속 부대에 확인하세요.",
    repeat: "계산기에서 육군과 2026년 8월 31일을 선택하고 하단의 한국 시각을 적어 보세요. 이어 입대일만 8월 30일로 바꿔 보세요. 결과도 하루 앞당겨지는지 비교하면 월말 처리 방식을 살펴볼 수 있습니다.",
  },
};

export default function ObservedRun({ slug }: { slug: string }) {
  if (slug !== "pxguide" && slug !== "cuenote" && slug !== "miliyday") return null;
  const run = runs[slug];

  return (
    <div className="space-y-4 text-sm leading-7 text-zinc-700 sm:text-base">
      <h2 className="text-lg font-extrabold leading-snug text-zinc-950">{run.title}</h2>
      <p className="text-sm leading-6 text-zinc-600">
        관찰 기록 · 2026.12.27 18:56~18:59 KST · 브라우저 뷰포트 390 × 844px (기종·버전 미확인)
        <br />
        출처:{" "}
        <a href={run.url} className="font-semibold text-lime-800 underline underline-offset-4">
          {run.source}
        </a>
      </p>
      <p>{run.setup}</p>
      <p className="border-l-4 border-lime-500 pl-4 font-medium text-zinc-950">{run.result}</p>
      <div className="flex flex-wrap items-start justify-center gap-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
        {run.images.map(({ src, width, height, alt, caption }) => (
          <figure key={src} className="min-w-0 text-center">
            <Image src={src} width={width} height={height} alt={alt} unoptimized className="mx-auto h-auto max-w-full" />
            <figcaption className="mt-2 text-sm leading-6 text-zinc-600">{caption}</figcaption>
          </figure>
        ))}
      </div>
      <p>{run.calculation}</p>
      <p className="text-sm leading-6 text-zinc-600">{run.limit}</p>
      <div className="rounded-2xl bg-lime-50 p-5 text-zinc-800">
        <h3 className="mb-1 font-bold text-lime-900">같은 조건으로 확인하기</h3>
        <p>{run.repeat}</p>
      </div>
    </div>
  );
}
