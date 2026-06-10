// Gochi – a tiny virtual pet.
// State lives in one object and is saved to localStorage so your pet
// remembers you between visits.

const STORAGE_KEY = "gochi-state";

const DEFAULT_STATE = {
  hunger: 50, // 0 = starving, 100 = full
  happiness: 50, // 0 = sad, 100 = ecstatic
  lastSeen: Date.now(),
};

const pet = document.getElementById("pet");
const mood = document.getElementById("mood");
const hungerBar = document.getElementById("hunger-bar");
const happinessBar = document.getElementById("happiness-bar");

let state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return { ...DEFAULT_STATE };

    // Stats decay while the app is closed: 1 point per 10 minutes away.
    const minutesAway = (Date.now() - saved.lastSeen) / 60000;
    const decay = Math.floor(minutesAway / 10);
    return {
      hunger: clamp(saved.hunger - decay),
      happiness: clamp(saved.happiness - decay),
      lastSeen: Date.now(),
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  state.lastSeen = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function clamp(value) {
  return Math.max(0, Math.min(100, value));
}

function petEmoji() {
  const avg = (state.hunger + state.happiness) / 2;
  if (avg >= 80) return "🐥";
  if (avg >= 50) return "🐣";
  if (avg >= 25) return "🥚";
  return "😵";
}

function moodText() {
  if (state.hunger < 25) return "I'm so hungry...";
  if (state.happiness < 25) return "I'm bored. Play with me?";
  if (state.hunger >= 80 && state.happiness >= 80) return "Best day ever!";
  return "Doing okay. Thanks for checking in!";
}

function render() {
  pet.textContent = petEmoji();
  mood.textContent = moodText();
  hungerBar.style.width = `${state.hunger}%`;
  happinessBar.style.width = `${state.happiness}%`;
  saveState();
}

function bouncePet() {
  pet.classList.remove("bounce");
  // Force a reflow so the animation can replay on rapid taps
  void pet.offsetWidth;
  pet.classList.add("bounce");
}

document.getElementById("feed-btn").addEventListener("click", () => {
  state.hunger = clamp(state.hunger + 15);
  mood.textContent = "Yum!";
  bouncePet();
  setTimeout(render, 800);
});

document.getElementById("play-btn").addEventListener("click", () => {
  state.happiness = clamp(state.happiness + 15);
  state.hunger = clamp(state.hunger - 5);
  mood.textContent = "Wheee!";
  bouncePet();
  setTimeout(render, 800);
});

document.getElementById("sleep-btn").addEventListener("click", () => {
  state.hunger = clamp(state.hunger + 5);
  state.happiness = clamp(state.happiness + 5);
  mood.textContent = "Zzz...";
  setTimeout(render, 1200);
});

pet.addEventListener("click", () => {
  state.happiness = clamp(state.happiness + 2);
  mood.textContent = "Hehe, that tickles!";
  bouncePet();
  setTimeout(render, 800);
});

render();
