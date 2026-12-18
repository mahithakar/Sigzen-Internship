# Program 09: Lists in Python

# 1. Creating a List
fruits = ["Apple", "Banana", "Mango", "Orange"]

print("Original List:", fruits)

# 2. Accessing List Elements
print("\nAccessing Elements:")
print("First Fruit:", fruits[0])
print("Last Fruit:", fruits[-1])

# 3. Updating List Elements
fruits[1] = "Grapes"

print("\nAfter Updating:")
print(fruits)

# 4. Adding Elements
fruits.append("Pineapple")
print("\nAfter Append:", fruits)

fruits.insert(1, "Strawberry")
print("After Insert:", fruits)

# 5. Removing Elements
fruits.remove("Mango")
print("\nAfter Remove:", fruits)

removed_fruit = fruits.pop()
print("Popped Fruit:", removed_fruit)
print("After Pop:", fruits)

# 6. List Length
print("\nTotal Fruits:", len(fruits))

# 7. Sorting a List
numbers = [50, 10, 40, 20, 30]

numbers.sort()
print("\nAscending Order:", numbers)

numbers.sort(reverse=True)
print("Descending Order:", numbers)

# 8. Loop Through a List
print("\nAll Fruits:")

for fruit in fruits:
    print(fruit)

# 9. Checking an Element
print("\nIs Apple Available?", "Apple" in fruits)

# 10. List Slicing
print("\nFirst Two Fruits:", fruits[0:2])
