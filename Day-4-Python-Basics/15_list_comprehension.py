
# Program 15: List Comprehension in Python

# 1. Create a list using a for loop
numbers = [1, 2, 3, 4, 5]
squares = [x * x for x in numbers]
print("Squares:", squares)

# 2. Create a list of even numbers
even_numbers = [x for x in numbers if x % 2 == 0]
print("Even Numbers:", even_numbers)

# 3. Create a list of odd numbers
odd_numbers = [x for x in numbers if x % 2 != 0]
print("Odd Numbers:", odd_numbers)

# 4. Convert words to uppercase
names = ["mahi", "riya", "amit"]
uppercase_names = [name.upper() for name in names]
print("Uppercase Names:", uppercase_names)

# 5. Use if-else in list comprehension
results = ["Even" if x % 2 == 0 else "Odd" for x in numbers]
print("Number Types:", results)

# 6. Create a list of number lengths
words = ["Python", "Java", "C"]
word_lengths = [len(word) for word in words]
print("Word Lengths:", word_lengths)

# 7. Create a list from a range
multiples_of_three = [x for x in range(1, 16) if x % 3 == 0]
print("Multiples of 3:", multiples_of_three)
