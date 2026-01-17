let level = 0;

const swordImage = document.getElementById("swordImage");
const swordFrame = document.getElementById("swordFrame");
const enhanceButton = document.getElementById("enhanceButton");
const enhanceLevelText = document.getElementById("enhanceLevel");
const successRateText = document.getElementById("successRate");
const message = document.getElementById("message");

// ===== 1. 사운드 설정 (파일명이 정확해야 합니다) =====
const sndSuccess = new Audio("success.mp3");
const sndFail = new Audio("fail.mp3");
const sndUltimate = new Audio("ultimate.mp3");

// 소리 재생 함수
function playSound(audio) {
  audio.currentTime = 0; 
  audio.play().catch(e => console.log("사운드 재생 실패:", e));
}

// 메시지 표시 함수
function showMessage(text, type) {
  message.textContent = text;
  message.classList.remove("show", "message-success", "message-fail");
  void message.offsetWidth; 
  message.classList.add(type, "show");

  setTimeout(() => {
    message.classList.remove("show");
  }, 1200);
}

/* 성공 확률 텍스트 업데이트 (5%씩 감소) */
function updateSuccessRate() {
  let rate = Math.max(0, 100 - (level * 5)); 
  successRateText.textContent = `성공 확률: ${rate}%`;
}

/* 검 이미지 및 레벨 텍스트 업데이트 */
function updateSword() {
  const levelString = level < 10 ? `0${level}` : `${level}`;
  swordImage.src = `sword_${levelString}.png`; 
  enhanceLevelText.textContent = `+${level}`;
}

// ===== 2. 이펙트 및 사운드 실행 함수 (중복 제거됨) =====
function playSuccessEffect() {
  swordFrame.classList.remove("success", "fail", "ultimate");
  void swordFrame.offsetWidth;
  swordFrame.classList.add("success");
  playSound(sndSuccess); // 소리 추가됨
}

function playFailEffect() {
  swordFrame.classList.remove("success", "fail", "ultimate");
  void swordFrame.offsetWidth;
  swordFrame.classList.add("fail");
  playSound(sndFail); // 소리 추가됨
}

function playUltimateEffect() {
  swordFrame.classList.remove("success", "fail", "ultimate");
  void swordFrame.offsetWidth;
  swordFrame.classList.add("ultimate");
  playSound(sndUltimate); // 소리 추가됨
}

/* 강화 버튼 클릭 이벤트 */
enhanceButton.addEventListener("click", () => {
  if (level >= 10) {
    alert("이미 최대 강화(+10) 상태입니다!");
    return;
  }

  let successRate = 1 - (level * 0.05); 
  const isSuccess = Math.random() < successRate;

  if (isSuccess) {
    level++;
    updateSword();
    
    if (level === 10) {
      playUltimateEffect();
      showMessage("🎉 전설의 검 탄생! (+10) 🎉", "message-success");
    } else {
      playSuccessEffect();
      showMessage("강화 성공!", "message-success");
    }
  } else {
    playFailEffect();
    if (level > 0) {
      level--; 
      updateSword();
    }
    showMessage("강화 실패! 등급이 하락했습니다.", "message-fail");
  }

  updateSuccessRate();
});

// 초기 화면 세팅
updateSuccessRate(); 