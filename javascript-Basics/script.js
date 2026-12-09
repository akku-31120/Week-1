// Exercise 1: Arrays - Student Names

let students = ["Aman", "Riya", "Neha", "Rahul", "Priya"];

function showStudents() {
    document.getElementById("students").innerText =
        students.join(", ");
}


// Exercise 2: Find Largest Number

let numbers = [10, 25, 5, 80, 40];

function showLargest() {
    let largest = Math.max(...numbers);

    document.getElementById("largest").innerText =
        "Largest Number: " + largest;
}


// Exercise 3: Sum of Numbers

function showSum() {
    let total = numbers.reduce((sum, num) => sum + num, 0);

    document.getElementById("sum").innerText =
        "Total Sum: " + total;
}


// Exercise 4: Student Object

let student = {
    name: "Neha",
    age: 22,
    course: "Web Development"
};

function showStudent() {
    document.getElementById("student").innerText =
        "Name: " + student.name +
        ", Age: " + student.age +
        ", Course: " + student.course;
}


// Exercise 5: Employee Object

let employee = {
    name: "Rahul",
    salary: 20000
};

function showEmployee() {
    employee.salary = 25000;

    document.getElementById("employee").innerText =
        "Name: " + employee.name +
        ", Updated Salary: " + employee.salary;
}


// Exercise 6: Addition Function

function add(a, b) {
    return a + b;
}

function showAddition() {
    let result = add(10, 20);

    document.getElementById("addition").innerText =
        "Addition: " + result;
}


// Exercise 7: Even or Odd

function checkNumber() {
    let num = Number(document.getElementById("numberInput").value);

    if (document.getElementById("numberInput").value === "") {
        document.getElementById("result").innerText =
            "Please enter a number";
        return;
    }

    if (num % 2 === 0) {
        document.getElementById("result").innerText =
            num + " is Even";
    } else {
        document.getElementById("result").innerText =
            num + " is Odd";
    }
}


// Exercise 8: Change Text

function changeText() {
    document.getElementById("demo").innerText =
        "JavaScript is working successfully!";
}


// Exercise 9: Change Background

function changeBackground() {
    document.body.style.backgroundColor = "#d1fae5";
}


// Exercise 10: Counter

let count = 0;

function increase() {
    count++;
    document.getElementById("counter").innerText = count;
}

function decrease() {
    count--;
    document.getElementById("counter").innerText = count;
}

function resetCounter() {
    count = 0;
    document.getElementById("counter").innerText = count;
}