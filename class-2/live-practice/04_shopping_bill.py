# Live practice 4: Shopping bill
# ------------------------------------------------------------
# TOPICS: functions with return, while and break, print and input, f-strings
#
# PROBLEM
# 1. Write a function item_total(price, quantity) that RETURNS price * quantity.
# 2. Use a while loop. Each round, ask for a price and a quantity (convert with
#    float() and int()), add item_total(...) to a running total variable.
# 3. After each item ask: Another item? (yes/no). Use break when the answer is no.
# 4. Print the final total with an f-string.
#
# EXPECTED OUTPUT (your program should behave like this)
#   Price: 2.5
#   Quantity: 4
#   Another item? (yes/no): yes
#   Price: 10
#   Quantity: 1
#   Another item? (yes/no): no
#   Total: $20.0
# ------------------------------------------------------------
# Write your code below this line

def item_total(price, quantity):
    return price * quantity
total = 0
Another_item = "yes"
while Another_item == "yes" or Another_item == "Yes":
    item_price = float(input("Price: "))
    item_quanitity = int(input("Quanitity: "))
    total += item_total(item_price, item_quanitity)
    Another_item = input("Another item? (yes/no)")
    if Another_item == "no" or Another_item == "No":
        break
print(f"Total: {total}")