# Program 06: Conditional Statements in Python

# 1. Simple if statement
age = 21

if age >= 18:
    print("You are eligible to vote.")

# 2. If-else statement
number = 7

if number % 2 == 0:
    print("Number is Even")
else:
    print("Number is Odd")

# 3. If-elif-else statement
marks = 85

if marks >= 90:
    print("Grade A+")
elif marks >= 80:
    print("Grade A")
elif marks >= 70:
    print("Grade B")
elif marks >= 60:
    print("Grade C")
else:
    print("Need Improvement")

# 4. Nested if statement
username = "mahi"
password = "python123"

if username == "mahi":
    if password == "python123":
        print("Login Successful")
    else:
        print("Incorrect Password")
else:
    print("Incorrect Username")

# 5. Multiple conditions
temperature = 30

if temperature >= 25 and temperature <= 35:
    print("Weather is Warm")
else:
    print("Weather is Not Warm")
