# Program 07: Loops in Python

# 1. For Loop
print("For Loop:")
for i in range(1, 6):
    print(i)

# 2. While Loop
print("\nWhile Loop:")
number = 1

while number <= 5:
    print(number)
    number += 1

# 3. Break Statement
print("\nBreak Statement:")
for i in range(1, 10):
    if i == 5:
        break
    print(i)

# 4. Continue Statement
print("\nContinue Statement:")
for i in range(1, 6):
    if i == 3:
        continue
    print(i)

# 5. Nested Loop
print("\nNested Loop:")
for i in range(1, 4):
    for j in range(1, 3):
        print("i =", i, "j =", j)

# 6. Range Function
print("\nRange Function:")
for i in range(2, 11, 2):
    print(i)
