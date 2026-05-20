const categories = [
  { id: "school", label: "School" },
  { id: "village", label: "Village" },
  { id: "gym", label: "Gym" },
  { id: "relationship", label: "Love jokes" },
  { id: "gaming", label: "Gaming" },
  { id: "cinema", label: "Movies" },
  { id: "reaction", label: "Reactions" }
];

const templates = [
  {
    id: "school",
    title: "School Test",
    category: "school",
    image: "assets/template-school.svg",
    trend: "#SchoolTest",
    premium: false,
    captions: {
      en: { top: "WHEN TEACHER SAYS TEST", bottom: "MY BRAIN STOPS WORKING" },
      te: { top: "టీచర్ టెస్ట్ అన్నప్పుడు", bottom: "నా బ్రెయిన్ ఆగిపోతుంది" }
    }
  },
  {
    id: "village",
    title: "Village News",
    category: "village",
    image: "assets/template-village.svg",
    trend: "#VillageFun",
    premium: false,
    captions: {
      en: { top: "ONE TEA AT THE SHOP", bottom: "AND THE WHOLE VILLAGE KNOWS" },
      te: { top: "టీ షాప్ లో ఒక్క టీ", bottom: "ఊరు మొత్తం న్యూస్ తెలుసుకుంటుంది" }
    }
  },
  {
    id: "gym",
    title: "Gym Day",
    category: "gym",
    image: "assets/template-gym.svg",
    trend: "#GymFun",
    premium: true,
    captions: {
      en: { top: "TRAINER SAID LEG DAY", bottom: "I WANT TO GO HOME" },
      te: { top: "ట్రైనర్ లెగ్ డే అన్నాడు", bottom: "నాకు ఇంటికి వెళ్లాలి" }
    }
  },
  {
    id: "relationship",
    title: "Chat Reply",
    category: "relationship",
    image: "assets/template-relationship.svg",
    trend: "#ChatReply",
    premium: false,
    captions: {
      en: { top: "TYPING FOR 5 MINUTES", bottom: "FINAL REPLY: OK" },
      te: { top: "ఐదు నిమిషాలు టైప్ చేసింది", bottom: "చివరికి OK పంపింది" }
    }
  },
  {
    id: "gaming",
    title: "Game Lag",
    category: "gaming",
    image: "assets/template-gaming.svg",
    trend: "#GameLag",
    premium: true,
    captions: {
      en: { top: "PING IS 999", bottom: "BUT I STILL SAY I CAN WIN" },
      te: { top: "పింగ్ 999", bottom: "అయినా గెలుస్తా అంటాను" }
    }
  },
  {
    id: "cinema",
    title: "Movie Entry",
    category: "cinema",
    image: "assets/template-cinema.svg",
    trend: "#MovieHero",
    premium: true,
    captions: {
      en: { top: "WHEN THE MUSIC STARTS", bottom: "I FEEL LIKE A HERO" },
      te: { top: "మ్యూజిక్ స్టార్ట్ అయితే", bottom: "నేనే హీరోలా ఫీల్ అవుతాను" }
    }
  },
  {
    id: "reaction",
    title: "Funny Reaction",
    category: "reaction",
    image: "assets/template-reaction.svg",
    trend: "#FunnyReaction",
    premium: false,
    captions: {
      en: { top: "WHEN THEY SAY TRUST ME", bottom: "MY FACE SAYS NO" },
      te: { top: "నన్ను నమ్ము అన్నప్పుడు", bottom: "నా ఫేస్ NO అంటుంది" }
    }
  }
];

const captionBank = {
  funny: {
    en: [
      { top: "WHEN LIFE SAYS BE SERIOUS", bottom: "I MAKE A MEME INSTEAD" },
      { top: "MY PLAN WAS SIMPLE", bottom: "THEN FRIENDS CHANGED IT" },
      { top: "ONE SMALL WIN", bottom: "NOW I FEEL LIKE A BOSS" }
    ],
    te: [
      { top: "లైఫ్ సీరియస్ అవ్వమంటే", bottom: "నేను మీమ్ చేస్తాను" },
      { top: "ప్లాన్ సింపుల్ గానే ఉంది", bottom: "ఫ్రెండ్స్ మార్చేశారు" },
      { top: "ఒక్క చిన్న విన్", bottom: "ఇప్పుడు నేను బాస్ ఫీల్" }
    ]
  },
  roast: {
    en: [
      { top: "HE SAID HE IS BUSY", bottom: "BUSY WATCHING HIS OWN STATUS" },
      { top: "CONFIDENCE IS HIGH", bottom: "RESULT IS STILL LOADING" },
      { top: "YOUR EXCUSE IS FUNNY", bottom: "BUT I STILL DO NOT BELIEVE IT" }
    ],
    te: [
      { top: "బిజీ అని చెప్పాడు", bottom: "తన స్టేటస్ తానే చూస్తున్నాడు" },
      { top: "కాన్ఫిడెన్స్ ఎక్కువ", bottom: "రిజల్ట్ ఇంకా లోడింగ్" },
      { top: "నీ ఎక్స్క్యూస్ ఫన్నీ", bottom: "కానీ నేను నమ్మను" }
    ]
  },
  emotional: {
    en: [
      { top: "I AM SMILING OUTSIDE", bottom: "BUT I NEED PEACE INSIDE" },
      { top: "I SAID I AM FINE", bottom: "MY SONGS KNOW THE TRUTH" },
      { top: "I TRY TO MOVE ON", bottom: "OLD MEMORIES COME BACK" }
    ],
    te: [
      { top: "బయట స్మైల్", bottom: "లోపల నాకు పీస్ కావాలి" },
      { top: "నేను ఫైన్ అన్నాను", bottom: "పాటలు నిజం చెప్పాయి" },
      { top: "మూవ్ ఆన్ అవ్వాలి అనుకుంటా", bottom: "పాత మెమరీస్ తిరిగి వస్తాయి" }
    ]
  },
  sigma: {
    en: [
      { top: "NO REPLY", bottom: "ONLY RESULTS" },
      { top: "WAKE UP AND WORK", bottom: "COME BACK WITH PROOF" },
      { top: "MY FRIEND CIRCLE IS SMALL", bottom: "MY GOALS ARE BIG" }
    ],
    te: [
      { top: "రిప్లై లేదు", bottom: "రిజల్ట్స్ మాత్రమే" },
      { top: "లేచి పని చేయి", bottom: "ప్రూఫ్ తో తిరిగి రా" },
      { top: "ఫ్రెండ్స్ తక్కువ", bottom: "గోల్స్ పెద్దవి" }
    ]
  },
  teluguPunch: {
    en: [
      { top: "TELUGU PUNCH MODE", bottom: "BIG DIALOGUE IS READY" },
      { top: "ONE LOOK IS ENOUGH", bottom: "FULL WARNING GIVEN" },
      { top: "SILENCE IS NOT WEAKNESS", bottom: "THE NEXT SCENE IS MINE" }
    ],
    te: [
      { top: "డైలాగ్ రెడీ", bottom: "ఇప్పుడు సీన్ నాదే" },
      { top: "ఒక్క లుక్ చాలు", bottom: "వార్నింగ్ ఇచ్చేసా" },
      { top: "సైలెన్స్ అంటే వీక్ కాదు", bottom: "తర్వాత సీన్ నాదే" }
    ]
  }
};

const categoryTags = {
  school: ["#SchoolMemes", "#TestMemes", "#StudentLife"],
  village: ["#VillageMemes", "#VillageFun", "#TeaShop"],
  gym: ["#GymMemes", "#Workout", "#GymLife"],
  relationship: ["#LoveJokes", "#ChatJokes", "#CoupleMemes"],
  gaming: ["#GamingMemes", "#GameLag", "#GameLife"],
  cinema: ["#MovieMemes", "#HeroEntry", "#MovieMood"],
  reaction: ["#ReactionMemes", "#FunnyFace", "#Mood"]
};

const modeTags = {
  funny: ["#FunnyMemes", "#DailyLaugh"],
  roast: ["#Roast", "#FunnyRoast"],
  emotional: ["#EmotionalMeme", "#MoodMeme"],
  sigma: ["#SigmaMode", "#GoalMode"],
  teluguPunch: ["#TeluguPunch", "#TeluguDialogue"]
};

const memeAudios = [
  {
    id: "school-bell",
    name: "School bell beat",
    hint: "Good for school and test memes.",
    categories: ["school"],
    modes: ["funny", "roast"],
    notes: [880, 660, 880, 990, 0, 660]
  },
  {
    id: "village-drum",
    name: "Village drum beat",
    hint: "Good for village and tea shop jokes.",
    categories: ["village"],
    modes: ["funny", "teluguPunch"],
    notes: [220, 330, 220, 392, 0, 330]
  },
  {
    id: "gym-power",
    name: "Gym power beat",
    hint: "Good for workout and roast memes.",
    categories: ["gym"],
    modes: ["roast", "sigma"],
    notes: [110, 0, 110, 165, 220, 0]
  },
  {
    id: "chat-pop",
    name: "Chat pop sound",
    hint: "Good for relationship and reply jokes.",
    categories: ["relationship"],
    modes: ["funny", "emotional"],
    notes: [660, 0, 740, 0, 660, 520]
  },
  {
    id: "game-win",
    name: "Game win sound",
    hint: "Good for gaming and lag memes.",
    categories: ["gaming"],
    modes: ["funny", "sigma"],
    notes: [523, 659, 784, 1046, 0, 784]
  },
  {
    id: "hero-entry",
    name: "Hero entry beat",
    hint: "Good for movie and attitude memes.",
    categories: ["cinema"],
    modes: ["sigma", "teluguPunch"],
    notes: [196, 294, 392, 494, 0, 392]
  },
  {
    id: "reaction-pop",
    name: "Funny reaction pop",
    hint: "Good for reaction memes.",
    categories: ["reaction"],
    modes: ["funny", "roast"],
    notes: [440, 0, 330, 0, 554, 0]
  },
  {
    id: "soft-drama",
    name: "Soft drama sound",
    hint: "Good for emotional memes.",
    categories: ["relationship", "cinema"],
    modes: ["emotional"],
    notes: [392, 330, 294, 330, 392, 0]
  }
];

const state = {
  language: "en",
  mode: "funny",
  category: "school",
  templateId: "school",
  format: "shorts",
  watermark: true,
  uploadedKind: null,
  uploadedUrl: null,
  audioId: null,
  audioEnabled: false,
  audioAutoPicked: true,
  videoPreviewUrl: null,
  credits: 42,
  hashtags: []
};

const els = {
  creditCount: document.querySelector("#creditCount"),
  profileCredits: document.querySelector("#profileCredits"),
  memeStage: document.querySelector("#memeStage"),
  templateMedia: document.querySelector("#templateMedia"),
  previewImage: document.querySelector("#previewImage"),
  previewVideo: document.querySelector("#previewVideo"),
  mediaInput: document.querySelector("#mediaInput"),
  topOverlay: document.querySelector("#topOverlay"),
  bottomOverlay: document.querySelector("#bottomOverlay"),
  topText: document.querySelector("#topText"),
  bottomText: document.querySelector("#bottomText"),
  categoryChips: document.querySelector("#categoryChips"),
  hashtagList: document.querySelector("#hashtagList"),
  audioName: document.querySelector("#audioName"),
  audioHint: document.querySelector("#audioHint"),
  audioToggle: document.querySelector("#audioToggle"),
  videoPreviewCard: document.querySelector("#videoPreviewCard"),
  finalVideoPreview: document.querySelector("#finalVideoPreview"),
  videoPreviewStatus: document.querySelector("#videoPreviewStatus"),
  formatOptions: document.querySelector("#formatOptions"),
  dailyTrending: document.querySelector("#dailyTrending"),
  templateGrid: document.querySelector("#templateGrid"),
  feedList: document.querySelector("#feedList"),
  draftList: document.querySelector("#draftList"),
  draftCount: document.querySelector("#draftCount"),
  toast: document.querySelector("#toast"),
  watermarkToggle: document.querySelector("#watermarkToggle")
};

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function currentTemplate() {
  return templates.find((template) => template.id === state.templateId) || templates[0];
}

function currentAudio() {
  return memeAudios.find((audio) => audio.id === state.audioId) || null;
}

function scoreAudio(audio) {
  let score = 0;
  if (audio.categories.includes(state.category)) score += 8;
  if (audio.modes.includes(state.mode)) score += 4;
  if (state.language === "te" && audio.modes.includes("teluguPunch")) score += 2;
  return score;
}

function pickSuitableAudio() {
  const best = [...memeAudios].sort((a, b) => scoreAudio(b) - scoreAudio(a))[0];
  state.audioId = best.id;
  state.audioEnabled = true;
  state.audioAutoPicked = true;
  renderAudio();
}

function cycleAudio() {
  const currentIndex = Math.max(0, memeAudios.findIndex((audio) => audio.id === state.audioId));
  const next = memeAudios[(currentIndex + 1) % memeAudios.length];
  state.audioId = next.id;
  state.audioEnabled = true;
  state.audioAutoPicked = false;
  renderAudio();
  clearVideoPreview("Sound changed. Make a new preview.");
  showToast("Sound changed");
}

function renderAudio() {
  const audio = currentAudio();
  els.audioToggle.checked = state.audioEnabled;
  els.audioName.textContent = audio ? audio.name : "No sound yet";
  if (!audio) {
    els.audioHint.textContent = "Upload a photo and a matching sound will be added.";
  } else if (state.audioEnabled) {
    els.audioHint.textContent = `${audio.hint} Download will save a short video with sound.`;
  } else {
    els.audioHint.textContent = `${audio.hint} Turn on audio to add it.`;
  }
}

function getDrafts() {
  try {
    return JSON.parse(localStorage.getItem("memefactory-drafts") || "[]");
  } catch {
    return [];
  }
}

function setDrafts(drafts) {
  localStorage.setItem("memefactory-drafts", JSON.stringify(drafts));
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => els.toast.classList.remove("show"), 2200);
}

function clearVideoPreview(message = "The preview will include your meme text and sound.") {
  if (!els.finalVideoPreview) return;
  if (state.videoPreviewUrl) {
    URL.revokeObjectURL(state.videoPreviewUrl);
    state.videoPreviewUrl = null;
  }
  els.finalVideoPreview.pause();
  els.finalVideoPreview.removeAttribute("src");
  els.finalVideoPreview.load();
  els.videoPreviewCard.classList.remove("ready");
  els.videoPreviewStatus.textContent = message;
}

function setVideoPreview(blob, message) {
  clearVideoPreview(message);
  state.videoPreviewUrl = URL.createObjectURL(blob);
  els.finalVideoPreview.src = state.videoPreviewUrl;
  els.videoPreviewCard.classList.add("ready");
  els.videoPreviewStatus.textContent = message;
}

function setView(viewName) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === `view-${viewName}`);
  });
  document.querySelectorAll("[data-view-target]").forEach((button) => {
    button.classList.toggle("active", button.dataset.viewTarget === viewName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (viewName === "profile") {
    renderDrafts();
  }
}

function updateCredits(delta = 0) {
  state.credits = Math.max(0, state.credits + delta);
  els.creditCount.textContent = state.credits;
  els.profileCredits.textContent = state.credits;
}

function setCaption(top, bottom) {
  els.topText.value = top;
  els.bottomText.value = bottom;
  els.topOverlay.textContent = top;
  els.bottomOverlay.textContent = bottom;
  clearVideoPreview();
}

function syncOverlayFromInputs() {
  els.topOverlay.textContent = els.topText.value.trim() || "TOP TEXT";
  els.bottomOverlay.textContent = els.bottomText.value.trim() || "BOTTOM TEXT";
  clearVideoPreview();
}

function generateCaption(preferTemplate = false) {
  const template = currentTemplate();
  const language = state.mode === "teluguPunch" ? "te" : state.language;
  const modeList = captionBank[state.mode][language] || captionBank.funny.en;
  const generated = preferTemplate ? template.captions[language] || template.captions.en : randomItem(modeList);
  setCaption(generated.top, generated.bottom);
  generateHashtags();
  if (state.uploadedKind === "image" && state.audioAutoPicked) pickSuitableAudio();
  updateCredits(-1);
  showToast(language === "te" ? "తెలుగు క్యాప్షన్ రెడీ" : "Caption ready");
}

function generateHashtags() {
  const languageTags = state.language === "te" || state.mode === "teluguPunch"
    ? ["#TeluguMemes", "#తెలుగుమీమ్స్"]
    : ["#MemeFactoryAI", "#PopularMeme"];
  const tags = [
    ...languageTags,
    ...(categoryTags[state.category] || []),
    ...(modeTags[state.mode] || []),
    currentTemplate().trend,
    "#Shorts",
    "#Reels"
  ];
  state.hashtags = [...new Set(tags)].slice(0, 9);
  renderHashtags();
}

function renderHashtags() {
  els.hashtagList.innerHTML = state.hashtags
    .map((tag) => `<span class="hashtag">${escapeHtml(tag)}</span>`)
    .join("");
}

function selectCategory(categoryId) {
  state.category = categoryId;
  const matchingTemplate = templates.find((template) => template.category === categoryId);
  if (matchingTemplate) {
    selectTemplate(matchingTemplate.id, false);
  }
  renderCategoryChips();
  generateHashtags();
  if (state.uploadedKind === "image" && state.audioAutoPicked) pickSuitableAudio();
}

function selectTemplate(templateId, jumpToCreator = true) {
  const template = templates.find((item) => item.id === templateId);
  if (!template) return;
  state.templateId = template.id;
  state.category = template.category;
  state.uploadedKind = null;
  if (state.uploadedUrl) {
    URL.revokeObjectURL(state.uploadedUrl);
    state.uploadedUrl = null;
  }
  els.previewImage.removeAttribute("src");
  els.previewVideo.removeAttribute("src");
  els.memeStage.classList.remove("has-image", "has-video");
  els.templateMedia.src = template.image;
  const language = state.mode === "teluguPunch" ? "te" : state.language;
  const caption = template.captions[language] || template.captions.en;
  setCaption(caption.top, caption.bottom);
  renderCategoryChips();
  generateHashtags();
  if (state.uploadedKind === "image" && state.audioAutoPicked) pickSuitableAudio();
  if (jumpToCreator) {
    setView("create");
    showToast("Template loaded");
  }
}

function renderCategoryChips() {
  els.categoryChips.innerHTML = categories
    .map((category) => `
      <button class="chip ${category.id === state.category ? "active" : ""}" type="button" data-category="${category.id}">
        ${escapeHtml(category.label)}
      </button>
    `)
    .join("");
}

function renderTemplates() {
  els.dailyTrending.innerHTML = templates.slice(0, 4).map((template) => `
    <button class="daily-card" type="button" data-template="${template.id}">
      <img src="${template.image}" alt="${escapeHtml(template.title)} template" loading="lazy" />
      <span class="daily-meta">
        <strong>${escapeHtml(template.title)}</strong>
        <span>${escapeHtml(template.trend)} · ${escapeHtml(categoryLabel(template.category))}</span>
      </span>
    </button>
  `).join("");

  els.templateGrid.innerHTML = templates.map((template) => `
    <article class="template-card">
      <div class="template-thumb">
        <img src="${template.image}" alt="${escapeHtml(template.title)} template" loading="lazy" />
        ${template.premium ? '<span class="premium-tag">Premium</span>' : ""}
      </div>
      <div class="template-meta">
        <div>
          <strong>${escapeHtml(template.title)}</strong>
          <span>${escapeHtml(categoryLabel(template.category))}</span>
        </div>
        <button type="button" data-template="${template.id}">Use this</button>
      </div>
    </article>
  `).join("");
}

function categoryLabel(categoryId) {
  return categories.find((category) => category.id === categoryId)?.label || categoryId;
}

function renderFeed() {
  const feed = [...templates].sort(() => Math.random() - 0.5).slice(0, 5);
  els.feedList.innerHTML = feed.map((template, index) => {
    const language = index % 2 ? "te" : "en";
    const caption = template.captions[language] || template.captions.en;
    const views = ["1.2M", "884K", "642K", "419K", "302K"][index] || "99K";
    return `
      <article class="feed-card">
        <div class="feed-visual">
          <img src="${template.image}" alt="${escapeHtml(template.title)} viral meme" loading="lazy" />
          <div class="feed-caption">${escapeHtml(caption.bottom)}</div>
        </div>
        <div class="feed-meta">
          <div>
            <strong>${escapeHtml(caption.top)}</strong>
            <span>${escapeHtml(template.trend)} · ${escapeHtml(categoryLabel(template.category))}</span>
          </div>
          <div class="feed-actions">
            <div class="metric-row">
              <span>${views} views</span>
              <span>${Math.round(22 + index * 8)}K shares</span>
            </div>
            <button class="draft-action" type="button" data-template="${template.id}">Use this</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderDrafts() {
  const drafts = getDrafts();
  els.draftCount.textContent = drafts.length;
  if (!drafts.length) {
    els.draftList.innerHTML = '<div class="empty-state">No saved memes yet. Tap save after making one.</div>';
    return;
  }
  els.draftList.innerHTML = drafts.map((draft) => `
    <article class="draft-item">
      <img class="draft-thumb" src="${escapeHtml(draft.templateImage)}" alt="Draft thumbnail" />
      <div class="draft-body">
        <div class="draft-title">${escapeHtml(draft.bottomText || draft.topText)}</div>
        <span class="draft-time">${escapeHtml(draft.savedAt)} · ${escapeHtml(draft.format)}</span>
        <div class="draft-actions">
          <button class="draft-action" type="button" data-draft="${draft.id}">Open</button>
        </div>
      </div>
    </article>
  `).join("");
}

function saveDraft() {
  const template = currentTemplate();
  const drafts = getDrafts();
  drafts.unshift({
    id: globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : String(Date.now()),
    topText: els.topText.value.trim(),
    bottomText: els.bottomText.value.trim(),
    language: state.language,
    mode: state.mode,
    category: state.category,
    templateId: state.templateId,
    templateImage: template.image,
    format: state.format,
    watermark: state.watermark,
    audioId: state.audioId,
    audioEnabled: state.audioEnabled,
    hashtags: state.hashtags,
    savedAt: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric" })
  });
  setDrafts(drafts.slice(0, 12));
  renderDrafts();
  showToast("Saved");
}

function openDraft(draftId) {
  const draft = getDrafts().find((item) => item.id === draftId);
  if (!draft) return;
  state.language = draft.language;
  state.mode = draft.mode;
  state.category = draft.category;
  state.format = draft.format;
  state.watermark = draft.watermark;
  state.audioId = draft.audioId || null;
  state.audioEnabled = Boolean(draft.audioEnabled);
  state.audioAutoPicked = false;
  selectTemplate(draft.templateId, false);
  setCaption(draft.topText, draft.bottomText);
  setLanguageButtons();
  setModeButtons();
  setFormatButtons();
  els.watermarkToggle.checked = state.watermark;
  updateWatermark();
  renderAudio();
  state.hashtags = draft.hashtags || [];
  renderHashtags();
  setView("create");
  showToast("Opened");
}

function setLanguageButtons() {
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.classList.toggle("active", button.dataset.language === state.language);
  });
}

function setModeButtons() {
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === state.mode);
  });
}

function setFormatButtons() {
  document.querySelectorAll("[data-format]").forEach((button) => {
    button.classList.toggle("active", button.dataset.format === state.format);
  });
  els.memeStage.classList.remove("format-shorts", "format-reels", "format-square");
  els.memeStage.classList.add(`format-${state.format}`);
  els.videoPreviewCard.classList.toggle("square", state.format === "square");
}

function updateWatermark() {
  state.watermark = els.watermarkToggle.checked;
  els.memeStage.classList.toggle("watermark-on", state.watermark);
  clearVideoPreview();
}

function shuffleTemplate() {
  const next = randomItem(templates.filter((template) => template.id !== state.templateId));
  selectTemplate(next.id, false);
  showToast("New template ready");
}

function handleUpload(event) {
  const [file] = event.target.files;
  if (!file) return;
  clearVideoPreview("Upload added. Make a new preview.");
  if (state.uploadedUrl) URL.revokeObjectURL(state.uploadedUrl);
  state.uploadedUrl = URL.createObjectURL(file);
  state.uploadedKind = file.type.startsWith("video/") ? "video" : "image";
  els.memeStage.classList.toggle("has-video", state.uploadedKind === "video");
  els.memeStage.classList.toggle("has-image", state.uploadedKind === "image");
  if (state.uploadedKind === "video") {
    els.previewVideo.src = state.uploadedUrl;
    els.previewVideo.play().catch(() => {});
  } else {
    els.previewImage.src = state.uploadedUrl;
    pickSuitableAudio();
  }
  if (state.uploadedKind === "video") {
    state.audioEnabled = false;
    renderAudio();
  }
  showToast(state.uploadedKind === "video" ? "Video added" : "Image added with sound");
}

function canvasSize() {
  if (state.format === "square") return { width: 1080, height: 1080 };
  return { width: 1080, height: 1920 };
}

function drawCover(ctx, media, width, height) {
  const mediaWidth = media.videoWidth || media.naturalWidth || width;
  const mediaHeight = media.videoHeight || media.naturalHeight || height;
  const scale = Math.max(width / mediaWidth, height / mediaHeight);
  const drawWidth = mediaWidth * scale;
  const drawHeight = mediaHeight * scale;
  const dx = (width - drawWidth) / 2;
  const dy = (height - drawHeight) / 2;
  ctx.drawImage(media, dx, dy, drawWidth, drawHeight);
}

function wrapLines(ctx, text, maxWidth) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  words.forEach((word) => {
    const trial = current ? `${current} ${word}` : word;
    if (ctx.measureText(trial).width <= maxWidth || !current) {
      current = trial;
    } else {
      lines.push(current);
      current = word;
    }
  });
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

function drawMemeText(ctx, text, topY, canvasWidth, alignBottom = false) {
  const maxWidth = canvasWidth * 0.9;
  let fontSize = state.format === "square" ? 72 : 78;
  let lines = [];
  do {
    ctx.font = `900 ${fontSize}px Impact, "Arial Black", sans-serif`;
    lines = wrapLines(ctx, text.toUpperCase(), maxWidth);
    fontSize -= 4;
  } while (lines.length > 3 && fontSize > 44);

  const lineHeight = fontSize + 12;
  const totalHeight = lines.length * lineHeight;
  const y = alignBottom ? topY - totalHeight : topY;

  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 12;
  ctx.fillStyle = "#fff";

  lines.forEach((line, index) => {
    const lineY = y + index * lineHeight;
    ctx.strokeText(line, canvasWidth / 2, lineY);
    ctx.fillText(line, canvasWidth / 2, lineY);
  });
}

function fillRoundRect(ctx, x, y, width, height, radius) {
  if (ctx.roundRect) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
    return;
  }
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.fill();
}

function drawWatermark(ctx, width, height) {
  if (!state.watermark) return;
  const label = "MemeFactory AI";
  ctx.font = '900 30px Inter, Arial, sans-serif';
  const paddingX = 22;
  const textWidth = ctx.measureText(label).width;
  const boxWidth = textWidth + paddingX * 2;
  const boxHeight = 58;
  const x = width - boxWidth - 32;
  const y = height - boxHeight - 32;
  ctx.fillStyle = "#ffd21a";
  fillRoundRect(ctx, x, y, boxWidth, boxHeight, 12);
  ctx.fillStyle = "#111";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText(label, x + paddingX, y + boxHeight / 2);
}

function currentMediaForExport() {
  if (state.uploadedKind === "video" && els.previewVideo.readyState >= 2) return els.previewVideo;
  if (state.uploadedKind === "image" && els.previewImage.complete) return els.previewImage;
  return els.templateMedia;
}

async function ensureImageReady(image) {
  if (image.tagName !== "IMG") return;
  if (image.complete && image.naturalWidth) return;
  if (image.decode) {
    await image.decode().catch(() => {});
    if (image.naturalWidth) return;
  }
  await new Promise((resolve) => {
    image.addEventListener("load", resolve, { once: true });
    image.addEventListener("error", resolve, { once: true });
  });
}

function paintExportFrame(ctx, media, width, height) {
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, width, height);
  drawCover(ctx, media, width, height);
  ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
  ctx.fillRect(0, 0, width, height);
  drawMemeText(ctx, els.topText.value || "TOP TEXT", state.format === "square" ? 54 : 78, width);
  drawMemeText(ctx, els.bottomText.value || "BOTTOM TEXT", height - (state.format === "square" ? 112 : 170), width, true);
  drawWatermark(ctx, width, height);
}

async function createImageBlob() {
  const { width, height } = canvasSize();
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const media = currentMediaForExport();
  await ensureImageReady(media);
  paintExportFrame(ctx, media, width, height);

  return new Promise((resolve) => canvas.toBlob(resolve, "image/png", 0.95));
}

function supportsAudioVideoExport() {
  return Boolean(
    state.uploadedKind === "image" &&
    state.audioEnabled &&
    currentAudio() &&
    window.MediaRecorder &&
    HTMLCanvasElement.prototype.captureStream &&
    (window.AudioContext || window.webkitAudioContext)
  );
}

function getVideoMimeType() {
  const choices = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
  return choices.find((type) => MediaRecorder.isTypeSupported(type)) || "";
}

function scheduleMemeAudio(audioContext, output, audio, duration) {
  const start = audioContext.currentTime + 0.08;
  const master = audioContext.createGain();
  master.gain.setValueAtTime(0.0001, start);
  master.gain.exponentialRampToValueAtTime(0.26, start + 0.08);
  master.gain.setValueAtTime(0.26, start + Math.max(0.2, duration - 0.35));
  master.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  master.connect(output);

  const step = 0.28;
  for (let time = 0; time < duration; time += audio.notes.length * step) {
    audio.notes.forEach((frequency, index) => {
      const noteStart = start + time + index * step;
      if (!frequency || noteStart > start + duration) return;

      const tone = audioContext.createOscillator();
      const gain = audioContext.createGain();
      tone.type = audio.id.includes("gym") || audio.id.includes("hero") ? "sawtooth" : "square";
      tone.frequency.setValueAtTime(frequency, noteStart);
      gain.gain.setValueAtTime(0.0001, noteStart);
      gain.gain.exponentialRampToValueAtTime(0.24, noteStart + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.19);
      tone.connect(gain).connect(master);
      tone.start(noteStart);
      tone.stop(noteStart + 0.22);
    });
  }

  for (let beat = 0; beat < duration; beat += 0.56) {
    const beatStart = start + beat;
    const kick = audioContext.createOscillator();
    const kickGain = audioContext.createGain();
    kick.type = "sine";
    kick.frequency.setValueAtTime(120, beatStart);
    kick.frequency.exponentialRampToValueAtTime(45, beatStart + 0.12);
    kickGain.gain.setValueAtTime(0.22, beatStart);
    kickGain.gain.exponentialRampToValueAtTime(0.0001, beatStart + 0.16);
    kick.connect(kickGain).connect(master);
    kick.start(beatStart);
    kick.stop(beatStart + 0.18);
  }
}

async function playSelectedAudio() {
  if (!currentAudio()) pickSuitableAudio();
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    showToast("Audio is not supported here");
    return;
  }
  const audioContext = new AudioContextClass();
  await audioContext.resume();
  scheduleMemeAudio(audioContext, audioContext.destination, currentAudio(), 2.4);
  window.setTimeout(() => audioContext.close().catch(() => {}), 2800);
  showToast("Playing sound");
}

async function createAudioVideoBlob() {
  const { width, height } = canvasSize();
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const media = currentMediaForExport();
  await ensureImageReady(media);

  const duration = 4.2;
  const videoStream = canvas.captureStream(30);
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const audioContext = new AudioContextClass();
  const audioDestination = audioContext.createMediaStreamDestination();
  await audioContext.resume();
  scheduleMemeAudio(audioContext, audioDestination, currentAudio(), duration);

  const stream = new MediaStream([
    ...videoStream.getVideoTracks(),
    ...audioDestination.stream.getAudioTracks()
  ]);
  const mimeType = getVideoMimeType();
  const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  const chunks = [];
  const stopped = new Promise((resolve, reject) => {
    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size) chunks.push(event.data);
    };
    recorder.onerror = () => reject(recorder.error);
    recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType || "video/webm" }));
  });

  recorder.start();
  const startedAt = performance.now();
  await new Promise((resolve) => {
    function drawFrame(now) {
      paintExportFrame(ctx, media, width, height);
      if (now - startedAt < duration * 1000) {
        requestAnimationFrame(drawFrame);
      } else {
        resolve();
      }
    }
    requestAnimationFrame(drawFrame);
  });
  recorder.stop();
  const blob = await stopped;
  stream.getTracks().forEach((track) => track.stop());
  await audioContext.close().catch(() => {});
  return blob;
}

async function createExportPackage() {
  if (supportsAudioVideoExport()) {
    try {
      const blob = await createAudioVideoBlob();
      return {
        blob,
        filename: `memefactory-ai-${state.format}-with-audio.webm`,
        fileType: "video/webm",
        isVideo: true
      };
    } catch {
      showToast("Video sound export failed, saving image");
    }
  }

  const blob = await createImageBlob();
  return {
    blob,
    filename: `memefactory-ai-${state.format}.png`,
    fileType: "image/png",
    isVideo: false
  };
}

async function previewVideoMeme() {
  if (state.uploadedKind === "video" && state.uploadedUrl) {
    clearVideoPreview("Uploaded video preview is ready.");
    els.finalVideoPreview.src = state.uploadedUrl;
    els.videoPreviewCard.classList.add("ready");
    els.videoPreviewStatus.textContent = "This is your uploaded video preview.";
    showToast("Video preview ready");
    return;
  }

  if (state.uploadedKind !== "image") {
    els.videoPreviewStatus.textContent = "Upload a photo first, then make a video preview.";
    showToast("Upload a photo first");
    return;
  }

  if (!currentAudio()) pickSuitableAudio();
  state.audioEnabled = true;
  renderAudio();

  if (!supportsAudioVideoExport()) {
    els.videoPreviewStatus.textContent = "This browser cannot make a video preview with sound.";
    showToast("Video preview is not supported here");
    return;
  }

  els.videoPreviewStatus.textContent = "Making video preview...";
  showToast("Making preview");
  const exportPackage = await createExportPackage();
  if (!exportPackage.isVideo || !exportPackage.blob) {
    els.videoPreviewStatus.textContent = "Could not make the video preview. Try download instead.";
    return;
  }

  setVideoPreview(exportPackage.blob, "Preview ready. You can play it here before downloading.");
  els.finalVideoPreview.play().catch(() => {});
  showToast("Video preview ready");
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 600);
}

async function exportMeme() {
  const exportPackage = await createExportPackage();
  if (!exportPackage.blob) {
    showToast("Add an image or video first");
    return;
  }
  downloadBlob(exportPackage.blob, exportPackage.filename);
  showToast(exportPackage.isVideo ? "Video with sound downloaded" : "Meme downloaded");
}

async function copyShareText() {
  const shareText = `${els.topText.value}\n${els.bottomText.value}\n${state.hashtags.join(" ")}`;
  try {
    await navigator.clipboard.writeText(shareText);
  } catch {
    const area = document.createElement("textarea");
    area.value = shareText;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}

async function shareMeme() {
  const exportPackage = await createExportPackage();
  const file = exportPackage.blob
    ? new File([exportPackage.blob], exportPackage.filename, { type: exportPackage.fileType })
    : null;
  const text = `${els.bottomText.value} ${state.hashtags.join(" ")}`;
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
    await navigator.share({ title: "MemeFactory AI", text, files: [file] }).catch(() => {});
    showToast("Ready to share");
    return;
  }
  await copyShareText();
  showToast("Text copied");
}

function bindEvents() {
  document.querySelectorAll("[data-view-target]").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.viewTarget));
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      state.language = button.dataset.language;
      setLanguageButtons();
      generateCaption(true);
    });
  });

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      setModeButtons();
      generateCaption(state.mode === "teluguPunch");
    });
  });

  els.categoryChips.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (button) selectCategory(button.dataset.category);
  });

  els.formatOptions.addEventListener("click", (event) => {
    const button = event.target.closest("[data-format]");
    if (!button) return;
    state.format = button.dataset.format;
    setFormatButtons();
    clearVideoPreview("Format changed. Make a new preview.");
    showToast(`${button.textContent.trim()} selected`);
  });

  els.templateGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-template]");
    if (button) selectTemplate(button.dataset.template);
  });

  els.dailyTrending.addEventListener("click", (event) => {
    const button = event.target.closest("[data-template]");
    if (button) selectTemplate(button.dataset.template);
  });

  els.feedList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-template]");
    if (button) selectTemplate(button.dataset.template);
  });

  els.draftList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-draft]");
    if (button) openDraft(button.dataset.draft);
  });

  els.mediaInput.addEventListener("change", handleUpload);
  els.topText.addEventListener("input", syncOverlayFromInputs);
  els.bottomText.addEventListener("input", syncOverlayFromInputs);
  els.topOverlay.addEventListener("input", () => {
    els.topText.value = els.topOverlay.textContent.trim();
    clearVideoPreview();
  });
  els.bottomOverlay.addEventListener("input", () => {
    els.bottomText.value = els.bottomOverlay.textContent.trim();
    clearVideoPreview();
  });
  els.watermarkToggle.addEventListener("change", updateWatermark);
  els.audioToggle.addEventListener("change", () => {
    if (els.audioToggle.checked && !currentAudio()) pickSuitableAudio();
    state.audioEnabled = els.audioToggle.checked;
    state.audioAutoPicked = false;
    renderAudio();
    clearVideoPreview("Audio changed. Make a new preview.");
  });

  document.querySelector("#generateCaption").addEventListener("click", () => generateCaption(false));
  document.querySelector("#refreshTags").addEventListener("click", () => {
    generateHashtags();
    showToast("New hashtags ready");
  });
  document.querySelector("#shuffleTemplate").addEventListener("click", shuffleTemplate);
  document.querySelector("#previewAudio").addEventListener("click", playSelectedAudio);
  document.querySelector("#changeAudio").addEventListener("click", cycleAudio);
  document.querySelector("#makeVideoPreview").addEventListener("click", previewVideoMeme);
  document.querySelector("#saveDraft").addEventListener("click", saveDraft);
  document.querySelector("#exportMeme").addEventListener("click", exportMeme);
  document.querySelector("#shareMeme").addEventListener("click", shareMeme);
  document.querySelector("#remixFeed").addEventListener("click", () => {
    renderFeed();
    showToast("Feed refreshed");
  });
  document.querySelector("#clearDrafts").addEventListener("click", () => {
    setDrafts([]);
    renderDrafts();
    showToast("Saved memes cleared");
  });
}

function init() {
  renderCategoryChips();
  renderTemplates();
  renderFeed();
  renderDrafts();
  generateHashtags();
  bindEvents();
  setLanguageButtons();
  setModeButtons();
  setFormatButtons();
  updateWatermark();
  renderAudio();
}

init();
