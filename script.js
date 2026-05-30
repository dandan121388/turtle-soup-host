const homeView = document.querySelector("#homeView");
const categoryView = document.querySelector("#categoryView");
const categoryCards = document.querySelector("#categoryCards");
const categoryTitle = document.querySelector("#categoryTitle");
const categoryDescription = document.querySelector("#categoryDescription");
const categoryMeta = document.querySelector("#categoryMeta");
const categoryListTitle = document.querySelector("#categoryListTitle");
const categoryPuzzleGrid = document.querySelector("#categoryPuzzleGrid");
const homeButton = document.querySelector("#homeButton");
const homeSearchForm = document.querySelector("#homeSearchForm");
const searchInput = document.querySelector("#searchInput");
const dailyButton = document.querySelector("#dailyButton");
const randomButton = document.querySelector("#randomButton");
const favoriteList = document.querySelector("#favoriteList");
const recentList = document.querySelector("#recentList");
const cardTemplate = document.querySelector("#cardTemplate");
const categoryTemplate = document.querySelector("#categoryTemplate");
const languageSelects = document.querySelectorAll(".language-select");
const hostModeBadges = document.querySelectorAll("[data-host-mode]");
const categorySearchInput = document.querySelector("#categorySearchInput");
const difficultyFilter = document.querySelector("#difficultyFilter");
const sortFilter = document.querySelector("#sortFilter");
const favoriteOnlyFilter = document.querySelector("#favoriteOnlyFilter");
const categoryRandomButton = document.querySelector("#categoryRandomButton");
const categoryResultCount = document.querySelector("#categoryResultCount");

const gameView = document.querySelector("#gameView");
const backButton = document.querySelector("#backButton");
const resetButton = document.querySelector("#resetButton");
const favoriteActiveButton = document.querySelector("#favoriteActiveButton");
const revealButton = document.querySelector("#revealButton");
const gameTitle = document.querySelector("#gameTitle");
const gameTags = document.querySelector("#gameTags");
const fullSurface = document.querySelector("#fullSurface");
const chatLog = document.querySelector("#chatLog");
const questionForm = document.querySelector("#questionForm");
const questionInput = document.querySelector("#questionInput");
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");
const progressNote = document.querySelector("#progressNote");
const readyHint = document.querySelector("#readyHint");
const solvePanel = document.querySelector("#solvePanel");
const solveForm = document.querySelector("#solveForm");
const solveInput = document.querySelector("#solveInput");
const judgeResult = document.querySelector("#judgeResult");
const gameRoomLabel = document.querySelector("#gameRoomLabel");
const sessionStats = document.querySelector("#sessionStats");

const languages = [
  ["zh-CN", "中文简体"],
  ["zh-TW", "中文繁體"],
  ["en", "English"],
  ["fr", "Français"],
  ["es", "Español"],
  ["ja", "日本語"],
  ["ko", "한국어"],
];

const i18n = {
  "zh-CN": {
    siteName: "海龟汤馆",
    localHost: "本地规则主持人",
    ruleHost: "规则主持人",
    aiHost: "AI 主持人",
    homeEyebrow: "海龟汤推理游戏",
    homeTitle: "选择类型，进入不同氛围的汤面房间。",
    homeSubtitle: "每个类型都有自己的页面风格。选好汤面后，只通过提问来接近真相。",
    dailyPick: "今日推荐",
    randomPick: "随机一题",
    randomInCategory: "本类随机",
    playerShelfEyebrow: "我的记录",
    playerShelfTitle: "收藏和最近玩过",
    favoritesTitle: "收藏",
    recentTitle: "最近",
    emptyFavorites: "还没有收藏。",
    emptyRecent: "还没有游玩记录。",
    filterPlaceholder: "在这个类型里搜索",
    favoritesOnly: "只看收藏",
    sortDefault: "默认排序",
    sortTitle: "按标题",
    sortDifficulty: "按难度",
    allDifficulties: "全部难度",
    resultCount: (count) => `当前显示 ${count} 个汤面`,
    categoryEntryEyebrow: "类型入口",
    categoryEntryTitle: "选择你想玩的海龟汤类型",
    searchPlaceholder: "搜索汤名、分类或关键词，按 Enter 进入对应类型",
    backHome: "返回首页",
    categoryRoom: "类型房间",
    puzzleOptions: "可选择汤面",
    backPrevious: "返回上一页",
    restart: "重新开始",
    fullSurface: "完整汤面",
    progress: "推理进度",
    answerRule: "只回答：是 / 不是 / 是或不是",
    questionPlaceholder: "问一个能用是或不是回答的问题",
    send: "发送",
    readyHint: "你已经接近关键事实，可以尝试输入完整故事。",
    solvePlaceholder: "写出你推理出的完整故事。",
    submitJudge: "提交判断",
    favoriteAction: "收藏",
    favoritedAction: "已收藏",
    revealAnswer: "放弃看汤底",
    cardAction: "开始这碗汤",
    tagCount: "标签",
    soupCount: "个汤面",
    typeSuffix: "类型",
    roomSuffix: "房间",
    playing: "正在推理",
    gameStart: "游戏开始。请只问能用是/否判断的问题。",
    backendMissing: "主持人后端没有连接。请先启动 npm start。",
    answerRevealed: "你选择查看汤底：",
    questionCount: (count) => `已提问 ${count} 次`,
    aiConnected: "AI 主持人已连接，会根据汤底判断你的问题。",
    aiFallback: "AI 暂时不可用，已临时切换为规则主持人。",
    readyMessage: "你已经接近关键事实，可以尝试输入完整故事。",
    win: "胜利！你的故事基本成立。汤底：",
    winSystem: "推理完成，判定胜利。",
    failPrefix: "还没有成功。你的完整故事里有 ",
    failSuffix: " 处错误或关键缺漏。",
    failSystem: "判断未通过，继续回到问答模式。",
    progressNote: (done, total) => `${done}/${total} 个关键事实已接近`,
    answers: { 是: "是", 不是: "不是", 是或不是: "是或不是" },
  },
  "zh-TW": {
    siteName: "海龜湯館",
    localHost: "本地規則主持人",
    ruleHost: "規則主持人",
    aiHost: "AI 主持人",
    homeEyebrow: "海龜湯推理遊戲",
    homeTitle: "選擇類型，進入不同氛圍的湯面房間。",
    homeSubtitle: "每個類型都有自己的頁面風格。選好湯面後，只透過提問來接近真相。",
    dailyPick: "今日推薦",
    randomPick: "隨機一題",
    randomInCategory: "本類隨機",
    playerShelfEyebrow: "我的記錄",
    playerShelfTitle: "收藏和最近玩過",
    favoritesTitle: "收藏",
    recentTitle: "最近",
    emptyFavorites: "還沒有收藏。",
    emptyRecent: "還沒有遊玩記錄。",
    filterPlaceholder: "在這個類型裡搜尋",
    favoritesOnly: "只看收藏",
    sortDefault: "預設排序",
    sortTitle: "按標題",
    sortDifficulty: "按難度",
    allDifficulties: "全部難度",
    resultCount: (count) => `目前顯示 ${count} 個湯面`,
    categoryEntryEyebrow: "類型入口",
    categoryEntryTitle: "選擇你想玩的海龜湯類型",
    searchPlaceholder: "搜尋湯名、分類或關鍵字，按 Enter 進入對應類型",
    backHome: "返回首頁",
    categoryRoom: "類型房間",
    puzzleOptions: "可選擇湯面",
    backPrevious: "返回上一頁",
    restart: "重新開始",
    fullSurface: "完整湯面",
    progress: "推理進度",
    answerRule: "只回答：是 / 不是 / 是或不是",
    questionPlaceholder: "問一個能用是或不是回答的問題",
    send: "送出",
    readyHint: "你已經接近關鍵事實，可以嘗試輸入完整故事。",
    solvePlaceholder: "寫出你推理出的完整故事。",
    submitJudge: "提交判斷",
    favoriteAction: "收藏",
    favoritedAction: "已收藏",
    revealAnswer: "放棄看湯底",
    cardAction: "開始這碗湯",
    tagCount: "標籤",
    soupCount: "個湯面",
    typeSuffix: "類型",
    roomSuffix: "房間",
    playing: "正在推理",
    gameStart: "遊戲開始。請只問能用是/否判斷的問題。",
    backendMissing: "主持人後端沒有連接。請先啟動 npm start。",
    answerRevealed: "你選擇查看湯底：",
    questionCount: (count) => `已提問 ${count} 次`,
    aiConnected: "AI 主持人已連接，會根據湯底判斷你的問題。",
    aiFallback: "AI 暫時不可用，已臨時切換為規則主持人。",
    readyMessage: "你已經接近關鍵事實，可以嘗試輸入完整故事。",
    win: "勝利！你的故事基本成立。湯底：",
    winSystem: "推理完成，判定勝利。",
    failPrefix: "還沒有成功。你的完整故事裡有 ",
    failSuffix: " 處錯誤或關鍵缺漏。",
    failSystem: "判斷未通過，繼續回到問答模式。",
    progressNote: (done, total) => `${done}/${total} 個關鍵事實已接近`,
    answers: { 是: "是", 不是: "不是", 是或不是: "是或不是" },
  },
  en: {
    siteName: "Turtle Soup House",
    localHost: "Local rule host",
    ruleHost: "Rule host",
    aiHost: "AI host",
    homeEyebrow: "Turtle soup deduction game",
    homeTitle: "Choose a type and enter a themed puzzle room.",
    homeSubtitle: "Each type has its own visual style. Pick a case, ask questions, and approach the truth.",
    dailyPick: "Today’s pick",
    randomPick: "Random case",
    randomInCategory: "Random here",
    playerShelfEyebrow: "My shelf",
    playerShelfTitle: "Favorites and recent plays",
    favoritesTitle: "Favorites",
    recentTitle: "Recent",
    emptyFavorites: "No favorites yet.",
    emptyRecent: "No recent plays yet.",
    filterPlaceholder: "Search within this type",
    favoritesOnly: "Favorites only",
    sortDefault: "Default order",
    sortTitle: "By title",
    sortDifficulty: "By difficulty",
    allDifficulties: "All difficulties",
    resultCount: (count) => `${count} cases shown`,
    categoryEntryEyebrow: "Type entrance",
    categoryEntryTitle: "Choose the turtle soup type you want to play",
    searchPlaceholder: "Search a title, category, or keyword, then press Enter",
    backHome: "Home",
    categoryRoom: "Type room",
    puzzleOptions: "Available cases",
    backPrevious: "Back",
    restart: "Restart",
    fullSurface: "Full prompt",
    progress: "Progress",
    answerRule: "Answers only: Yes / No / Yes or No",
    questionPlaceholder: "Ask a question that can be answered yes or no",
    send: "Send",
    readyHint: "You are close to the key facts. Try entering the full story.",
    solvePlaceholder: "Write the complete story you inferred.",
    submitJudge: "Submit",
    favoriteAction: "Favorite",
    favoritedAction: "Favorited",
    revealAnswer: "Give up and reveal",
    cardAction: "Start this case",
    tagCount: "tags",
    soupCount: "cases",
    typeSuffix: "type",
    roomSuffix: "room",
    playing: "Playing",
    gameStart: "Game started. Please ask only yes/no questions.",
    backendMissing: "Host backend is not connected. Please start npm start first.",
    answerRevealed: "You chose to reveal the solution: ",
    questionCount: (count) => `${count} questions asked`,
    aiConnected: "AI host connected. It will judge questions from the solution.",
    aiFallback: "AI is temporarily unavailable, so the rule host is taking over.",
    readyMessage: "You are close to the key facts. Try entering the full story.",
    win: "Victory! Your story basically works. Solution: ",
    winSystem: "Solved. Victory confirmed.",
    failPrefix: "Not yet. Your full story has ",
    failSuffix: " errors or missing key points.",
    failSystem: "Judgment failed. Return to question mode.",
    progressNote: (done, total) => `${done}/${total} key facts approached`,
    answers: { 是: "Yes", 不是: "No", 是或不是: "Yes or No" },
  },
  fr: {
    siteName: "Maison du Potage Tortue",
    localHost: "Meneur local",
    ruleHost: "Meneur règles",
    aiHost: "Meneur IA",
    homeEyebrow: "Jeu d'énigmes de déduction",
    homeTitle: "Choisissez un type et entrez dans une salle d'ambiance.",
    homeSubtitle: "Chaque type a son propre style. Choisissez une énigme, posez des questions et approchez la vérité.",
    dailyPick: "Choix du jour",
    randomPick: "Au hasard",
    randomInCategory: "Hasard ici",
    playerShelfEyebrow: "Mes traces",
    playerShelfTitle: "Favoris et parties récentes",
    favoritesTitle: "Favoris",
    recentTitle: "Récent",
    emptyFavorites: "Aucun favori pour le moment.",
    emptyRecent: "Aucune partie récente.",
    filterPlaceholder: "Rechercher dans ce type",
    favoritesOnly: "Favoris seulement",
    sortDefault: "Ordre par défaut",
    sortTitle: "Par titre",
    sortDifficulty: "Par difficulté",
    allDifficulties: "Toutes les difficultés",
    resultCount: (count) => `${count} énigmes affichées`,
    categoryEntryEyebrow: "Entrée des types",
    categoryEntryTitle: "Choisissez le type d'énigme",
    searchPlaceholder: "Cherchez un titre, une catégorie ou un mot-clé, puis Entrée",
    backHome: "Accueil",
    categoryRoom: "Salle de type",
    puzzleOptions: "Énigmes disponibles",
    backPrevious: "Retour",
    restart: "Recommencer",
    fullSurface: "Énoncé complet",
    progress: "Progression",
    answerRule: "Réponses seulement : Oui / Non / Oui ou non",
    questionPlaceholder: "Posez une question à réponse oui/non",
    send: "Envoyer",
    readyHint: "Vous êtes proche des faits clés. Essayez d'entrer l'histoire complète.",
    solvePlaceholder: "Écrivez l'histoire complète que vous avez déduite.",
    submitJudge: "Soumettre",
    favoriteAction: "Favori",
    favoritedAction: "Ajouté",
    revealAnswer: "Abandonner et révéler",
    cardAction: "Commencer",
    tagCount: "étiquettes",
    soupCount: "énigmes",
    typeSuffix: "type",
    roomSuffix: "salle",
    playing: "En cours",
    gameStart: "La partie commence. Posez seulement des questions oui/non.",
    backendMissing: "Le serveur du meneur n'est pas connecté. Lancez d'abord npm start.",
    answerRevealed: "Vous avez choisi de révéler la solution : ",
    questionCount: (count) => `${count} questions posées`,
    aiConnected: "Le meneur IA est connecté et jugera selon la solution.",
    aiFallback: "L'IA est momentanément indisponible ; le meneur règles prend le relais.",
    readyMessage: "Vous êtes proche des faits clés. Essayez d'entrer l'histoire complète.",
    win: "Victoire ! Votre histoire tient globalement. Solution : ",
    winSystem: "Énigme résolue. Victoire confirmée.",
    failPrefix: "Pas encore. Votre histoire contient ",
    failSuffix: " erreurs ou éléments clés manquants.",
    failSystem: "Jugement échoué. Retour au mode questions.",
    progressNote: (done, total) => `${done}/${total} faits clés approchés`,
    answers: { 是: "Oui", 不是: "Non", 是或不是: "Oui ou non" },
  },
  es: {
    siteName: "Casa de Sopa de Tortuga",
    localHost: "Anfitrión local",
    ruleHost: "Anfitrión de reglas",
    aiHost: "Anfitrión IA",
    homeEyebrow: "Juego de deducción",
    homeTitle: "Elige un tipo y entra en una sala con ambiente propio.",
    homeSubtitle: "Cada tipo tiene su estilo. Elige un caso, haz preguntas y acércate a la verdad.",
    dailyPick: "Caso del día",
    randomPick: "Caso aleatorio",
    randomInCategory: "Aleatorio aquí",
    playerShelfEyebrow: "Mi registro",
    playerShelfTitle: "Favoritos y recientes",
    favoritesTitle: "Favoritos",
    recentTitle: "Recientes",
    emptyFavorites: "Aún no hay favoritos.",
    emptyRecent: "Aún no hay partidas recientes.",
    filterPlaceholder: "Buscar dentro de este tipo",
    favoritesOnly: "Solo favoritos",
    sortDefault: "Orden predeterminado",
    sortTitle: "Por título",
    sortDifficulty: "Por dificultad",
    allDifficulties: "Todas las dificultades",
    resultCount: (count) => `${count} casos visibles`,
    categoryEntryEyebrow: "Entrada por tipo",
    categoryEntryTitle: "Elige el tipo de sopa de tortuga",
    searchPlaceholder: "Busca título, categoría o palabra clave y pulsa Enter",
    backHome: "Inicio",
    categoryRoom: "Sala de tipo",
    puzzleOptions: "Casos disponibles",
    backPrevious: "Volver",
    restart: "Reiniciar",
    fullSurface: "Planteamiento completo",
    progress: "Progreso",
    answerRule: "Solo responde: Sí / No / Sí o no",
    questionPlaceholder: "Haz una pregunta que pueda responderse sí o no",
    send: "Enviar",
    readyHint: "Ya estás cerca de los hechos clave. Intenta escribir la historia completa.",
    solvePlaceholder: "Escribe la historia completa que dedujiste.",
    submitJudge: "Enviar juicio",
    favoriteAction: "Favorito",
    favoritedAction: "Guardado",
    revealAnswer: "Rendirse y revelar",
    cardAction: "Empezar",
    tagCount: "etiquetas",
    soupCount: "casos",
    typeSuffix: "tipo",
    roomSuffix: "sala",
    playing: "Jugando",
    gameStart: "Empieza el juego. Haz solo preguntas de sí/no.",
    backendMissing: "El backend del anfitrión no está conectado. Inicia npm start primero.",
    answerRevealed: "Elegiste revelar la solución: ",
    questionCount: (count) => `${count} preguntas hechas`,
    aiConnected: "El anfitrión IA está conectado y juzgará según la solución.",
    aiFallback: "La IA no está disponible temporalmente; se usará el anfitrión de reglas.",
    readyMessage: "Ya estás cerca de los hechos clave. Intenta escribir la historia completa.",
    win: "¡Victoria! Tu historia funciona en lo esencial. Solución: ",
    winSystem: "Caso resuelto. Victoria confirmada.",
    failPrefix: "Todavía no. Tu historia tiene ",
    failSuffix: " errores o puntos clave faltantes.",
    failSystem: "El juicio falló. Vuelve al modo de preguntas.",
    progressNote: (done, total) => `${done}/${total} hechos clave aproximados`,
    answers: { 是: "Sí", 不是: "No", 是或不是: "Sí o no" },
  },
  ja: {
    siteName: "ウミガメのスープ館",
    localHost: "ローカル司会者",
    ruleHost: "ルール司会者",
    aiHost: "AI 司会者",
    homeEyebrow: "水平思考推理ゲーム",
    homeTitle: "タイプを選んで、雰囲気の違う部屋へ。",
    homeSubtitle: "タイプごとにページの雰囲気が変わります。問題を選び、質問で真相に近づきます。",
    dailyPick: "今日のおすすめ",
    randomPick: "ランダム",
    randomInCategory: "このタイプでランダム",
    playerShelfEyebrow: "記録",
    playerShelfTitle: "お気に入りと最近",
    favoritesTitle: "お気に入り",
    recentTitle: "最近",
    emptyFavorites: "お気に入りはまだありません。",
    emptyRecent: "最近のプレイはまだありません。",
    filterPlaceholder: "このタイプ内で検索",
    favoritesOnly: "お気に入りのみ",
    sortDefault: "標準順",
    sortTitle: "タイトル順",
    sortDifficulty: "難易度順",
    allDifficulties: "すべての難易度",
    resultCount: (count) => `${count} 問を表示中`,
    categoryEntryEyebrow: "タイプ入口",
    categoryEntryTitle: "遊びたいウミガメのスープを選ぶ",
    searchPlaceholder: "タイトル、分類、キーワードを検索して Enter",
    backHome: "ホームへ",
    categoryRoom: "タイプ部屋",
    puzzleOptions: "選べる問題",
    backPrevious: "戻る",
    restart: "最初から",
    fullSurface: "問題文",
    progress: "推理進度",
    answerRule: "回答は「はい / いいえ / はいでもいいえでもある」のみ",
    questionPlaceholder: "はい/いいえで答えられる質問を入力",
    send: "送信",
    readyHint: "重要な事実に近づきました。完全な物語を入力できます。",
    solvePlaceholder: "推理した完全な物語を書いてください。",
    submitJudge: "判定する",
    favoriteAction: "お気に入り",
    favoritedAction: "登録済み",
    revealAnswer: "諦めて真相を見る",
    cardAction: "この問題を始める",
    tagCount: "タグ",
    soupCount: "問",
    typeSuffix: "タイプ",
    roomSuffix: "部屋",
    playing: "推理中",
    gameStart: "ゲーム開始。はい/いいえで答えられる質問だけをしてください。",
    backendMissing: "司会者バックエンドに接続できません。先に npm start を起動してください。",
    answerRevealed: "真相を表示します：",
    questionCount: (count) => `${count} 回質問済み`,
    aiConnected: "AI 司会者が接続されました。真相に基づいて判定します。",
    aiFallback: "AI は一時的に利用できないため、ルール司会者に切り替えました。",
    readyMessage: "重要な事実に近づきました。完全な物語を入力できます。",
    win: "勝利！物語はほぼ成立しています。真相：",
    winSystem: "推理完了、勝利です。",
    failPrefix: "まだです。あなたの物語には ",
    failSuffix: " 個の誤りまたは重要な抜けがあります。",
    failSystem: "判定失敗。質問モードに戻ります。",
    progressNote: (done, total) => `${done}/${total} 個の重要事実に接近`,
    answers: { 是: "はい", 不是: "いいえ", 是或不是: "はいでもいいえでもある" },
  },
  ko: {
    siteName: "바다거북 수프관",
    localHost: "로컬 규칙 진행자",
    ruleHost: "규칙 진행자",
    aiHost: "AI 진행자",
    homeEyebrow: "추리 게임",
    homeTitle: "유형을 선택하고 서로 다른 분위기의 방으로 들어가세요.",
    homeSubtitle: "유형마다 다른 화면 분위기가 적용됩니다. 문제를 고르고 질문으로 진실에 다가가세요.",
    dailyPick: "오늘의 추천",
    randomPick: "무작위 문제",
    randomInCategory: "이 유형에서 무작위",
    playerShelfEyebrow: "내 기록",
    playerShelfTitle: "즐겨찾기와 최근 플레이",
    favoritesTitle: "즐겨찾기",
    recentTitle: "최근",
    emptyFavorites: "아직 즐겨찾기가 없습니다.",
    emptyRecent: "아직 최근 플레이가 없습니다.",
    filterPlaceholder: "이 유형 안에서 검색",
    favoritesOnly: "즐겨찾기만",
    sortDefault: "기본 순서",
    sortTitle: "제목순",
    sortDifficulty: "난이도순",
    allDifficulties: "전체 난이도",
    resultCount: (count) => `${count}개 문제 표시 중`,
    categoryEntryEyebrow: "유형 입구",
    categoryEntryTitle: "플레이할 바다거북 수프 유형 선택",
    searchPlaceholder: "제목, 분류, 키워드를 검색하고 Enter",
    backHome: "홈으로",
    categoryRoom: "유형 방",
    puzzleOptions: "선택 가능한 문제",
    backPrevious: "뒤로",
    restart: "다시 시작",
    fullSurface: "전체 문제",
    progress: "추리 진행도",
    answerRule: "답변은 예 / 아니오 / 예 또는 아니오만",
    questionPlaceholder: "예/아니오로 답할 수 있는 질문을 입력하세요",
    send: "보내기",
    readyHint: "핵심 사실에 가까워졌습니다. 전체 이야기를 입력해 보세요.",
    solvePlaceholder: "추리한 전체 이야기를 적어 주세요.",
    submitJudge: "판정 제출",
    favoriteAction: "즐겨찾기",
    favoritedAction: "저장됨",
    revealAnswer: "포기하고 정답 보기",
    cardAction: "이 문제 시작",
    tagCount: "태그",
    soupCount: "문제",
    typeSuffix: "유형",
    roomSuffix: "방",
    playing: "추리 중",
    gameStart: "게임 시작. 예/아니오로 답할 수 있는 질문만 해 주세요.",
    backendMissing: "진행자 백엔드가 연결되지 않았습니다. 먼저 npm start를 실행하세요.",
    answerRevealed: "정답을 공개합니다: ",
    questionCount: (count) => `${count}회 질문함`,
    aiConnected: "AI 진행자가 연결되었습니다. 정답을 기준으로 판단합니다.",
    aiFallback: "AI를 일시적으로 사용할 수 없어 규칙 진행자로 전환했습니다.",
    readyMessage: "핵심 사실에 가까워졌습니다. 전체 이야기를 입력해 보세요.",
    win: "승리! 이야기가 대체로 맞습니다. 정답: ",
    winSystem: "추리 완료, 승리입니다.",
    failPrefix: "아직 아닙니다. 전체 이야기에 ",
    failSuffix: "개의 오류 또는 핵심 누락이 있습니다.",
    failSystem: "판정 실패. 질문 모드로 돌아갑니다.",
    progressNote: (done, total) => `${done}/${total}개의 핵심 사실에 접근`,
    answers: { 是: "예", 不是: "아니오", 是或不是: "예 또는 아니오" },
  },
};

const categoryLabels = {
  "zh-CN": { 新手: "新手", 重推理: "重推理", 猎奇: "猎奇", 悬疑: "悬疑", 脑洞大开: "脑洞大开", 温情: "温情", 经典: "经典", 反转: "反转", 日常反转: "日常反转" },
  "zh-TW": { 新手: "新手", 重推理: "重推理", 猎奇: "獵奇", 悬疑: "懸疑", 脑洞大开: "腦洞大開", 温情: "溫情", 经典: "經典", 反转: "反轉", 日常反转: "日常反轉" },
  en: { 新手: "Beginner", 重推理: "Heavy deduction", 猎奇: "Strange", 悬疑: "Suspense", 脑洞大开: "Wild ideas", 温情: "Warm", 经典: "Classic", 反转: "Twist", 日常反转: "Everyday twist" },
  fr: { 新手: "Débutant", 重推理: "Grande déduction", 猎奇: "Étrange", 悬疑: "Suspense", 脑洞大开: "Imaginatif", 温情: "Émouvant", 经典: "Classique", 反转: "Renversement", 日常反转: "Renversement quotidien" },
  es: { 新手: "Principiante", 重推理: "Deducción fuerte", 猎奇: "Extraño", 悬疑: "Suspenso", 脑洞大开: "Muy imaginativo", 温情: "Cálido", 经典: "Clásico", 反转: "Giro", 日常反转: "Giro cotidiano" },
  ja: { 新手: "初心者", 重推理: "本格推理", 猎奇: "奇妙", 悬疑: "サスペンス", 脑洞大开: "大胆発想", 温情: "心温まる", 经典: "定番", 反转: "反転", 日常反转: "日常の反転" },
  ko: { 新手: "초보", 重推理: "강한 추리", 猎奇: "기묘함", 悬疑: "서스펜스", 脑洞大开: "상상력", 温情: "따뜻함", 经典: "클래식", 反转: "반전", 日常反转: "일상 반전" },
};

const categoryDescriptions = {
  "zh-CN": {
    新手: "节奏轻、逻辑清楚，适合第一次玩海龟汤的人。",
    重推理: "线索更多，推理链更长，适合想认真盘逻辑的玩家。",
    猎奇: "氛围更压迫，故事更诡异，适合喜欢阴暗反转的人。",
    悬疑: "像走进一间灯光昏暗的房间，每个细节都可能不对劲。",
    脑洞大开: "答案常常不按常理出牌，需要横向思考和大胆猜测。",
    温情: "真相不一定残酷，有些汤底会落在遗憾、亲情或释然里。",
    经典: "经典结构，适合体验海龟汤最传统的反转乐趣。",
    反转: "前半段看似合理，最后会被一个关键事实整体改写。",
    日常反转: "从普通生活细节切入，慢慢发现熟悉场景里藏着误导。",
  },
  "zh-TW": {
    新手: "節奏輕、邏輯清楚，適合第一次玩海龜湯的人。",
    重推理: "線索更多，推理鏈更長，適合想認真盤邏輯的玩家。",
    猎奇: "氛圍更壓迫，故事更詭異，適合喜歡陰暗反轉的人。",
    悬疑: "像走進一間燈光昏暗的房間，每個細節都可能不對勁。",
    脑洞大开: "答案常常不按常理出牌，需要橫向思考和大膽猜測。",
    温情: "真相不一定殘酷，有些湯底會落在遺憾、親情或釋然裡。",
    经典: "經典結構，適合體驗海龜湯最傳統的反轉樂趣。",
    反转: "前半段看似合理，最後會被一個關鍵事實整體改寫。",
    日常反转: "從普通生活細節切入，慢慢發現熟悉場景裡藏著誤導。",
  },
  en: {
    新手: "Light logic and easy pacing, ideal for first-time players.",
    重推理: "Longer reasoning chains for players who want to dig into logic.",
    猎奇: "Darker, stranger cases with unsettling reversals.",
    悬疑: "A dim room of suspicious details where anything may matter.",
    脑洞大开: "Unexpected answers that reward lateral thinking.",
    温情: "Gentler truths about memory, family, regret, or relief.",
    经典: "Classic structures with traditional turtle soup twists.",
    反转: "Cases where one key fact rewrites the whole setup.",
    日常反转: "Everyday scenes that hide a quiet misdirection.",
  },
  fr: {
    新手: "Logique claire et rythme léger, idéal pour débuter.",
    重推理: "Chaînes de raisonnement plus longues pour jouer sérieusement.",
    猎奇: "Des histoires plus sombres, étranges et dérangeantes.",
    悬疑: "Une pièce sombre où chaque détail peut compter.",
    脑洞大开: "Des réponses inattendues qui demandent une pensée latérale.",
    温情: "Des vérités plus douces autour du souvenir et des liens.",
    经典: "Structures classiques avec des retournements traditionnels.",
    反转: "Un fait clé renverse toute la situation.",
    日常反转: "Des scènes ordinaires avec une erreur discrète cachée.",
  },
  es: {
    新手: "Lógica clara y ritmo ligero, ideal para empezar.",
    重推理: "Cadenas de razonamiento más largas para pensar en serio.",
    猎奇: "Casos más oscuros, extraños e inquietantes.",
    悬疑: "Una sala tenue donde cada detalle puede importar.",
    脑洞大开: "Respuestas inesperadas que premian el pensamiento lateral.",
    温情: "Verdades más suaves sobre recuerdos, vínculos y alivio.",
    经典: "Estructuras clásicas con giros tradicionales.",
    反转: "Un dato clave reescribe toda la situación.",
    日常反转: "Escenas cotidianas con una pista engañosa escondida.",
  },
  ja: {
    新手: "軽めで分かりやすく、初めての人に向いています。",
    重推理: "手がかりが多く、長い推理を楽しみたい人向けです。",
    猎奇: "より暗く奇妙で、不穏な反転がある問題です。",
    悬疑: "薄暗い部屋のように、細部すべてが怪しく見えます。",
    脑洞大开: "常識外れの答えを横向き思考で探します。",
    温情: "記憶や家族、後悔や安堵に触れるやさしい真相です。",
    经典: "伝統的なウミガメのスープらしい定番構造です。",
    反转: "一つの重要事実で状況全体が反転します。",
    日常反转: "日常の場面に小さなミスリードが隠れています。",
  },
  ko: {
    新手: "가볍고 논리가 명확해 처음 하는 사람에게 좋습니다.",
    重推理: "단서와 추리 사슬이 길어 진지하게 생각하기 좋습니다.",
    猎奇: "더 어둡고 기묘하며 불안한 반전이 있는 유형입니다.",
    悬疑: "어두운 방처럼 모든 세부가 수상하게 느껴집니다.",
    脑洞大开: "상식을 벗어난 답을 횡적 사고로 찾아야 합니다.",
    温情: "기억, 가족, 후회와 안도에 닿는 부드러운 진실입니다.",
    经典: "전통적인 바다거북 수프의 반전을 느낄 수 있습니다.",
    反转: "하나의 핵심 사실이 전체 상황을 뒤집는 유형입니다.",
    日常反转: "평범한 일상 속에 조용한 오해가 숨어 있습니다.",
  },
};

let currentLanguage = localStorage.getItem("turtleSoupLanguage") || "zh-CN";

const categoryDetails = {
  新手: {
    icon: "初",
    theme: "theme-beginner",
    description: "节奏轻、逻辑清楚，适合第一次玩海龟汤的人。",
  },
  重推理: {
    icon: "推",
    theme: "theme-deduction",
    description: "线索更多，推理链更长，适合想认真盘逻辑的玩家。",
  },
  猎奇: {
    icon: "怖",
    theme: "theme-horror",
    description: "氛围更压迫，故事更诡异，适合喜欢阴暗反转的人。",
  },
  悬疑: {
    icon: "疑",
    theme: "theme-horror",
    description: "像走进一间灯光昏暗的房间，每个细节都可能不对劲。",
  },
  脑洞大开: {
    icon: "洞",
    theme: "theme-weird",
    description: "答案常常不按常理出牌，需要横向思考和大胆猜测。",
  },
  温情: {
    icon: "暖",
    theme: "theme-warm",
    description: "真相不一定残酷，有些汤底会落在遗憾、亲情或释然里。",
  },
  经典: {
    icon: "典",
    theme: "theme-classic",
    description: "经典结构，适合体验海龟汤最传统的反转乐趣。",
  },
  反转: {
    icon: "转",
    theme: "theme-weird",
    description: "前半段看似合理，最后会被一个关键事实整体改写。",
  },
  日常反转: {
    icon: "常",
    theme: "theme-beginner",
    description: "从普通生活细节切入，慢慢发现熟悉场景里藏着误导。",
  },
};

const featuredCategories = ["新手", "经典", "日常反转", "脑洞大开", "重推理", "温情", "反转", "悬疑", "猎奇"];
const apiBase = (window.TURTLE_SOUP_API_BASE || "").replace(/\/$/, "");
let puzzles = [];
let difficulties = [];
let dailyPuzzleId = "";
let activeCategory = "全部";
let activePuzzle = null;
let lastCategory = "全部";
let discoveredFacts = new Set();
let aiHostAvailable = false;
let aiFallbackNoticeShown = false;
let hostBackendAvailable = false;
let aiHostChecked = false;
let favoriteIds = new Set(JSON.parse(localStorage.getItem("turtleSoupFavorites") || "[]"));
let recentPlays = JSON.parse(localStorage.getItem("turtleSoupRecent") || "[]");
let currentSession = { questions: 0 };
let routeToken = 0;

function t(key) {
  return (i18n[currentLanguage] && i18n[currentLanguage][key]) || i18n["zh-CN"][key] || key;
}

function categoryText(category) {
  return (categoryLabels[currentLanguage] && categoryLabels[currentLanguage][category]) || category;
}

function categoryDescriptionText(category) {
  return (
    (categoryDescriptions[currentLanguage] && categoryDescriptions[currentLanguage][category]) ||
    categoryDescriptions["zh-CN"][category] ||
    getCategoryDetail(category).description
  );
}

function answerText(answer) {
  return t("answers")[answer] || answer;
}

function saveFavorites() {
  localStorage.setItem("turtleSoupFavorites", JSON.stringify([...favoriteIds]));
}

function saveRecent() {
  localStorage.setItem("turtleSoupRecent", JSON.stringify(recentPlays.slice(0, 12)));
}

function getPuzzleById(id) {
  return puzzles.find((puzzle) => puzzle.id === id);
}

function rememberPuzzle(id, status = "played") {
  const puzzle = getPuzzleById(id) || activePuzzle;
  if (!puzzle) return;

  recentPlays = [
    {
      id,
      title: puzzle.title,
      status,
      playedAt: Date.now(),
    },
    ...recentPlays.filter((item) => item.id !== id),
  ].slice(0, 12);
  saveRecent();
  renderShelf();
}

function toggleFavorite(id) {
  if (favoriteIds.has(id)) {
    favoriteIds.delete(id);
  } else {
    favoriteIds.add(id);
  }

  saveFavorites();
  renderShelf();
  if (!categoryView.hidden) renderFilteredCategory();
  if (activePuzzle && activePuzzle.id === id) renderActiveFavorite();
}

function renderActiveFavorite() {
  if (!activePuzzle || !favoriteActiveButton) return;
  const favorited = favoriteIds.has(activePuzzle.id);
  favoriteActiveButton.textContent = favorited ? t("favoritedAction") : t("favoriteAction");
  favoriteActiveButton.classList.toggle("is-active", favorited);
}

function renderMiniList(container, items, emptyText) {
  container.innerHTML = "";
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = emptyText;
    container.appendChild(empty);
    return;
  }

  items.slice(0, 6).forEach((item) => {
    const button = document.createElement("button");
    button.className = "mini-item";
    button.type = "button";
    button.textContent = item.title;
    button.addEventListener("click", () => startGame(item.id));
    container.appendChild(button);
  });
}

function renderShelf() {
  const favorites = [...favoriteIds].map(getPuzzleById).filter(Boolean);
  renderMiniList(favoriteList, favorites, t("emptyFavorites"));
  renderMiniList(recentList, recentPlays, t("emptyRecent"));
}

function renderHostMode() {
  hostModeBadges.forEach((badge) => {
    badge.textContent = aiHostAvailable ? t("aiHost") : t("ruleHost");
  });
}

function handleAiFallbackNotice() {
  aiHostAvailable = false;
  renderHostMode();
  if (!aiFallbackNoticeShown) {
    addMessage("system", t("aiFallback"));
    aiFallbackNoticeShown = true;
  }
}

async function fetchJson(path, options = {}, timeout = 20000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${apiBase}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    window.clearTimeout(timer);
  }
}

async function checkAiHost() {
  try {
    const health = await fetchJson("/api/health", { method: "GET" }, 2500);
    hostBackendAvailable = Boolean(health.ok);
    aiHostAvailable = Boolean(health.aiEnabled);
  } catch {
    hostBackendAvailable = false;
    aiHostAvailable = false;
  }

  aiHostChecked = true;
  renderHostMode();
  return aiHostAvailable;
}

function markDiscoveredFactIds(factIds = []) {
  factIds.forEach((id) => {
    if (id) discoveredFacts.add(id);
  });
  updateProgress();
}

async function askAiHost(question) {
  if (!aiHostChecked) await checkAiHost();
  if (!hostBackendAvailable) throw new Error("Host backend is not available.");

  return fetchJson("/api/host", {
    method: "POST",
    body: JSON.stringify({
      language: currentLanguage,
      question,
      discoveredFactIds: [...discoveredFacts],
      puzzleId: activePuzzle.id,
    }),
  });
}

async function judgeStoryWithAi(story) {
  if (!aiHostChecked) await checkAiHost();
  if (!hostBackendAvailable) throw new Error("Host backend is not available.");

  return fetchJson("/api/judge", {
    method: "POST",
    body: JSON.stringify({
      language: currentLanguage,
      story,
      puzzleId: activePuzzle.id,
    }),
  });
}

async function revealSolution() {
  const result = await fetchJson("/api/reveal", {
    method: "POST",
    body: JSON.stringify({ puzzleId: activePuzzle.id }),
  });
  return result.solution;
}

async function loadCatalog() {
  const data = await fetchJson("/api/puzzles");
  puzzles = data.puzzles || [];
  difficulties = data.difficulties || [];
  dailyPuzzleId = data.dailyId || (puzzles[0] && puzzles[0].id) || "";
  renderDifficultyOptions();
  renderCategoryCards();
  renderShelf();
}

function setLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("turtleSoupLanguage", language);
  document.documentElement.lang = language;

  languageSelects.forEach((select) => {
    select.value = language;
    select.setAttribute("aria-label", "Language");
  });

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  document.title = `${t("siteName")}｜${t("homeEyebrow")}`;

  renderHostMode();
  if (difficulties.length) renderDifficultyOptions();
  renderCategoryCards();
  renderShelf();
  if (!categoryView.hidden && activeCategory !== "全部") openCategory(activeCategory, false);
  if (!gameView.hidden && activePuzzle) {
    refreshGameText();
    updateProgress();
  }
}

function setupLanguageSelects() {
  languageSelects.forEach((select) => {
    select.innerHTML = languages
      .map(([value, label]) => `<option value="${value}">${label}</option>`)
      .join("");
    select.value = currentLanguage;
    select.addEventListener("change", () => setLanguage(select.value));
  });
}

function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[，。！？、,.!?;；:："'“”‘’（）()\s]/g, "");
}

function updateAppUrl(route) {
  const base = `${window.location.pathname}${window.location.search}`;
  const nextUrl = route ? `${base}#${route}` : base;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (currentUrl !== nextUrl) window.history.pushState({ route }, "", nextUrl);
}

function getCategoryDetail(category) {
  return (
    categoryDetails[category] || {
      icon: category.slice(0, 1),
      theme: "theme-classic",
      description: "一个等待被慢慢拆开的海龟汤类型。",
    }
  );
}

function getPuzzleTheme(puzzle) {
  const category = puzzle.categories.find((item) => categoryDetails[item]);
  return getCategoryDetail(category || "经典").theme;
}

function clearTheme(element) {
  element.classList.remove(
    "theme-beginner",
    "theme-deduction",
    "theme-horror",
    "theme-weird",
    "theme-warm",
    "theme-classic",
  );
}

function applyTheme(element, theme) {
  clearTheme(element);
  element.classList.add(theme);
}

function renderDifficultyOptions() {
  difficultyFilter.innerHTML = `<option value="">${t("allDifficulties")}</option>`;
  difficulties.forEach((difficulty) => {
    const option = document.createElement("option");
    option.value = difficulty;
    option.textContent = categoryText(difficulty);
    difficultyFilter.appendChild(option);
  });
}

function renderCategoryCards() {
  categoryCards.innerHTML = "";
  featuredCategories.forEach((category) => {
    const detail = getCategoryDetail(category);
    const count = puzzles.filter((puzzle) => puzzle.categories.includes(category)).length;
    const card = categoryTemplate.content.firstElementChild.cloneNode(true);
    card.classList.add(detail.theme);
    card.querySelector("strong").textContent = categoryText(category);
    card.querySelector("small").textContent = `${categoryDescriptionText(category)} · ${count} ${t("soupCount")}`;
    card.addEventListener("click", () => openCategory(category));
    categoryCards.appendChild(card);
  });
}

function renderPuzzleCards(container, list) {
  container.innerHTML = "";
  list.forEach((puzzle) => {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const favoriteButton = card.querySelector("[data-favorite-action]");
    const favorited = favoriteIds.has(puzzle.id);

    card.classList.add(getPuzzleTheme(puzzle));
    card.querySelector(".difficulty").textContent = categoryText(puzzle.difficulty);
    card.querySelector(".category-count").textContent = `${puzzle.categories.length} ${t("tagCount")}`;
    card.querySelector("h3").textContent = puzzle.title;
    card.querySelector("p").textContent = puzzle.preview;
    card.querySelector(".tag-list").innerHTML = puzzle.categories
      .map((category) => `<span class="tag">${categoryText(category)}</span>`)
      .join("");
    const playButton = card.querySelector("[data-card-action]");
    playButton.textContent = t("cardAction");
    favoriteButton.textContent = favorited ? "★" : "☆";
    favoriteButton.classList.toggle("is-active", favorited);
    favoriteButton.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavorite(puzzle.id);
    });
    playButton.addEventListener("click", () => startGame(puzzle.id));
    container.appendChild(card);
  });
}

function getFilteredCategoryList() {
  const keyword = normalize(categorySearchInput.value);
  const difficulty = difficultyFilter.value;
  let list = puzzles.filter((puzzle) => puzzle.categories.includes(activeCategory));

  if (keyword) {
    list = list.filter((puzzle) =>
      normalize(`${puzzle.title}${puzzle.preview}${puzzle.categories.join("")}${puzzle.difficulty}`).includes(keyword),
    );
  }

  if (difficulty) list = list.filter((puzzle) => puzzle.difficulty === difficulty);
  if (favoriteOnlyFilter.checked) list = list.filter((puzzle) => favoriteIds.has(puzzle.id));

  if (sortFilter.value === "title") {
    list = [...list].sort((a, b) => a.title.localeCompare(b.title, "zh-Hans-CN"));
  } else if (sortFilter.value === "difficulty") {
    list = [...list].sort((a, b) => categoryText(a.difficulty).localeCompare(categoryText(b.difficulty), "zh-Hans-CN"));
  }

  return list;
}

function renderFilteredCategory() {
  const list = getFilteredCategoryList();
  categoryResultCount.textContent = t("resultCount")(list.length);
  renderPuzzleCards(categoryPuzzleGrid, list);
}

function openCategory(category, updateHash = true) {
  activeCategory = category;
  lastCategory = category;
  const detail = getCategoryDetail(category);
  const list = puzzles.filter((puzzle) => puzzle.categories.includes(category));

  applyTheme(categoryView, detail.theme);
  categoryTitle.textContent = `${categoryText(category)} ${t("categoryRoom")}`;
  categoryDescription.textContent = categoryDescriptionText(category);
  categoryMeta.textContent = `${list.length} ${t("soupCount")}`;
  categoryListTitle.textContent = `${categoryText(category)} ${t("typeSuffix")}`;
  categorySearchInput.value = "";
  difficultyFilter.value = "";
  sortFilter.value = "default";
  favoriteOnlyFilter.checked = false;
  renderFilteredCategory();

  homeView.hidden = true;
  gameView.hidden = true;
  categoryView.hidden = false;
  if (updateHash) updateAppUrl(`type/${encodeURIComponent(category)}`);
}

function showHome(updateHash = true) {
  activeCategory = "全部";
  lastCategory = "全部";
  homeView.hidden = false;
  categoryView.hidden = true;
  gameView.hidden = true;
  if (updateHash) updateAppUrl("");
  searchInput.value = "";
  renderShelf();
}

function searchToCategory(query) {
  const keyword = normalize(query);
  if (!keyword) return;

  const directCategory = featuredCategories.find(
    (category) => normalize(category).includes(keyword) || normalize(categoryText(category)).includes(keyword),
  );
  if (directCategory) {
    openCategory(directCategory);
    return;
  }

  const matchedPuzzle = puzzles.find((puzzle) => {
    const searchText = normalize(
      `${puzzle.title}${puzzle.preview}${puzzle.categories.join("")}${puzzle.categories.map(categoryText).join("")}${puzzle.difficulty}`,
    );
    return searchText.includes(keyword);
  });

  if (matchedPuzzle) {
    startGame(matchedPuzzle.id);
  }
}

async function startGame(id, updateHash = true) {
  const summary = getPuzzleById(id);
  if (!summary) {
    showHome(updateHash);
    return;
  }
  const detail = await fetchJson(`/api/puzzles/${encodeURIComponent(id)}`);
  activePuzzle = { ...summary, ...detail };
  discoveredFacts = new Set();
  const theme = getPuzzleTheme(activePuzzle);
  currentSession = { questions: 0 };
  aiFallbackNoticeShown = false;

  applyTheme(gameView, theme);
  homeView.hidden = true;
  categoryView.hidden = true;
  gameView.hidden = false;
  refreshGameText();
  questionInput.value = "";
  solveInput.value = "";
  judgeResult.textContent = "";
  judgeResult.className = "judge-result";
  solvePanel.hidden = true;
  chatLog.innerHTML = "";
  addMessage("system", t("gameStart"));
  if (aiHostAvailable) addMessage("system", t("aiConnected"));
  rememberPuzzle(activePuzzle.id, "playing");
  renderActiveFavorite();
  updateProgress();
  questionInput.focus();
  if (updateHash) updateAppUrl(`play/${activePuzzle.id}`);
}

async function routeFromUrl() {
  const token = ++routeToken;
  const hash = window.location.hash.replace(/^#\/?/, "");
  if (!hash) {
    showHome(false);
    return;
  }

  const [view, ...parts] = hash.split("/");
  const value = decodeURIComponent(parts.join("/"));

  if (view === "type" && featuredCategories.includes(value)) {
    openCategory(value, false);
    return;
  }

  if (view === "play" && getPuzzleById(value)) {
    try {
      await startGame(value, false);
    } catch {
      if (token === routeToken) {
        showHome(false);
        addMessage("system", t("backendMissing"));
      }
    }
    return;
  }

  showHome(false);
}

function refreshGameText() {
  gameTitle.textContent = activePuzzle.title;
  gameTags.textContent = activePuzzle.categories.map(categoryText).join(" / ");
  gameRoomLabel.textContent = `${categoryText(activePuzzle.difficulty)} ${t("roomSuffix")}`;
  fullSurface.textContent = activePuzzle.surface;
}

function addMessage(type, text) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  chatLog.appendChild(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function updateProgress() {
  const requiredCount = activePuzzle.requiredFactCount || 1;
  const discoveredCount = discoveredFacts.size;
  const progress = Math.min(100, Math.round((discoveredCount / requiredCount) * 100));
  const ready = progress >= 75;

  progressText.textContent = `${progress}%`;
  progressBar.style.width = `${progress}%`;
  progressNote.textContent = t("progressNote")(discoveredCount, requiredCount);
  sessionStats.textContent = t("questionCount")(currentSession.questions);
  solvePanel.hidden = !ready;

  if (ready && !chatLog.textContent.includes(t("readyMessage"))) {
    addMessage("system", t("readyMessage"));
  }
}

questionForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = questionInput.value.trim();
  if (!question || !activePuzzle) return;

  addMessage("user", question);
  questionInput.value = "";

  const submitButton = questionForm.querySelector("button");
  questionInput.disabled = true;
  submitButton.disabled = true;

  try {
    const aiResult = await askAiHost(question);
    if (aiResult.source === "rule-fallback") handleAiFallbackNotice();
    markDiscoveredFactIds(aiResult.factIds);
    addMessage("host", answerText(aiResult.answer));
    currentSession.questions += 1;
    updateProgress();
  } catch {
    addMessage("system", t("backendMissing"));
  } finally {
    questionInput.disabled = false;
    submitButton.disabled = false;
    questionInput.focus();
  }
});

solveForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const story = solveInput.value.trim();
  if (!story) return;

  const submitButton = solveForm.querySelector("button");
  submitButton.disabled = true;

  let result;
  try {
    result = await judgeStoryWithAi(story);
    if (result.source === "rule-fallback") handleAiFallbackNotice();
  } catch {
    addMessage("system", t("backendMissing"));
    result = { win: false, errors: 1 };
  } finally {
    submitButton.disabled = false;
  }

  if (result.win) {
    judgeResult.className = "judge-result win";
    judgeResult.textContent = `${t("win")}${result.solution || ""}`;
    addMessage("system", t("winSystem"));
    rememberPuzzle(activePuzzle.id, "completed");
  } else {
    judgeResult.className = "judge-result fail";
    judgeResult.textContent = `${t("failPrefix")}${result.errors}${t("failSuffix")}`;
    addMessage("system", t("failSystem"));
  }
});

backButton.addEventListener("click", () => {
  if (lastCategory !== "全部") {
    openCategory(lastCategory);
    return;
  }
  showHome();
});

resetButton.addEventListener("click", () => {
  if (activePuzzle) startGame(activePuzzle.id);
});

favoriteActiveButton.addEventListener("click", () => {
  if (activePuzzle) toggleFavorite(activePuzzle.id);
});

revealButton.addEventListener("click", async () => {
  if (!activePuzzle) return;
  try {
    const solution = await revealSolution();
    judgeResult.className = "judge-result fail";
    judgeResult.textContent = `${t("answerRevealed")}${solution}`;
    addMessage("system", `${t("answerRevealed")}${solution}`);
    rememberPuzzle(activePuzzle.id, "revealed");
  } catch {
    addMessage("system", t("backendMissing"));
  }
});

homeButton.addEventListener("click", showHome);
homeSearchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchToCategory(searchInput.value);
});

dailyButton.addEventListener("click", () => {
  if (dailyPuzzleId) startGame(dailyPuzzleId);
});

randomButton.addEventListener("click", async () => {
  try {
    const puzzle = await fetchJson("/api/random");
    startGame(puzzle.id);
  } catch {
    const fallback = puzzles[Math.floor(Math.random() * puzzles.length)];
    if (fallback) startGame(fallback.id);
  }
});

categoryRandomButton.addEventListener("click", async () => {
  try {
    const puzzle = await fetchJson(`/api/random?category=${encodeURIComponent(activeCategory)}`);
    startGame(puzzle.id);
  } catch {
    const list = getFilteredCategoryList();
    const fallback = list[Math.floor(Math.random() * list.length)];
    if (fallback) startGame(fallback.id);
  }
});

categorySearchInput.addEventListener("input", renderFilteredCategory);
difficultyFilter.addEventListener("change", renderFilteredCategory);
sortFilter.addEventListener("change", renderFilteredCategory);
favoriteOnlyFilter.addEventListener("change", renderFilteredCategory);
window.addEventListener("popstate", routeFromUrl);
window.addEventListener("hashchange", routeFromUrl);

setupLanguageSelects();
setLanguage(currentLanguage);

async function initializeApp() {
  await checkAiHost();
  try {
    await loadCatalog();
    await routeFromUrl();
  } catch {
    addMessage("system", t("backendMissing"));
  }
}

initializeApp();
