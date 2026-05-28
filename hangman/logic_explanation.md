# 🧠 Hangman Game: Logic & Interview Explanation Guide

This guide breaks down the core programming logic of the Hangman project and provides a comprehensive study guide for explaining your project in **internship and junior developer technical interviews**.

---

## 🛠️ Step-by-Step Game Logic Flowchart

```mermaid
graph TD
    A[Start Game] --> B[Initialize Cumulative Score = 0]
    B --> C[Choose Difficulty: Easy or Hard]
    C --> D[Select Random Word from predefined 5-word list]
    D --> E[Initialize: Guessed Letters Set, Incorrect Attempts = 0]
    E --> F{Incorrect Attempts < 6 AND Word not fully guessed?}
    F -- Yes --> G[Display Gallows, Word Underscores, Guessed Letters & Score]
    G --> H[Get Validated Guess: Single Letter, A-Z, not guessed before]
    H --> I{Is Guess in Word?}
    I -- Yes --> J[Print Success feedback]
    I -- No --> K[Increment Incorrect Attempts & Print failure feedback]
    J --> L[Add Guess to Guessed Letters set]
    K --> L
    L --> F
    F -- No --> M{Did Player Guess the Word?}
    M -- Yes [Win] --> N[Add 100 to Score & Display Victory Screen]
    M -- No [Lose] --> O[Subtract 50 from Score & Display Game Over Screen]
    N --> P{Play Again? Y/N}
    O --> P
    P -- Yes --> C
    P -- No --> Q[Display Final Score & Exit]
```

---

## 💡 Key Python Concepts Explained

### 1. The `random` Module
* **How it's used**: We use `random.choice(word_list)` to pick one secret word from our list.
* **Why it matters**: It provides unpredictable word selections each round, which is the foundational element of the game.

### 2. Sets vs. Lists for Guessed Letters (`set()`)
* **How it's used**: `guessed_letters = set()`
* **Why it matters**: 
  * In a standard list, checking if a letter is present (`letter in list`) requires scanning the entire list, resulting in $O(N)$ linear time complexity.
  * Python **sets** use hash tables underneath. Checking if a letter is inside a set takes $O(1)$ constant time complexity, which is highly efficient. Sets also inherently prevent duplicate items.

### 3. While Loops & Nested Validation
* **How it's used**: We use `while True` for validating user input and another `while incorrect_attempts < 6` for running the main game round loop.
* **Why it matters**: It keeps the program running continuously until a specific boundary condition is reached, preventing crashes and allowing the user to correct typos without starting over.

### 4. Modular Functions
* **How it's used**: Distinct tasks like getting a random word, checking validity, rendering gallows, and driving the session are isolated in clear, single-responsibility functions.
* **Why it matters**: Clean separation of concerns makes the code readable, reusable, easy to test, and maintains scalability.

---

## 💬 Mock Internship Interview Questions & Answers

Use these curated scenarios to prepare for questions an interviewer might ask about this codebase.

### Q1: Why did you decide to use modular functions instead of writing the code in a single linear script?
> **Answer**: 
> "Using modular functions helps achieve the **Separation of Concerns** design principle. Each function has a single, well-defined responsibility. For example, `get_valid_input` only handles capturing and validating a clean guess, while `display_game_status` manages the terminal dashboard. This modular structure makes the code significantly easier to read, debug, and maintain. If I want to change the input method to a graphic interface later, I only need to modify one function rather than rewrite the entire game loop."

### Q2: How does the game detect if the player has won?
> **Answer**: 
> "Instead of checking each individual character or running a complex loop, I used set operations. I cast the secret word into a set of unique characters: `word_letters = set(word_to_guess)`. In each turn of the loop, I verify if all required letters are in the player's guessed letters set using the subset method: `word_letters.issubset(guessed_letters)`. When it returns `True`, it means the player has successfully guessed every unique letter in the word, triggering a victory."

### Q3: How did you implement input validation, and what edge cases did you account for?
> **Answer**: 
> "I implemented a robust loop inside `get_valid_input()` that guards the application against three common failure modes:
> 1. **Multiple Characters or Empty Input**: Checked via `len(user_input) != 1`.
> 2. **Non-Alphabetical Input**: Checked via the `.isalpha()` string method to reject numbers, punctuation, or spaces.
> 3. **Duplicate Guesses**: Checked by verifying if the input already exists in our `guessed_letters` set.
> I also used `.strip().upper()` to standardize whitespace and remove case-sensitivity, ensuring that whether a user enters `'a'` or `'A'`, the game handles it identical and flawless."

### Q4: If you had to scale this game, what would you add next?
> **Answer**: 
> "To scale the game, I would:
> 1. **Word Storage**: Move the word bank from hardcoded lists to an external configuration file (like JSON) or fetch words dynamically from a public REST API.
> 2. **Score Persistence**: Save player scores into a local database (like SQLite) or a text file so they are stored even after closing the console window.
> 3. **Robust Unit Tests**: Use Python's built-in `unittest` module to write automated tests verifying that the score calculates correctly, the visual gallows stage counts properly, and input validation blocks invalid characters."
