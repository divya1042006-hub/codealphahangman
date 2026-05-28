// Predefined 5-word lists (matches python backend exactly)
const WORD_BANKS = {
    EASY: ["APPLE", "GRAPE", "LEMON", "PEACH", "MELON"],
    HARD: ["MATRIX", "SHADOW", "GALAXY", "PYTHON", "WIZARD"]
};

// SVG Stick Figure Part IDs
const BODY_PARTS = [
    "part-head",
    "part-body",
    "part-left-arm",
    "part-right-arm",
    "part-left-leg",
    "part-right-leg"
];

// Game State Variables
let currentWord = "";
let guessedLetters = new Set();
let incorrectAttempts = 0;
let maxAttempts = 6;
let score = 0;
let currentDifficulty = "EASY";
let activeTheme = "cyberpunk";

// Confetti Variables
let canvas = null;
let ctx = null;
let confettiParticles = [];
let confettiAnimationId = null;

// Audio Variables
let audioCtx = null;

// DOM Elements
const scoreVal = document.getElementById("score-val");
const wordDisplay = document.getElementById("word-display");
const keyboard = document.getElementById("keyboard");
const attemptsLeft = document.getElementById("attempts-left");
const gameModal = document.getElementById("game-modal");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const modalIcon = document.getElementById("modal-icon");
const btnHint = document.getElementById("btn-hint");

// ==========================================
// 1. WEB AUDIO API SYNTHESIZER
// ==========================================
function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Resume context if suspended (browser security policies)
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playSynthSound(type) {
    try {
        initAudio();
        if (!audioCtx) return;

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        const now = audioCtx.currentTime;

        if (type === "correct") {
            // High-pitched cheerful rising beep
            osc.type = "sine";
            osc.frequency.setValueAtTime(580, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
            gainNode.gain.setValueAtTime(0.15, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
            osc.start(now);
            osc.stop(now + 0.12);
        } 
        else if (type === "incorrect") {
            // Low-pitched tragic buzz
            osc.type = "triangle";
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.linearRampToValueAtTime(110, now + 0.2);
            gainNode.gain.setValueAtTime(0.2, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
            osc.start(now);
            osc.stop(now + 0.25);
        }
        else if (type === "hint") {
            // Magical sparkly chime
            osc.type = "sine";
            osc.frequency.setValueAtTime(880, now);
            osc.frequency.setValueAtTime(1320, now + 0.05);
            osc.frequency.setValueAtTime(1760, now + 0.1);
            gainNode.gain.setValueAtTime(0.15, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.3);
        }
        else if (type === "win") {
            // Happy major chord fanfare arpeggio
            const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
            freqs.forEach((freq, idx) => {
                const o = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                o.connect(g);
                g.connect(audioCtx.destination);
                o.type = "sine";
                o.frequency.setValueAtTime(freq, now + idx * 0.08);
                g.gain.setValueAtTime(0.1, now + idx * 0.08);
                g.gain.exponentialRampToValueAtTime(0.005, now + idx * 0.08 + 0.35);
                o.start(now + idx * 0.08);
                o.stop(now + idx * 0.08 + 0.4);
            });
        }
        else if (type === "lose") {
            // Descending minor tone slide
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(150, now);
            osc.frequency.linearRampToValueAtTime(50, now + 0.6);
            gainNode.gain.setValueAtTime(0.2, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
            osc.start(now);
            osc.stop(now + 0.6);
        }
    } catch (e) {
        console.warn("Audio Context block or unsupported", e);
    }
}

// ==========================================
// 2. CANVAS CONFETTI PARTICLE SYSTEM
// ==========================================
function initConfetti() {
    canvas = document.getElementById("confetti-canvas");
    ctx = canvas.getContext("2d");
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
}

function resizeCanvas() {
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
}

class ConfettiParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height - 20;
        this.size = Math.random() * 8 + 6;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 4 + 3;
        this.color = `hsl(${Math.random() * 360}, 85%, 60%)`;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 4 - 2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        
        if (this.y > canvas.height) {
            this.y = -20;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function startConfetti() {
    stopConfetti();
    confettiParticles = [];
    for (let i = 0; i < 120; i++) {
        confettiParticles.push(new ConfettiParticle());
    }
    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiParticles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    confettiAnimationId = requestAnimationFrame(animateConfetti);
}

function stopConfetti() {
    if (confettiAnimationId) {
        cancelAnimationFrame(confettiAnimationId);
        confettiAnimationId = null;
    }
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

// ==========================================
// 3. CORE GAME LOGIC
// ==========================================

// Initialize on DOM load
window.addEventListener("DOMContentLoaded", () => {
    initKeyboard();
    initConfetti();
    
    // Load persisted theme or default
    const savedTheme = localStorage.getItem("hangman-theme") || "cyberpunk";
    changeTheme(savedTheme);
    
    resetGame();
    
    // Bind Keyboard event listener
    window.addEventListener("keydown", handlePhysicalKeyPress);
});

// Build virtual keyboard grid
function initKeyboard() {
    keyboard.innerHTML = "";
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    letters.forEach(letter => {
        const keyBtn = document.createElement("button");
        keyBtn.innerText = letter;
        keyBtn.classList.add("key");
        keyBtn.id = `key-${letter}`;
        keyBtn.addEventListener("click", () => {
            initAudio(); // Initialize audio context on first click
            makeGuess(letter);
        });
        keyboard.appendChild(keyBtn);
    });
}

// Reset everything for a new round
function resetGame() {
    stopConfetti();
    
    const bank = WORD_BANKS[currentDifficulty];
    currentWord = bank[Math.floor(Math.random() * bank.length)];
    
    guessedLetters.clear();
    incorrectAttempts = 0;
    
    // Hide visual gallows rope parts
    BODY_PARTS.forEach(partId => {
        document.getElementById(partId).classList.remove("visible");
    });
    
    attemptsLeft.innerText = maxAttempts;
    gameModal.classList.remove("visible");
    gameModal.classList.remove("win-modal");
    gameModal.classList.remove("lose-modal");
    
    // Re-enable and clear classes from keys
    const keys = document.querySelectorAll(".key");
    keys.forEach(key => {
        key.disabled = false;
        key.classList.remove("correct", "incorrect");
    });
    
    updateWordDisplay();
    updateHintButtonState();
}

// Update UI underscores or correctly guessed letters
function updateWordDisplay() {
    wordDisplay.innerHTML = "";
    const letters = currentWord.split("");
    
    letters.forEach(letter => {
        const space = document.createElement("span");
        space.classList.add("letter-space");
        
        if (guessedLetters.has(letter)) {
            space.innerText = letter;
            space.classList.add("guessed");
        } else {
            space.innerText = "_";
        }
        wordDisplay.appendChild(space);
    });
}

// Make letter guess
function makeGuess(letter) {
    if (guessedLetters.has(letter) || incorrectAttempts >= maxAttempts) return;
    
    guessedLetters.add(letter);
    const keyBtn = document.getElementById(`key-${letter}`);
    
    if (keyBtn) {
        keyBtn.disabled = true;
    }
    
    if (currentWord.includes(letter)) {
        // Correct Guess
        playSynthSound("correct");
        if (keyBtn) keyBtn.classList.add("correct");
        updateWordDisplay();
        checkGameStatus();
    } else {
        // Incorrect Guess
        incorrectAttempts++;
        playSynthSound("incorrect");
        if (keyBtn) keyBtn.classList.add("incorrect");
        
        // Make body part visible
        const partId = BODY_PARTS[incorrectAttempts - 1];
        if (partId) {
            document.getElementById(partId).classList.add("visible");
        }
        
        attemptsLeft.innerText = maxAttempts - incorrectAttempts;
        checkGameStatus();
    }
    updateHintButtonState();
}

// Check Win / Loss condition
function checkGameStatus() {
    const wordLetters = currentWord.split("");
    const isWon = wordLetters.every(char => guessedLetters.has(char));
    
    if (isWon) {
        score += 100;
        scoreVal.innerText = score;
        playSynthSound("win");
        startConfetti();
        showModal(true);
        return;
    }
    
    if (incorrectAttempts >= maxAttempts) {
        score = Math.max(0, score - 50);
        scoreVal.innerText = score;
        playSynthSound("lose");
        showModal(false);
    }
}

// Buy Hint Mechanism
function buyHint() {
    if (score < 25 || incorrectAttempts >= maxAttempts) return;
    
    const wordLetters = currentWord.split("");
    const unguessed = wordLetters.filter(char => !guessedLetters.has(char));
    
    if (unguessed.length > 0) {
        // Deduct score points
        score -= 25;
        scoreVal.innerText = score;
        
        // Play hint sound chime
        playSynthSound("hint");
        
        // Pick and reveal a random unguessed letter
        const randomChar = unguessed[Math.floor(Math.random() * unguessed.length)];
        makeGuess(randomChar);
    }
}

// Enable/Disable hint button dynamically based on score and conditions
function updateHintButtonState() {
    const wordLetters = currentWord.split("");
    const unguessed = wordLetters.filter(char => !guessedLetters.has(char));
    
    if (score >= 25 && unguessed.length > 0 && incorrectAttempts < maxAttempts) {
        btnHint.disabled = false;
    } else {
        btnHint.disabled = true;
    }
}

// Show Round End Modal Dialog Overlay
function showModal(isWin) {
    if (isWin) {
        gameModal.classList.add("win-modal");
        modalIcon.innerText = "🏆";
        modalTitle.innerText = "★ VICTORY! ★";
        modalMessage.innerText = `Sensational guessing! You successfully deciphered the word: ${currentWord}`;
    } else {
        gameModal.classList.add("lose-modal");
        modalIcon.innerText = "💀";
        modalTitle.innerText = "💀 GAME OVER 💀";
        modalMessage.innerText = `You ran out of attempts! The correct word was: ${currentWord}`;
    }
    gameModal.classList.add("visible");
}

// Handle keydowns from physical keyboard
function handlePhysicalKeyPress(event) {
    if (gameModal.classList.contains("visible")) return;
    
    const key = event.key.toUpperCase();
    if (/^[A-Z]$/.test(key)) {
        makeGuess(key);
    }
}

// Switch difficulty
function setDifficulty(level) {
    if (currentDifficulty === level) return;
    
    currentDifficulty = level;
    
    const btnEasy = document.getElementById("btn-easy");
    const btnHard = document.getElementById("btn-hard");
    
    if (level === "EASY") {
        btnEasy.classList.add("active");
        btnHard.classList.remove("active");
    } else {
        btnHard.classList.add("active");
        btnEasy.classList.remove("active");
    }
    
    resetGame();
}

// Change Theme Swatches
function changeTheme(themeName) {
    document.body.className = `theme-${themeName}`;
    activeTheme = themeName;
    localStorage.setItem("hangman-theme", themeName);
    
    // Toggle active dot visual style
    const dots = document.querySelectorAll(".theme-dot");
    dots.forEach(dot => {
        if (dot.title.toLowerCase().includes(themeName)) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
}
