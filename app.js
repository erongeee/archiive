// --- APPLICATION STATE ---
let records = [];
let genres = [];
let activeSection = "dashboard";

// Default Genres List
const DEFAULT_GENRES = [
  { id: "g-1", name: "영화", type: "culture" },
  { id: "g-2", name: "드라마", type: "culture" },
  { id: "g-3", name: "책", type: "culture" },
  { id: "g-4", name: "음악", type: "culture" },
  { id: "g-5", name: "회화/사진", type: "culture" },
  { id: "g-6", name: "정보", type: "info" },
  { id: "g-7", name: "기타", type: "culture" }
];

// LocalStorage Keys
const STORAGE_RECORDS_KEY = "appreciation_archive_records";
const STORAGE_GENRES_KEY = "appreciation_archive_genres";
const STORAGE_HAS_USER_RECORDS_KEY = "appreciation_archive_has_user_records";
const STORAGE_GEMINI_KEY = "appreciation_archive_gemini_key";

function getGeminiAPIKey() {
  return localStorage.getItem(STORAGE_GEMINI_KEY) || "";
}

function saveGeminiAPIKey(key) {
  localStorage.setItem(STORAGE_GEMINI_KEY, key);
}

function deleteGeminiAPIKey() {
  localStorage.removeItem(STORAGE_GEMINI_KEY);
}

function updateGeminiUIStatus(isConnected) {
  const statusText = document.getElementById("gemini-api-status");
  if (!statusText) return;
  if (isConnected) {
    statusText.innerHTML = `🟢 Gemini API 연동 완료 (실시간 AI 모드 활성화)`;
    statusText.style.color = "var(--accent-success)";
  } else {
    statusText.innerHTML = `🟡 현재 모의 AI (시뮬레이터 모드)로 구동 중입니다.`;
    statusText.style.color = "var(--text-muted)";
  }
}

// State for active edit/view operations
let currentEditingRecordId = null;
let currentAIReport = null; // Stores AI verification report for the active session

// Calendar Navigation State
let calendarCurrentDate = new Date();
let calendarSelectedDate = new Date();

// --- INIT APP ---
document.addEventListener("DOMContentLoaded", () => {
  loadInitialState();
  initUIBindings();
  renderAll();
});

// --- LOAD STATE ---
function loadInitialState() {
  // 1. Load Genres
  const storedGenres = localStorage.getItem(STORAGE_GENRES_KEY);
  if (storedGenres) {
    genres = JSON.parse(storedGenres);
  } else {
    genres = [...DEFAULT_GENRES];
    localStorage.setItem(STORAGE_GENRES_KEY, JSON.stringify(genres));
  }

  // 2. Load Records (Checking if user has created any records yet)
  const hasUserRecords = localStorage.getItem(STORAGE_HAS_USER_RECORDS_KEY) === "true";
  const storedRecords = localStorage.getItem(STORAGE_RECORDS_KEY);

  if (hasUserRecords && storedRecords) {
    records = JSON.parse(storedRecords);
  } else {
    // If no user records exist yet, load sample records from sampleData.js
    records = [...window.sampleRecords];
  }
}

// --- SAVE STATE ---
function saveRecords() {
  localStorage.setItem(STORAGE_RECORDS_KEY, JSON.stringify(records));
}

function saveGenres() {
  localStorage.setItem(STORAGE_GENRES_KEY, JSON.stringify(genres));
}

// --- UI BINDINGS ---
function initUIBindings() {
  // Sidebar Navigation
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const section = item.getAttribute("data-section");
      switchSection(section);
    });
  });

  // Modal Open Buttons
  document.getElementById("open-create-modal-btn").addEventListener("click", () => {
    openRecordModal();
  });

  // Modal Close Buttons
  document.getElementById("record-modal-close").addEventListener("click", closeRecordModal);
  document.getElementById("record-modal-cancel").addEventListener("click", closeRecordModal);
  document.getElementById("detail-modal-close").addEventListener("click", closeDetailModal);
  document.getElementById("detail-close-btn").addEventListener("click", closeDetailModal);

  // Form Submissions
  document.getElementById("record-entry-form").addEventListener("submit", handleRecordSubmit);
  document.getElementById("genre-manager-form").addEventListener("submit", handleGenreSubmit);
  document.getElementById("genre-form-cancel-btn").addEventListener("click", resetGenreForm);

  // Detail Modal Actions
  document.getElementById("detail-edit-btn").addEventListener("click", () => {
    const id = document.getElementById("detail-edit-btn").getAttribute("data-record-id");
    closeDetailModal();
    openRecordModal(id);
  });

  // Genre Change in Form (toggles Dynamic fields)
  document.getElementById("record-genre").addEventListener("change", (e) => {
    toggleDynamicFormFields(e.target.value);
  });

  // Star Selectors (Interactive stars)
  setupStarSelector("culture-star-selector", "record-culture-rating");
  setupStarSelector("info-star-selector", "record-info-rating");

  // AI Verification Button in form
  document.getElementById("run-ai-verify-btn").addEventListener("click", runFormAIVerification);

  // Sorting controls
  document.getElementById("archive-sort-select").addEventListener("change", () => {
    renderArchiveGrid();
  });

  // Calendar Controls
  document.getElementById("calendar-prev-month").addEventListener("click", () => {
    calendarCurrentDate.setMonth(calendarCurrentDate.getMonth() - 1);
    renderCalendar();
  });
  document.getElementById("calendar-next-month").addEventListener("click", () => {
    calendarCurrentDate.setMonth(calendarCurrentDate.getMonth() + 1);
    renderCalendar();
  });

  // Live Search
  document.getElementById("search-title-input").addEventListener("input", handleSearchQuery);

  // Recommendations Tab bindings
  document.getElementById("ai-recommend-genre-select").addEventListener("change", () => {
    renderAIRecommendationsList();
  });
  document.getElementById("ai-recommend-sort-select").addEventListener("change", () => {
    renderAIRecommendationsList();
  });

  // Click outside modal to close
  window.addEventListener("click", (e) => {
    const recordModal = document.getElementById("record-modal");
    const detailModal = document.getElementById("detail-modal");
    if (e.target === recordModal) closeRecordModal();
    if (e.target === detailModal) closeDetailModal();
  });

  // Load and bind Gemini API Key Configuration
  const apiInput = document.getElementById("gemini-api-key-input");
  if (apiInput) {
    const storedKey = getGeminiAPIKey();
    if (storedKey) {
      apiInput.value = storedKey;
      updateGeminiUIStatus(true);
    } else {
      updateGeminiUIStatus(false);
    }
  }

  document.getElementById("gemini-api-save-btn").addEventListener("click", () => {
    const key = document.getElementById("gemini-api-key-input").value.trim();
    if (!key) {
      showToast("API Key를 입력해 주세요.", "error");
      return;
    }
    saveGeminiAPIKey(key);
    updateGeminiUIStatus(true);
    showToast("Gemini API 연동이 설정되었습니다.", "success");
    renderAll(); // refresh recommendations
  });

  document.getElementById("gemini-api-delete-btn").addEventListener("click", () => {
    deleteGeminiAPIKey();
    document.getElementById("gemini-api-key-input").value = "";
    updateGeminiUIStatus(false);
    showToast("Gemini API 연동이 해제되었습니다.", "success");
    renderAll(); // refresh recommendations
  });
}

// --- RENDER ROUTINE ---
function renderAll() {
  updateStats();
  renderDashboardRecent();
  renderArchiveGrid();
  renderCalendar();
  renderAIAnalysisSection();
  renderGenreManagerList();
  populateGenreDropdowns();
  
  // Set default values for forms
  document.getElementById("record-date").value = new Date().toISOString().substring(0, 10);
  
  // Clear any active search results
  handleSearchQuery();
}

// --- SWITCH PAGES ---
function switchSection(sectionName) {
  activeSection = sectionName;
  
  // Update sidebar active links
  document.querySelectorAll(".nav-item").forEach(item => {
    if (item.getAttribute("data-section") === sectionName) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Update Section Title Display
  const titleDisplay = document.getElementById("section-title-display");
  let koreanTitle = "대시보드";
  switch(sectionName) {
    case "dashboard": koreanTitle = "대시보드"; break;
    case "archive": koreanTitle = "기록 목록"; break;
    case "calendar": koreanTitle = "기록 달력"; break;
    case "search": koreanTitle = "검색 및 AI 추천"; break;
    case "genre": koreanTitle = "장르 설정"; break;
  }
  titleDisplay.textContent = koreanTitle;

  // Toggle Page sections visibility
  document.querySelectorAll(".page-section").forEach(sec => {
    if (sec.id === `${sectionName}-section`) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
  });

  // Extra triggers on switch
  if (sectionName === "calendar") {
    renderCalendar();
    updateCalendarRecordsList(calendarSelectedDate);
  } else if (sectionName === "search") {
    renderAIAnalysisSection();
    renderAIRecommendationsList();
  } else if (sectionName === "dashboard") {
    updateStats();
    renderDashboardRecent();
  } else if (sectionName === "archive") {
    renderArchiveGrid();
  }
}

// --- STATS CALCULATION ---
function updateStats() {
  const totalVal = document.getElementById("stat-total-records");
  const cultureAvgVal = document.getElementById("stat-culture-avg");
  const infoAvgVal = document.getElementById("stat-info-avg");
  const monthlyVal = document.getElementById("stat-monthly-records");

  totalVal.textContent = records.length;

  // Culture Average
  const cultureRecords = records.filter(r => r.type === "culture");
  if (cultureRecords.length > 0) {
    const sum = cultureRecords.reduce((acc, r) => acc + parseFloat(r.rating || 0), 0);
    cultureAvgVal.textContent = `★ ${(sum / cultureRecords.length).toFixed(1)}`;
  } else {
    cultureAvgVal.textContent = "★ 0.0";
  }

  // Info Verification Average Score
  const infoRecords = records.filter(r => r.type === "info" && r.aiReport);
  if (infoRecords.length > 0) {
    const sum = infoRecords.reduce((acc, r) => acc + (r.aiReport.score || 0), 0);
    infoAvgVal.textContent = `${Math.round(sum / infoRecords.length)}%`;
  } else {
    infoAvgVal.textContent = "0%";
  }

  // Monthly Submissions (last 30 days)
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));
  const recentRecords = records.filter(r => {
    const rDate = new Date(r.date);
    return rDate >= thirtyDaysAgo && rDate <= now;
  });
  monthlyVal.textContent = recentRecords.length;
}

// --- GENRE DROPDOWNS POPULATION ---
function populateGenreDropdowns() {
  const recordGenreSelect = document.getElementById("record-genre");
  const aiRecGenreSelect = document.getElementById("ai-recommend-genre-select");

  // Keep selected values if any
  const prevRecValue = recordGenreSelect.value;
  const prevAiValue = aiRecGenreSelect.value;

  recordGenreSelect.innerHTML = "";
  aiRecGenreSelect.innerHTML = "";

  genres.forEach(g => {
    // Add to Record creation select
    const opt1 = document.createElement("option");
    opt1.value = g.name;
    opt1.textContent = g.name;
    recordGenreSelect.appendChild(opt1);

    // Add to Recommendation select
    const opt2 = document.createElement("option");
    opt2.value = g.name;
    opt2.textContent = g.name;
    aiRecGenreSelect.appendChild(opt2);
  });

  // Restore values
  if (prevRecValue && genres.some(g => g.name === prevRecValue)) {
    recordGenreSelect.value = prevRecValue;
  }
  if (prevAiValue && genres.some(g => g.name === prevAiValue)) {
    aiRecGenreSelect.value = prevAiValue;
  } else if (genres.length > 0) {
    aiRecGenreSelect.value = genres[0].name;
  }

  // Initial trigger for form fields UI matching
  if (recordGenreSelect.value) {
    toggleDynamicFormFields(recordGenreSelect.value);
  }
}

// --- DYNAMIC FORM FIELD SHOW/HIDE ---
function toggleDynamicFormFields(genreName) {
  const matchedGenre = genres.find(g => g.name === genreName);
  const cultureSec = document.getElementById("form-culture-section");
  const infoSec = document.getElementById("form-info-section");

  if (!matchedGenre) return;

  if (matchedGenre.type === "info") {
    cultureSec.classList.remove("active");
    infoSec.classList.add("active");
  } else {
    infoSec.classList.remove("active");
    cultureSec.classList.add("active");
  }
}

// --- STAR RATING WIDGET HANDLER ---
function setupStarSelector(containerId, hiddenInputId) {
  const container = document.getElementById(containerId);
  const stars = container.querySelectorAll("span");
  const hiddenInput = document.getElementById(hiddenInputId);

  stars.forEach(star => {
    star.addEventListener("click", () => {
      const val = star.getAttribute("data-value");
      hiddenInput.value = val;
      updateStarsUI(stars, val);
    });

    star.addEventListener("mouseover", () => {
      const val = star.getAttribute("data-value");
      stars.forEach(s => {
        if (parseInt(s.getAttribute("data-value")) <= parseInt(val)) {
          s.classList.add("hovered");
        } else {
          s.classList.remove("hovered");
        }
      });
    });

    star.addEventListener("mouseout", () => {
      stars.forEach(s => s.classList.remove("hovered"));
    });
  });
}

function updateStarsUI(stars, ratingValue) {
  const val = parseFloat(ratingValue || 0);
  stars.forEach(s => {
    if (parseFloat(s.getAttribute("data-value")) <= val) {
      s.classList.add("selected");
    } else {
      s.classList.remove("selected");
    }
  });
}

// --- RUN AI FACT CHECK IN FORM ---
async function runFormAIVerification() {
  const title = document.getElementById("record-title").value;
  const content = document.getElementById("record-content").value;
  const verifyBtn = document.getElementById("run-ai-verify-btn");
  const resultsContainer = document.getElementById("ai-verification-results-container");

  if (!title.trim() || !content.trim()) {
    showToast("먼저 제목과 감상/정보 내용을 작성해 주세요.", "error");
    return;
  }

  // Set loading state
  verifyBtn.disabled = true;
  verifyBtn.innerHTML = `<span class="ai-loading-spinner"></span> 정보 검증원 분석중...`;
  resultsContainer.style.display = "block";
  resultsContainer.innerHTML = `
    <div class="ai-status-indicator">
      <span class="ai-loading-spinner"></span>
      <span>인터넷 교차 대조 및 논문 자료 검색 중...</span>
    </div>
  `;

  try {
    const report = await window.aiEngine.verifyInformation(getGeminiAPIKey(), title, content);
    currentAIReport = report; // cache in memory for the active submit session

    verifyBtn.disabled = false;
    verifyBtn.innerHTML = `🤖 AI 팩트체크 재검증`;

    let scoreClass = "success";
    if (report.score < 60) scoreClass = "fail";
    else if (report.score < 85) scoreClass = "caution";

    let factChecksHtml = report.factChecks.map(f => `
      <div class="fact-item ${f.status}">
        <span class="fact-topic">[${f.status === 'verified' ? '검증 완료' : f.status === 'caution' ? '보완 필요' : '수정 권장'}] ${f.topic}</span>
        <span class="fact-text">${f.text}</span>
      </div>
    `).join("");

    resultsContainer.innerHTML = `
      <div class="detail-ai-header" style="border-bottom: 1px dashed var(--border-color); padding-bottom: 0.5rem; margin-bottom: 0.75rem;">
        <span style="font-weight:700; color: var(--accent-success);">🤖 AI 분석 보고서</span>
        <span class="detail-ai-score ${scoreClass}" style="font-size:1.1rem; font-weight:700;">${report.score}% 신뢰도</span>
      </div>
      <div class="fact-check-list" style="margin-bottom:0.75rem;">
        ${factChecksHtml}
      </div>
      <div class="detail-ai-summary" style="font-size:0.85rem; line-height:1.4; padding:0.6rem; background-color: var(--bg-card);">
        ${report.summary}
      </div>
    `;

    showToast("AI 신뢰성 검증 리포트가 생성되었습니다.", "success");
  } catch (err) {
    console.error(err);
    verifyBtn.disabled = false;
    verifyBtn.innerHTML = `🤖 AI 팩트체크 오류 (재시도)`;
    resultsContainer.innerHTML = `<p style="color:var(--accent-danger); font-size:0.85rem; padding: 0.5rem; text-align:center;">인터넷 연결을 확인하거나 올바른 Gemini API Key인지 재확인해 주세요.</p>`;
    showToast("검증 실패: " + err.message, "error");
  }
}

// --- RECORD MODAL TOGGLES ---
function openRecordModal(editId = null) {
  const modal = document.getElementById("record-modal");
  const form = document.getElementById("record-entry-form");
  const titleDisplay = document.getElementById("record-modal-title");

  form.reset();
  currentAIReport = null; // reset cache
  document.getElementById("ai-verification-results-container").style.display = "none";
  document.getElementById("run-ai-verify-btn").innerHTML = `🤖 AI 팩트체크 교차 검증 시작하기`;

  // Default stars
  updateStarsUI(document.querySelectorAll("#culture-star-selector span"), 5);
  document.getElementById("record-culture-rating").value = "5";
  updateStarsUI(document.querySelectorAll("#info-star-selector span"), 4);
  document.getElementById("record-info-rating").value = "4";

  if (editId) {
    currentEditingRecordId = editId;
    titleDisplay.textContent = "아카이브 기록 수정";
    
    // Find record
    const r = records.find(item => item.id === editId);
    if (r) {
      document.getElementById("record-edit-id").value = r.id;
      document.getElementById("record-title").value = r.title;
      document.getElementById("record-genre").value = r.genre;
      document.getElementById("record-date").value = r.date;
      document.getElementById("record-content").value = r.content;
      
      toggleDynamicFormFields(r.genre);

      if (r.type === "culture") {
        document.getElementById("record-culture-rating").value = r.rating;
        updateStarsUI(document.querySelectorAll("#culture-star-selector span"), r.rating);
        document.getElementById("record-pros").value = r.pros || "";
        document.getElementById("record-cons").value = r.cons || "";
      } else {
        document.getElementById("record-info-rating").value = r.rating;
        updateStarsUI(document.querySelectorAll("#info-star-selector span"), r.rating);
        
        if (r.aiReport) {
          currentAIReport = r.aiReport;
          const resultsContainer = document.getElementById("ai-verification-results-container");
          resultsContainer.style.display = "block";
          
          let scoreClass = "success";
          if (r.aiReport.score < 60) scoreClass = "fail";
          else if (r.aiReport.score < 85) scoreClass = "caution";

          let factChecksHtml = r.aiReport.factChecks.map(f => `
            <div class="fact-item ${f.status}">
              <span class="fact-topic">[${f.status === 'verified' ? '검증 완료' : f.status === 'caution' ? '보완 필요' : '수정 권장'}] ${f.topic}</span>
              <span class="fact-text">${f.text}</span>
            </div>
          `).join("");

          resultsContainer.innerHTML = `
            <div class="detail-ai-header" style="border-bottom: 1px dashed var(--border-color); padding-bottom: 0.5rem; margin-bottom: 0.75rem;">
              <span style="font-weight:700; color: var(--accent-success);">🤖 AI 분석 보고서</span>
              <span class="detail-ai-score ${scoreClass}" style="font-size:1.1rem; font-weight:700;">${r.aiReport.score}% 신뢰도</span>
            </div>
            <div class="fact-check-list" style="margin-bottom:0.75rem;">
              ${factChecksHtml}
            </div>
            <div class="detail-ai-summary" style="font-size:0.85rem; line-height:1.4; padding:0.6rem; background-color: var(--bg-card);">
              ${r.aiReport.summary}
            </div>
          `;
        }
      }
    }
  } else {
    currentEditingRecordId = null;
    titleDisplay.textContent = "새 아카이브 기록 등록";
    document.getElementById("record-edit-id").value = "";
    document.getElementById("record-date").value = new Date().toISOString().substring(0, 10);
    if (genres.length > 0) {
      document.getElementById("record-genre").value = genres[0].name;
      toggleDynamicFormFields(genres[0].name);
    }
  }

  modal.classList.add("active");
}

function closeRecordModal() {
  document.getElementById("record-modal").classList.remove("active");
}

// --- RECORD SUBMIT ACTION ---
async function handleRecordSubmit(e) {
  e.preventDefault();

  let idInput = document.getElementById("record-edit-id").value;
  const title = document.getElementById("record-title").value.trim();
  const genreName = document.getElementById("record-genre").value;
  const date = document.getElementById("record-date").value;
  const content = document.getElementById("record-content").value.trim();

  const matchedGenre = genres.find(g => g.name === genreName);
  if (!matchedGenre) {
    showToast("존재하지 않는 장르입니다.", "error");
    return;
  }

  let rating = 0;
  let pros = "";
  let cons = "";
  let aiVerified = false;
  let aiReport = null;

  if (matchedGenre.type === "culture") {
    rating = parseFloat(document.getElementById("record-culture-rating").value || 5);
    pros = document.getElementById("record-pros").value.trim();
    cons = document.getElementById("record-cons").value.trim();
  } else {
    rating = parseFloat(document.getElementById("record-info-rating").value || 4);
    aiVerified = currentAIReport !== null;
    aiReport = currentAIReport;
    
    // If info type is chosen but AI verification hasn't run, generate one instantly behind the scenes!
    if (!aiReport) {
      try {
        aiReport = await window.aiEngine.verifyInformation(getGeminiAPIKey(), title, content);
      } catch (err) {
        console.error(err);
        aiReport = {
          score: 70,
          credibility: "보통 (자동 검증 실패)",
          factChecks: [{ topic: "네트워크 백업 검증", status: "caution", text: "로컬 폴백 처리되었습니다." }],
          summary: "검증 시도 중 API 연결이 원활하지 않아 내장 데이터 기준으로 처리되었습니다."
        };
      }
      aiVerified = true;
    }
  }

  // If this is the FIRST custom record, clear all sample data
  const hasUserRecords = localStorage.getItem(STORAGE_HAS_USER_RECORDS_KEY) === "true";
  if (!hasUserRecords) {
    records = []; // flush sample records
    localStorage.setItem(STORAGE_HAS_USER_RECORDS_KEY, "true");
    
    // If they edited a sample record, convert it to a brand new user record
    if (idInput && idInput.startsWith("sample-")) {
      idInput = "";
    }
  }

  if (idInput) {
    // EDIT MODE
    const recordIndex = records.findIndex(r => r.id === idInput);
    if (recordIndex !== -1) {
      records[recordIndex] = {
        id: idInput,
        title,
        genre: genreName,
        date,
        content,
        type: matchedGenre.type,
        rating,
        pros,
        cons,
        aiVerified,
        aiReport
      };
      showToast("기록이 성공적으로 수정되었습니다.", "success");
    }
  } else {
    // CREATE MODE
    const newRecord = {
      id: "rec-" + Date.now(),
      title,
      genre: genreName,
      date,
      content,
      type: matchedGenre.type,
      rating,
      pros,
      cons,
      aiVerified,
      aiReport
    };
    records.unshift(newRecord); // add to front
    showToast("새로운 아카이브 기록이 저장되었습니다.", "success");
  }

  saveRecords();
  closeRecordModal();
  renderAll();

  // If active section is calendar, make sure to refresh selected date list
  if (activeSection === "calendar") {
    updateCalendarRecordsList(calendarSelectedDate);
  }
}

// --- RECORD DELETE ACTION ---
function deleteRecord(id) {
  if (confirm("정말로 이 기록을 아카이브에서 삭제하시겠습니까?")) {
    // Check if user records flag is set (if not, flag it so sample records can clear)
    const hasUserRecords = localStorage.getItem(STORAGE_HAS_USER_RECORDS_KEY) === "true";
    if (!hasUserRecords) {
      records = [...window.sampleRecords]; // keep samples in temp
      records = records.filter(r => r.id !== id);
      localStorage.setItem(STORAGE_HAS_USER_RECORDS_KEY, "true");
      // filter out from samples, store user state
      records = records.filter(r => r.id !== id);
    } else {
      records = records.filter(r => r.id !== id);
    }

    saveRecords();
    showToast("기록이 아카이브에서 제거되었습니다.", "success");
    
    // Close detail modal in case we deleted from details view
    closeDetailModal();
    renderAll();
    
    if (activeSection === "calendar") {
      updateCalendarRecordsList(calendarSelectedDate);
    }
  }
}

// --- DETAIL MODAL SHOW ---
function openDetailModal(id) {
  const modal = document.getElementById("detail-modal");
  const r = records.find(item => item.id === id);
  if (!r) return;

  document.getElementById("detail-title-display").textContent = r.title;
  document.getElementById("detail-genre-display").textContent = r.genre;
  document.getElementById("detail-date-display").textContent = r.date;
  document.getElementById("detail-content-display").textContent = r.content;

  // Set edit button meta-tag
  const editBtn = document.getElementById("detail-edit-btn");
  editBtn.setAttribute("data-record-id", r.id);

  const cultureSec = document.getElementById("detail-culture-section");
  const infoSec = document.getElementById("detail-info-section");

  if (r.type === "culture") {
    infoSec.style.display = "none";
    cultureSec.style.display = "block";

    // Build stars string
    let starsHtml = "";
    for (let i = 1; i <= 5; i++) {
      starsHtml += i <= r.rating ? "★" : "☆";
    }
    document.getElementById("detail-stars-display").textContent = starsHtml;
    document.getElementById("detail-pros-display").textContent = r.pros || "기술된 내용이 없습니다.";
    document.getElementById("detail-cons-display").textContent = r.cons || "기술된 내용이 없습니다.";
  } else {
    cultureSec.style.display = "none";
    infoSec.style.display = "block";

    let starsHtml = "";
    for (let i = 1; i <= 5; i++) {
      starsHtml += i <= r.rating ? "★" : "☆";
    }
    document.getElementById("detail-info-stars-display").textContent = starsHtml;

    if (r.aiReport) {
      document.getElementById("detail-ai-score-display").textContent = `${r.aiReport.score}% 신뢰도`;
      
      let scoreClass = "success";
      if (r.aiReport.score < 60) scoreClass = "fail";
      else if (r.aiReport.score < 85) scoreClass = "caution";
      document.getElementById("detail-ai-score-display").className = `detail-ai-score ${scoreClass}`;

      let factChecksHtml = r.aiReport.factChecks.map(f => `
        <div class="fact-item ${f.status}">
          <span class="fact-topic">[${f.status === 'verified' ? '검증 완료' : f.status === 'caution' ? '보완 필요' : '수정 권장'}] ${f.topic}</span>
          <span class="fact-text">${f.text}</span>
        </div>
      `).join("");
      document.getElementById("detail-factchecks-display").innerHTML = factChecksHtml;
      document.getElementById("detail-ai-summary-display").textContent = r.aiReport.summary;
    } else {
      document.getElementById("detail-ai-score-display").textContent = "신뢰도 미검증";
      document.getElementById("detail-ai-score-display").className = "detail-ai-score caution";
      document.getElementById("detail-factchecks-display").innerHTML = "<p style='font-size:0.85rem; color:var(--text-muted);'>분석 내역이 존재하지 않습니다.</p>";
      document.getElementById("detail-ai-summary-display").textContent = "작성 시 AI 팩트체크 교차 검증을 받지 않은 상태입니다. 기록 수정을 통해 검증을 시작할 수 있습니다.";
    }
  }

  modal.classList.add("active");
}

function closeDetailModal() {
  document.getElementById("detail-modal").classList.remove("active");
}

// --- RENDER RECENT ON DASHBOARD ---
function renderDashboardRecent() {
  const container = document.getElementById("dashboard-recent-grid");
  container.innerHTML = "";

  const recent = records.slice(0, 3);
  if (recent.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1; padding: 2rem;">
        <p>최근 기록이 존재하지 않습니다.</p>
      </div>
    `;
    return;
  }

  recent.forEach(r => {
    container.appendChild(createRecordCardElement(r));
  });
}

// --- ARCHIVE GRID POPULATION WITH TABS & SORT ---
let currentArchiveGenreTab = "all";

function renderArchiveGrid() {
  const tabsContainer = document.getElementById("archive-genre-tabs");
  const grid = document.getElementById("archive-records-grid");
  const emptyState = document.getElementById("archive-empty-state");

  // 1. Populate/Update Genre Tabs
  tabsContainer.innerHTML = "";
  
  // "전체" tab
  const allTab = document.createElement("button");
  allTab.className = `genre-tab ${currentArchiveGenreTab === "all" ? "active" : ""}`;
  allTab.textContent = "전체보기";
  allTab.addEventListener("click", () => {
    currentArchiveGenreTab = "all";
    renderArchiveGrid();
  });
  tabsContainer.appendChild(allTab);

  genres.forEach(g => {
    const tab = document.createElement("button");
    tab.className = `genre-tab ${currentArchiveGenreTab === g.name ? "active" : ""}`;
    tab.textContent = g.name;
    tab.addEventListener("click", () => {
      currentArchiveGenreTab = g.name;
      renderArchiveGrid();
    });
    tabsContainer.appendChild(tab);
  });

  // 2. Filter & Sort Records
  let filtered = [...records];
  if (currentArchiveGenreTab !== "all") {
    filtered = records.filter(r => r.genre === currentArchiveGenreTab);
  }

  const sortBy = document.getElementById("archive-sort-select").value;
  if (sortBy === "newest") {
    // Sort by date descending (and then ID descending as fallback)
    filtered.sort((a, b) => {
      const diff = new Date(b.date) - new Date(a.date);
      if (diff !== 0) return diff;
      return b.id.localeCompare(a.id);
    });
  } else if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // 3. Render Cards
  grid.innerHTML = "";
  if (filtered.length === 0) {
    emptyState.style.display = "flex";
    grid.style.display = "none";
  } else {
    emptyState.style.display = "none";
    grid.style.display = "grid";
    filtered.forEach(r => {
      grid.appendChild(createRecordCardElement(r));
    });
  }
}

// --- CREATE CARD ELEMENT ---
function createRecordCardElement(record) {
  const card = document.createElement("div");
  card.className = "record-card";
  card.setAttribute("data-id", record.id);
  
  // Prevent detail modal opening if edit/delete buttons clicked
  card.addEventListener("click", (e) => {
    if (e.target.closest(".btn-icon")) return;
    openDetailModal(record.id);
  });

  // Genre badge color coding
  const matchedGenre = genres.find(g => g.name === record.genre);
  const badgeTypeClass = matchedGenre ? matchedGenre.type : "culture";

  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += i <= record.rating ? "★" : "☆";
  }

  let infoBadgeHtml = "";
  if (record.type === "info" && record.aiReport) {
    let scoreClass = "success";
    if (record.aiReport.score < 60) scoreClass = "fail";
    else if (record.aiReport.score < 85) scoreClass = "caution";
    infoBadgeHtml = `
      <span class="info-status ${scoreClass}">
        🛡️ AI ${record.aiReport.score}%
      </span>
    `;
  }

  let exampleTagHtml = "";
  if (record.id.startsWith("sample-")) {
    exampleTagHtml = `<span class="card-genre-tag" style="background-color: var(--accent-warning); color: #FFF; border-color: rgba(216,159,67,0.2); margin-right: 0.25rem;">📌 예시</span>`;
  }

  card.innerHTML = `
    <div class="card-header">
      <div style="display: flex; align-items: center; gap: 0.25rem;">
        ${exampleTagHtml}
        <span class="card-genre-tag ${badgeTypeClass}">${record.genre}</span>
      </div>
      <span class="card-date">${record.date}</span>
    </div>
    <h4 class="card-title">${record.title}</h4>
    <div class="card-stars">${stars}</div>
    <p class="card-content-preview">${record.content}</p>
    <div class="card-footer">
      ${infoBadgeHtml}
      <div class="card-actions">
        <button class="btn-icon edit" title="수정" onclick="openRecordModal('${record.id}')">✏️</button>
        <button class="btn-icon delete" title="삭제" onclick="deleteRecord('${record.id}')">🗑️</button>
      </div>
    </div>
  `;

  return card;
}

// --- CALENDAR RENDER ENGINE ---
function renderCalendar() {
  const container = document.getElementById("calendar-grid-days-container");
  const monthYearLabel = document.getElementById("calendar-month-year-display");
  
  container.innerHTML = "";

  const year = calendarCurrentDate.getFullYear();
  const month = calendarCurrentDate.getMonth(); // 0-indexed

  monthYearLabel.textContent = `${year}년 ${month + 1}월`;

  // First day of current month
  const firstDay = new Date(year, month, 1);
  const startingDay = firstDay.getDay(); // 0 = Sun, 6 = Sat

  // Total days in current month
  const totalDays = new Date(year, month + 1, 0).getDate();

  // Prev month filler cells
  for (let i = 0; i < startingDay; i++) {
    const emptyDay = document.createElement("div");
    emptyDay.className = "calendar-day empty-day";
    container.appendChild(emptyDay);
  }

  // Current month days
  const today = new Date();
  for (let day = 1; day <= totalDays; day++) {
    const dayBtn = document.createElement("div");
    dayBtn.className = "calendar-day";
    dayBtn.textContent = day;

    const cellDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    // Check if this date has records
    const hasRecord = records.some(r => r.date === cellDateStr);
    if (hasRecord) {
      dayBtn.classList.add("has-record");
    }

    // Check if cell is the selected date
    const isSelected = calendarSelectedDate.getFullYear() === year &&
                       calendarSelectedDate.getMonth() === month &&
                       calendarSelectedDate.getDate() === day;
    if (isSelected) {
      dayBtn.classList.add("active-selected");
    }

    // Check if cell is today
    const isToday = today.getFullYear() === year &&
                    today.getMonth() === month &&
                    today.getDate() === day;
    if (isToday) {
      dayBtn.classList.add("today");
    }

    dayBtn.addEventListener("click", () => {
      calendarSelectedDate = new Date(year, month, day);
      
      // Update selected states on UI
      container.querySelectorAll(".calendar-day").forEach(c => c.classList.remove("active-selected"));
      dayBtn.classList.add("active-selected");

      updateCalendarRecordsList(calendarSelectedDate);
    });

    container.appendChild(dayBtn);
  }
}

// Update records list on selected date (right panel of Calendar page)
function updateCalendarRecordsList(selectedDate) {
  const displayLabel = document.getElementById("calendar-selected-date-display");
  const listContainer = document.getElementById("calendar-records-list-container");

  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth() + 1;
  const day = selectedDate.getDate();
  const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  displayLabel.textContent = `${year}년 ${String(month).padStart(2, '0')}월 ${String(day).padStart(2, '0')}일의 아카이브`;

  // Find records matching date
  const filtered = records.filter(r => r.date === dateStr);
  listContainer.innerHTML = "";

  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <div class="empty-state" style="padding: 2.5rem 1rem;">
        <p style="font-size:0.9rem; color:var(--text-muted);">이 날짜에 기록된 감상이 없습니다.</p>
        <button class="btn btn-secondary btn-sm" style="margin-top:0.75rem; padding:0.4rem 0.8rem;" onclick="openRecordModalForDate('${dateStr}')">
          이 날짜에 새 기록 쓰기
        </button>
      </div>
    `;
    return;
  }

  filtered.forEach(r => {
    const item = document.createElement("div");
    item.className = "recommend-item-card";
    item.style.padding = "1rem 1.25rem";
    item.addEventListener("click", () => openDetailModal(r.id));

    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += i <= r.rating ? "★" : "☆";
    }

    item.innerHTML = `
      <div class="rec-left-info" style="max-width:85%;">
        <div class="rec-title-row">
          <span class="card-genre-tag ${r.type}" style="padding: 0.15rem 0.5rem; font-size:0.7rem;">${r.genre}</span>
          <span class="rec-title" style="font-size:1.05rem;">${r.title}</span>
        </div>
        <p class="rec-desc" style="font-size:0.85rem; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; text-overflow:ellipsis;">${r.content}</p>
      </div>
      <div class="rec-right-actions">
        <span class="rec-stars" style="font-size:0.95rem;">${stars}</span>
      </div>
    `;

    listContainer.appendChild(item);
  });
}

function openRecordModalForDate(dateStr) {
  openRecordModal();
  document.getElementById("record-date").value = dateStr;
}

// --- SEARCH ENGINE & DISSATISFACTION COUNTER ---
function handleSearchQuery() {
  const query = document.getElementById("search-title-input").value.trim().toLowerCase();
  const counter = document.getElementById("search-results-counter");
  const grid = document.getElementById("search-results-grid");
  const remedyContainer = document.getElementById("search-remedy-container");

  remedyContainer.style.display = "none";
  remedyContainer.innerHTML = "";

  if (!query) {
    counter.textContent = "전체 기록 검색";
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--text-muted); font-size:0.95rem;">제목 키워드를 입력하면 실시간으로 아카이브 리뷰가 표시됩니다.</p>`;
    return;
  }

  const matches = records.filter(r => r.title.toLowerCase().includes(query));
  counter.textContent = `검색 결과 (${matches.length})`;
  
  grid.innerHTML = "";
  if (matches.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--text-muted); font-size:0.95rem;">매칭되는 아카이브 기록이 없습니다.</p>`;
    return;
  }

  matches.forEach(r => {
    const card = createRecordCardElement(r);
    // Overwrite card click to show specific remedy suggestions
    card.addEventListener("click", () => {
      showRemedyRecommendation(r);
    });
    grid.appendChild(card);
  });

  // If exactly one match, highlight and show remedy instantly
  if (matches.length === 1) {
    showRemedyRecommendation(matches[0]);
  }
}

// Show remedy analysis recommendation: "불만족한 점에 기반해 해당 리뷰 작품과 비슷하거나 불만족스러운 점이 잘 개선된 다른 작품 추천"
async function showRemedyRecommendation(record) {
  const remedyContainer = document.getElementById("search-remedy-container");
  remedyContainer.style.display = "block";
  remedyContainer.innerHTML = `
    <div style="text-align:center; padding:1.5rem;">
      <span class="ai-loading-spinner"></span>
      <span>${record.title}의 아쉬운 점을 개선할 대체제 검색 중...</span>
    </div>
  `;

  try {
    const recommendations = await window.aiEngine.getCounterRecommendations(getGeminiAPIKey(), record);
    if (recommendations.length === 0 || !recommendations[0]) {
      remedyContainer.innerHTML = `
        <div class="remedy-recommendation-box">
          <span class="remedy-badge">AI 추천</span>
          <div class="remedy-info">
            <h4>추천 콘텐츠가 준비중입니다.</h4>
            <p class="remedy-description">더 풍부한 감상 정보를 기입해 주시면 세밀한 불만족 보완 알고리즘이 가동됩니다.</p>
          </div>
        </div>
      `;
      return;
    }

    const rec = recommendations[0];
    remedyContainer.innerHTML = `
      <div class="remedy-recommendation-box">
        <span class="remedy-badge">AI 감상 분석 대체 콘텐츠 추천</span>
        <div class="remedy-info">
          <span style="font-size:0.8rem; color:var(--text-muted); text-transform:uppercase; font-weight:600;">${rec.genre} 추천</span>
          <h4>${rec.title}</h4>
          <p class="remedy-description">${rec.description}</p>
          
          <div class="remedy-explanation">
            <strong>💡 대체 이유 및 개선점:</strong> ${rec.remedyText}
          </div>
        </div>
      </div>
    `;
  } catch (err) {
    console.error(err);
    remedyContainer.innerHTML = `<p style="padding:1.5rem; text-align:center; color:var(--accent-danger); font-size:0.85rem;">추천을 생성할 수 없습니다: ${err.message}</p>`;
  }
}

// --- AI RECOMMENDATION VIEW POPULATOR ---
async function renderAIAnalysisSection() {
  const tagsContainer = document.getElementById("ai-recommend-profile-tags");
  const analysisText = document.getElementById("ai-recommend-profile-analysis");
  const dashSummary = document.getElementById("dashboard-ai-summary");

  try {
    const analysis = await window.aiEngine.generateAIAnalysis(getGeminiAPIKey(), records);

    // Update recommendation page profile
    tagsContainer.innerHTML = "";
    if (analysis.keywords && analysis.keywords.length > 0) {
      analysis.keywords.forEach(kw => {
        const tag = document.createElement("span");
        tag.className = "ai-tag";
        tag.textContent = `#${kw}`;
        tagsContainer.appendChild(tag);
      });
    } else {
      tagsContainer.innerHTML = `<span class="ai-tag">기록 분석중</span>`;
    }

    analysisText.textContent = analysis.insight;

    // Update Dashboard summary box
    if (records.length > 0) {
      dashSummary.textContent = `${analysis.topGenre} 장르를 주축으로 삼는 '${analysis.keywords.join(', ')}' 취향의 탐독가입니다. 평균 평점 ${analysis.favoriteRating}의 세심한 필터링 능력을 보여줍니다.`;
    } else {
      dashSummary.textContent = "아카이브를 분석하기 위해 첫 기록을 작성해 보세요. 당신의 소비 성향과 지식 정합성을 파악해 리포트를 제공합니다.";
    }
  } catch (err) {
    console.error(err);
  }
}

async function renderAIRecommendationsList() {
  const list = document.getElementById("ai-recommendations-list");
  const selectedGenre = document.getElementById("ai-recommend-genre-select").value;
  const sortBy = document.getElementById("ai-recommend-sort-select").value;

  list.innerHTML = `
    <div style="text-align:center; padding:3rem; grid-column:1/-1;">
      <span class="ai-loading-spinner"></span>
      <span>인터넷 OTT 및 포럼 리뷰 분석 로딩중...</span>
    </div>
  `;

  try {
    const userReviews = records.filter(r => r.genre === selectedGenre);
    const recommendations = await window.aiEngine.getGlobalGenreRecommendations(getGeminiAPIKey(), selectedGenre, sortBy, userReviews);
    list.innerHTML = "";

    if (recommendations.length === 0) {
      list.innerHTML = `<p style="text-align:center; color:var(--text-muted); font-size:0.9rem;">추천할 수 있는 글로벌 아카이브가 마련되지 않았습니다.</p>`;
      return;
    }

    recommendations.forEach(rec => {
      const item = document.createElement("div");
      item.className = "recommend-item-card";

      // Formatted star rating average
      let stars = "";
      const roundedRating = Math.round(parseFloat(rec.rating || 0));
      for (let i = 1; i <= 5; i++) {
        stars += i <= roundedRating ? "★" : "☆";
      }

      item.innerHTML = `
        <div class="rec-left-info">
          <div class="rec-title-row">
            <span class="rec-title">${rec.title}</span>
          </div>
          <span class="rec-desc">${rec.description}</span>
        </div>
        <div class="rec-right-actions">
          <span class="rec-stars">${stars} (${rec.rating})</span>
          <span class="rec-reviews-num">누적 리뷰 ${parseInt(rec.reviewsCount || 0).toLocaleString()}개</span>
        </div>
      `;

      list.appendChild(item);
    });
  } catch (err) {
    console.error(err);
    list.innerHTML = `<p style="text-align:center; color:var(--accent-danger); font-size:0.9rem; padding: 2rem;">추천 목록을 불러올 수 없습니다. 인터넷 상태 혹은 API Key를 확인하세요.</p>`;
  }
}

// --- GENRE MANAGEMENT LOGIC ---
function renderGenreManagerList() {
  const container = document.getElementById("genre-manager-list");
  container.innerHTML = "";

  genres.forEach(g => {
    const item = document.createElement("div");
    item.className = "genre-item";

    item.innerHTML = `
      <div class="genre-item-info">
        <span class="genre-name">${g.name}</span>
      </div>
      <div class="genre-actions">
        <button class="btn-icon edit" onclick="startGenreEdit('${g.id}')">✏️</button>
        <button class="btn-icon delete" onclick="deleteGenre('${g.id}')">🗑️</button>
      </div>
    `;

    container.appendChild(item);
  });
}

function handleGenreSubmit(e) {
  e.preventDefault();

  const idInput = document.getElementById("genre-edit-id").value;
  const name = document.getElementById("genre-input-name").value.trim();
  const type = document.getElementById("genre-input-type").value;

  if (!name) return;

  // Duplicate Check
  const duplicate = genres.find(g => g.name.toLowerCase() === name.toLowerCase() && g.id !== idInput);
  if (duplicate) {
    showToast("이미 존재하는 장르 이름입니다.", "error");
    return;
  }

  if (idInput) {
    // EDIT MODE
    const index = genres.findIndex(g => g.id === idInput);
    if (index !== -1) {
      const oldName = genres[index].name;
      genres[index].name = name;
      genres[index].type = type;

      // Migrate record genre strings
      records.forEach(r => {
        if (r.genre === oldName) {
          r.genre = name;
          r.type = type; // also sync model layout structure
        }
      });
      saveRecords();
      showToast("장르 이름 및 사양이 수정되었습니다.", "success");
    }
  } else {
    // CREATE MODE
    const newGenre = {
      id: "g-" + Date.now(),
      name,
      type
    };
    genres.push(newGenre);
    showToast("새 장르가 추가되었습니다.", "success");
  }

  saveGenres();
  resetGenreForm();
  renderAll();
}

function startGenreEdit(id) {
  const g = genres.find(genre => genre.id === id);
  if (!g) return;

  // Core Genres cannot be fully deleted sometimes, but we allow user to modify anything.
  document.getElementById("genre-edit-id").value = g.id;
  document.getElementById("genre-input-name").value = g.name;
  document.getElementById("genre-input-type").value = g.type;

  document.getElementById("genre-form-title").textContent = "장르 정보 수정";
  document.getElementById("genre-form-submit-btn").textContent = "수정하기";
  document.getElementById("genre-form-cancel-btn").style.display = "inline-flex";
}

function resetGenreForm() {
  document.getElementById("genre-edit-id").value = "";
  document.getElementById("genre-input-name").value = "";
  document.getElementById("genre-input-type").value = "culture";

  document.getElementById("genre-form-title").textContent = "새 장르 추가";
  document.getElementById("genre-form-submit-btn").textContent = "추가하기";
  document.getElementById("genre-form-cancel-btn").style.display = "none";
}

function deleteGenre(id) {
  const g = genres.find(genre => genre.id === id);
  if (!g) return;

  // Prevent deleting if it's the last genre
  if (genres.length <= 1) {
    showToast("최소 한 개의 장르는 존재해야 합니다.", "error");
    return;
  }

  // Check if there are records in this genre
  const attachedRecords = records.filter(r => r.genre === g.name);
  let warningMessage = `정말로 '${g.name}' 장르를 삭제하시겠습니까?`;
  
  if (attachedRecords.length > 0) {
    warningMessage += `\n주의: 이 장르로 등록된 ${attachedRecords.length}개의 기록들이 '기타' 장르로 자동 변경됩니다.`;
  }

  if (confirm(warningMessage)) {
    // Migrate records
    if (attachedRecords.length > 0) {
      // Find or create '기타' genre
      let fallbackGenre = genres.find(genre => genre.name === "기타");
      if (!fallbackGenre) {
        // Find any other remaining genre
        fallbackGenre = genres.find(genre => genre.id !== id);
      }
      
      records.forEach(r => {
        if (r.genre === g.name) {
          r.genre = fallbackGenre.name;
          r.type = fallbackGenre.type;
        }
      });
      saveRecords();
    }

    genres = genres.filter(genre => genre.id !== id);
    saveGenres();
    showToast(`장르 '${g.name}'가 삭제되었습니다.`, "success");
    resetGenreForm();
    renderAll();
  }
}

// --- UTILITY: TOAST NOTIFICATIONS ---
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = "🔔";
  if (type === "success") icon = "✓";
  else if (type === "error") icon = "✕";

  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);

  // Fade out and remove
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2700);
}

// --- GLOBAL ATTACHMENTS FOR HTML CLICK HANDLERS ---
window.openRecordModal = openRecordModal;
window.deleteRecord = deleteRecord;
window.openDetailModal = openDetailModal;
window.startGenreEdit = startGenreEdit;
window.deleteGenre = deleteGenre;
window.openRecordModalForDate = openRecordModalForDate;
