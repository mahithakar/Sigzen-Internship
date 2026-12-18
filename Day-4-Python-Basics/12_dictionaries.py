# Program 12: Dictionaries in Python

# 1. Creating a Dictionary
student = {
    "name": "Mahi",
    "age": 21,
    "course": "BSc IT",
    "city": "Ahmedabad"
}

print("Student Details:", student)

# 2. Accessing Dictionary Values
print("\nAccessing Values:")
print("Name:", student["name"])
print("Age:", student.get("age"))

# 3. Adding a New Key-Value Pair
student["email"] = "mahi@example.com"

print("\nAfter Adding Email:", student)

# 4. Updating Dictionary Values
student["age"] = 22

print("\nAfter Updating Age:", student)

# 5. Removing Elements
student.pop("city")

print("\nAfter Removing City:", student)

# 6. Dictionary Keys, Values and Items
print("\nDictionary Keys:", student.keys())
print("Dictionary Values:", student.values())
print("Dictionary Items:", student.items())

# 7. Loop Through a Dictionary
print("\nStudent Details:")

for key, value in student.items():
    print(key, ":", value)

# 8. Checking a Key
print("\nIs Name Available?", "name" in student)

# 9. Dictionary Length
print("\nTotal Items:", len(student))

# 10. Nested Dictionary
students = {
    "student1": {
        "name": "Mahi",
        "marks": 85
    },
    "student2": {
        "name": "Riya",
        "marks": 90
    }
}

print("\nNested Dictionary:")
print(students)

print("First Student Name:", students["student1"]["name"])
print("Second Student Marks:", students["student2"]["marks"])
