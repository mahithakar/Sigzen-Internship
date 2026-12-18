
# Program 18: Modules and Packages in Python

# 1. Importing the math module
import math

print("Square Root:", math.sqrt(25))
print("Power:", math.pow(2, 3))
print("Factorial:", math.factorial(5))

# 2. Importing the random module
import random

print("Random Number:", random.randint(1, 10))

# 3. Importing the datetime module
import datetime

today = datetime.date.today()
print("Today's Date:", today)

# 4. Importing specific functions
from math import pi, ceil, floor

print("Value of Pi:", pi)
print("Ceiling:", ceil(4.3))
print("Floor:", floor(4.8))

# 5. Using an alias
import math as m

print("Using Alias:", m.sqrt(64))

# 6. Creating and using a user-defined module
# The math module is a built-in module.
# A user-defined module is a separate Python file
# that contains functions or variables.
