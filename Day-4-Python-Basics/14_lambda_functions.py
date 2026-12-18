
# Program 14: Lambda Functions in Python

# 1. Simple Lambda Function
square = lambda x: x * x
print("Square:", square(5))

# 2. Lambda with Two Arguments
add = lambda a, b: a + b
print("Addition:", add(10, 20))

# 3. Lambda with Conditional Expression
check_even = lambda n: "Even" if n % 2 == 0 else "Odd"
print("Number is:", check_even(7))

# 4. Lambda with map()
numbers = [1, 2, 3, 4, 5]
squares = list(map(lambda x: x * x, numbers))
print("Squares:", squares)

# 5. Lambda with filter()
even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
print("Even Numbers:", even_numbers)

# 6. Lambda with sorted()
students = [("Riya", 85), ("Mahi", 92), ("Amit", 78)]
sorted_students = sorted(students, key=lambda student: student[1])
print("Sorted Students:", sorted_students)
