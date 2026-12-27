import type { Workshop } from './workshop-types';

function validDate(value: string) {
  if (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function orderCoupons([today = '', ...entries]: string[]) {
  if (!validDate(today.trim())) return '기준일을 실제 날짜로 입력하세요. 예: 2028-02-29';
  if (entries.length !== 3) return '쿠폰 A, B, C를 한 장씩 입력하세요.';
  const available: { id: string; date: string; index: number }[] = [];
  const used: string[] = [];
  const expired: string[] = [];
  for (const [index, entry] of entries.entries()) {
    const id = 'ABC'[index];
    const [date, state, extra] = entry.trim().split(/\s+/, 3);
    if (!validDate(date) || extra || (state !== '사용' && state !== '미사용')) {
      return `${id}의 만료일과 상태를 확인하세요. 예: 2028-02-29 미사용`;
    }
    if (state === '사용') used.push(id);
    else if (date < today.trim()) expired.push(id);
    else available.push({ id, date, index });
  }
  available.sort((a, b) => a.date === b.date ? a.index - b.index : a.date < b.date ? -1 : 1);
  const order = available.map(({ id }) => id).join(' → ');
  return `제시 순서: ${order || '없음'} | 사용 완료: ${used.join(', ') || '없음'} | 미사용 만료: ${expired.join(', ') || '없음'}`;
}

function checkCrossing([horizontal = '', startH = '', vertical = '', startV = '']: string[]) {
  const across = horizontal.trim().normalize('NFC');
  const down = vertical.trim().normalize('NFC');
  if (![across, down].every(word => /^[가-힣]{2,5}$/.test(word))) {
    return '각 단어는 한글 음절 2~5자로 입력하세요.';
  }
  if (![startH, startV].every(point => /^[0-4]\s*,\s*[0-4]$/.test(point.trim()))) {
    return '시작점은 행,열 순서로 0~4 사이의 정수를 입력하세요. 예: 2,1';
  }
  const [row, left] = startH.split(',').map(Number);
  const [top, col] = startV.split(',').map(Number);
  if (left + across.length > 5 || top + down.length > 5) return '단어 끝이 5×5 격자를 벗어납니다.';
  const h = across[col - left];
  const v = down[row - top];
  if (!h || !v) return '두 단어가 공유하는 칸이 없습니다.';
  return h === v ? `(${row}, ${col}) 일치: ${h}` : `(${row}, ${col}) 충돌: 가로 ${h}, 세로 ${v}`;
}

function narrowCandidates(values: string[]) {
  if (values.length !== 3) return '가로, 세로, 박스의 숫자를 각각 입력하세요.';
  const seen = new Set<string>();
  for (const [i, value] of values.entries()) {
    const digits = value.trim();
    const name = ['가로', '세로', '박스'][i];
    if (!/^[1-9]{0,8}$/.test(digits)) return `${name}: 1~9만 최대 8자리까지 붙여 쓰세요.`;
    if (new Set(digits).size !== digits.length) return `${name}: 같은 숫자가 두 번 들어갔습니다.`;
    for (const digit of digits) seen.add(digit);
  }
  const candidates = [...'123456789'].filter(digit => !seen.has(digit));
  if (!candidates.length) return '후보 없음: 주변의 확정 숫자를 다시 확인하세요.';
  if (candidates.length === 1) return `단일 후보: ${candidates[0]}`;
  return `후보 ${candidates.length}개: ${candidates.join(', ')}`;
}

export const groupA: Workshop[] = [
  {
    slug: 'couponz',
    step: 1,
    title: '같은 커피 쿠폰 세 장 중 계산대에서 꺼낼 한 장',
    question: '2월 29일에 커피를 주문했습니다. 먼저 등록한 A는 3월 1일까지, B와 C는 오늘까지입니다. 세 장이 모두 미사용이면 무엇부터 보여 줄까요? B로 결제한 뒤 한 잔을 더 주문하면 순서가 어떻게 바뀔까요?',
    method: '이 예시에서는 종료 시각 없이 날짜만 적힌 쿠폰을 A, B, C 순서로 등록합니다. 한국 기준일과 만료일은 연-월-일로 쓰고, 만료일 뒤에 한 칸 띄워 사용 또는 미사용을 적습니다. 사용한 장을 먼저 빼고, 미사용 중 어제까지인 장도 뺍니다. 나머지는 만료일이 빠른 순으로, 날짜가 같으면 등록순으로 놓습니다.',
    pitfall: '만료일이 기준일과 같을 때도 빼면 2월 29일에 B와 C가 한꺼번에 사라집니다. 반대로 날짜만 보고 고르면 결제한 B를 또 내밀 수 있습니다. B의 상태만 사용으로 바꿔 보세요. 같은 상품에 날짜까지 같은 C는 여전히 A보다 앞서야 합니다.',
    fields: ['한국 기준일', 'A · 만료일과 상태', 'B · 만료일과 상태', 'C · 만료일과 상태'],
    cases: [
      {
        label: '오늘까지인 두 장이 먼저',
        values: ['2028-02-29', '2028-03-01 미사용', '2028-02-29 미사용', '2028-02-29 미사용'],
        expected: '제시 순서: B → C → A | 사용 완료: 없음 | 미사용 만료: 없음',
        why: '먼저 등록한 A보다 하루 먼저 만료되는 B와 C가 앞섭니다. 둘 사이에서만 등록순을 따집니다.',
      },
      {
        label: '첫 결제 직후 B만 사용 처리',
        values: ['2028-02-29', '2028-03-01 미사용', '2028-02-29 사용', '2028-02-29 미사용'],
        expected: '제시 순서: C → A | 사용 완료: B | 미사용 만료: 없음',
        why: 'B와 C의 만료일은 같아도 사용 기록은 별개입니다. 두 번째 주문에는 C를 제시합니다.',
      },
      {
        label: 'C를 쓰지 않고 하루가 지난 경우',
        values: ['2028-03-01', '2028-03-01 미사용', '2028-02-29 사용', '2028-02-29 미사용'],
        expected: '제시 순서: A | 사용 완료: B | 미사용 만료: C',
        why: 'B는 이미 쓴 장이고 C만 기한을 놓친 장입니다. 오늘이 마지막 날인 A는 아직 쓸 수 있습니다.',
      },
      {
        label: '존재하지 않는 2월 30일',
        values: ['2028-02-29', '2028-03-01 미사용', '2028-02-30 미사용', '2028-02-29 미사용'],
        expected: 'B의 만료일과 상태를 확인하세요. 예: 2028-02-29 미사용',
        why: '윤년에도 2월은 29일까지입니다. 30일을 3월 1일로 넘겨 버리면 B가 A와 같은 날 만료되는 것처럼 보입니다.',
      },
    ],
    run: orderCoupons,
  },
  {
    slug: 'korean-crossword-puzzle',
    step: 2,
    title: '도서관과 독서가 만나는 칸에는 어떤 글자가 올까?',
    question: '5×5 격자에서 가로 ‘도서관’을 (2, 1), 세로 ‘독서’를 (1, 2)에서 시작합니다. 세로 답을 똑같이 ‘서’가 들어 있는 ‘서점’으로 바꿔도 두 답을 모두 읽을 수 있을까요?',
    method: '왼쪽 위를 (0, 0)으로 두고 행,열 순서로 씁니다. 한글은 조합된 한 음절을 한 칸으로 셉니다. 가로의 행과 세로의 열이 만나는 (2, 2)에서 각 시작점까지의 거리는 2−1로 각각 한 칸입니다. 따라서 두 단어의 두 번째 글자를 비교합니다. 시작점을 바꾸면 비교할 글자도 달라집니다.',
    pitfall: '‘서점’을 (1, 2)에 쓰면 교차 칸에 ‘점’이 들어가 가로가 ‘도점관’이 됩니다. 공통 글자가 있는지 찾는 것만으로는 이 오류를 잡지 못합니다. 세로 시작점을 2,2로 한 칸 내리면 이번에는 첫 글자 ‘서’가 맞닿습니다.',
    fields: ['가로 단어', '가로 시작 행,열', '세로 단어', '세로 시작 행,열'],
    cases: [
      {
        label: '두 번째 음절끼리 일치',
        values: ['도서관', '2,1', '독서', '1,2'],
        expected: '(2, 2) 일치: 서',
        why: '왼쪽의 ‘도’에서 오른쪽으로 한 칸, 위의 ‘독’에서 아래로 한 칸 가면 모두 ‘서’입니다.',
      },
      {
        label: '공통 음절은 있지만 위치가 다름',
        values: ['도서관', '2,1', '서점', '1,2'],
        expected: '(2, 2) 충돌: 가로 서, 세로 점',
        why: '‘서점’의 ‘서’는 1행에 있습니다. 두 단어를 겹쳐 쓰기 전에 2행의 ‘점’과 ‘서’가 다른지 확인해야 합니다.',
      },
      {
        label: '세로 시작점만 한 칸 아래로',
        values: ['도서관', '2,1', '서점', '2,2'],
        expected: '(2, 2) 일치: 서',
        why: '세로 첫 칸이 교차 칸입니다. ‘점’은 3행으로 내려가 가로 답을 바꾸지 않습니다.',
      },
      {
        label: '같은 열이지만 한 칸 모자람',
        values: ['도서관', '2,1', '독서', '0,2'],
        expected: '두 단어가 공유하는 칸이 없습니다.',
        why: '‘독서’가 0행과 1행에서 끝납니다. 충돌은 없지만 2행에 닿지 않으므로 교차 성공도 아닙니다.',
      },
      {
        label: '시작점은 안쪽이지만 끝이 격자 밖',
        values: ['도서관', '2,3', '독서', '1,4'],
        expected: '단어 끝이 5×5 격자를 벗어납니다.',
        why: '4열의 ‘서’가 일치하더라도 ‘관’을 놓을 5열은 없습니다. 가로 세 글자를 쓰려면 늦어도 2열에서 시작해야 합니다.',
      },
    ],
    run: checkCrossing,
  },
  {
    slug: 'my-love-sudoku',
    step: 3,
    title: '스도쿠 한 칸의 후보가 둘에서 하나로 줄어드는 순간',
    question: '9×9 스도쿠의 한 빈칸을 봅니다. 같은 가로줄에 1·2·3, 세로줄에 3·4·5, 같은 3×3 박스에 6·7이 보입니다. 여기서 9를 적어도 될까요? 박스 안 다른 칸에 8이 확정되면 판단은 어떻게 달라질까요?',
    method: '빈칸 자신을 빼고 각 구역에 이미 확정된 숫자만 123, 345, 67처럼 붙여 씁니다. 확정 숫자가 없으면 비워 둡니다. 1~9에서 가로 숫자를 지우면 4~9, 세로까지 지우면 6~9, 박스까지 지우면 8과 9가 남습니다. 마지막 입력을 678로 바꿔 후보가 하나가 되는지 확인하세요.',
    pitfall: '세 입력의 길이를 더하면 3+3+2로 8이지만, 가로와 세로에 각각 있는 3은 후보에서 한 번만 지웁니다. 남은 수가 둘이면 이 칸만 봐서는 결정할 수 없습니다. 하나가 남더라도 판 전체의 해가 유일하다는 뜻은 아닙니다.',
    fields: ['가로줄의 확정 숫자', '세로줄의 확정 숫자', '3×3 박스의 확정 숫자'],
    cases: [
      {
        label: '박스에 8이 확정된 뒤',
        values: ['123', '345', '678'],
        expected: '단일 후보: 9',
        why: '가로와 세로에서 1~5가 빠지고 박스에서 6·7·8이 빠집니다. 이 칸에는 9만 들어갈 수 있습니다.',
      },
      {
        label: '8이 아직 연필 메모라면',
        values: ['123', '345', '67'],
        expected: '후보 2개: 8, 9',
        why: '메모는 확정된 숫자가 아닙니다. 박스에서 8을 지울 근거가 없으므로 9를 바로 적을 수 없습니다.',
      },
      {
        label: '세 구역이 아홉 숫자를 모두 막는 경우',
        values: ['123', '345', '6789'],
        expected: '후보 없음: 주변의 확정 숫자를 다시 확인하세요.',
        why: '가로와 세로가 허용하는 6~9를 박스가 모두 막습니다. 더 어려운 풀이법을 찾기 전에 잘못 옮긴 숫자나 앞선 확정을 확인합니다.',
      },
      {
        label: '같은 가로줄에 3을 두 번 입력',
        values: ['1233', '345', '678'],
        expected: '가로: 같은 숫자가 두 번 들어갔습니다.',
        why: '서로 다른 줄에 3이 하나씩 있는 것과 한 줄에 두 번 있는 것은 다릅니다. 중복을 조용히 지우면 잘못된 줄에서도 9를 추천하게 됩니다.',
      },
    ],
    run: narrowCandidates,
  },
];
