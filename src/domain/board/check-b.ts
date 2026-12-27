import type { Workshop } from './workshop-types';

function compareContacts(values: string[]): string {
  const days = values.map(value => value.trim());
  if (days.length !== 4 || days.some(value => !/^\d{1,6}$/.test(value))) {
    return '비교 보류: 네 칸 모두 6자리 이내의 정수로 입력하세요. 경과일은 0일부터입니다.';
  }
  const [a, cycleA, b, cycleB] = days.map(Number);
  if (!cycleA || !cycleB) return '비교 보류: 연락 주기는 두 사람 모두 1일 이상이어야 합니다.';

  // 두 주기가 양수이므로 분모를 없애도 순서가 같다. 표시용 반올림은 비교 뒤에 한다.
  const difference = a * cycleB - b * cycleA;
  const order = difference === 0 ? '동순위' : difference > 0 ? 'A 먼저 검토' : 'B 먼저 검토';
  return `A ${(a / cycleA).toFixed(2)}배 · B ${(b / cycleB).toFixed(2)}배 | ${order}`;
}

function scoreHoles(values: string[]): string {
  const [parText, ...holes] = values.map(value => value.trim());
  if (!/^[345]$/.test(parText)) return '공통 Par는 3, 4, 5 중 하나를 입력하세요.';
  if (holes.length !== 3 || holes.some(value => value !== '' && !/^[1-9]\d?$/.test(value))) {
    return '타수는 1~99 사이의 정수로 쓰고, 기록이 없는 홀은 비워 두세요.';
  }
  const scores = holes.filter(value => value !== '').map(Number);
  if (!scores.length) return '0/3홀 기록 | 합계 없음';
  const total = scores.reduce((sum, score) => sum + score, 0);
  const target = Number(parText) * scores.length;
  const diff = total - target;
  const result = diff > 0 ? `+${diff} 오버파` : diff < 0 ? `${diff} 언더파` : '0 이븐파';
  return `${scores.length}/3홀 기록 | ${total}타 / 기준 ${target}타 | ${result}`;
}

function searchPassage([passage = '', query = '']: string[]): string {
  const text = passage.trim();
  const word = query.trim();
  if (!text || !word) return '검색 보류: 구절과 검색어에 공백이 아닌 글자를 넣으세요.';
  const before = text.includes(word);
  const after = text.normalize('NFC').includes(word.normalize('NFC'));
  return `원문 검색: ${before ? '찾음' : '못 찾음'} | NFC 검색: ${after ? '찾음' : '못 찾음'}`;
}

export const groupB: Workshop[] = [
  {
    slug: 'network-crm',
    step: 2,
    title: '마지막 연락이 더 오래된 B보다 A를 먼저 살펴볼 때',
    question: 'A와는 14일마다, B와는 30일마다 안부를 나누기로 했습니다. 마지막 대화가 각각 21일 전과 30일 전이라면, 어느 쪽이 정한 간격을 더 많이 넘겼을까요?',
    method: '이름 대신 A와 B로 두고 두 사람의 가중치는 1로 맞춥니다. 마지막 대화 이후 경과일을 각자의 주기로 나누세요. 1배면 오늘이 예정일입니다. B의 주기만 30일에서 15일로 줄이면, 대화 날짜는 그대로인데 검토 순서가 어떻게 바뀌나요?',
    pitfall: '1.50배는 약속한 간격의 절반만큼 더 지났다는 뜻입니다. 두 사람의 친밀도나 연락 의무를 나타내지 않습니다. 오늘 대화했다면 0일이지만, 기록을 찾지 못했다면 빈칸으로 두고 비교를 미루세요.',
    fields: ['A 경과일', 'A 주기(일)', 'B 경과일', 'B 주기(일)'],
    cases: [
      {
        label: '경과일이 짧아도 예정일은 더 지났다',
        values: ['21', '14', '30', '30'],
        expected: 'A 1.50배 · B 1.00배 | A 먼저 검토',
        why: 'A는 예정일을 7일 넘겼고 B는 오늘이 예정일입니다. 경과일만 내림차순으로 정렬하면 이 차이를 놓칩니다.',
      },
      {
        label: 'B의 주기만 절반으로 바꾸면',
        values: ['21', '14', '30', '15'],
        expected: 'A 1.50배 · B 2.00배 | B 먼저 검토',
        why: 'B의 30일은 이제 두 주기에 해당합니다. 달라진 것은 마지막 대화가 아니라 다음 대화까지 기대한 간격입니다.',
      },
      {
        label: '표시가 같아도 실제 비율은 다른 경우',
        values: ['365', '365', '366', '365'],
        expected: 'A 1.00배 · B 1.00배 | B 먼저 검토',
        why: 'B는 하루를 넘겼습니다. 소수 둘째 자리까지만 표시하면 차이가 사라지므로 순서를 정할 때는 반올림 전의 비율을 씁니다.',
      },
      {
        label: '주기가 0일이라면',
        values: ['0', '7', '12', '0'],
        expected: '비교 보류: 연락 주기는 두 사람 모두 1일 이상이어야 합니다.',
        why: 'A의 경과일 0은 오늘 연락했다는 유효한 기록입니다. B의 주기 0은 나눗셈의 기준이 될 수 없으니 주기부터 확인합니다.',
      },
    ],
    run: compareContacts,
  },
  {
    slug: 'pagol',
    step: 3,
    title: 'Par 4 세 홀에서 빈칸 하나가 합계에 미치는 영향',
    question: '첫 홀은 5타, 셋째 홀은 4타이고 둘째 홀은 아직 기록하지 않았습니다. 기록한 9타를 세 홀의 기준 12타와 비교해 3언더파라고 해도 될까요?',
    method: '세 홀의 Par를 같은 값으로 정합니다. 타수를 쓴 홀만 골라 더하고, 그 홀 수에 공통 Par를 곱해 비교 기준을 구합니다. 둘째 칸을 비웠을 때와 4타, 5타를 차례로 넣었을 때 기록한 홀 수와 기준 타수를 함께 읽어 보세요.',
    pitfall: '빈칸을 0타로 더하면 치지 않은 홀에서 4타를 아낀 셈이 됩니다. 반대로 4타를 미리 채우면 오버파 수치는 그대로라서 누락을 알아채기 어렵습니다. 같은 +1이라도 두 홀의 부분 합계와 세 홀의 최종 합계는 구분해야 합니다.',
    fields: ['공통 Par(3·4·5)', '1번 홀 타수', '2번 홀 타수', '3번 홀 타수'],
    cases: [
      {
        label: '가운데 홀은 미입력',
        values: ['4', '5', '', '4'],
        expected: '2/3홀 기록 | 9타 / 기준 8타 | +1 오버파',
        why: '첫 홀과 셋째 홀에 해당하는 기준은 8타입니다. 둘째 홀의 기록이 없어도 셋째 홀의 4타는 빠뜨리지 않습니다.',
      },
      {
        label: '둘째 홀을 파로 마친 경우',
        values: ['4', '5', '4', '4'],
        expected: '3/3홀 기록 | 13타 / 기준 12타 | +1 오버파',
        why: '실제 타수와 기준이 똑같이 4타씩 늘었습니다. 차이는 여전히 +1이지만 이제 세 홀을 모두 기록했습니다.',
      },
      {
        label: '둘째 홀도 한 타 초과',
        values: ['4', '5', '5', '4'],
        expected: '3/3홀 기록 | 14타 / 기준 12타 | +2 오버파',
        why: '첫 홀과 둘째 홀에서 한 타씩 더 쳤습니다. 4타에서 5타로 고칠 때는 이미 센 홀의 기준을 다시 더하지 않습니다.',
      },
      {
        label: '빈칸 대신 0을 쓴 경우',
        values: ['4', '5', '0', '4'],
        expected: '타수는 1~99 사이의 정수로 쓰고, 기록이 없는 홀은 비워 두세요.',
        why: '0을 자동으로 지우면 기록 실수인지 미입력인지 알 수 없습니다. 실제로 치지 않은 홀이라면 값을 지워 부분 합계로 돌아갑니다.',
      },
    ],
    run: scoreHoles,
  },
  {
    slug: 'maeumgongdeok',
    step: 8,
    title: '눈에 같은 한글과 띄어쓰기가 다른 구절을 따로 시험하기',
    question: '‘마음을 가다듬다’에서 복사한 ‘마음’이 검색되지 않습니다. 한글을 저장한 방식이 다른 경우와 ‘마 음’처럼 사이에 공백이 들어간 경우를 어떻게 가려낼까요?',
    method: '구절과 검색어의 앞뒤 공백을 자른 뒤 검색어가 구절에 연속해서 나타나는지 봅니다. 다음에는 양쪽 모두 유니코드 NFC로 바꿔 다시 찾습니다. 첫 사례의 검색어는 자모를 나열해 만든 글자입니다. 직접 다시 입력한 ‘마음’과 첫 번째 검색 결과를 비교하세요.',
    pitfall: 'NFC는 조합 가능한 자모를 한 음절로 묶지만 단어 사이의 공백은 보존합니다. 두 번 다 못 찾았다고 곧바로 공백을 모두 지우면 ‘한 번’과 ‘한번’처럼 구별하려던 표현까지 섞입니다. 먼저 검색어 안의 공백만 고쳐 원인을 확인하세요.',
    fields: ['검색할 구절', '검색어'],
    cases: [
      {
        label: '검색어만 자모로 분해된 경우',
        values: ['마음을 가다듬다', '\u1106\u1161\u110B\u1173\u11B7'],
        expected: '원문 검색: 못 찾음 | NFC 검색: 찾음',
        why: '검색어의 ‘마’는 초성과 중성 두 개, ‘음’은 초성·중성·종성 세 개로 저장했습니다. NFC로 합치면 구절의 첫 두 음절과 일치합니다.',
      },
      {
        label: '구절과 검색어가 모두 완성형',
        values: ['마음을 가다듬다', '마음'],
        expected: '원문 검색: 찾음 | NFC 검색: 찾음',
        why: '검색어가 처음부터 구절 안에 그대로 있습니다. 뒤에 조사 ‘을’이 붙어도 구절 전체가 아니라 일부를 찾으므로 검색됩니다.',
      },
      {
        label: '음절 사이에 공백이 들어간 경우',
        values: ['마음을 가다듬다', '마 음'],
        expected: '원문 검색: 못 찾음 | NFC 검색: 못 찾음',
        why: '구절에는 ‘마’ 바로 뒤에 ‘음’이 옵니다. 검색어 가운데의 공백을 한 칸 지우면 정규화 전에도 찾을 수 있습니다.',
      },
      {
        label: '검색어가 공백뿐인 경우',
        values: ['마음을 가다듬다', '   '],
        expected: '검색 보류: 구절과 검색어에 공백이 아닌 글자를 넣으세요.',
        why: '공백을 다듬고 남은 빈 문자열은 어떤 구절에도 포함됩니다. 이를 검색 성공으로 세지 않도록 비교 전에 입력을 확인합니다.',
      },
    ],
    run: searchPassage,
  },
];
