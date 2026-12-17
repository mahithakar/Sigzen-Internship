# Program 04: Type Conversion in Python

# Integer to Float
number = 10
converted_float = float(number)

print("Integer:", number)
print("Converted to Float:", converted_float)
print("Data Type:", type(converted_float))

# Float to Integer
price = 99.99
converted_int = int(price)

print("\nFloat:", price)
print("Converted to Integer:", converted_int)
print("Data Type:", type(converted_int))

# Integer to String
age = 21
converted_string = str(age)

print("\nAge:", age)
print("Converted to String:", converted_string)
print("Data Type:", type(converted_string))

# String to Integer
value = "100"
converted_number = int(value)

print("\nString:", value)
print("Converted to Integer:", converted_number)
print("Data Type:", type(converted_number))

# String to Float
amount = "250.50"
converted_amount = float(amount)

print("\nString:", amount)
print("Converted to Float:", converted_amount)
print("Data Type:", type(converted_amount))

# Checking data type using type()
print("\nOriginal Data Type:", type(age))
print("Converted Data Type:", type(converted_string))
