# Program 13: Functions in Python

# 1. Simple Function
def greet():
    print("Hello! Welcome to Python.")

greet()

# 2. Function with Parameters
def greet_user(name):
    print("Hello", name)

greet_user("Mahi")

# 3. Function with Multiple Parameters
def add_numbers(a, b):
    result = a + b
    print("Addition:", result)

add_numbers(10, 20)

# 4. Function with Return Statement
def multiply(a, b):
    return a * b

result = multiply(5, 4)
print("Multiplication:", result)

# 5. Default Arguments
def introduce(name, city="Ahmedabad"):
    print("My name is", name, "and I live in", city)

introduce("Mahi")
introduce("Riya", "Vadodara")

# 6. Keyword Arguments
def student_details(name, age):
    print("Name:", name)
    print("Age:", age)

student_details(age=21, name="Mahi")

# 7. Variable-Length Arguments (*args)
def calculate_sum(*numbers):
    total = sum(numbers)
    print("Total:", total)

calculate_sum(10, 20, 30, 40)

# 8. Keyword Variable-Length Arguments (**kwargs)
def display_details(**details):
    for key, value in details.items():
        print(key, ":", value)

display_details(name="Mahi", course="BSc IT", city="Ahmedabad")

# 9. Local and Global Variables
message = "Welcome to Python"

def show_message():
    local_message = "Learning Functions"
    print(message)
    print(local_message)

show_message()
