# Program 05: Operators in Python

# 1. Arithmetic Operators
a = 10
b = 3

print("Arithmetic Operators:")
print("Addition:", a + b)
print("Subtraction:", a - b)
print("Multiplication:", a * b)
print("Division:", a / b)
print("Floor Division:", a // b)
print("Modulus:", a % b)
print("Exponent:", a ** b)

# 2. Comparison Operators
print("\nComparison Operators:")
print("Equal:", a == b)
print("Not Equal:", a != b)
print("Greater Than:", a > b)
print("Less Than:", a < b)
print("Greater Than or Equal:", a >= b)
print("Less Than or Equal:", a <= b)

# 3. Logical Operators
x = 15

print("\nLogical Operators:")
print("AND:", x > 10 and x < 20)
print("OR:", x > 20 or x < 20)
print("NOT:", not (x > 10))

# 4. Assignment Operators
number = 10

number += 5
print("\nAfter +=:", number)

number -= 3
print("After -=:", number)

number *= 2
print("After *=:", number)

number /= 4
print("After /=:", number)

# 5. Membership Operators
fruits = ["apple", "banana", "mango"]

print("\nMembership Operators:")
print("Is apple present?", "apple" in fruits)
print("Is orange absent?", "orange" not in fruits)

# 6. Identity Operators
a = [1, 2, 3]
b = a
c = [1, 2, 3]

print("\nIdentity Operators:")
print("a is b:", a is b)
print("a is c:", a is c)
print("a == c:", a == c)
