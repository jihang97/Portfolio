/*
 * 취업활동 페이지에 표시되는 데이터입니다.
 * 배열이 비어 있으면 해당 카드는 화면에 나타나지 않습니다. 값을 채우면 자동으로 표시됩니다.
 * (포트폴리오 문서 수와 날짜는 index.html 의 카드에서 자동으로 읽어옵니다.)
 */
window.JOB_DATA = {
    sample: false,
    updated: '2026.12.09',

    // 지원 퍼널: 위 단계일수록 값이 크거나 같아야 합니다.
    funnel: [
        { label: '지원', value: 1 },
        { label: '서류 통과', value: 0 },
        { label: '과제·테스트', value: 0 },
        { label: '면접', value: 0 },
        { label: '최종 합격', value: 0 }
    ],

    // 월별 지원 건수. 예: { label: '11월', value: 1 }
    monthly: [],

    // 직무별 지원 건수. 예: { label: 'QA', value: 1 }
    roles: [],

    // 준비 항목 달성도. 예: { label: 'QA 사례 정리', current: 1, target: 10, unit: '건' }
    skills: [],

    // 최근 12주 일별 준비 시간 (시간). 한 줄이 1주, 월~일 순서
    weeks: [],

    // 지원 현황. 예: { company: '회사명', role: 'QA', stage: '면접', date: '11.12' }
    applications: [],

    // 다음 할 일
    todo: []
};
