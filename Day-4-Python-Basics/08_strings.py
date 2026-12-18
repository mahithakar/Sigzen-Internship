# Program 08: Strings in Python

# 1. Creating a String
name = "Python Programming"

print("Original String:", name)

# 2. Accessing Characters
print("\nFirst Character:", name[0])
print("Last Character:", name[-1])

# 3. String Slicing
print("\nString Slicing:")
print("First 6 Characters:", name[0:6])
print("Characters from 7 to 18:", name[7:18])
print("Reverse String:", name[::-1])

# 4. String Methods
text = "  hello python  "

print("\nString Methods:")
print("Uppercase:", text.upper())
print("Lowercase:", text.lower())
print("Title Case:", text.title())
print("Capitalize:", text.capitalize())
print("Remove Spaces:", text.strip())

# 5. Replace Method
message = "I am learning Java"

print("\nReplace Method:")
print(message.replace("Java", "Python"))

# 6. Find and Count Methods
sentence = "Python is easy and Python is powerful"

print("\nFind and Count:")
print("Position of Python:", sentence.find("Python"))
print("Count of Python:", sentence.count("Python"))

# 7. String Formatting
name = "Mahi"
age = 21

print("\nString Formatting:")
print(f"My name is {name} and I am {age} years old.")

# 8. Checking String
email = "mahi@example.com"

print("\nString Checking:")
print("Starts with mahi:", email.startswith("mahi"))
print("Ends with .com:", email.endswith(".com"))
print("Contains @:", "@" in email)
