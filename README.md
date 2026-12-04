<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Samuel Ymzon - personal portfolio">
  <title>Samuel Ymzon | Portfolio</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="page-shell">
    <nav class="nav" aria-label="Main navigation">
      <a class="brand" href="#home" aria-label="Go to home">
        <span class="brand-mark">SY</span>
        <span class="brand-name">Samuel Ymzon</span>
      </a>
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="nav-links">
        <span></span>
        <span></span>
      </button>
      <div class="nav-links" id="nav-links">
        <a class="active" href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#interests">Interests</a>
        <a href="#travel">Travel</a>
        <a href="#quiz">Quiz</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>

    <main>
      <section class="hero" id="home">
        <div class="hero-copy">
          <p class="eyebrow"><span></span> Personal Portfolio</p>
          <h1>Hi, I'm <strong>Samuel<br>Ymzon.</strong></h1>
          <p class="hero-description">
            A curious person who enjoys games, music, and meaningful moments with the people around me.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#about">Explore my story <span aria-hidden="true">→</span></a>
            <a class="text-link" href="#interests">See what I enjoy</a>
          </div>
        </div>

        <div class="portrait-wrap" aria-label="Stylized portrait of Samuel Ymzon">
          <div class="portrait-grid"></div>
          <div class="portrait-ring ring-one"></div>
          <div class="portrait-ring ring-two"></div>
          <div class="portrait-card">
            <div class="portrait-art">
              <div class="head">
                <div class="hair"></div>
                <div class="side-hair side-hair-left"></div>
                <div class="side-hair side-hair-right"></div>
                <div class="ear ear-left"></div>
                <div class="ear ear-right"></div>
                <div class="brows"></div>
                <div class="glasses">
                  <span></span><span></span>
                </div>
                <div class="nose"></div>
                <div class="smile"></div>
              </div>
              <div class="neck"></div>
              <div class="shirt">
                <div class="shirt-line"></div>
              </div>
            </div>
            <div class="location-tag">
              <span class="status-dot"></span>
              <div>
                <small>Currently</small>
                <strong>Making memories</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="about" id="about">
        <div class="section-heading">
          <p class="eyebrow"><span></span> A little about me</p>
          <h2>Simple moments,<br><strong>well lived.</strong></h2>
        </div>
        <div class="about-content">
          <p class="lead">I believe the best parts of life happen when we stay curious and spend time with people we care about.</p>
          <p>I'm Samuel — a laid-back, curious person who enjoys creating, exploring, and sharing good moments. I love the freedom of building in Minecraft, the challenge of chess, and the feeling of learning a guitar song one chord at a time.</p>
          <p>Family and friends are at the heart of everything I enjoy. Away from the screen, you'll usually find me with my guitar or planning the next time to hang out.</p>
        </div>
      </section>

      <section class="interests" id="interests">
        <div class="minecraft-decor" aria-hidden="true">
          <span class="pickaxe"></span>
          <span class="block b1"></span>
          <span class="block b2"></span>
          <span class="block b3"></span>
        </div>
        <div class="chess-decor" aria-hidden="true">
          <span>♜</span>
          <span>♞</span>
          <span>♟</span>
        </div>
        <div class="section-heading light">
          <p class="eyebrow"><span></span> My interests</p>
          <h2>Things that keep me<br><strong>inspired.</strong></h2>
        </div>
        <div class="interest-grid">
          <article class="interest-card minecraft-card" tabindex="0">
            <div class="card-icon" aria-hidden="true">
              <span class="block block-one"></span>
              <span class="block block-two"></span>
              <span class="block block-three"></span>
            </div>
            <p>01</p>
            <h3>Minecraft</h3>
            <span>Creative worlds &amp; exploration</span>
            <p class="card-detail">Building, exploring, and turning ideas into block-sized adventures.</p>
          </article>
          <article class="interest-card chess-card" tabindex="0" role="button" aria-label="Play chess against Samuel">
            <div class="card-icon chess-icon" aria-hidden="true">
              <span>♞</span>
            </div>
            <p>02</p>
            <h3>Chess</h3>
            <span>Strategy &amp; thoughtful play</span>
            <p class="card-detail">Always thinking a few moves ahead—and enjoying the comeback.</p>
          </article>
          <article class="interest-card guitar-card" tabindex="0" role="button" aria-label="Play guitar sound">
            <div class="card-icon guitar-icon" aria-hidden="true">
              <span class="guitar-body"></span>
              <span class="guitar-neck"></span>
            </div>
            <p>03</p>
            <h3>Guitar</h3>
            <span>Music &amp; creative expression</span>
            <p class="card-detail guitar-hint">Tap or press Enter to play a few strings</p>
            <span class="guitar-secret-hint">Hint: Spell my name on the guitar🤫..</span>
          </article>
          <article class="interest-card people-card" tabindex="0">
            <div class="card-icon people-icon" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <p>04</p>
            <h3>Good Company</h3>
            <span>Family &amp; friends</span>
            <p class="card-detail">Good food, easy laughs, and time with the people who matter.</p>
          </article>
        </div>
      </section>

      <div class="easter-egg-message" id="easter-egg-message" role="status" aria-live="polite" aria-hidden="true">
        You found the secret combination!
      </div>

      <div class="chess-modal" id="chess-modal" aria-hidden="true">
        <div class="chess-dialog" role="dialog" aria-modal="true" aria-labelledby="chess-title">
          <div class="chess-header">
            <div>
              <p class="eyebrow"><span></span> <span id="chess-match-label">5-minute match · 1000 Elo</span></p>
              <h2 id="chess-title">Play Samuel</h2>
            </div>
            <button class="chess-close" type="button" aria-label="Close chess game">×</button>
          </div>
          <div class="chess-game-layout">
            <div class="chess-board-wrap">
              <div class="chess-board" id="chess-board" aria-label="Chess board"></div>
              <p class="chess-status" id="chess-status" aria-live="polite">Your turn — you are White</p>
            </div>
            <aside class="chess-sidebar">
              <div class="player-card">
                <span class="player-piece" id="chess-opponent-piece">♚</span>
                <div class="player-info"><small>Opponent</small><strong>Samuel · <span id="chess-opponent-color">Black</span> · <span id="chess-opponent-rating">1000 Elo</span></strong></div>
                <time class="chess-clock" id="opponent-clock" aria-label="Samuel's remaining time">5:00</time>
              </div>
              <div class="chess-settings">
                <label for="chess-time-control">Time control
                  <select id="chess-time-control">
                    <option value="1">1 minute</option>
                    <option value="5" selected>5 minutes</option>
                    <option value="10">10 minutes</option>
                  </select>
                </label>
                <label for="chess-player-color">Your pieces
                  <select id="chess-player-color">
                    <option value="white" selected>White</option>
                    <option value="black">Black</option>
                  </select>
                </label>
                <label for="chess-elo-level">Bot strength
                  <select id="chess-elo-level">
                    <option value="500">500 Elo</option>
                    <option value="1000" selected>1000 Elo</option>
                    <option value="1500">1500 Elo</option>
                    <option value="2800">2800 Elo</option>
                  </select>
                </label>
                <small>Changing a setting starts a new match.</small>
              </div>
              <button class="button button-primary chess-reset" type="button">New game</button>
              <div class="player-card">
                <span class="player-piece player-piece-white" id="chess-player-piece">♔</span>
                <div class="player-info"><small>You</small><strong id="chess-player-color-label">White</strong></div>
                <time class="chess-clock" id="player-clock" aria-label="Your remaining time">5:00</time>
              </div>
              <p class="chess-tip">Tip: Develop your pieces and protect your king.</p>
              <div class="chess-badge" id="chess-badge" hidden>
                <span aria-hidden="true">♛</span>
                <div><small>Achievement unlocked</small><strong>Samuel's Chess Champ</strong></div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <section class="travel" id="travel">
        <div class="travel-heading">
          <div class="section-heading">
            <p class="eyebrow"><span></span> Passport &amp; thrills</p>
            <h2>Four countries.<br><strong>Five unforgettable rides.</strong></h2>
          </div>
          <div class="travel-countries">
            <p>Places I've explored</p>
            <ul aria-label="Countries Samuel has visited">
              <li>🇺🇸 America</li>
              <li>🇯🇵 Japan</li>
              <li>🇹🇼 Taiwan</li>
              <li>🇵🇭 Philippines</li>
            </ul>
          </div>
        </div>
        <div class="ride-grid">
          <article class="ride-card">
            <div class="ride-photo">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Thunder_Dolphin_4.jpg/960px-Thunder_Dolphin_4.jpg" alt="The Thunder Dolphin train at Tokyo Dome City" loading="lazy">
              <div class="ride-loop" aria-hidden="true"><span class="loop-track"></span><span class="loop-train"><i></i><i></i><i></i></span><small>ON-RIDE LOOP</small></div>
              <span class="ride-number">01 / TOKYO</span>
            </div>
            <div class="ride-caption"><div><h3>Thunder Dolphin</h3><p>Tokyo Dome City · Japan</p></div><span aria-hidden="true">↗</span></div>
            <small class="photo-credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Thunder_Dolphin_4.jpg" target="_blank" rel="noreferrer">Jeremy Thompson</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a></small>
          </article>
          <article class="ride-card">
            <div class="ride-photo">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Medusa_%28Six_Flags_Discovery_Kingdom%29_2.jpg/960px-Medusa_%28Six_Flags_Discovery_Kingdom%29_2.jpg" alt="Medusa roller coaster at Six Flags Discovery Kingdom" loading="lazy">
              <div class="ride-loop" aria-hidden="true"><span class="loop-track"></span><span class="loop-train"><i></i><i></i><i></i></span><small>ON-RIDE LOOP</small></div>
              <span class="ride-number">02 / CALIFORNIA</span>
            </div>
            <div class="ride-caption"><div><h3>Medusa</h3><p>Six Flags Discovery Kingdom · America</p></div><span aria-hidden="true">↗</span></div>
            <small class="photo-credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Medusa_(Six_Flags_Discovery_Kingdom)_2.jpg" target="_blank" rel="noreferrer">Jeremy Thompson</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a></small>
          </article>
          <article class="ride-card">
            <div class="ride-photo">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Fujiyama_2008_%282765653784%29.jpg/960px-Fujiyama_2008_%282765653784%29.jpg" alt="Fujiyama roller coaster at Fuji-Q Highland" loading="lazy">
              <div class="ride-loop" aria-hidden="true"><span class="loop-track"></span><span class="loop-train"><i></i><i></i><i></i></span><small>ON-RIDE LOOP</small></div>
              <span class="ride-number">03 / FUJI-Q</span>
            </div>
            <div class="ride-caption"><div><h3>Fujiyama</h3><p>Fuji-Q Highland · Japan</p></div><span aria-hidden="true">↗</span></div>
            <small class="photo-credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Fujiyama_2008_(2765653784).jpg" target="_blank" rel="noreferrer">scion_cho</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a></small>
          </article>
          <article class="ride-card">
            <div class="ride-photo">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Harry_Potter_and_the_Forbidden_Journey_%2816388460902%29.jpg/960px-Harry_Potter_and_the_Forbidden_Journey_%2816388460902%29.jpg" alt="Harry Potter and the Forbidden Journey attraction at Universal Studios" loading="lazy">
              <div class="ride-loop" aria-hidden="true"><span class="loop-track"></span><span class="loop-train"><i></i><i></i><i></i></span><small>ON-RIDE LOOP</small></div>
              <span class="ride-number">04 / WIZARDING WORLD</span>
            </div>
            <div class="ride-caption"><div><h3>Harry Potter ride</h3><p>Universal Studios · Wizarding World</p></div><span aria-hidden="true">↗</span></div>
            <small class="photo-credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Harry_Potter_and_the_Forbidden_Journey_(16388460902).jpg" target="_blank" rel="noreferrer">Luis Brizzante</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noreferrer">CC BY-SA 2.0</a></small>
          </article>
          <article class="ride-card">
            <div class="ride-photo">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Six_Flags_Discovery_Kingdom_%2827297618681%29.jpg/960px-Six_Flags_Discovery_Kingdom_%2827297618681%29.jpg" alt="The Joker roller coaster at Six Flags Discovery Kingdom" loading="lazy">
              <div class="ride-loop" aria-hidden="true"><span class="loop-track"></span><span class="loop-train"><i></i><i></i><i></i></span><small>ON-RIDE LOOP</small></div>
              <span class="ride-number">05 / SIX FLAGS</span>
            </div>
            <div class="ride-caption"><div><h3>The Joker</h3><p>Six Flags Discovery Kingdom · America</p></div><span aria-hidden="true">↗</span></div>
            <small class="photo-credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Six_Flags_Discovery_Kingdom_(27297618681).jpg" target="_blank" rel="noreferrer">Jeremy Thompson</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a></small>
          </article>
        </div>
      </section>

      <section class="contact" id="contact">
        <div>
          <p class="eyebrow"><span></span> Let's connect</p>
          <h2>Make the next moment<br><strong>memorable.</strong></h2>
        </div>
        <a class="button button-dark" href="mailto:hello@samuelymzon.com">Say hello <span aria-hidden="true">→</span></a>
      </section>

      <section class="quiz" id="quiz">
        <div class="quiz-inner">
          <div class="section-heading light">
            <p class="eyebrow"><span></span> The final level</p>
            <h2>How well do you<br><strong>know Samuel?</strong></h2>
          </div>
          <p class="quiz-intro">Nine quick questions about the places, rides, and little surprises in this portfolio. No pressure—just for fun.</p>
          <form class="quiz-form" id="samuel-quiz">
            <fieldset class="quiz-question">
              <legend><span>01</span> Which list has all the countries Samuel has visited?</legend>
              <label><input type="radio" name="q1" value="countries"> America, Japan, Taiwan &amp; the Philippines</label>
              <label><input type="radio" name="q1" value="europe"> Japan, Korea, Taiwan &amp; China</label>
              <label><input type="radio" name="q1" value="americas"> America, Canada, Mexico &amp; France</label>
            </fieldset>
            <fieldset class="quiz-question">
              <legend><span>02</span> Where did Samuel ride Thunder Dolphin?</legend>
              <label><input type="radio" name="q2" value="tokyo"> Tokyo Dome City</label>
              <label><input type="radio" name="q2" value="taipei"> Taipei 101</label>
              <label><input type="radio" name="q2" value="manila"> Manila Ocean Park</label>
            </fieldset>
            <fieldset class="quiz-question">
              <legend><span>03</span> Which ride did Samuel try at Fuji-Q?</legend>
              <label><input type="radio" name="q3" value="medusa"> Medusa</label>
              <label><input type="radio" name="q3" value="fujiyama"> Fujiyama</label>
              <label><input type="radio" name="q3" value="joker"> The Joker</label>
            </fieldset>
            <fieldset class="quiz-question">
              <legend><span>04</span> Which ride did Samuel try at Universal Studios?</legend>
              <label><input type="radio" name="q4" value="harry-potter"> The Harry Potter ride</label>
              <label><input type="radio" name="q4" value="fujiyama"> Fujiyama</label>
              <label><input type="radio" name="q4" value="medusa"> Medusa</label>
            </fieldset>
            <fieldset class="quiz-question">
              <legend><span>05</span> Which pair did Samuel ride at Six Flags?</legend>
              <label><input type="radio" name="q5" value="medusa-joker"> Medusa and The Joker</label>
              <label><input type="radio" name="q5" value="fujiyama-thunder"> Fujiyama and Thunder Dolphin</label>
              <label><input type="radio" name="q5" value="harry-joker"> Harry Potter and The Joker</label>
            </fieldset>
            <fieldset class="quiz-question">
              <legend><span>06</span> What secret word can you strum on the guitar?</legend>
              <label><input type="radio" name="q6" value="samuel"> Samuel</label>
              <label><input type="radio" name="q6" value="guitar"> Guitar</label>
              <label><input type="radio" name="q6" value="coaster"> Coaster</label>
            </fieldset>
            <fieldset class="quiz-question">
              <legend><span>07</span> What do you earn for checkmating Samuel?</legend>
              <label><input type="radio" name="q7" value="chess-badge"> A chess champion badge</label>
              <label><input type="radio" name="q7" value="extra-turn"> An extra turn</label>
              <label><input type="radio" name="q7" value="map"> A travel map</label>
            </fieldset>
            <fieldset class="quiz-question">
              <legend><span>08</span> Which hobby lets Samuel build blocky worlds?</legend>
              <label><input type="radio" name="q8" value="chess"> Chess</label>
              <label><input type="radio" name="q8" value="minecraft"> Minecraft</label>
              <label><input type="radio" name="q8" value="guitar"> Guitar</label>
            </fieldset>
            <fieldset class="quiz-question">
              <legend><span>09</span> What does Samuel love doing?</legend>
              <label><input type="radio" name="q9" value="rollercoasters-travel"> Riding roller coasters and traveling</label>
              <label><input type="radio" name="q9" value="skiing"> Skiing and snowboarding</label>
              <label><input type="radio" name="q9" value="cooking"> Cooking and baking</label>
            </fieldset>
            <button class="button button-primary quiz-submit" type="submit">See my score <span aria-hidden="true">→</span></button>
          </form>
          <div class="quiz-result" id="quiz-result" aria-live="polite" hidden>
            <p class="quiz-score"></p>
            <div class="quiz-badge" id="quiz-badge" hidden></div>
            <button class="quiz-retry" type="button">Try again</button>
          </div>
          <p class="nice-try" id="nice-try" aria-live="polite" aria-hidden="true">Nice Try!</p>
        </div>
      </section>
    </main>

    <footer>
      <a class="brand footer-brand" href="#home">
        <span class="brand-mark">SY</span>
        <span class="brand-name">Samuel Ymzon</span>
      </a>
      <p>© <span id="year"></span> Samuel Ymzon</p>
      <a class="back-to-top" href="#home" aria-label="Back to top">↑</a>
    </footer>
  </div>
  <script src="script.js"></script>
</body>
</html>const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const sections = [...document.querySelectorAll("main section[id]")];
const links = [...document.querySelectorAll(".nav-links a")];

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });

sections.forEach((section) => observer.observe(section));

const interestsSection = document.querySelector("#interests");
const interestsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    interestsSection.classList.toggle("is-visible", entry.isIntersecting);
  });
}, { threshold: 0.2 });
interestsObserver.observe(interestsSection);

let audioContext;

function getAudioContext() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  if (!audioContext) audioContext = new AudioContext();
  return audioContext;
}

function playTone(frequency, start, duration, volume, type = "triangle") {
  const context = getAudioContext();
  if (!context) return;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

const guitarCard = document.querySelector(".guitar-card");

function animateGuitar() {
  guitarCard.classList.remove("playing");
  void guitarCard.offsetWidth;
  guitarCard.classList.add("playing");
  window.setTimeout(() => guitarCard.classList.remove("playing"), 900);
}

function playGuitarChord() {
  const context = getAudioContext();
  if (!context) {
    guitarCard.querySelector(".guitar-hint").textContent = "Audio isn't available in this browser.";
    return;
  }
  context.resume();
  const notes = [196, 246.94, 293.66, 392];
  notes.forEach((frequency, index) => {
    playTone(frequency, context.currentTime + index * 0.025, 1.1, 0.07);
  });
  animateGuitar();
}

function playVictorySong() {
  const context = getAudioContext();
  if (!context) return;
  context.resume();
  const melody = [
    [523.25, 0], [659.25, .16], [783.99, .32], [1046.5, .52],
    [783.99, .82], [1046.5, 1.02], [1318.51, 1.25]
  ];
  melody.forEach(([frequency, offset], index) => {
    playTone(frequency, context.currentTime + offset, index === melody.length - 1 ? .75 : .2, .08, "sine");
  });
}

guitarCard.addEventListener("click", playGuitarChord);
guitarCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    playGuitarChord();
  }
});

const secretMessage = document.querySelector("#easter-egg-message");
const secretWord = "SAMUEL";
let secretProgress = 0;
let secretTimeout;

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey || event.key.length !== 1) return;
  const key = event.key.toUpperCase();
  secretProgress = key === secretWord[secretProgress] ? secretProgress + 1 : (key === secretWord[0] ? 1 : 0);
  if (secretProgress !== secretWord.length) return;

  secretProgress = 0;
  secretMessage.textContent = "You found the secret combination!";
  secretMessage.removeAttribute("aria-hidden");
  secretMessage.classList.remove("show");
  void secretMessage.offsetWidth;
  secretMessage.classList.add("show");
  window.clearTimeout(secretTimeout);
  secretTimeout = window.setTimeout(() => {
    secretMessage.classList.remove("show");
    secretMessage.setAttribute("aria-hidden", "true");
  }, 3300);
  animateGuitar();
  playVictorySong();
});

const chessCard = document.querySelector(".chess-card");
const chessModal = document.querySelector("#chess-modal");
const chessBoardElement = document.querySelector("#chess-board");
const chessStatus = document.querySelector("#chess-status");
const chessBadge = document.querySelector("#chess-badge");
const chessClose = document.querySelector(".chess-close");
const chessTimeControl = document.querySelector("#chess-time-control");
const chessEloLevel = document.querySelector("#chess-elo-level");
const chessPlayerColorSelect = document.querySelector("#chess-player-color");
const chessMatchLabel = document.querySelector("#chess-match-label");
const chessOpponentRating = document.querySelector("#chess-opponent-rating");
const chessOpponentColorLabel = document.querySelector("#chess-opponent-color");
const chessPlayerColorLabel = document.querySelector("#chess-player-color-label");
const chessOpponentPiece = document.querySelector("#chess-opponent-piece");
const chessPlayerPiece = document.querySelector("#chess-player-piece");
const playerClockElement = document.querySelector("#player-clock");
const opponentClockElement = document.querySelector("#opponent-clock");
let chessBoard;
let selectedSquare = null;
let selectedMoves = [];
let enPassantSquare = null;
let gameOver = false;
let opponentThinking = false;
let whiteTimeRemaining = 300000;
let blackTimeRemaining = 300000;
let activeClockColor = null;
let currentChessTurn = "white";
let playerColor = "white";
let opponentColor = "black";
let lastClockUpdate = null;
let chessTurnId = 0;

function initialChessBoard() {
  const backRank = ["R", "N", "B", "Q", "K", "B", "N", "R"];
  return [
    backRank.map((type) => ({ type, color: "black", moved: false })),
    Array.from({ length: 8 }, () => ({ type: "P", color: "black", moved: false })),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    Array.from({ length: 8 }, () => ({ type: "P", color: "white", moved: false })),
    backRank.map((type) => ({ type, color: "white", moved: false }))
  ];
}

function cloneBoard(board) {
  return board.map((row) => row.map((piece) => piece ? { ...piece } : null));
}

function insideBoard(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

function pieceAt(board, row, col) {
  return insideBoard(row, col) ? board[row][col] : null;
}

function attackedSquaresFrom(board, row, col, piece) {
  const squares = [];
  const add = (targetRow, targetCol) => {
    if (insideBoard(targetRow, targetCol)) squares.push([targetRow, targetCol]);
  };
  const directions = {
    B: [[-1, -1], [-1, 1], [1, -1], [1, 1]],
    R: [[-1, 0], [1, 0], [0, -1], [0, 1]],
    Q: [[-1, -1], [-1, 1], [1, -1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]
  };

  if (piece.type === "P") {
    const direction = piece.color === "white" ? -1 : 1;
    add(row + direction, col - 1);
    add(row + direction, col + 1);
  } else if (piece.type === "N") {
    [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]
      .forEach(([dr, dc]) => add(row + dr, col + dc));
  } else if (piece.type === "K") {
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if (dr || dc) add(row + dr, col + dc);
      }
    }
  } else if (directions[piece.type]) {
    directions[piece.type].forEach(([dr, dc]) => {
      let nextRow = row + dr;
      let nextCol = col + dc;
      while (insideBoard(nextRow, nextCol)) {
        squares.push([nextRow, nextCol]);
        if (pieceAt(board, nextRow, nextCol)) break;
        nextRow += dr;
        nextCol += dc;
      }
    });
  }
  return squares;
}

function isSquareAttacked(board, row, col, byColor) {
  for (let sourceRow = 0; sourceRow < 8; sourceRow += 1) {
    for (let sourceCol = 0; sourceCol < 8; sourceCol += 1) {
      const piece = board[sourceRow][sourceCol];
      if (piece && piece.color === byColor
        && attackedSquaresFrom(board, sourceRow, sourceCol, piece)
          .some(([targetRow, targetCol]) => targetRow === row && targetCol === col)) return true;
    }
  }
  return false;
}

function kingInCheck(board, color) {
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (piece && piece.color === color && piece.type === "K") {
        return isSquareAttacked(board, row, col, color === "white" ? "black" : "white");
      }
    }
  }
  return true;
}

function pseudoMoves(board, row, col, enPassant) {
  const piece = board[row][col];
  const moves = [];
  const add = (targetRow, targetCol, extras = {}) => {
    if (!insideBoard(targetRow, targetCol)) return;
    const target = board[targetRow][targetCol];
    if (target && (target.color === piece.color || target.type === "K")) return;
    moves.push({ from: [row, col], to: [targetRow, targetCol], ...extras });
  };

  if (piece.type === "P") {
    const direction = piece.color === "white" ? -1 : 1;
    const startRow = piece.color === "white" ? 6 : 1;
    if (!pieceAt(board, row + direction, col)) {
      add(row + direction, col, { promotion: row + direction === 0 || row + direction === 7 });
      if (row === startRow && !pieceAt(board, row + direction * 2, col)) {
        add(row + direction * 2, col, { doublePawn: true });
      }
    }
    [-1, 1].forEach((offset) => {
      const target = pieceAt(board, row + direction, col + offset);
      if (target && target.color !== piece.color && target.type !== "K") {
        add(row + direction, col + offset, { promotion: row + direction === 0 || row + direction === 7 });
      } else if (enPassant && enPassant[0] === row + direction && enPassant[1] === col + offset) {
        moves.push({ from: [row, col], to: [row + direction, col + offset], enPassant: true });
      }
    });
  } else if (piece.type === "N") {
    [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]
      .forEach(([dr, dc]) => add(row + dr, col + dc));
  } else if (piece.type === "K") {
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if (dr || dc) add(row + dr, col + dc);
      }
    }
    const homeRow = piece.color === "white" ? 7 : 0;
    const enemy = piece.color === "white" ? "black" : "white";
    if (row === homeRow && col === 4 && !piece.moved && !kingInCheck(board, piece.color)) {
      const kingRook = pieceAt(board, homeRow, 7);
      if (kingRook && kingRook.type === "R" && kingRook.color === piece.color && !kingRook.moved
        && !pieceAt(board, homeRow, 5) && !pieceAt(board, homeRow, 6)
        && !isSquareAttacked(board, homeRow, 5, enemy) && !isSquareAttacked(board, homeRow, 6, enemy)) {
        moves.push({ from: [row, col], to: [homeRow, 6], castle: true });
      }
      const queenRook = pieceAt(board, homeRow, 0);
      if (queenRook && queenRook.type === "R" && queenRook.color === piece.color && !queenRook.moved
        && !pieceAt(board, homeRow, 1) && !pieceAt(board, homeRow, 2) && !pieceAt(board, homeRow, 3)
        && !isSquareAttacked(board, homeRow, 3, enemy) && !isSquareAttacked(board, homeRow, 2, enemy)) {
        moves.push({ from: [row, col], to: [homeRow, 2], castle: true });
      }
    }
  } else {
    const directions = {
      B: [[-1, -1], [-1, 1], [1, -1], [1, 1]],
      R: [[-1, 0], [1, 0], [0, -1], [0, 1]],
      Q: [[-1, -1], [-1, 1], [1, -1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]
    };
    directions[piece.type].forEach(([dr, dc]) => {
      let nextRow = row + dr;
      let nextCol = col + dc;
      while (insideBoard(nextRow, nextCol)) {
        const target = board[nextRow][nextCol];
        if (!target) moves.push({ from: [row, col], to: [nextRow, nextCol] });
        else {
          if (target.color !== piece.color && target.type !== "K") {
            moves.push({ from: [row, col], to: [nextRow, nextCol] });
          }
          break;
        }
        nextRow += dr;
        nextCol += dc;
      }
    });
  }
  return moves;
}

function applyChessMove(board, move) {
  const next = cloneBoard(board);
  const [fromRow, fromCol] = move.from;
  const [toRow, toCol] = move.to;
  const piece = next[fromRow][fromCol];
  next[fromRow][fromCol] = null;
  if (move.enPassant) {
    const direction = piece.color === "white" ? -1 : 1;
    next[toRow - direction][toCol] = null;
  }
  if (move.castle) {
    const rookStart = toCol === 6 ? 7 : 0;
    const rookEnd = toCol === 6 ? 5 : 3;
    next[toRow][rookEnd] = { ...next[toRow][rookStart], moved: true };
    next[toRow][rookStart] = null;
  }
  piece.moved = true;
  if (move.promotion) piece.type = "Q";
  next[toRow][toCol] = piece;
  return next;
}

function legalMoves(board, color, enPassant) {
  const legal = [];
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (!piece || piece.color !== color) continue;
      pseudoMoves(board, row, col, enPassant).forEach((move) => {
        if (!kingInCheck(applyChessMove(board, move), color)) legal.push(move);
      });
    }
  }
  return legal;
}

const chessPieceValues = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };

function evaluateChessPosition(board) {
  let score = 0;
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (!piece) continue;

      const side = piece.color === "black" ? 1 : -1;
      const center = 3.5 - (Math.abs(3.5 - row) + Math.abs(3.5 - col)) / 2;
      let positional = 0;
      if (piece.type === "P") {
        positional = (piece.color === "black" ? row - 1 : 6 - row) * 7 + center * 3;
      } else if (piece.type === "N") {
        positional = center * 12;
      } else if (piece.type === "B") {
        positional = center * 5;
      } else if (piece.type === "R") {
        positional = center * 2;
      }

      score += side * (chessPieceValues[piece.type] + positional);
    }
  }
  return score;
}

function orderChessMoves(board, moves) {
  return moves.slice().sort((first, second) => {
    const moveScore = (move) => {
      const [row, col] = move.to;
      const target = board[row][col];
      const attacker = board[move.from[0]][move.from[1]];
      const capturedValue = move.enPassant ? chessPieceValues.P : target ? chessPieceValues[target.type] : 0;
      const promotionValue = move.promotion ? chessPieceValues.Q - chessPieceValues.P : 0;
      const center = 3.5 - (Math.abs(3.5 - row) + Math.abs(3.5 - col)) / 2;
      return capturedValue * 10 - chessPieceValues[attacker.type] + promotionValue * 10
        + (move.castle ? 30 : 0) + center;
    };
    return moveScore(second) - moveScore(first);
  });
}

function nextEnPassantSquare(board, move) {
  const piece = board[move.from[0]][move.from[1]];
  return piece.type === "P" && Math.abs(move.to[0] - move.from[0]) === 2
    ? [(move.to[0] + move.from[0]) / 2, move.from[1]]
    : null;
}

function searchChessPosition(board, sideToMove, enPassant, depth, alpha, beta, ply, searchState) {
  if (searchState.stopped) return evaluateChessPosition(board);
  searchState.nodes += 1;
  if (searchState.nodes % 64 === 0 && Date.now() >= searchState.deadline) {
    searchState.stopped = true;
    return evaluateChessPosition(board);
  }

  const moves = legalMoves(board, sideToMove, enPassant);
  if (!moves.length) {
    if (!kingInCheck(board, sideToMove)) return 0;
    return sideToMove === "black" ? -100000 + ply : 100000 - ply;
  }
  if (depth === 0) return evaluateChessPosition(board);

  const orderedMoves = orderChessMoves(board, moves);
  if (sideToMove === "black") {
    let bestScore = -Infinity;
    for (const move of orderedMoves) {
      const score = searchChessPosition(
        applyChessMove(board, move),
        "white",
        nextEnPassantSquare(board, move),
        depth - 1,
        alpha,
        beta,
        ply + 1,
        searchState
      );
      if (searchState.stopped) break;
      bestScore = Math.max(bestScore, score);
      alpha = Math.max(alpha, bestScore);
      if (alpha >= beta) break;
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (const move of orderedMoves) {
    const score = searchChessPosition(
      applyChessMove(board, move),
      "black",
      nextEnPassantSquare(board, move),
      depth - 1,
      alpha,
      beta,
      ply + 1,
      searchState
    );
    if (searchState.stopped) break;
    bestScore = Math.min(bestScore, score);
    beta = Math.min(beta, bestScore);
    if (alpha >= beta) break;
  }
  return bestScore;
}

function chooseSamuelMove(moves) {
  const searchSettings = {
    500: { depth: 0, thinkTime: 100 },
    1000: { depth: 2, thinkTime: 350 },
    1500: { depth: 3, thinkTime: 600 },
    2800: { depth: 4, thinkTime: 900 }
  }[chessEloLevel.value] || { depth: 2, thinkTime: 350 };
  const searchState = {
    nodes: 0,
    deadline: Date.now() + searchSettings.thinkTime,
    stopped: false
  };
  const orderedMoves = orderChessMoves(chessBoard, moves);
  let bestMove = orderedMoves[0];

  for (let depth = 0; depth <= searchSettings.depth; depth += 1) {
    let iterationBestMove = bestMove;
    let iterationBestScore = opponentColor === "black" ? -Infinity : Infinity;
    let alpha = -Infinity;
    let beta = Infinity;

    for (const move of orderedMoves) {
      if (Date.now() >= searchState.deadline) {
        searchState.stopped = true;
        break;
      }
      const score = searchChessPosition(
        applyChessMove(chessBoard, move),
        playerColor,
        nextEnPassantSquare(chessBoard, move),
        depth,
        alpha,
        beta,
        1,
        searchState
      );
      if (searchState.stopped) break;
      const betterScore = opponentColor === "black"
        ? score > iterationBestScore
        : score < iterationBestScore;
      if (betterScore) {
        iterationBestScore = score;
        iterationBestMove = move;
      }
      if (opponentColor === "black") {
        alpha = Math.max(alpha, iterationBestScore);
      } else {
        beta = Math.min(beta, iterationBestScore);
      }
    }

    if (searchState.stopped) break;
    bestMove = iterationBestMove;
  }
  return bestMove;
}

function chessSymbol(piece) {
  const symbols = {
    white: { K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙" },
    black: { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" }
  };
  return symbols[piece.color][piece.type];
}

function renderChessBoard() {
  chessBoardElement.replaceChildren();
  const destinations = selectedMoves.map((move) => `${move.to[0]},${move.to[1]}`);
  const rows = Array.from({ length: 8 }, (_, index) => playerColor === "white" ? index : 7 - index);
  const columns = Array.from({ length: 8 }, (_, index) => playerColor === "white" ? index : 7 - index);
  for (const row of rows) {
    for (const col of columns) {
      const square = document.createElement("button");
      const piece = chessBoard[row][col];
      const key = `${row},${col}`;
      square.type = "button";
      square.className = `chess-square ${(row + col) % 2 ? "dark" : "light"}`;
      if (selectedSquare && selectedSquare[0] === row && selectedSquare[1] === col) {
        square.classList.add("selected");
      }
      if (destinations.includes(key)) square.classList.add("valid");
      square.textContent = piece ? chessSymbol(piece) : "";
      square.setAttribute("aria-label", `${String.fromCharCode(97 + col)}${8 - row}${piece ? ` ${piece.color} ${piece.type}` : ""}`);
      square.addEventListener("click", () => handleChessSquare(row, col));
      chessBoardElement.append(square);
    }
  }
}

function setChessStatus(message) {
  chessStatus.textContent = message;
}

function endChessGame(winner, message) {
  gameOver = true;
  opponentThinking = false;
  activeClockColor = null;
  lastClockUpdate = null;
  setChessStatus(message);
  if (winner === playerColor) chessBadge.hidden = false;
}

function formatChessClock(milliseconds) {
  const seconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

function updateChessClocks() {
  const now = Date.now();
  if (activeClockColor && lastClockUpdate !== null && !gameOver) {
    const elapsed = now - lastClockUpdate;
    if (activeClockColor === "white") {
      whiteTimeRemaining = Math.max(0, whiteTimeRemaining - elapsed);
    } else {
      blackTimeRemaining = Math.max(0, blackTimeRemaining - elapsed);
    }
    lastClockUpdate = now;

    if (whiteTimeRemaining === 0) {
      const winner = "black";
      endChessGame(winner, winner === playerColor ? "Time out — you win!" : "Time out — Samuel wins.");
    } else if (blackTimeRemaining === 0) {
      const winner = "white";
      endChessGame(winner, winner === playerColor ? "Time out — you win!" : "Time out — Samuel wins.");
    }
  }
  playerClockElement.textContent = formatChessClock(playerColor === "white" ? whiteTimeRemaining : blackTimeRemaining);
  opponentClockElement.textContent = formatChessClock(opponentColor === "white" ? whiteTimeRemaining : blackTimeRemaining);
}

function startChessClock(color) {
  currentChessTurn = color;
  if (chessModal.classList.contains("open") && !gameOver) {
    activeClockColor = color;
    lastClockUpdate = Date.now();
  } else {
    activeClockColor = null;
    lastClockUpdate = null;
  }
}

function updateChessMatchLabels() {
  const minutes = Number(chessTimeControl.value);
  const rating = Number(chessEloLevel.value);
  const capitalize = (color) => color[0].toUpperCase() + color.slice(1);
  chessMatchLabel.textContent = `${minutes}-minute match · ${rating} Elo`;
  chessOpponentRating.textContent = `${rating} Elo`;
  chessOpponentColorLabel.textContent = capitalize(opponentColor);
  chessPlayerColorLabel.textContent = capitalize(playerColor);
  chessOpponentPiece.textContent = chessSymbol({ type: "K", color: opponentColor });
  chessPlayerPiece.textContent = chessSymbol({ type: "K", color: playerColor });
  chessPlayerPiece.classList.toggle("player-piece-white", playerColor === "white");
  chessOpponentPiece.classList.toggle("player-piece-white", opponentColor === "white");
  playerClockElement.setAttribute("aria-label", `Your ${playerColor} clock`);
  opponentClockElement.setAttribute("aria-label", `Samuel's ${opponentColor} clock`);
}

function assessPosition(sideToMove) {
  const moves = legalMoves(chessBoard, sideToMove, enPassantSquare);
  if (moves.length) {
    return { moves, checked: kingInCheck(chessBoard, sideToMove) };
  }
  if (kingInCheck(chessBoard, sideToMove)) {
    const winner = sideToMove === "white" ? "black" : "white";
    const playerWon = winner === playerColor;
    endChessGame(winner, playerWon ? "Checkmate! You beat Samuel!" : "Checkmate — Samuel wins this one.");
  } else {
    endChessGame(null, "Stalemate — it's a draw. Start a new game and go again!");
  }
  return { moves: [], checked: false };
}

function makeChessMove(move) {
  const movedPiece = chessBoard[move.from[0]][move.from[1]];
  const nextEnPassant = movedPiece.type === "P" && Math.abs(move.to[0] - move.from[0]) === 2
    ? [(move.to[0] + move.from[0]) / 2, move.from[1]]
    : null;
  chessBoard = applyChessMove(chessBoard, move);
  enPassantSquare = nextEnPassant;
  selectedSquare = null;
  selectedMoves = [];
  renderChessBoard();
}

function playerTurnMessage(checked) {
  const color = playerColor[0].toUpperCase() + playerColor.slice(1);
  return checked ? `Check! Your turn — you are ${color}` : `Your turn — you are ${color}`;
}

function playSamuelTurn() {
  const botPosition = assessPosition(opponentColor);
  if (gameOver) return;
  opponentThinking = true;
  startChessClock(opponentColor);
  setChessStatus("Samuel is thinking…");
  renderChessBoard();
  const turnId = chessTurnId;
  window.setTimeout(() => {
    if (turnId !== chessTurnId || gameOver) return;
    const reply = chooseSamuelMove(botPosition.moves);
    updateChessClocks();
    if (gameOver) return;
    makeChessMove(reply);
    opponentThinking = false;
    const playerPosition = assessPosition(playerColor);
    if (!gameOver) {
      setChessStatus(playerTurnMessage(playerPosition.checked));
      startChessClock(playerColor);
    }
    renderChessBoard();
  }, 350);
}

function handleChessSquare(row, col) {
  if (gameOver || opponentThinking) return;
  const piece = chessBoard[row][col];
  if (selectedSquare) {
    const move = selectedMoves.find((candidate) => candidate.to[0] === row && candidate.to[1] === col);
    if (move) {
      updateChessClocks();
      if (gameOver) return;
      makeChessMove(move);
      playSamuelTurn();
      return;
    }
  }
  if (piece && piece.color === playerColor) {
    selectedSquare = [row, col];
    selectedMoves = legalMoves(chessBoard, playerColor, enPassantSquare)
      .filter((move) => move.from[0] === row && move.from[1] === col);
  } else {
    selectedSquare = null;
    selectedMoves = [];
  }
  renderChessBoard();
}

function resetChessGame() {
  chessTurnId += 1;
  chessBoard = initialChessBoard();
  selectedSquare = null;
  selectedMoves = [];
  enPassantSquare = null;
  gameOver = false;
  opponentThinking = false;
  activeClockColor = null;
  lastClockUpdate = null;
  playerColor = chessPlayerColorSelect.value;
  opponentColor = playerColor === "white" ? "black" : "white";
  currentChessTurn = "white";
  const initialTime = Number(chessTimeControl.value) * 60000;
  whiteTimeRemaining = initialTime;
  blackTimeRemaining = initialTime;
  chessBadge.hidden = true;
  updateChessMatchLabels();
  updateChessClocks();
  renderChessBoard();
  if (playerColor === "white") {
    setChessStatus("Your turn — you are White");
    startChessClock("white");
  } else {
    setChessStatus("Samuel is thinking…");
    playSamuelTurn();
  }
}

function openChessGame() {
  chessModal.classList.add("open");
  chessModal.setAttribute("aria-hidden", "false");
  if (!gameOver && activeClockColor === null) startChessClock(currentChessTurn);
  chessClose.focus();
}

function closeChessGame() {
  updateChessClocks();
  activeClockColor = null;
  lastClockUpdate = null;
  chessModal.classList.remove("open");
  chessModal.setAttribute("aria-hidden", "true");
  chessCard.focus();
}

chessCard.addEventListener("click", openChessGame);
chessCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openChessGame();
  }
});
chessClose.addEventListener("click", closeChessGame);
document.querySelector(".chess-reset").addEventListener("click", resetChessGame);
chessTimeControl.addEventListener("change", resetChessGame);
chessPlayerColorSelect.addEventListener("change", resetChessGame);
chessEloLevel.addEventListener("change", resetChessGame);
window.setInterval(updateChessClocks, 250);
chessModal.addEventListener("click", (event) => {
  if (event.target === chessModal) closeChessGame();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && chessModal.classList.contains("open")) closeChessGame();
});
resetChessGame();

const quizForm = document.querySelector("#samuel-quiz");
const quizSection = document.querySelector("#quiz");
const quizResult = document.querySelector("#quiz-result");
const quizScore = document.querySelector(".quiz-score");
const quizBadge = document.querySelector("#quiz-badge");
const quizRetry = document.querySelector(".quiz-retry");
const niceTryMessage = document.querySelector("#nice-try");
const correctAnswers = {
  q1: "countries",
  q2: "tokyo",
  q3: "fujiyama",:root {
  --navy: #0b1d3a;
  --navy-light: #173358;
  --ink: #111827;
  --cream: #f4f6f8;
  --white: #ffffff;
  --blue: #4e79b6;
  --muted: #697386;
  --line: #dfe4ea;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  color: var(--ink);
  background: #e9edf2;
  font-family: Inter, "Segoe UI", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}
a { color: inherit; text-decoration: none; }

.page-shell {
  max-width: 1440px;
  margin: 0 auto;
  background: var(--white);
  overflow: hidden;
}

.nav {
  height: 92px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 7%;
  border-bottom: 1px solid #edf0f3;
  background: rgba(255,255,255,.96);
  position: relative;
  z-index: 20;
}
.brand { display: flex; align-items: center; gap: 12px; }
.brand-mark {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--navy);
  color: white;
  font-family: Georgia, serif;
  font-size: 13px;
  letter-spacing: 1px;
}
.brand-name { font-size: 15px; font-weight: 750; letter-spacing: -.2px; }
.nav-links { display: flex; align-items: center; gap: 38px; }
.nav-links a {
  position: relative;
  color: #667084;
  font-size: 13px;
  font-weight: 700;
  transition: color .25s ease;
}
.nav-links a:hover, .nav-links a.active { color: var(--navy); }
.nav-links a.active::after {
  content: "";
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--navy);
  left: 50%;
  bottom: -12px;
  transform: translateX(-50%);
}
.menu-button { display: none; }

.hero {
  min-height: 620px;
  display: grid;
  grid-template-columns: 48% 52%;
  background: var(--white);
  position: relative;
}
.hero-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 70px 10% 70px 14.5%;
  position: relative;
  z-index: 3;
}
.eyebrow {
  margin: 0 0 24px;
  display: flex;
  align-items: center;
  gap: 11px;
  color: #7a8495;
  text-transform: uppercase;
  letter-spacing: 2.2px;
  font-size: 10px;
  font-weight: 800;
}
.eyebrow span { width: 30px; height: 1px; background: var(--blue); }
h1, h2, h3, p { margin-top: 0; }
h1 {
  margin-bottom: 28px;
  font-family: Georgia, "Times New Roman", serif;
  color: #182033;
  font-size: clamp(60px, 6vw, 86px);
  line-height: .95;
  letter-spacing: -5px;
  font-weight: 400;
}
h1 strong, h2 strong {
  color: var(--navy);
  font-weight: 700;
}
.hero-description {
  max-width: 430px;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.85;
  margin-bottom: 36px;
}
.hero-actions { display: flex; align-items: center; gap: 30px; }
.button {
  height: 54px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 26px;
  padding: 0 24px;
  font-size: 12px;
  font-weight: 800;
  transition: transform .2s ease, background .2s ease;
}
.button:hover { transform: translateY(-2px); }
.button-primary { background: var(--navy); color: white; }
.text-link {
  font-size: 12px;
  font-weight: 800;
  border-bottom: 1px solid #b9c0ca;
  padding-bottom: 5px;
}

.portrait-wrap {
  min-width: 0;
  position: relative;
  display: grid;
  place-items: center;
  background: #eef2f6;
  overflow: hidden;
}
.portrait-grid {
  position: absolute;
  inset: 0;
  opacity: .45;
  background-image:
    linear-gradient(rgba(11,29,58,.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(11,29,58,.06) 1px, transparent 1px);
  background-size: 52px 52px;
}
.portrait-ring {
  position: absolute;
  border: 1px solid rgba(11,29,58,.10);
  border-radius: 50%;
}
.ring-one { width: 520px; height: 520px; }
.ring-two { width: 390px; height: 390px; }
.portrait-card {
  position: relative;
  width: 410px;
  height: 500px;
  margin-top: 18px;
  background: linear-gradient(150deg, #b9c8da 0%, #dbe3ed 100%);
  border-radius: 220px 220px 18px 18px;
  overflow: hidden;
  box-shadow: 0 25px 70px rgba(38,57,82,.12);
  z-index: 2;
}
.portrait-art { position: absolute; inset: 0; }
.head {
  position: absolute;
  width: 190px;
  height: 235px;
  left: 110px;
  top: 88px;
  background: #d6a778;
  border-radius: 48% 48% 46% 46%;
  z-index: 3;
  box-shadow: inset -18px 0 30px rgba(116,76,51,.10);
}
.hair {
  position: absolute;
  width: 205px;
  height: 92px;
  left: -8px;
  top: -30px;
  background: #17191d;
  border-radius: 48% 58% 38% 36%;
  transform: rotate(-5deg);
  clip-path: polygon(4% 70%, 0 34%, 9% 16%, 19% 28%, 24% 5%, 35% 18%, 40% 0, 51% 15%, 60% 2%, 69% 20%, 79% 5%, 88% 24%, 100% 15%, 96% 55%, 87% 72%, 74% 62%, 62% 75%, 49% 65%, 36% 80%, 23% 68%, 12% 82%);
  box-shadow:
    18px -8px 0 -10px #17191d,
    -10px 5px 0 -7px #17191d;
}
.side-hair {
  position: absolute;
  width: 28px;
  height: 96px;
  top: 4px;
  background: #17191d;
  z-index: 4;
  border-radius: 48% 48% 65% 65%;
}
.side-hair-left { left: -15px; transform: rotate(7deg); }
.side-hair-right { right: -15px; transform: rotate(-7deg); }
.ear {
  position: absolute;
  width: 28px;
  height: 52px;
  top: 110px;
  background: #ca9870;
  border-radius: 50%;
  z-index: -1;
}
.ear-left { left: -18px; }
.ear-right { right: -18px; }
.glasses {
  position: absolute;
  display: flex;
  gap: 10px;
  top: 103px;
  left: 37px;
}
.glasses span {
  width: 52px;
  height: 36px;
  border: 4px solid #202833;
  border-radius: 12px 12px 18px 18px;
  background: rgba(255,255,255,.10);
  position: relative;
}
.glasses span:first-child::after {
  content: "";
  position: absolute;
  width: 12px;
  height: 4px;
  background: #202833;
  right: -14px;
  top: 10px;
}
.brows {
  position: absolute;
  width: 112px;
  height: 12px;
  left: 39px;
  top: 90px;
  border-top: 5px solid #34302c;
  border-radius: 50%;
  clip-path: polygon(0 0, 43% 0, 43% 100%, 0 100%, 57% 100%, 57% 0, 100% 0, 100% 100%, 57% 100%, 43% 100%);
}
.nose {
  position: absolute;
  width: 20px;
  height: 32px;
  left: 85px;
  top: 145px;
  border-left: 3px solid rgba(120,78,51,.32);
  border-bottom: 3px solid rgba(120,78,51,.28);
  border-radius: 0 0 0 8px;
}
.smile {
  position: absolute;
  width: 52px;
  height: 20px;
  left: 69px;
  top: 189px;
  border-bottom: 3px solid #845c4c;
  border-radius: 50%;
}
.neck {
  position: absolute;
  width: 72px;
  height: 80px;
  left: 169px;
  top: 290px;
  background: #c99569;
  z-index: 2;
}
.shirt {
  position: absolute;
  width: 290px;
  height: 190px;
  left: 60px;
  top: 350px;
  background: #111827;
  border-radius: 48% 48% 0 0;
  z-index: 1;
}
.shirt-line {
  position: absolute;
  width: 90px;
  height: 70px;
  left: 100px;
  top: 0;
  background: #dce4ed;
  clip-path: polygon(0 0, 50% 32%, 100% 0, 72% 100%, 28% 100%);
}
.location-tag {
  position: absolute;
  z-index: 5;
  left: 24px;
  bottom: 20px;
  height: 64px;
  min-width: 190px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: white;
  box-shadow: 0 12px 35px rgba(20,35,58,.15);
}
.status-dot { width: 8px; height: 8px; border-radius: 50%; background: #78a17c; box-shadow: 0 0 0 4px #edf4ee; }
.location-tag div { display: flex; flex-direction: column; }
.location-tag small { color: #929aaa; font-size: 9px; text-transform: uppercase; letter-spacing: 1.3px; margin-bottom: 4px; }
.location-tag strong { font-size: 12px; }

.about {
  min-height: 360px;
  display: grid;
  grid-template-columns: 46% 54%;
  align-items: center;
  padding: 72px 10%;
}
.section-heading h2, .contact h2 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(42px, 4vw, 58px);
  line-height: 1.05;
  letter-spacing: -2.5px;
  font-weight: 400;
  color: #1a2435;
}
.about-content {
  border-left: 1px solid var(--line);
  padding-left: 12%;
  max-width: 560px;
  color: #747d8d;
  line-height: 1.8;
  font-size: 14px;
}
.about-content .lead {
  color: #263247;
  font-family: Georgia, serif;
  font-size: 20px;
  line-height: 1.55;
  margin-bottom: 16px;
}

.interests {
  background: var(--navy);
  color: white;
  padding: 78px 7% 82px;
  position: relative;
  overflow: hidden;
}
.interests::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(135deg, transparent 0 82%, rgba(159,176,196,.035) 82% 84%, transparent 84%);
  pointer-events: none;
}
.minecraft-decor,
.chess-decor {
  position: absolute;
  z-index: 1;
  opacity: 0;
  pointer-events: none;
  transition: opacity .6s ease, transform .6s ease;
}
.interests.is-visible .minecraft-decor,
.interests.is-visible .chess-decor { opacity: .38; }
.minecraft-decor { right: 30px; top: 20px; width: 130px; height: 130px; transform: translateY(-10px) rotate(8deg); }
.interests.is-visible .minecraft-decor { transform: translateY(0) rotate(8deg); }
.minecraft-decor .block {
  position: absolute;
  width: 38px;
  height: 38px;
  border: 1px solid #d6e2ef;
  background: rgba(191,207,223,.14);
}
.minecraft-decor .b1 { right: 8px; top: 10px; }
.minecraft-decor .b2 { right: 47px; top: 49px; }
.minecraft-decor .b3 { right: 86px; top: 88px; }
.pickaxe {
  position: absolute;
  width: 76px;
  height: 5px;
  background: #b7c7d8;
  right: 55px;
  top: 45px;
  transform: rotate(42deg);
}
.pickaxe::before {
  content: "";
  position: absolute;
  width: 48px;
  height: 18px;
  left: -20px;
  top: -12px;
  border-top: 5px solid #b7c7d8;
  border-radius: 50%;
}
.chess-decor { left: 18px; bottom: 18px; display: flex; gap: 18px; align-items: flex-end; transform: translateX(-10px); }
.interests.is-visible .chess-decor { transform: translateX(0); }
.chess-decor span { color: #e3ebf3; font-family: Georgia, serif; font-size: 36px; }
.chess-decor span:nth-child(2) { font-size: 48px; }
.chess-decor span:nth-child(3) { font-size: 28px; }
.section-heading.light h2 { color: white; }
.section-heading.light h2 strong { color: #aebfd4; }
.section-heading.light .eyebrow { color: #8f9daf; }
.interest-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 48px;
  border-top: 1px solid rgba(255,255,255,.12);
  border-left: 1px solid rgba(255,255,255,.12);
  position: relative;
  z-index: 2;
}
.interest-card {
  min-height: 270px;
  padding: 24px 28px;
  border-right: 1px solid rgba(255,255,255,.12);
  border-bottom: 1px solid rgba(255,255,255,.12);
  transition: background .25s ease, transform .25s ease;
  position: relative;
  cursor: default;
}
.interest-card:hover {
  background: rgba(255,255,255,.055);
  transform: translateY(-4px);
}
.interest-card:focus-visible { outline: 2px solid #aebfd4; outline-offset: -4px; }
.interest-card .card-detail {
  position: absolute;
  left: 28px;
  right: 28px;
  bottom: 18px;
  margin: 0;
  color: #c7d2df;
  font-size: 11px;
  line-height: 1.5;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity .25s ease, transform .25s ease;
}
.interest-card:hover .card-detail,
.interest-card:focus-visible .card-detail,
.interest-card.playing .card-detail {
  opacity: 1;
  transform: translateY(0);
}
.guitar-card { cursor: pointer; }
.interest-card > .guitar-secret-hint {
  position: absolute;
  left: 28px;
  bottom: 42px;
  color: #e7d6a5;
  font-size: 10px;
  font-weight: 700;
}
.guitar-card .guitar-hint { bottom: 18px; }
.guitar-card.playing .guitar-body,
.guitar-card.playing .guitar-neck {
  animation: strum .16s ease-in-out 5 alternate;
}
@keyframes strum {
  from { transform: rotate(-18deg) translateX(0); }
  to { transform: rotate(-12deg) translateX(3px); }
}
.easter-egg-message {
  position: fixed;
  z-index: 130;
  left: 50%;
  top: 24px;
  padding: 14px 22px;
  border: 1px solid rgba(255,255,255,.25);
  border-radius: 999px;
  background: #e6c46c;
  box-shadow: 0 14px 38px rgba(0,0,0,.24);
  color: #17243a;
  font-family: Georgia, serif;
  font-size: 16px;
  font-weight: 700;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, -18px);
}
.easter-egg-message.show { animation: secret-reveal 3.2s ease both; }
@keyframes secret-reveal {
  0% { opacity: 0; transform: translate(-50%, -18px) scale(.9); }
  12%, 78% { opacity: 1; transform: translate(-50%, 0) scale(1); }
  100% { opacity: 0; transform: translate(-50%, -10px) scale(.96); }
}
.interest-card > p {
  position: absolute;
  right: 20px;
  top: 20px;
  color: #71829b;
  font-size: 10px;
  letter-spacing: 1px;
}
.interest-card h3 {
  margin: 52px 0 8px;
  font-family: Georgia, serif;
  font-size: 22px;
  font-weight: 400;
}
.interest-card > span { color: #98a5b7; font-size: 11px; }
.card-icon { height: 78px; position: relative; }
.block { position: absolute; width: 42px; height: 42px; background: #d4dfeb; transform: rotate(30deg) skewY(-30deg) scaleY(.86); }
.block-one { left: 4px; top: 28px; background: #9fb0c4; }
.block-two { left: 38px; top: 8px; background: #eef3f7; }
.block-three { left: 72px; top: 28px; background: #718da9; }
.chess-icon span { color: #e7edf3; font-size: 70px; line-height: 1; position: absolute; left: 2px; top: 2px; }
.guitar-icon .guitar-body {
  position: absolute;
  width: 51px;
  height: 62px;
  border: 4px solid #b8c4d2;
  border-radius: 48%;
  left: 8px;
  top: 10px;
  transform: rotate(-18deg);
}
.guitar-icon .guitar-body::after {
  content: "";
  position: absolute;
  width: 15px;
  height: 15px;
  border: 3px solid #b8c4d2;
  border-radius: 50%;
  left: 14px;
  top: 20px;
}
.guitar-neck {
  position: absolute;
  width: 75px;
  height: 8px;
  background: #b8c4d2;
  left: 48px;
  top: 24px;
  transform: rotate(-18deg);
  transform-origin: left;
}
.people-icon { display: flex; align-items: flex-end; gap: 6px; padding-left: 6px; }
.people-icon span {
  display: block;
  width: 42px;
  height: 55px;
  background: #d8e1ea;
  border-radius: 24px 24px 8px 8px;
  position: relative;
}
.people-icon span::before {
  content: "";
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #d8e1ea;
  left: 11px;
  top: -14px;
}
.people-icon span:nth-child(2) { height: 68px; background: #91a5ba; }
.people-icon span:nth-child(2)::before { background: #91a5ba; }
.people-icon span:nth-child(3) { height: 48px; background: #66829e; }
.people-icon span:nth-child(3)::before { background: #66829e; }

.contact {
  min-height: 310px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 70px 10%;
  background: var(--cream);
}
.button-dark { background: #111827; color: white; min-width: 175px; }

.travel {
  padding: 92px 7% 100px;
  background: #f3f5f7;
}
.travel-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 40px;
  margin-bottom: 48px;
}
.travel-heading .eyebrow { margin-bottom: 18px; }
.travel-countries { min-width: 310px; }
.travel-countries p {
  margin: 0 0 14px;
  color: #8a94a2;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}
.travel-countries ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  margin: 0;
  list-style: none;
}
.travel-countries li {
  padding: 9px 12px;
  border: 1px solid #dfe4ea;
  border-radius: 999px;
  background: white;
  color: #334154;
  font-size: 11px;
  font-weight: 700;
}
.ride-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 26px 20px;
}
.ride-card { min-width: 0; }
.ride-photo {
  height: 245px;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: #cad3df;
}
.ride-photo::after {
  content: "";
  position: absolute;
  inset: 45% 0 0;
  z-index: 1;
  background: linear-gradient(transparent, rgba(7,17,31,.64));
  pointer-events: none;
}
.ride-photo > img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: transform .65s cubic-bezier(.2,.7,.2,1), filter .4s ease;
}
.ride-card:hover .ride-photo > img,
.ride-card:focus-within .ride-photo > img {
  transform: scale(1.07);
  filter: brightness(.68);
}
.ride-number {
  position: absolute;
  z-index: 2;
  left: 16px;
  bottom: 14px;
  color: white;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.6px;
}
.ride-caption {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0 7px;
}
.ride-caption h3 {
  margin: 0 0 5px;
  color: #1b2637;
  font-family: Georgia, serif;
  font-size: 21px;
  font-weight: 400;
}
.ride-caption p { margin: 0; color: #788394; font-size: 11px; }
.ride-caption > span { color: #72839a; font-size: 18px; }
.photo-credit { color: #929aa7; font-size: 9px; }
.photo-credit a { text-decoration: underline; text-underline-offset: 2px; }
.ride-loop {
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 50%;
  width: 166px;
  height: 96px;
  padding: 10px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,.55);
  border-radius: 5px;
  background: rgba(8,19,36,.78);
  box-shadow: 0 12px 30px rgba(0,0,0,.24);
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, -40%) scale(.9);
  transition: opacity .25s ease, transform .25s ease;
}
.ride-card:hover .ride-loop,
.ride-card:focus-within .ride-loop { opacity: 1; transform: translate(-50%, -50%) scale(1); }
.loop-track {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 25px;
  height: 20px;
  border-top: 2px solid #ffd66b;
  border-radius: 50% 50% 0 0;
  transform: skewY(-4deg);
}
.loop-train {
  position: absolute;
  z-index: 2;
  left: 18px;
  bottom: 37px;
  display: flex;
  gap: 3px;
  animation: coaster-loop 2.4s ease-in-out infinite alternate;
}
.loop-train i {
  width: 25px;
  height: 13px;
  position: relative;
  border-radius: 5px 5px 2px 2px;
  background: #ffca58;
}
.loop-train i::before {
  content: "";
  position: absolute;
  left: 5px;
  top: -8px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffe2bd;
  box-shadow: 9px 1px 0 #ffe2bd;
}
.loop-train i::after {
  content: "";
  position: absolute;
  left: 5px;
  top: 1px;
  width: 14px;
  height: 2px;
  background: #31425a;
  box-shadow: 0 4px 0 #31425a;
}
.ride-loop small {
  position: absolute;
  right: 10px;
  bottom: 7px;
  color: white;
  font-size: 7px;
  font-weight: 800;
  letter-spacing: 1.3px;
}
@keyframes coaster-loop {
  0% { transform: translate(0, 1px) rotate(0); }
  45% { transform: translate(52px, -7px) rotate(-5deg); }
  100% { transform: translate(106px, 2px) rotate(4deg); }
}

.quiz {
  padding: 92px 7% 100px;
  background: #102441;
  color: white;
  overflow: hidden;
}
.quiz-inner { max-width: 1040px; margin: 0 auto; position: relative; }
.quiz .section-heading.light h2 { font-size: clamp(42px, 5vw, 64px); }
.quiz-intro { max-width: 520px; margin: 20px 0 42px; color: #b7c4d5; font-size: 13px; line-height: 1.8; }
.quiz-form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.quiz-question {
  min-width: 0;
  margin: 0;
  padding: 22px;
  border: 1px solid rgba(255,255,255,.15);
  background: rgba(255,255,255,.045);
}
.quiz-question legend {
  float: left;
  width: 100%;
  margin-bottom: 16px;
  color: white;
  font-size: 13px;
  font-weight: 750;
  line-height: 1.55;
}
.quiz-question legend span { margin-right: 8px; color: #92a8c5; font-size: 9px; letter-spacing: 1px; }
.quiz-question label {
  display: flex;
  align-items: center;
  gap: 9px;
  clear: both;
  padding: 7px 0;
  color: #c2cede;
  cursor: pointer;
  font-size: 11px;
}
.quiz-question input { accent-color: #d7bd75; }
.quiz-submit { grid-column: 1 / -1; justify-self: start; margin-top: 10px; border: 0; cursor: pointer; }
.quiz-result {
  margin-top: 26px;
  padding: 24px;
  border: 1px solid rgba(255,255,255,.18);
  background: rgba(255,255,255,.07);
}
.quiz-score { margin: 0 0 12px; color: white; font-family: Georgia, serif; font-size: 24px; }
.quiz-badge, .chess-badge {
  display: flex;
  align-items: center;
  gap: 12px;
  width: fit-content;
  padding: 10px 14px;
  border: 1px solid rgba(232,204,120,.5);
  background: rgba(232,204,120,.12);
  color: #ffe19a;
}
.quiz-badge > span, .chess-badge > span { font-size: 26px; }
.quiz-badge div, .chess-badge div { display: flex; flex-direction: column; gap: 4px; }
.quiz-badge small, .chess-badge small { color: #e2d5ae; font-size: 8px; text-transform: uppercase; letter-spacing: 1px; }
.quiz-badge strong, .chess-badge strong { font-size: 11px; }
.quiz-retry {
  margin-top: 18px;
  padding: 9px 13px;
  border: 1px solid rgba(255,255,255,.35);
  background: transparent;
  color: white;
  cursor: pointer;
  font: inherit;
  font-size: 11px;
}
.nice-try {
  position: fixed;
  z-index: 120;
  left: 50%;
  bottom: 28px;
  margin: 0;
  padding: 12px 20px;
  border-radius: 999px;
  background: #f3d37c;
  box-shadow: 0 12px 36px rgba(0,0,0,.25);
  color: #1b2637;
  font-family: Georgia, serif;
  font-size: 20px;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 30px) scale(.85);
}
.quiz.pull-back { animation: quiz-pull .5s cubic-bezier(.2,.8,.2,1); }
.quiz.show-nice-try .nice-try { animation: nice-try .9s ease both; }
@keyframes quiz-pull {
  0% { transform: translateY(0); }
  35% { transform: translateY(26px); }
  100% { transform: translateY(0); }
}
@keyframes nice-try {
  0% { opacity: 0; transform: translate(-50%, 30px) scale(.85); }
  25%, 75% { opacity: 1; transform: translate(-50%, 0) scale(1); }
  100% { opacity: 0; transform: translate(-50%, -10px) scale(.96); }
}

footer {
  height: 112px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0 7%;
  background: white;
  border-top: 1px solid #edf0f3;
}
footer p { margin: 0; color: #929aa7; font-size: 10px; }
.back-to-top {
  justify-self: end;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border: 1px solid #dde3e9;
  color: var(--navy);
  font-size: 16px;
}

.chess-card { cursor: pointer; }
.chess-modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(5, 15, 31, .78);
  backdrop-filter: blur(12px);
  opacity: 0;
  visibility: hidden;
  transition: opacity .25s ease, visibility .25s ease;
}
.chess-modal.open { opacity: 1; visibility: visible; }
.chess-dialog {
  width: min(920px, 96vw);
  max-height: 94vh;
  overflow: auto;
  background: #f4f6f8;
  box-shadow: 0 30px 100px rgba(0,0,0,.35);
  padding: 28px;
}
.chess-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}
.chess-header .eyebrow { margin-bottom: 8px; }
.chess-header h2 { font-family: Georgia, serif; font-size: 34px; margin: 0; color: var(--navy); }
.chess-close {
  width: 42px;
  height: 42px;
  border: 1px solid #dce2e8;
  background: white;
  color: var(--ink);
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
}
.chess-game-layout { display: grid; grid-template-columns: minmax(320px, 560px) 250px; gap: 24px; justify-content: center; }
.chess-board {
  width: 100%;
  aspect-ratio: 1;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  border: 8px solid var(--navy);
  box-shadow: 0 16px 40px rgba(11,29,58,.16);
}
.chess-square {
  aspect-ratio: 1;
  border: 0;
  display: grid;
  place-items: center;
  padding: 0;
  font-family: Georgia, serif;
  font-size: clamp(25px, 4.5vw, 48px);
  line-height: 1;
  cursor: pointer;
  color: #111827;
  user-select: none;
}
.chess-square.light { background: #dfe7ef; }
.chess-square.dark { background: #7891aa; }
.chess-square.selected { box-shadow: inset 0 0 0 5px #d8bd55; }
.chess-square.last-move { box-shadow: inset 0 0 0 5px rgba(216,189,85,.72); }
.chess-square.valid::after {
  content: "";
  width: 18%;
  height: 18%;
  border-radius: 50%;
  background: rgba(11,29,58,.38);
  position: absolute;
}
.chess-square.valid { position: relative; }
.chess-status { min-height: 18px; margin: 14px 0 0; color: #667084; font-size: 12px; text-align: center; }
.chess-sidebar { display: flex; flex-direction: column; gap: 12px; }
.player-card {
  min-height: 72px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: white;
  border: 1px solid #e1e6eb;
  padding: 12px;
}
.player-piece { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; background: var(--navy); color: white; font-size: 24px; }
.player-piece-white { background: #e5e9ef; color: var(--navy); }
.player-info { min-width: 0; display: flex; flex: 1; flex-direction: column; }
.player-card small { color: #929aa7; text-transform: uppercase; letter-spacing: 1px; font-size: 8px; margin-bottom: 5px; }
.player-card strong { font-size: 11px; }
.chess-clock { min-width: 54px; padding: 7px 6px; background: #eef1f4; color: var(--navy); font-size: 16px; font-variant-numeric: tabular-nums; font-weight: 700; text-align: center; }
.chess-settings { display: grid; gap: 9px; }
.chess-settings label { display: grid; gap: 5px; color: #667084; font-size: 10px; font-weight: 700; }
.chess-settings select { width: 100%; padding: 9px 10px; border: 1px solid #d5dce4; border-radius: 0; background: white; color: var(--navy); font: inherit; font-size: 12px; }
.chess-settings small { color: #7a8495; font-size: 9px; line-height: 1.4; }
.chess-reset { width: 100%; border: 0; cursor: pointer; }
.chess-tip { color: #7a8495; font-size: 11px; line-height: 1.6; }
.chess-badge { background: #fff9e9; border-color: #e9d8a6; color: #85691f; }
.chess-badge small { color: #998047; }
.chess-badge strong { color: #57451c; }
[hidden] { display: none !important; }

@media (max-width: 980px) {
  .hero { grid-template-columns: 52% 48%; }
  .hero-copy { padding-left: 10%; }
  h1 { letter-spacing: -3px; }
  .portrait-card { width: 340px; height: 470px; transform: scale(.92); }
  .head { left: 75px; }
  .neck { left: 134px; }
  .shirt { left: 25px; }
  .ring-one { width: 430px; height: 430px; }
  .ring-two { width: 320px; height: 320px; }
  .interest-grid { grid-template-columns: repeat(2, 1fr); }
  .ride-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 720px) {
  .chess-modal { padding: 10px; }
  .chess-dialog { width: 100%; padding: 18px; }
  .chess-game-layout { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .chess-board { border-width: 5px; }
  .nav { height: 76px; padding: 0 20px; }
  .brand-name { display: none; }
  .menu-button {
    width: 42px;
    height: 42px;
    border: 0;
    background: transparent;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    gap: 6px;
  }
  .menu-button span { width: 22px; height: 2px; background: var(--navy); transition: .25s; }
  .menu-button span:last-child { width: 15px; }
  .nav-links {
    display: none;
    position: absolute;
    top: 76px;
    left: 0;
    right: 0;
    background: white;
    padding: 20px;
    border-bottom: 1px solid #edf0f3;
  }
  .nav-links.open { display: flex; flex-direction: column; align-items: flex-start; gap: 20px; }
  .hero { grid-template-columns: 1fr; }
  .hero-copy { min-height: 520px; padding: 64px 24px; }
  h1 { font-size: 58px; }
  .hero-actions { flex-wrap: wrap; }
  .portrait-wrap { min-height: 560px; }
  .portrait-card { transform: none; width: 370px; max-width: 88%; }
  .head { left: calc(50% - 95px); }
  .neck { left: calc(50% - 36px); }
  .shirt { left: calc(50% - 145px); }
  .about { grid-template-columns: 1fr; gap: 38px; padding: 64px 24px; }
  .about-content { border-left: 0; border-top: 1px solid var(--line); padding: 30px 0 0; }
  .interests { padding: 64px 24px; }
  .interest-grid { grid-template-columns: 1fr; }
  .travel { padding: 64px 24px; }
  .travel-heading { align-items: flex-start; flex-direction: column; gap: 28px; }
  .travel-countries { min-width: 0; }
  .ride-grid { grid-template-columns: 1fr; }
  .ride-photo { height: min(62vw, 320px); }
  .quiz { padding: 64px 24px; }
  .quiz-form { grid-template-columns: 1fr; }
  .quiz-submit { grid-column: auto; }
  .interest-card { min-height: 230px; }
  .contact { align-items: flex-start; flex-direction: column; gap: 36px; padding: 64px 24px; }
  footer { height: 96px; grid-template-columns: 1fr auto; padding: 0 20px; }
  footer p { display: none; }
  .footer-brand .brand-name { display: inline; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
  q4: "harry-potter",
  q5: "medusa-joker",
  q6: "samuel",
  q7: "chess-badge",
  q8: "minecraft",
  q9: "rollercoasters-travel"
};
let quizActive = false;
let quizFinished = false;
let touchStartY = 0;
let niceTryTimer;

Object.keys(correctAnswers).forEach((name) => {
  quizForm.querySelectorAll(`input[name="${name}"]`).forEach((input) => {
    input.required = true;
  });
});

function showNiceTry() {
  quizSection.classList.remove("pull-back", "show-nice-try");
  void quizSection.offsetWidth;
  quizSection.classList.add("pull-back", "show-nice-try");
  niceTryMessage.removeAttribute("aria-hidden");
  window.clearTimeout(niceTryTimer);
  niceTryTimer = window.setTimeout(() => {
    quizSection.classList.remove("pull-back", "show-nice-try");
    niceTryMessage.setAttribute("aria-hidden", "true");
  }, 1000);
  niceTryMessage.textContent = "Nice Try!";
}

quizForm.addEventListener("change", () => {
  if (!quizFinished) {
    quizActive = true;
  }
});

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(quizForm);
  const score = Object.entries(correctAnswers)
    .filter(([name, answer]) => answers.get(name) === answer).length;
  quizFinished = true;
  quizActive = false;
  quizForm.hidden = true;
  quizResult.hidden = false;
  quizBadge.hidden = true;
  quizBadge.replaceChildren();
  quizScore.textContent = `You scored ${score} out of ${Object.keys(correctAnswers).length}.`;

  if (score === Object.keys(correctAnswers).length || score === 0) {
    const title = score === 0 ? "Secret Zero-Hero" : "Samuel Superfan";
    const badge = document.createElement("div");
    badge.innerHTML = `<span aria-hidden="true">${score === 0 ? "🕵️" : "🏆"}</span><div><small>Achievement unlocked</small><strong>${title}</strong></div>`;
    quizBadge.append(badge);
    quizBadge.hidden = false;
  }
  quizResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

quizRetry.addEventListener("click", () => {
  quizForm.reset();
  quizForm.hidden = false;
  quizResult.hidden = true;
  quizBadge.hidden = true;
  quizFinished = false;
  quizActive = false;
});

window.addEventListener("wheel", (event) => {
  if (!quizActive || quizFinished || event.deltaY >= 0) return;
  event.preventDefault();
  showNiceTry();
}, { passive: false });

window.addEventListener("touchstart", (event) => {
  if (event.touches.length) touchStartY = event.touches[0].clientY;
}, { passive: true });
window.addEventListener("touchmove", (event) => {
  if (!quizActive || quizFinished || !event.touches.length) return;
  const movingDown = event.touches[0].clientY - touchStartY > 8;
  if (movingDown) {
    event.preventDefault();
    showNiceTry();
  }
}, { passive: false });

document.addEventListener("keydown", (event) => {
  if (!quizActive || quizFinished || event.target.matches("input") || !["ArrowUp", "PageUp", "Home"].includes(event.key)) return;
  event.preventDefault();
  showNiceTry();
});
