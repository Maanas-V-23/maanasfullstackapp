# Homework 2: Temperature converter
# ------------------------------------------------------------
# TOPICS: functions (def, return), if / elif / else, print and input
#
# PROBLEM
# 1. Write a function c_to_f(celsius) that RETURNS the temperature in Fahrenheit.
#    Formula: celsius * 9 / 5 + 32
# 2. Ask for a temperature in Celsius (use float()), call your function, and
#    print the result.
# 3. If the Celsius value is above 30 print Hot, if it is below 10 print Cold,
#    otherwise print Nice.
#
# EXPECTED OUTPUT (your program should behave like this)
#   Celsius: 35
#   35.0 C is 95.0 F
#   Hot
#
#   Celsius: 20
#   20.0 C is 68.0 F
#   Nice
# ------------------------------------------------------------
# Write your code below this line


def convert_fahr(x):
    x = x*9
    x = x/5
    x += 32
    return x
celsius_degrees = float(input("Celsius: "))
fahrenheit_degrees = convert_fahr(celsius_degrees)
print(f"{celsius_degrees} degrees Celsius is {fahrenheit_degrees} degrees Fahrenheit")
if celsius_degrees >= 30:
    print("hot")
elif celsius_degrees <= 10:
    print("cold")
else:
    print("nice")
