// Get input elements from HTML

const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const branchInput = document.getElementById("branch");
const collegeInput = document.getElementById("college");

const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");
const subject4Input = document.getElementById("subject4");
const subject5Input = document.getElementById("subject5");

// Get button

const calculateBtn = document.getElementById("calculateBtn");

// Get result elements

const resultName = document.getElementById("resultName");
const resultAge = document.getElementById("resultAge");
const resultBranch = document.getElementById("resultBranch");
const resultCollege = document.getElementById("resultCollege");

const totalMarks = document.getElementById("totalMarks");
const percentage = document.getElementById("percentage");
const passFail = document.getElementById("passFail");


// When Calculate button is clicked

calculateBtn.addEventListener("click", function () {

    // Get student information

    const name = nameInput.value;
    const age = Number(ageInput.value);
    const branch = branchInput.value;
    const college = collegeInput.value;


    // Get marks

    const subject1 = Number(subject1Input.value);
    const subject2 = Number(subject2Input.value);
    const subject3 = Number(subject3Input.value);
    const subject4 = Number(subject4Input.value);
    const subject5 = Number(subject5Input.value);


    // Calculate total

    const total = subject1 + subject2 + subject3 + subject4 + subject5;


    // Calculate percentage

    const percent = total / 5;


    // Check pass or fail

    let result;

    if (
        subject1 >= 40 &&
        subject2 >= 40 &&
        subject3 >= 40 &&
        subject4 >= 40 &&
        subject5 >= 40
    ) {
        result = "PASS";
    } else {
        result = "FAIL";
    }


    // Display student information

    resultName.textContent = name;
    resultAge.textContent = age;
    resultBranch.textContent = branch;
    resultCollege.textContent = college;


    // Display marks result

    totalMarks.textContent = total;
    percentage.textContent = percent.toFixed(2);
    passFail.textContent = result;

});