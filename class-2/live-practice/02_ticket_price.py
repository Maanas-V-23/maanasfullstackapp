# Live practice 2: Ticket price
# ------------------------------------------------------------
# TOPICS: variables and types, if / elif / else, and / or / not, f-strings
#
# PROBLEM
# Ask for the age (input gives a string, so convert it with int()) and ask
# whether the person is a student (yes or no). Store the answers in variables.
# Ticket price rules, checked in this order:
#   - under 5 years old ........................ $0
#   - age 5 to 12, or age 65 and over .......... $8
#   - a student ................................ $10
#   - everyone else ............................ $12
# Print the price using an f-string.
#
# EXPECTED OUTPUT (your program should behave like this)
#   Age: 20
#   Student (yes/no): yes
#   Ticket price: $10
#
#   Age: 3
#   Student (yes/no): no
#   Ticket price: $0
# ------------------------------------------------------------
# Write your code below this line



age = int(input("What is your age? "))
student = input("Are you a student? (Yes/No)")
ticket_price = None

if student == "Yes":
    student = True
elif student == "No":
    student = False



if age<=5:
    ticket_price = 0
elif age>=5 and age<=12 or age>=65:
    ticket_price = 8
elif student == True:
    ticket_price = 10
else:
    ticket_price = 12


print(f"Ticket Price: {ticket_price}")