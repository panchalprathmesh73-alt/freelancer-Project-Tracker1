


const projectForm = document.getElementById("projectForm");

const clientNameControl = document.getElementById("clientName");
const projectNameControl = document.getElementById("projectName");
const budgetControl = document.getElementById("budget");
const deadlineControl = document.getElementById("deadline");
const statusControl = document.getElementById("status");

const submitBtn = document.getElementById("submitBtn");




const onProjectAdd = (eve) => {

    eve.preventDefault();

    let projectObj = {
        projectId: Date.now(),
        clientName: clientNameControl.value,
        projectName: projectNameControl.value,
        budget: budgetControl.value,
        deadline: deadlineControl.value,
        status: statusControl.value
    };


    projectArr.push(projectObj);
    saveToLocalStorage();
   createcards(projectArr);
   projectForm.reset();

    Swal.fire(
        "Success!",
        "Project Added Successfully!",
        "success"
    );

};


projectForm.addEventListener("submit", onProjectAdd);