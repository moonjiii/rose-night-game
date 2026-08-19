/* =========================
   화면 요소
========================= */

const startButton = document.getElementById("startButton");
const skipRouteTest = document.getElementById("skipRouteTest");
const beginGame = document.getElementById("beginGame");

const startScreen = document.querySelector(".start-screen");
const gameIntro = document.getElementById("gameIntro");
const questionScreen = document.getElementById("questionScreen");
const resultScreen = document.getElementById("resultScreen");

const fadeOverlay = document.getElementById("fadeOverlay");

const questionNumber = document.getElementById("questionNumber");
const questionTitle = document.getElementById("questionTitle");
const choicesContainer = document.getElementById("choices");

const resultImage = document.getElementById("resultImage");
const resultRole = document.getElementById("resultRole");
const resultName = document.getElementById("resultName");
const resultQuote = document.getElementById("resultQuote");
const routeMatch = document.getElementById("routeMatch");

const enterRoute = document.getElementById("enterRoute");

const errorScreen = document.getElementById("errorScreen");
const errorRoute = document.getElementById("errorRoute");
const continueButton = document.getElementById("continueButton");

const searchScreen = document.getElementById("searchScreen");
const searchStatus = document.getElementById("searchStatus");
const searchResult = document.getElementById("searchResult");

const worldScreen = document.getElementById("worldScreen");
/* =========================
   캐릭터 결과 데이터
========================= */

const routeData = {

  edran: {
    name: "황태자 에드란",
    role: "CROWN PRINCE",
    image: "images/edran.webp",
    quote: "“사적인 감정보다 먼저 지켜야 할 것이 있습니다.”"
  },

  baren: {
    name: "북부대공 바렌",
    role: "GRAND DUKE OF THE NORTH",
    image: "images/varen.webp",
    quote: "“말로 해야 압니까. 이미 하고 있는데.”"
  },

  ibel: {
    name: "마탑주 이벨",
    role: "MASTER OF THE MAGIC TOWER",
    image: "images/ibel.webp",
    quote: "“이해할 수 없는 건 별로 좋아하지 않습니다.”"
  },

  sail: {
    name: "대신관 사일",
    role: "HIGH PRIEST",
    image: "images/sail.webp",
    quote: "“당신의 선택을 존중하겠습니다.”"
  }

};


/* =========================
   ROUTE TEST 질문
========================= */

const questions = [

  {
    question: "처음 만난 사람에게<br>가장 마음이 가는 순간은?",
    answers: [
      {
        text: "말보다 먼저 필요한 일을 묵묵히 해낼 때",
        character: "baren"
      },
      {
        text: "누구에게나 공정하면서도 내 말을 유심히 들어줄 때",
        character: "sail"
      },
      {
        text: "쉽게 휘둘리지 않고 자기 자리를 지키고 있을 때",
        character: "edran"
      },
      {
        text: "무심해 보이다가 예상치 못한 질문으로 나를 꿰뚫을 때",
        character: "ibel"
      }
    ]
  },

  {
    question: "곤란한 일이 생겼을 때,<br>가장 의지하고 싶은 사람은?",
    answers: [
      {
        text: "감정에 휩쓸리지 않고 가장 합리적인 방법부터 찾는 사람",
        character: "ibel"
      },
      {
        text: "내 편만 들기보다 상황을 공정하게 판단해 주는 사람",
        character: "sail"
      },
      {
        text: "긴말 없이 당장 해결할 수 있는 것부터 처리하는 사람",
        character: "baren"
      },
      {
        text: "흔들리지 않고 끝까지 책임지겠다고 말하는 사람",
        character: "edran"
      }
    ]
  },

  {
    question: "평소와 다른 모습에<br>가장 설렐 것 같은 순간은?",
    answers: [
      {
        text: "늘 침착한 사람이 나에게만 잠시 원칙을 내려놓을 때",
        character: "sail"
      },
      {
        text: "무뚝뚝한 사람이 말없이 내 몫까지 챙겨두었을 때",
        character: "baren"
      },
      {
        text: "모든 일을 의무로 대하던 사람이 처음으로 나를 개인적으로 선택할 때",
        character: "edran"
      },
      {
        text: "모든 걸 분석하던 사람이 나에 관한 답만은 찾지 못해 당황할 때",
        character: "ibel"
      }
    ]
  },

  {
    question: "결국 오래 마음에 남는 사람은?",
    answers: [
      {
        text: "나를 이해하려 끊임없이 궁금해하는 사람",
        character: "ibel"
      },
      {
        text: "말은 서툴러도 언제나 행동으로 보여주는 사람",
        character: "baren"
      },
      {
        text: "나를 존중하며 조용히 곁을 지켜주는 사람",
        character: "sail"
      },
      {
        text: "수많은 책임 속에서도 결국 나를 선택하는 사람",
        character: "edran"
      }
    ]
  }

];


/* =========================
   테스트 상태
========================= */

let currentQuestion = 0;

let scores = {
  edran: 0,
  baren: 0,
  ibel: 0,
  sail: 0
};

let currentResult = null;

/* Q4 동점 우선 판정용 */
let finalChoice = null;


/* =========================
   GAME START
========================= */

startButton.addEventListener("click", () => {

  // BGM 시작
  const bgm = document.getElementById("bgm");
  bgm.volume = 0.6;
  bgm.play();

  fadeOverlay.classList.add("active");

  setTimeout(() => {

    startScreen.style.display = "none";
    gameIntro.classList.add("show");

    setTimeout(() => {
      fadeOverlay.classList.remove("active");
    }, 150);

  }, 800);

});
/* =========================
   ROUTE TEST SKIP
========================= */

skipRouteTest.addEventListener("click", () => {

  fadeOverlay.classList.add("active");

  setTimeout(() => {

    startScreen.style.display = "none";

    gameIntro.classList.remove("show");
    questionScreen.classList.remove("show");
    resultScreen.classList.remove("show");
    errorScreen.classList.remove("show");
    searchScreen.classList.remove("show");

    worldScreen.classList.add("show");

    window.scrollTo(0, 0);

    setTimeout(() => {
      fadeOverlay.classList.remove("active");
    }, 150);

  }, 600);

});

/* =========================
   ROUTE TEST START
========================= */

beginGame.addEventListener("click", () => {

  /* 테스트 초기화 */
  currentQuestion = 0;

  scores = {
    edran: 0,
    baren: 0,
    ibel: 0,
    sail: 0
  };

  finalChoice = null;

  fadeOverlay.classList.add("active");

  setTimeout(() => {

    gameIntro.classList.remove("show");
    questionScreen.classList.add("show");

    showQuestion();

    setTimeout(() => {
      fadeOverlay.classList.remove("active");
    }, 150);

  }, 800);

});


/* =========================
   질문 출력
========================= */

function showQuestion() {

  const data = questions[currentQuestion];

  questionNumber.textContent =
    `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;

  questionTitle.innerHTML = data.question;

  choicesContainer.innerHTML = "";

  const letters = ["A", "B", "C", "D"];

  data.answers.forEach((answer, index) => {

    const button = document.createElement("button");

    button.className = "choice";

    button.innerHTML = `
      <span class="choice-letter">${letters[index]}</span>
      <span class="choice-text">${answer.text}</span>
    `;

    button.addEventListener("click", () => {
      selectAnswer(answer.character);
    });

    choicesContainer.appendChild(button);

  });

}


/* =========================
   답변 선택
========================= */

function selectAnswer(character) {

  /* Q1~Q3 = 1점 / Q4 = 2점 */
  const isFinalQuestion =
    currentQuestion === questions.length - 1;

  const point =
    isFinalQuestion ? 2 : 1;

  scores[character] += point;

  /* 마지막 선택 저장 */
  if (isFinalQuestion) {
    finalChoice = character;
  }

  currentQuestion++;

  /* 다음 문제 */
  if (currentQuestion < questions.length) {

    fadeOverlay.classList.add("active");

    setTimeout(() => {

      showQuestion();

      setTimeout(() => {
        fadeOverlay.classList.remove("active");
      }, 100);

    }, 350);

  }

  /* 결과 */
  else {

    finishTest();

  }

}

/* =========================
   결과 계산
========================= */

function finishTest() {

  const highestScore =
    Math.max(...Object.values(scores));

  const winners =
    Object.keys(scores).filter(
      character => scores[character] === highestScore
    );

  let result;


  /* 단독 1위 */
  if (winners.length === 1) {

    result = winners[0];

  }

  /* 동점이면 마지막 질문 선택 우선 */
  else if (finalChoice && winners.includes(finalChoice)) {

    result = finalChoice;

  }

  /* 예외 */
  else {

    result = winners[0];

  }


  /* 결과 캐릭터 데이터 */
  const character = routeData[result];

  currentResult = result;

  /* =========================
     ROUTE MATCH 랜덤 계산
  ========================= */

  let match;

  if (highestScore >= 5) {

    /* 96 ~ 99% */
    match = Math.floor(Math.random() * 4) + 96;

  }

  else if (highestScore === 4) {

    /* 91 ~ 95% */
    match = Math.floor(Math.random() * 5) + 91;

  }

  else if (highestScore === 3) {

    /* 86 ~ 90% */
    match = Math.floor(Math.random() * 5) + 86;

  }

  else {

    /* 80 ~ 85% */
    match = Math.floor(Math.random() * 6) + 80;

  }


  /* =========================
     결과 화면으로 전환
  ========================= */

  fadeOverlay.classList.add("active");

  setTimeout(() => {

    questionScreen.classList.remove("show");


    /* 캐릭터 정보 넣기 */
    resultImage.src = character.image;
    resultImage.alt = character.name;

    resultRole.textContent = character.role;
    resultName.textContent = character.name;
    resultQuote.textContent = character.quote;

    routeMatch.textContent = `${match}%`;


    /* 결과 화면 표시 */
    resultScreen.classList.add("show");


    setTimeout(() => {

      fadeOverlay.classList.remove("active");

    }, 180);

  }, 700);


  console.log("최종 점수:", scores);
  console.log("최종 루트:", result);
  console.log("매칭률:", match);

}
/* =========================
   ENTER ROUTE → ERROR
========================= */

enterRoute.addEventListener("click", () => {

  /* 버튼 잠금 */
  enterRoute.disabled = true;


  /* 1차 지지직 */
  resultScreen.classList.add("glitch-active");


  setTimeout(() => {

    resultScreen.classList.remove("glitch-active");

  }, 220);


  /* 잠깐 정상으로 돌아옴 */
  setTimeout(() => {

    resultName.textContent =
      resultName.textContent.replace(/./g, (char, index) => {

        if (char === " ") return " ";

        return index % 3 === 0
          ? "█"
          : char;

      });

  }, 650);


  /* 2차 강한 오류 */
  setTimeout(() => {

    resultScreen.classList.add("glitch-active");

  }, 900);


  /* ERROR 화면으로 전환 */
  setTimeout(() => {

    fadeOverlay.classList.add("active");

  }, 1250);


  setTimeout(() => {

    resultScreen.classList.remove("show");
    resultScreen.classList.remove("glitch-active");


    /* 어떤 루트였는지 표시 */
    const routeNames = {
      edran: "EDRAN / CROWN PRINCE",
      baren: "BAREN / GRAND DUKE",
      ibel: "IBEL / MAGIC TOWER",
      sail: "SAIL / HIGH PRIEST"
    };

    errorRoute.textContent =
      routeNames[currentResult] || "UNKNOWN";


    /* ERROR 표시 */
    errorScreen.classList.add("show");


    setTimeout(() => {

      fadeOverlay.classList.remove("active");

    }, 160);

  }, 1600);

});

/* =========================
   ERROR → ROUTE SEARCH
========================= */

continueButton.addEventListener("click", () => {

  continueButton.disabled = true;

  fadeOverlay.classList.add("active");

  setTimeout(() => {

    errorScreen.classList.remove("show");
    searchScreen.classList.add("show");

    searchStatus.textContent = "재연결 중...";
    searchResult.classList.remove("show");

    setTimeout(() => {
      fadeOverlay.classList.remove("active");
    }, 150);

  }, 500);


  setTimeout(() => {

    searchStatus.textContent =
      "원작 공략 루트 : 잠김";

  }, 1400);


  setTimeout(() => {

    searchStatus.textContent =
      "접근 가능한 루트를 탐색 중입니다...";

  }, 2500);


  setTimeout(() => {

    searchStatus.textContent =
      "탐색 완료";

    searchResult.classList.add("show");

  }, 3700);


  setTimeout(() => {

    searchStatus.textContent =
      "불러오는 중...";

  }, 5400);


  setTimeout(() => {

    searchScreen.classList.add("glitch-active");

  }, 5900);


  setTimeout(() => {

    fadeOverlay.classList.add("active");

  }, 6250);


  setTimeout(() => {

    searchScreen.classList.remove("show");
    searchScreen.classList.remove("glitch-active");

    worldScreen.classList.add("show");

    setTimeout(() => {
      fadeOverlay.classList.remove("active");
    }, 180);

  }, 6700);

});