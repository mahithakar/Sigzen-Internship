
# Program 19: Object-Oriented Programming (OOP) in Python

# 1. Creating a Class and Object
class Student:
    def display(self):
        print("Welcome to Python OOP")

student1 = Student()
student1.display()

# 2. Using Constructor (__init__)
class StudentDetails:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def show_details(self):
        print("Name:", self.name)
        print("Age:", self.age)

student2 = StudentDetails("Mahi", 21)
student2.show_details()

# 3. Encapsulation
class BankAccount:
    def __init__(self, balance):
        self.__balance = balance

    def show_balance(self):
        print("Balance:", self.__balance)

account = BankAccount(5000)
account.show_balance()

# 4. Inheritance
class Person:
    def introduce(self):
        print("I am a person.")

class Employee(Person):
    def work(self):
        print("I work in a company.")

employee = Employee()
employee.introduce()
employee.work()

# 5. Polymorphism (Method Overriding)
class Animal:
    def sound(self):
        print("Animal makes a sound.")

class Dog(Animal):
    def sound(self):
        print("Dog barks.")

animal = Animal()
dog = Dog()

animal.sound()
dog.sound()

# 6. Class Variable
class College:
    college_name = "LJ University"

    def show_college(self):
        print("College:", self.college_name)

college = College()
college.show_college()
