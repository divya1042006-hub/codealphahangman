import random
import os

# ==========================================
# 1. ASCII HANGMAN ART DESIGN
# ==========================================
# This list holds the visual representation of the gallows.
# Index matches the number of incorrect attempts (0 to 6).
HANGMAN_STAGES = [
    # 0 incorrect attempts: Empty gallows
    """
      +---+
      |   |
          |
          |
          |
          |
    =========
    """,
    # 1 incorrect attempt: Head appears
    """
      +---+
      |   |
      O   |
          |
          |
          |
    =========
    """,
    # 2 incorrect attempts: Torso appears
    """
      +---+
      |   |
      O   |
      |   |
          |
          |
    =========
    """,
    # 3 incorrect attempts: Left arm appears
    """
      +---+
      |   |
      O   |
     /|   |
          |
          |
    =========
    """,
    # 4 incorrect attempts: Right arm appears
    """
      +---+
      |   |
      O   |
     /|\\  |
          |
          |
    =========
    """,
    # 5 incorrect attempts: Left leg appears
    """
      +---+
      |   |
      O   |
     /|\\  |
     /    |
          |
    =========
    """,
    # 6 incorrect attempts: Right leg appears (Game Over state)
    """
      +---+
      |   |
      O   |
     /|\\  |
     / \\  |
          |
    =========
    """
]

# ==========================================
# 2. WORD BANKS CATEGORIZED BY DIFFICULTY
# ==========================================
# Each difficulty level contains a predefined list of exactly 5 uppercase words.
WORD_BANKS = {
    "EASY": ["APPLE", "GRAPE", "LEMON", "PEACH", "MELON"],
    "HARD": ["MATRIX", "SHADOW", "GALAXY", "PYTHON", "WIZARD"]
}

def clear_screen():
    """
    Clears the terminal screen to keep the output clean and professional.
    Works on both Windows (cls) and Unix-like systems (clear).
    """
    os.system('cls' if os.name == 'nt' else 'clear')

def get_random_word(difficulty):
    """
    Randomly selects a word from the predefined word list based on the chosen difficulty.
    
    Parameters:
        difficulty (str): 'EASY' or 'HARD'
        
    Returns:
        str: A randomly chosen uppercase word from the selected category.
    """
    word_list = WORD_BANKS[difficulty]
    return random.choice(word_list)

def get_word_display(word, guessed_letters):
    """
    Creates a visual representation of the word to guess, replacing unguessed 
    letters with underscores (_) separated by spaces for readability.
    
    Parameters:
        word (str): The target word (e.g., "PYTHON")
        guessed_letters (set): Set of letters guessed by the player (e.g., {'P', 'Y'})
        
    Returns:
        str: The updated display string (e.g., "P Y _ _ _ _")
    """
    display_letters = []
    for letter in word:
        if letter in guessed_letters:
            display_letters.append(letter)
        else:
            display_letters.append("_")
            
    # Join with spaces so the underscores are easy to read in the terminal
    return " ".join(display_letters)

def display_game_status(word, guessed_letters, incorrect_attempts, score):
    """
    Prints a beautifully formatted dashboard showing the current game state,
    including the score, gallows stage, hidden word, and already guessed letters.
    """
    clear_screen()
    print("=" * 45)
    print(f"       ★  WELCOME TO HANGMAN GAME  ★")
    print(f"            Current Score: {score}")
    print("=" * 45)
    
    # 1. Print the current ASCII Hangman visual based on incorrect attempts
    print(HANGMAN_STAGES[incorrect_attempts])
    
    # 2. Print the word with underscores and correctly guessed letters
    print("  Word to guess: ", get_word_display(word, guessed_letters))
    print()
    
    # 3. Print the sorted list of already guessed letters for player tracking
    sorted_guesses = sorted(list(guessed_letters))
    guesses_str = ", ".join(sorted_guesses) if sorted_guesses else "None"
    print(f"  Guessed Letters: [ {guesses_str} ]")
    
    # 4. Print remaining attempts
    attempts_left = 6 - incorrect_attempts
    print(f"  Remaining Attempts: {attempts_left}")
    print("-" * 45)

def get_valid_input(guessed_letters):
    """
    Prompts the user for a letter and validates that it is a single alphabetical character
    which has not been guessed yet. Keeps asking until valid input is received.
    
    Parameters:
        guessed_letters (set): The set of letters guessed so far
        
    Returns:
        str: A single uppercase alphabetical character.
    """
    while True:
        user_input = input("Enter your guess (A-Z): ").strip().upper()
        
        # Validation 1: Check if input is empty or contains multiple letters
        if len(user_input) != 1:
            print("❌ Invalid input! Please enter exactly one letter.")
            print("-" * 45)
            continue
            
        # Validation 2: Check if input is a letter (A-Z)
        if not user_input.isalpha():
            print("❌ Invalid input! Please enter a letter from A-Z.")
            print("-" * 45)
            continue
            
        # Validation 3: Check if letter has already been guessed
        if user_input in guessed_letters:
            print(f"⚠️ You already guessed '{user_input}'! Try a different letter.")
            print("-" * 45)
            continue
            
        # If all validations pass, return the valid uppercase letter
        return user_input

def play_round(current_score):
    """
    Manages a single game round including: selecting the word, running the gameloop,
    updating guesses, tracking incorrect attempts, and returning the updated score.
    
    Parameters:
        current_score (int): The player's cumulative score from previous games.
        
    Returns:
        int: The updated cumulative score.
    """
    # Step 1: Select difficulty level
    clear_screen()
    print("=" * 45)
    print("           CHOOSE DIFFICULTY LEVEL")
    print("=" * 45)
    print("  [1] EASY (5-letter words: APPLE, GRAPE...)")
    print("  [2] HARD (6-letter words: PYTHON, SHADOW...)")
    print("=" * 45)
    
    difficulty = ""
    while difficulty not in ["EASY", "HARD"]:
        choice = input("Select option (1 or 2): ").strip()
        if choice == "1":
            difficulty = "EASY"
        elif choice == "2":
            difficulty = "HARD"
        else:
            print("❌ Invalid selection! Please enter '1' for Easy or '2' for Hard.")
            
    # Step 2: Initialize game state variables
    word_to_guess = get_random_word(difficulty)
    guessed_letters = set()  # Set for fast lookup of guessed letters
    incorrect_attempts = 0
    max_attempts = 6
    
    # Step 3: Core game loop
    # Runs as long as player hasn't run out of attempts and hasn't guessed the word
    while incorrect_attempts < max_attempts:
        # Check if the word is completely guessed
        word_letters = set(word_to_guess)
        if word_letters.issubset(guessed_letters):
            break
            
        # Display the current gallows, secret word progress, and guesses
        display_game_status(word_to_guess, guessed_letters, incorrect_attempts, current_score)
        
        # Get a validated guess from the player
        guess = get_valid_input(guessed_letters)
        guessed_letters.add(guess)
        
        # Process the guess
        if guess in word_to_guess:
            print(f"🎉 Correct! '{guess}' is in the word.")
        else:
            incorrect_attempts += 1
            print(f"❌ Oops! '{guess}' is not in the word.")
            
        # Quick delay/pause to let the player read the feedback before drawing the next stage
        input("\nPress Enter to continue...")

    # Step 4: Game Over / Victory logic
    display_game_status(word_to_guess, guessed_letters, incorrect_attempts, current_score)
    
    word_letters = set(word_to_guess)
    if word_letters.issubset(guessed_letters):
        # Player wins: add 100 points
        round_score_change = 100
        current_score += round_score_change
        print("\n" + "★" * 45)
        print("          🎉 YOU WIN! YOU GUESSED IT! 🎉")
        print(f"         The secret word was indeed: {word_to_guess}")
        print(f"         Score updated: +{round_score_change} points")
        print("★" * 45 + "\n")
    else:
        # Player loses: subtract 50 points
        round_score_change = 50
        current_score = max(0, current_score - round_score_change) # Score won't go below 0
        print("\n" + "☠" * 45)
        print("            💀 GAME OVER! HANGED! 💀")
        print(f"         The secret word was: {word_to_guess}")
        print(f"         Score updated: -{round_score_change} points")
        print("☠" * 45 + "\n")
        
    return current_score

def main():
    """
    Main controller of the Hangman session. Handles the welcome screen,
    persists cumulative scores across games, and manages the replay loop.
    """
    cumulative_score = 0
    
    while True:
        # Play a single round and update cumulative score
        cumulative_score = play_round(cumulative_score)
        
        # Ask player if they want to play again
        replay_choice = ""
        while replay_choice not in ["Y", "N"]:
            replay_choice = input("Do you want to play again? (Y/N): ").strip().upper()
            if replay_choice not in ["Y", "N"]:
                print("❌ Invalid input! Please enter 'Y' for Yes or 'N' for No.")
                print("-" * 45)
                
        if replay_choice == "N":
            # Exit sequence
            clear_screen()
            print("=" * 45)
            print("          ★ THANKS FOR PLAYING HANGMAN ★")
            print(f"                Final Score: {cumulative_score}")
            print("=" * 45)
            print("         We hope to see you again soon!")
            print("=" * 45 + "\n")
            break

# Standard Python boilerplate to run main() only when executed directly
if __name__ == "__main__":
    main()
