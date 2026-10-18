# Homework 3: Guess the number
# ------------------------------------------------------------
# TOPICS: variables, while loop, break, if / elif / else, input, f-strings
#
# PROBLEM
# Set secret = 7 in your code. Use a while loop to keep asking the user for a
# guess (convert with int()). Count the tries in a variable. Print Too low or
# Too high after each wrong guess. When the guess is right, break and print how
# many tries it took.
#
# EXPECTED OUTPUT (your program should behave like this)
#   Guess: 3
#   Too low
#   Guess: 9
#   Too high
#   Guess: 7
#   Correct! You took 3 tries.
# ------------------------------------------------------------
# Write your code below this line

secret = 7
guess = int(input("Guess a number: "))
tries = 0

while secret:
    if guess > 7:
        print("Too high")
    elif guess < 7:
        print("Too low")
    else:
        tries += 1
        print(f"Correct! You took {tries} tries")
        break
    tries += 1
    guess = int(input("Guess a number: "))
    
