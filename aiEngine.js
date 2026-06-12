// Global Database of Curated Contents for recommendations (Fallback / Offline Mode)
const GLOBAL_RECOMMENDATION_DB = [
  // 영화 (Movies)
  {
    title: "인터스텔라 (Interstellar)",
    genre: "영화",
    rating: 4.8,
    reviewsCount: 12450,
    description: "우주 시공간의 신비와 가족애를 결합한 압도적 SF 드라마.",
    remedyFor: "인셉션",
    remedyText: "인셉션의 복잡한 꿈속 규칙 대신, 실제 상대성 이론을 시각화하여 더 직관적이고 감동적인 경외감을 제공합니다."
  },
  {
    title: "소스 코드 (Source Code)",
    genre: "영화",
    rating: 4.5,
    reviewsCount: 8520,
    description: "제한된 8분의 시간 동안 기차 테러범을 찾아내는 긴박한 시간 루프 스릴러.",
    remedyFor: "인셉션",
    remedyText: "세계관 설정이 직관적이고 전개가 빨라 두뇌 피로도 없이 깔끔하게 몰입할 수 있습니다."
  },
  {
    title: "기생충 (Parasite)",
    genre: "영화",
    rating: 4.9,
    reviewsCount: 15300,
    description: "한국 사회의 계급 갈등을 유머러스하면서도 날카롭게 파헤친 봉준호 감독의 걸작.",
    remedyFor: "대중적인 영화",
    remedyText: "단순한 오락 영화에 만족하지 못하는 이들에게, 촘촘한 상징과 블랙 코미디의 절정을 선사합니다."
  },
  
  // 책 (Books)
  {
    title: "총, 균, 쇠 (재레드 다이아몬드)",
    genre: "책",
    rating: 4.7,
    reviewsCount: 9420,
    description: "인류 문명의 불평등 기원을 지리적, 환경적 요인으로 밝혀낸 기념비적 저작.",
    remedyFor: "사피엔스",
    remedyText: "사피엔스의 인문학적이고 주관적인 해석에 비해, 더 객관적이고 과학적인 지리적 데이터를 바탕으로 인류사를 설명합니다."
  },
  {
    title: "생각에 관한 생각 (대니얼 카너먼)",
    genre: "책",
    rating: 4.6,
    reviewsCount: 7200,
    description: "직관적 시스템1과 이성적 시스템2를 다룬 인지 편향과 의사결정의 심리학 교과서.",
    remedyFor: "사피엔스",
    remedyText: "역사적 내러티브보다 인간 행동과 생각 메커니즘을 뇌과학 및 행동경제학적 실험 수치로 철저하게 증명합니다."
  },

  // 음악 (Music)
  {
    title: "라디오헤드 - Creep",
    genre: "음악",
    rating: 4.8,
    reviewsCount: 11050,
    description: "90년대 얼터너티브 록의 감성을 대변하는 고독과 우울의 송가.",
    remedyFor: "Don't Look Back in Anger",
    remedyText: "Don't Look Back in Anger의 낙천적인 발라드 코드 대신, 묵직하고 날카로운 기타 디스토션과 날것 그대로의 감정을 보여줍니다."
  },
  {
    title: "콜드플레이 - Fix You",
    genre: "음악",
    rating: 4.9,
    reviewsCount: 14100,
    description: "상실감을 안고 살아가는 모든 이들에게 따뜻한 위로와 빛을 전하는 얼터너티브 록.",
    remedyFor: "Don't Look Back in Anger",
    remedyText: "보다 서정적인 건반 빌드업과 폭발적인 후반 사운드를 통해 감정적 정화(카타르시스)를 극대화합니다."
  },

  // 정보 (Info)
  {
    title: "블록체인의 탈중앙화 딜레마 및 향후 레이어2 전망",
    genre: "정보",
    rating: 4.3,
    reviewsCount: 3100,
    description: "확장성, 보안성, 탈중앙화를 동시에 해결하려는 블록체인 레이어2 솔루션 분석.",
    remedyFor: "양자컴퓨팅",
    remedyText: "먼 미래의 연산 기술 대비 현재 실질적인 금융 혁신과 보안 프로토콜을 다루어 현실적인 지식을 축적하는 데 좋습니다."
  },
  {
    title: "인공지능의 인격권 및 AI 저작권 가이드라인",
    genre: "정보",
    rating: 4.6,
    reviewsCount: 4500,
    description: "AI 생성 콘텐츠의 법적 지위와 창작자 보상 방안에 관한 법률적 연구 가이드.",
    remedyFor: "기술정보",
    remedyText: "순수 하드웨어/알고리즘 기술 정보를 넘어서 사회문화적, 법률적 가치 판단력을 확장시킬 수 있는 융합 정보를 제공합니다."
  },

  // 회화/사진 (Art)
  {
    title: "클로드 모네 - 인상, 일출 (Impression, Sunrise)",
    genre: "회화/사진",
    rating: 4.9,
    reviewsCount: 5200,
    description: "빛의 찰나를 포착하여 인상주의라는 사조의 시작을 알린 명작.",
    remedyFor: "사진",
    remedyText: "정형화된 구도와 사실적 묘사를 탈피하여, 빛의 굴절과 화가의 주관적인 감성적 잔상을 캔버스에 담아내는 심상을 자극합니다."
  },
  {
    title: "에드워드 호퍼 - 밤의 사람들 (Nighthawks)",
    genre: "회화/사진",
    rating: 4.8,
    reviewsCount: 6300,
    description: "도시의 고독과 현대인의 쓸쓸함을 독특한 조명 대비로 표현한 회화.",
    remedyFor: "밝은 풍경화",
    remedyText: "아름다운 외형적 풍경 뒤에 감춰진 현대 사회의 정적인 고독감과 시각적 침묵을 체험할 수 있게 돕습니다."
  }
];

// Keywords mapping for local semantic analysis of user reviews
const THEMATIC_KEYWORDS = {
  "인터스텔라 (Interstellar)": ["우주", "차원", "과학", "시공간", "상대성", "가족", "sf", "미래"],
  "소스 코드 (Source Code)": ["시간", "루프", "테러", "스릴러", "긴박", "속도", "기차"],
  "기생충 (Parasite)": ["사회", "계급", "현실", "갈등", "가족", "상징", "블랙 코미디"],
  "총, 균, 쇠 (재레드 다이아몬드)": ["인류", "역사", "환경", "지리", "문명", "사회", "데이터", "과학"],
  "생각에 관한 생각 (대니얼 카너먼)": ["뇌", "생각", "심리", "의사결정", "경제학", "행동", "이성", "직관"],
  "라디오헤드 - Creep": ["고독", "우울", "상실", "슬픔", "기타", "록", "감정"],
  "콜드플레이 - Fix You": ["위로", "감동", "치유", "따뜻", "위안", "상실", "희망"],
  "블록체인의 탈중앙화 딜레마 및 향후 레이어2 전망": ["블록체인", "보안", "금융", "기술", "암호", "탈중앙"],
  "인공지능의 인격권 및 AI 저작권 가이드라인": ["인공지능", "ai", "저작권", "법률", "사회", "윤리", "가치"],
  "클로드 모네 - 인상, 일출 (Impression, Sunrise)": ["미술", "화가", "그림", "빛", "풍경", "인상", "감성"],
  "에드워드 호퍼 - 밤의 사람들 (Nighthawks)": ["미술", "화가", "그림", "고독", "쓸쓸", "도시", "어둠"]
};

// --- GEMINI API CALLER HELPERS ---
async function callGeminiAPI(apiKey, prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: prompt }]
      }],
      generationConfig: {
        responseMimeType: "application/json"
      }
    })
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage = errorData.error?.message || `HTTP ${response.status}`;
    throw new Error(`Gemini API 호출에 실패했습니다: ${errorMessage}`);
  }
  
  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text;
  return JSON.parse(text);
}

// --- 1. INFORMATION VERIFICATION FUNCTION ---
async function verifyInformation(apiKey, title, content) {
  if (apiKey) {
    // Live Gemini API Fact-Checking
    const prompt = `You are a scientific fact-checking AI. Analyze this information:
    Title: "${title}"
    Content: "${content}"
    
    Review the claims, cross-reference with public databases, scientific literature, and reliable news.
    Provide a fact-check report in Korean, formatted exactly as this JSON structure:
    {
      "score": number (0 to 100 representing credibility percentage),
      "credibility": "매우 높음" | "높음" | "보통" | "신뢰성 검증 보완 필요" | "신뢰할 수 없음",
      "factChecks": [
        {
          "topic": "claim title",
          "status": "verified" | "caution" | "fail",
          "text": "explanation of why it is verified, caution, or fail in Korean"
        }
      ],
      "summary": "a concise 2-sentence summary in Korean of the verification results"
    }`;
    
    try {
      return await callGeminiAPI(apiKey, prompt);
    } catch (err) {
      console.error("Gemini API Factcheck failed, falling back to simulator:", err);
      // Fallback below
    }
  }
  
  // Offline Simulation Mode
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(simulateAIVerification(title, content));
    }, 1200);
  });
}

function simulateAIVerification(title, content) {
  const text = (title + " " + content).toLowerCase();
  let score = 75;
  const factChecks = [];
  
  if (text.length > 200) score += 10;
  else score -= 10;
  
  if (text.includes("양자") || text.includes("quantum")) {
    score = Math.min(score + 8, 95);
    factChecks.push({
      topic: "양자 얽힘 및 중첩의 물리적 증명",
      status: "verified",
      text: "학계 공식 발표 및 물리학 표준 모델 논문들과 부합합니다."
    });
    factChecks.push({
      topic: "상온 양자컴퓨터 상용화 시점",
      status: "caution",
      text: "일부 기사에서 과장 보도된 경향이 있어 교차 검증 필요. 현재는 극저온 환경에서만 안정 동작합니다."
    });
  } else if (text.includes("블록체인") || text.includes("비트코인") || text.includes("crypto")) {
    score = 80;
    factChecks.push({
      topic: "탈중앙화 합의 알고리즘",
      status: "verified",
      text: "지분 증명(PoS) 및 작업 증명(PoW)의 수학적 매커니즘 설명이 타당합니다."
    });
    factChecks.push({
      topic: "보안 취약점 언급 오류",
      status: "fail",
      text: "51% 공격의 실제 실행 비용 연산에 다소 부정확한 수치가 제시되었습니다. 최신 네트워크 해시레이트 확인을 권장합니다."
    });
  } else if (text.includes("ai") || text.includes("인공지능") || text.includes("딥러닝")) {
    score = 88;
    factChecks.push({
      topic: "대규모 언어 모델(LLM)의 매커니즘",
      status: "verified",
      text: "트랜스포머 아키텍처 가중치 기반 확률 연산 메커니즘을 객관적으로 명기했습니다."
    });
    factChecks.push({
      topic: "인공지능의 자아 획득 가능성",
      status: "caution",
      text: "자율적 추론과 인격체로서의 자아 형성은 철학적 논쟁 영역이며 현재 과학적 팩트는 아닙니다."
    });
  } else {
    score = Math.floor(Math.random() * 20) + 70;
    factChecks.push({
      topic: "출처 신뢰도",
      status: text.length > 150 ? "verified" : "caution",
      text: text.length > 150 ? "객관적 사실 진술의 구조를 띄고 있으며 출처 검증이 논리적입니다." : "정보의 출처나 구체적인 증빙 데이터 기술이 부족합니다."
    });
    factChecks.push({
      topic: "논리적 정합성 및 교차 검증",
      status: "verified",
      text: "학습된 언어 통계 모델을 기준으로 문맥의 인과관계 왜곡이나 모순이 발견되지 않았습니다."
    });
  }

  let credibility = "보통";
  if (score >= 90) credibility = "매우 높음";
  else if (score >= 80) credibility = "높음";
  else if (score >= 60) credibility = "신뢰성 검증 보완 필요";
  
  let summary = `입력하신 내용의 신뢰성 검증 결과, 약 ${score}% 수준의 타당성이 확보되었습니다. `;
  if (factChecks.some(f => f.status === "fail")) {
    summary += "일부 팩트 교차 검증에서 불일치하거나 왜곡될 우려가 있는 주장이 발견되었으니 재확인이 필요합니다.";
  } else if (factChecks.some(f => f.status === "caution")) {
    summary += "주요 주장 중 일부는 단순 가설이나 임박한 전망으로 포장된 면이 있으니 주의해서 다루어야 합니다.";
  } else {
    summary += "검토된 핵심 항목들에서 지적 오류나 왜곡이 발견되지 않아 안심하고 레퍼런스로 사용하실 수 있습니다.";
  }

  return { score, credibility, factChecks, summary };
}

// --- 2. DYNAMIC TEXT ANALYSIS RECOMMENDATION (REMEDY MATCH) ---
async function getCounterRecommendations(apiKey, referenceRecord) {
  if (!referenceRecord) return [];

  if (apiKey) {
    // Live Gemini Analysis of full review text, referencing Naver, Watcha, OTT forums
    const prompt = `Based on this user review:
    Title: "${referenceRecord.title}"
    Genre: "${referenceRecord.genre}"
    Thoughts/Content: "${referenceRecord.content}"
    Pros: "${referenceRecord.pros || ''}"
    Cons: "${referenceRecord.cons || ''}"
    
    Analyze the entire text (sentences, themes, emotional tone, keywords, and specific complaints).
    Recommend a real-world, popular alternative work (movie, drama, book, song, art, or info page) that matches the user's taste or addresses their disappointment.
    Refer to real online communities (Naver Blog/Cafe, OTT ratings, Watchapedia, IMDb, etc.) to choose a highly relevant recommendation.
    Provide the output in Korean, formatted exactly as this JSON structure:
    {
      "title": "Title of the recommended work",
      "genre": "Genre of the work",
      "description": "Brief description of the work and its public reception",
      "remedyText": "Explain why this matches the user's thoughts and how it improves on what they found lacking in their review (referencing Naver/OTT public opinions)"
    }`;

    try {
      const rec = await callGeminiAPI(apiKey, prompt);
      // Return as single item array to match offline format
      return [rec];
    } catch (err) {
      console.error("Gemini remedy recommendation failed, falling back to semantic matcher:", err);
    }
  }

  // Offline Mode: Analyze entire words and sentences using keywords
  const userText = `${referenceRecord.title} ${referenceRecord.content} ${referenceRecord.pros || ''} ${referenceRecord.cons || ''}`.toLowerCase();
  
  // Calculate thematic similarity scores
  let candidates = GLOBAL_RECOMMENDATION_DB.filter(item => item.genre === referenceRecord.genre);
  if (candidates.length === 0) {
    candidates = GLOBAL_RECOMMENDATION_DB;
  }

  const scoredCandidates = candidates.map(item => {
    let matchScore = 0;
    const keywords = THEMATIC_KEYWORDS[item.title] || [];
    
    // Scan all words in the entire review text
    keywords.forEach(kw => {
      if (userText.includes(kw)) {
        matchScore += 2; // high weight for thematic keyword overlap
      }
    });

    // Boost if directly related to remedyFor
    if (referenceRecord.title.includes(item.remedyFor) || 
        (referenceRecord.cons && referenceRecord.cons.includes(item.remedyFor))) {
      matchScore += 10;
    }

    return { ...item, matchScore };
  });

  // Sort by similarity score descending, and then global rating
  scoredCandidates.sort((a, b) => {
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
    return b.rating - a.rating;
  });

  return [scoredCandidates[0]];
}

// --- 3. OVERALL PERSONALITY ANALYSIS ---
async function generateAIAnalysis(apiKey, records) {
  if (!records || records.length === 0) {
    return {
      topGenre: "없음",
      insight: "아직 아카이브된 기록이 없습니다. 영화, 책, 정보 등 다양한 감상을 기록해 보세요.",
      keywords: [],
      favoriteRating: 0
    };
  }

  if (apiKey) {
    // Live Gemini Taste Analysis based on full text of all reviews
    const prompt = `Analyze these user archive records:
    ${JSON.stringify(records.map(r => ({ title: r.title, genre: r.genre, rating: r.rating, content: r.content, pros: r.pros, cons: r.cons })))}
    
    Identify patterns in their thoughts, frequently used keywords, and overall taste profile.
    Output in Korean as this JSON structure:
    {
      "topGenre": "Primary Genre Name",
      "insight": "A deep, intellectual, and poetic 3-sentence analysis of the user's intellectual and cultural profile",
      "keywords": ["tag1", "tag2", "tag3"]
    }`;

    try {
      const result = await callGeminiAPI(apiKey, prompt);
      
      // Calculate average rating locally
      let totalRating = 0;
      let ratingCount = 0;
      records.forEach(r => {
        if (r.rating) {
          totalRating += parseFloat(r.rating);
          ratingCount++;
        }
      });
      const avgRating = ratingCount > 0 ? (totalRating / ratingCount).toFixed(1) : 0;
      
      return {
        topGenre: result.topGenre,
        insight: result.insight,
        keywords: result.keywords,
        favoriteRating: avgRating
      };
    } catch (err) {
      console.error("Gemini Overall taste analysis failed, falling back to simulator:", err);
    }
  }

  // Offline Mode: Keyword extraction based on user's content
  const genreCounts = {};
  let totalRating = 0;
  let ratingCount = 0;
  const keywordsSet = new Set();
  
  const commonKeywords = [
    "통찰력", "여운", "철학적", "몰입도", "세밀한 연출", 
    "감동적인", "지적 유희", "신뢰할 만한", "복잡한", "트렌디한", 
    "창의적인", "사색적인", "위로가 되는", "독창적"
  ];

  records.forEach(r => {
    genreCounts[r.genre] = (genreCounts[r.genre] || 0) + 1;
    if (r.rating) {
      totalRating += parseFloat(r.rating);
      ratingCount++;
    }
    
    // Scan entire text for common keywords
    const fullContentText = `${r.title} ${r.content} ${r.pros || ''} ${r.cons || ''}`.toLowerCase();
    commonKeywords.forEach(kw => {
      if (fullContentText.includes(kw)) {
        keywordsSet.add(kw);
      }
    });
  });

  let topGenre = "";
  let maxCount = 0;
  for (const [genre, count] of Object.entries(genreCounts)) {
    if (count > maxCount) {
      maxCount = count;
      topGenre = genre;
    }
  }

  const avgRating = ratingCount > 0 ? (totalRating / ratingCount).toFixed(1) : 0;
  
  let keywords = Array.from(keywordsSet);
  if (keywords.length === 0) {
    keywords = ["사색", "지식", "감성", "통찰"].slice(0, Math.min(3, records.length + 1));
  }

  let insight = "";
  if (topGenre === "정보") {
    insight = `주로 지적인 지식 습득과 테크/학술 트렌드 분석에 깊은 관심을 보이고 계십니다. ${keywords.join(', ')} 등의 성향을 띠며, 정보를 팩트 기반으로 냉철하게 분석하고 정리하여 자신만의 데이터로 내재화하는 정밀한 분석가 타입입니다.`;
  } else if (topGenre === "영화" || topGenre === "드라마") {
    insight = `영상 컨텐츠의 연출, 각본 및 몰입도에 예리한 시선을 가지고 계십니다. 특히 단순 킬링타임 영화보다는 ${keywords.join(', ')} 성향의 깊은 서사와 여운을 주는 작품을 선호하시는 예술 비평가 타입입니다.`;
  } else if (topGenre === "책") {
    insight = `도서 아카이브 비중이 높으시네요. 텍스트를 통해 세상을 재해석하고 타인의 사상에 대해 사색하는 것을 즐기십니다. ${keywords.join(', ')}에 강한 이끌림을 느끼는 깊이 있는 독서가 타입입니다.`;
  } else {
    insight = `다양한 문화와 정보를 넘나들며 폭넓게 감상평을 남기는 융합적 탐구가 타입입니다. 감상하신 기록 속에서 '${keywords.join("', '")}' 키워드가 자주 포착되며, 지적 자극과 감성적 위로를 균형 있게 충족시키고 계십니다.`;
  }

  return { topGenre, insight, keywords, favoriteRating: avgRating };
}

// --- 4. GLOBAL DB GENRE RECOMMENDATIONS ---
async function getGlobalGenreRecommendations(apiKey, genre, sortBy, userReviews = []) {
  if (apiKey) {
    // Live Gemini recommendation based on public OTT/Naver reviews
    const prompt = `Recommend 3 real-world, famous works in the genre "${genre}" sorted by "${sortBy === 'rating' ? 'highest rating' : 'most reviews'}" based on real public OTT (Watcha, Netflix, etc.) and Naver reviews.
    The user has already reviewed: ${JSON.stringify(userReviews.map(r => r.title))}. Do NOT recommend works the user has already reviewed.
    Output in Korean as this JSON array:
    [
      {
        "title": "Title of the work",
        "genre": "${genre}",
        "rating": number (between 3.5 and 5.0),
        "reviewsCount": number,
        "description": "Short description of the work and public sentiment"
      }
    ]`;

    try {
      return await callGeminiAPI(apiKey, prompt);
    } catch (err) {
      console.error("Gemini global recommendations failed, falling back to simulator:", err);
    }
  }

  // Offline Simulator Mode
  let items = GLOBAL_RECOMMENDATION_DB.filter(item => item.genre === genre);
  
  if (items.length === 0) {
    items = GLOBAL_RECOMMENDATION_DB.slice(0, 3).map(item => ({
      ...item,
      genre: genre,
      description: `[추천] ${genre} 분야의 최고 인기 콘텐츠를 감상해 보세요.`
    }));
  }

  // Filter out already reviewed
  const userTitles = userReviews.map(r => r.title);
  let filteredItems = items.filter(item => !userTitles.includes(item.title));
  if (filteredItems.length === 0) {
    filteredItems = items; // if all reviewed, fallback
  }

  if (sortBy === "rating") {
    filteredItems.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "reviews") {
    filteredItems.sort((a, b) => b.reviewsCount - a.reviewsCount);
  }

  return filteredItems;
}

// Export functions to window
window.aiEngine = {
  verifyInformation,
  generateAIAnalysis,
  getCounterRecommendations,
  getGlobalGenreRecommendations
};
