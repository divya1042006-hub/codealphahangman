# 🎮 Hangman Game (Console-Based Python Project)

Welcome to the **Hangman Game**! This is a clean, well-structured, beginner-friendly Python implementation of the classic word-guessing game. It is designed to run entirely in the terminal, utilizing core Python programming concepts like functions, loops, lists, sets, and basic validation mechanisms. 

This project is exceptionally well-suited for university assignments, self-study, and explaining fundamental programming design patterns during **internship technical interviews**.

---

## 🌟 Key Features

* **🧠 Difficulty Levels**: Choose between **Easy** (5-letter words like Apple, Lemon, Grape) and **Hard** (6-letter words like Python, Wizard, Galaxy).
* **🎨 ASCII Gallows Art**: Dynamic visual rendering of the hangman stick figure updating with each incorrect attempt (up to 6 attempts).
* **🏆 Session Score Tracking**: Cumulative score persisting across rounds (+100 points for a win, -50 points for a loss; score never drops below zero).
* **🔒 Robust Input Validation**: Detects and politely handles invalid characters (numbers/symbols), multi-character inputs, and repeated guesses of the same letter.
* **🔄 Replay Option**: Standard interactive loop asking players if they want to start a new round or exit.
* **💻 Clean Terminal Display**: Auto-clears the terminal on every turn to render a clean and distraction-free dashboard.

---

## 📂 Folder Structure

```text
hangman/
├── hangman.py             # Main Python game script containing modular logic and comments
├── README.md              # Project documentation, setup guide, and sample output (this file)
└── logic_explanation.md   # Comprehensive, interview-ready guide explaining the Python logic
```

---

## 🚀 How to Run the Game

### Prerequisites
* You only need **Python 3.x** installed on your system.
* No external packages, libraries, or APIs are required.

### Step-by-Step Execution
1. Open your terminal or command prompt.
2. Navigate to the project directory:
   ```bash
   cd c:/Users/Divya/OneDrive/Desktop/hangman
   ```
3. Run the script:
   ```bash
   python hangman.py
   ```

---

## 📸 Sample Terminal Output

### 1. Difficulty Level Selector
When launching a session, the player is presented with difficulty selection options:
```text
=============================================
           CHOOSE DIFFICULTY LEVEL
=============================================
  [1] EASY (5-letter words: APPLE, GRAPE...)
  [2] HARD (6-letter words: PYTHON, SHADOW...)
=============================================
Select option (1 or 2): _
```

### 2. Live Game State Dashboard (Example)
During gameplay, a clean visual dashboard keeps the player informed:
```text
=============================================
       ★  WELCOME TO HANGMAN GAME  ★
            Current Score: 0
=============================================

      +---+
      |   |
      O   |
     /|   |
          |
          |
    =========
    
  Word to guess:  P Y _ _ _ _

  Guessed Letters: [ A, E, P, Y ]
  Remaining Attempts: 3
---------------------------------------------
Enter your guess (A-Z): _
```

### 3. Victory Screen ("You Win")
```text
=============================================
       ★  WELCOME TO HANGMAN GAME  ★
            Current Score: 0
=============================================

      +---+
      |   |
      O   |
     /|\  |
          |
          |
    =========
    
  Word to guess:  P Y T H O N

  Guessed Letters: [ A, E, H, N, O, P, T, Y ]
  Remaining Attempts: 2
---------------------------------------------

★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★
          🎉 YOU WIN! YOU GUESSED IT! 🎉
         The secret word was indeed: PYTHON
         Score updated: +100 points
★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★

Do you want to play again? (Y/N): _
```

### 4. Failure Screen ("Game Over")
```text
=============================================
       ★  WELCOME TO HANGMAN GAME  ★
            Current Score: 100
=============================================

      +---+
      |   |
      O   |
     /|\  |
     / \  |
          |
    =========
    
  Word to guess:  W I _ A R _

  Guessed Letters: [ A, E, I, O, R, S, U, W ]
  Remaining Attempts: 0
---------------------------------------------

☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠
            💀 GAME OVER! HANGED! 💀
         The secret word was: WIZARD
         Score updated: -50 points
☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠☠

Do you want to play again? (Y/N): _
```

---

## 🛠️ Concepts & Mechanics Implemented

* **Lists & Dictionaries**: Used for managing categorized predefined word banks.
* **Sets (`set`)**: Implemented for tracking guessed letters to allow constant-time $O(1)$ lookups and verify word subset relations.
* **While Loops**: Drives the interactive user prompts, input validation loops, and the core game state loop.
* **Conditionals (`if-elif-else`)**: Evaluates guesses, difficulty inputs, and screen updates.
* **String Operations**: Formats lists into neat strings for the console (`" ".join(...)`) and cleans inputs (`.strip().upper()`).
* **Modular Functions**: Logically divides components (welcome screen, selection, gameloop, session execution) to keep code clean and easily explainable.
