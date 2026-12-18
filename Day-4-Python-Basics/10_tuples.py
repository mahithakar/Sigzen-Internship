# Program 10: Tuples in Python

# 1. Creating a Tuple
fruits = ("Apple", "Banana", "Mango", "Orange")

print("Original Tuple:", fruits)

# 2. Accessing Tuple Elements
print("\nAccessing Elements:")
print("First Fruit:", fruits[0])
print("Last Fruit:", fruits[-1])

# 3. Tuple Slicing
print("\nTuple Slicing:")
print("First Two Fruits:", fruits[0:2])

# 4. Tuple Length
print("\nTotal Fruits:", len(fruits))

# 5. Tuple Methods
print("\nTuple Methods:")
print("Count of Apple:", fruits.count("Apple"))
print("Position of Mango:", fruits.index("Mango"))

# 6. Loop Through a Tuple
print("\nAll Fruits:")

for fruit in fruits:
    print(fruit)

# 7. Checking an Element
print("\nIs Banana Available?", "Banana" in fruits)

# 8. Tuple Packing
person = ("Mahi", 21, "Ahmedabad")

print("\nTuple Packing:", person)

# 9. Tuple Unpacking
name, age, city = person

print("\nTuple Unpacking:")
print("Name:", name)
print("Age:", age)
print("City:", city)

# 10. Nested Tuple
students = (("Mahi", 85), ("Riya", 90))

print("\nNested Tuple:")
print(students)
print("First Student:", students[0])
