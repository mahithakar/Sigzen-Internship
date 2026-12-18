# Program 11: Sets in Python

# 1. Creating a Set
fruits = {"Apple", "Banana", "Mango", "Orange"}

print("Original Set:", fruits)

# 2. Adding Elements
fruits.add("Grapes")
print("\nAfter Adding:", fruits)

# 3. Adding Multiple Elements
fruits.update(["Pineapple", "Strawberry"])
print("\nAfter Update:", fruits)

# 4. Removing Elements
fruits.remove("Banana")
print("\nAfter Remove:", fruits)

# 5. Discard Method
fruits.discard("Watermelon")
print("After Discard:", fruits)

# 6. Set Length
print("\nTotal Fruits:", len(fruits))

# 7. Checking an Element
print("\nIs Apple Available?", "Apple" in fruits)

# 8. Set Operations
set_a = {1, 2, 3, 4}
set_b = {3, 4, 5, 6}

# Union
print("\nUnion:", set_a.union(set_b))

# Intersection
print("Intersection:", set_a.intersection(set_b))

# Difference
print("Difference:", set_a.difference(set_b))

# Symmetric Difference
print("Symmetric Difference:", set_a.symmetric_difference(set_b))

# 9. Removing Duplicate Values
numbers = [1, 2, 2, 3, 3, 4, 5, 5]
unique_numbers = set(numbers)

print("\nOriginal List:", numbers)
print("Unique Values:", unique_numbers)

# 10. Loop Through a Set
print("\nSet Elements:")

for fruit in fruits:
    print(fruit)
