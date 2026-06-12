const sampleRecords = [
  {
    id: "sample-1",
    title: "영화 인셉션 (Inception)",
    genre: "영화",
    date: "2026-06-10",
    content: "꿈속의 꿈이라는 독창적인 설정과 한스 짐머의 웅장한 음악이 어우러진 걸작. 단순한 SF 액션이 아니라 무의식과 기억의 본질에 대해 깊은 질문을 던지게 만든다. 팽이가 계속 돌며 끝나는 마지막 장면은 볼 때마다 전율이 돋는다.",
    type: "culture",
    rating: 5,
    pros: "크리스토퍼 놀란의 천재적인 연출력과 빈틈없는 각본, 그리고 팽이(토템)를 이용한 열린 결말이 주는 엄청난 여운.",
    cons: "복잡한 규칙 설명이 초반에 집중되어 있어 한 번에 완전히 이해하기 어려울 수 있음."
  },
  {
    id: "sample-2",
    title: "책 '사피엔스' (유발 하라리)",
    genre: "책",
    date: "2026-06-08",
    content: "인류가 어떻게 지구의 지배자가 되었는지 역사적, 생물학적 관점에서 흥미롭게 풀어낸다. '상상의 질서'와 '인지혁명'이라는 개념은 세상을 바라보는 시야를 완전히 넓혀주었다. 농업혁명이 인류 개인에게는 사기극일 수 있다는 시선이 신선했다.",
    type: "culture",
    rating: 4.5,
    pros: "거대한 인류 역사를 관통하는 명쾌한 분석과 세상을 다르게 보게 만드는 지적 충격.",
    cons: "후반부로 갈수록 주관적인 해석이 강해지고 생물학적 환원주의가 다소 느껴지는 경향이 있음."
  },
  {
    id: "sample-3",
    title: "양자컴퓨팅의 상용화 시기 및 작동 원리 분석",
    genre: "정보",
    date: "2026-06-11",
    content: "최근 발표된 초전도 큐비트 기반 양자 컴퓨터의 오류 수정(Error Correction) 기술 발전 속도에 대한 테크 리포트 요약. 기존 슈퍼컴퓨터로 수만 년 걸릴 문제를 수분 내 해결하는 원리와 큐비트 중첩(Superposition), 얽힘(Entanglement) 개념 정리.",
    type: "info",
    rating: 4,
    aiVerified: true,
    aiReport: {
      score: 92,
      credibility: "매우 높음",
      factChecks: [
        { topic: "큐비트 오류 수정 기술", status: "verified", text: "구글 및 IBM의 최신 네이처 논문 결과와 일치하며 실제 상용화 로드맵에 반영됨." },
        { topic: "슈퍼컴퓨터 대비 연산 속도", status: "verified", text: "특정 알고리즘(예: 양자 우위 입증용 난수 생성)에서 성능 우위가 증명됨." },
        { topic: "2년 내 일반 상용화 여부", status: "caution", text: "일부 기사에서 상용화가 임박했다고 보도하나, 상온 동작 및 범용 양자 컴퓨터는 최소 10년 이상 소요될 것으로 교차 검증됨." }
      ],
      summary: "제시된 정보의 92%가 학술 및 테크 전문 교차 검증을 통과했습니다. 다만 단기 상용화 부분은 과장 보도의 위험이 있으므로 장기적인 관점으로 이해해야 합니다."
    }
  },
  {
    id: "sample-4",
    title: "노래 '오아시스 - Don't Look Back in Anger'",
    genre: "음악",
    date: "2026-06-05",
    content: "지치고 힘들 때마다 위로가 되어주는 브릿팝의 찬가. 노엘 갤러거의 거칠면서도 따뜻한 보컬과 떼창을 유도하는 후렴구 멜로디는 세대를 불문하고 가슴을 뛰게 만든다.",
    type: "culture",
    rating: 5,
    pros: "멜로디의 중독성과 가사 속의 냉소적이면서도 따뜻한 위로. 아침에 들으면 에너지가 솟아남.",
    cons: "기존 브릿팝의 전형적인 코드 진행이라 다소 뻔하게 느껴질 여지가 있음."
  }
];

// Export to window object for browser usage without complex module bundlers
window.sampleRecords = sampleRecords;
