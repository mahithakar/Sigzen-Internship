
# Program 17: File Handling in Python

# 1. Writing data into a file
file = open("student.txt", "w")
file.write("Name: Mahi\n")
file.write("Course: BSc IT\n")
file.write("Subject: Python\n")
file.close()
print("Data written successfully.")

# 2. Reading data from a file
file = open("student.txt", "r")
content = file.read()
print("\nFile Content:")
print(content)
file.close()

# 3. Appending data to a file
file = open("student.txt", "a")
file.write("Semester: 5\n")
file.close()
print("Data appended successfully.")

# 4. Reading file line by line
file = open("student.txt", "r")
print("\nReading Line by Line:")
for line in file:
    print(line.strip())
file.close()

# 5. Using with statement
with open("student.txt", "r") as file:
    content = file.read()
    print("\nReading Using with:")
    print(content)

# 6. Checking file existence
import os

if os.path.exists("student.txt"):
    print("File exists.")
else:
    print("File does not exist.")

# 7. Displaying file size
if os.path.exists("student.txt"):
    print("File Size:", os.path.getsize("student.txt"), "bytes")
