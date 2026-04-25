const engines = [
  {
    name: "위키백과 (ko)",
    description: "한국어 위키백과 문서를 검색합니다.",
    homeUrl: "https://ko.wikipedia.org/",
    searchUrl: (query) => `https://ko.wikipedia.org/w/index.php?search=${query}`,
  },
  {
    name: "나무위키",
    description: "나무위키 문서 검색 결과 페이지로 이동합니다.",
    homeUrl: "https://namu.wiki/",
    searchUrl: (query) => `https://namu.wiki/Search?q=${query}`,
  },
  {
    name: "나플위키",
    description: "나플위키 검색 결과를 엽니다.",
    homeUrl: "https://wiki.nineapple.xyz/",
    searchUrl: (query) => `https://wiki.nineapple.xyz/?search=${query}`,
  },
  {
    name: "다올위키",
    description: "다올위키 검색 페이지로 이동합니다.",
    homeUrl: "https://daol.cc/",
    searchUrl: (query) => `https://daol.cc/index.php?search=${query}`,
  },
  {
    name: "픽시브",
    description: "픽시브 태그/작품 검색을 실행합니다.",
    homeUrl: "https://www.pixiv.net/",
    searchUrl: (query) => `https://www.pixiv.net/tags/${query}/artworks`,
  },
  {
    name: "핀터레스트",
    description: "핀터레스트 이미지 검색 결과를 엽니다.",
    homeUrl: "https://www.pinterest.com/",
    searchUrl: (query) => `https://www.pinterest.com/search/pins/?q=${query}`,
  },
];

const historyLimit = 8;
const history = [];

const keywordInput = document.getElementById("keyword");
const searchAllButton = document.getElementById("search-all");
const engineGrid = document.getElementById("engine-grid");
const historyList = document.getElementById("history");
const engineTemplate = document.getElementById("engine-template");

function getEncodedKeyword() {
  const keyword = keywordInput.value.trim();
  if (!keyword) {
    keywordInput.focus();
    return null;
  }

  return encodeURIComponent(keyword);
}

function addHistoryItem(keyword) {
  const duplicatedIndex = history.findIndex((item) => item === keyword);
  if (duplicatedIndex !== -1) {
    history.splice(duplicatedIndex, 1);
  }

  history.unshift(keyword);

  if (history.length > historyLimit) {
    history.pop();
  }

  historyList.innerHTML = "";

  history.forEach((item) => {
    const li = document.createElement("li");
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = item;
    button.addEventListener("click", () => {
      keywordInput.value = item;
      keywordInput.focus();
    });

    li.appendChild(button);
    historyList.appendChild(li);
  });
}

function openEngineSearch(searchUrlBuilder) {
  const encodedKeyword = getEncodedKeyword();
  if (!encodedKeyword) {
    return;
  }

  const keyword = keywordInput.value.trim();
  addHistoryItem(keyword);
  window.open(searchUrlBuilder(encodedKeyword), "_blank", "noopener,noreferrer");
}

function renderEngineCards() {
  const fragment = document.createDocumentFragment();

  engines.forEach((engine) => {
    const clone = engineTemplate.content.cloneNode(true);
    const card = clone.querySelector(".engine-card");
    const title = clone.querySelector("h3");
    const description = clone.querySelector(".description");
    const searchButton = clone.querySelector(".search-button");
    const homeLink = clone.querySelector(".home-link");

    card.dataset.engine = engine.name;
    title.textContent = engine.name;
    description.textContent = engine.description;

    searchButton.addEventListener("click", () => openEngineSearch(engine.searchUrl));

    homeLink.href = engine.homeUrl;
    homeLink.textContent = "사이트 열기";

    fragment.appendChild(clone);
  });

  engineGrid.appendChild(fragment);
}

searchAllButton.addEventListener("click", () => {
  const encodedKeyword = getEncodedKeyword();
  if (!encodedKeyword) {
    return;
  }

  const keyword = keywordInput.value.trim();
  addHistoryItem(keyword);

  engines.forEach((engine) => {
    window.open(engine.searchUrl(encodedKeyword), "_blank", "noopener,noreferrer");
  });
});

keywordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    searchAllButton.click();
  }
});

renderEngineCards();
