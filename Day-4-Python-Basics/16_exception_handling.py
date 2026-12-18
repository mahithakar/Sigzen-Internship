
# Program 16: Exception Handling in Python

# 1. Basic try-except
try:
    a = 10
    b = 0
    result = a / b
    print("Result:", result)
except ZeroDivisionError:
    print("Error: Cannot divide by zero.")

# 2. Handling ValueError
try:
    number = int("hello")
    print("Number:", number)
except ValueError:
    print("Error: Invalid number.")

# 3. Using multiple except blocks
try:
    num = int(input("Enter a number: "))
    result = 100 / num
    print("Result:", result)
except ValueError:
    print("Please enter a valid number.")
except ZeroDivisionError:
    print("Number cannot be zero.")

# 4. Using finally
try:
    print("This is the try block.")
except Exception:
    print("An error occurred.")
finally:
    print("Finally block always executes.")

# 5. Using else
try:
    x = 10
    y = 2
    result = x / y
except ZeroDivisionError:
    print("Cannot divide by zero.")
else:
    print("Division successful:", result)

# 6. Raising an exception
age = 15

try:
    if age < 18:
        raise ValueError("Age must be 18 or above.")
    print("Eligible.")
except ValueError as error:
    print("Error:", error)
