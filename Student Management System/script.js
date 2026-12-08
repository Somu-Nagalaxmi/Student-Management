function addStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let department = document.getElementById("department").value;

    if(name === "" || roll === "" || department === ""){
        alert("Please fill all fields");
        return;
    }

    let table = document.getElementById("studentList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = roll;
    row.insertCell(2).innerHTML = department;

    let action = row.insertCell(3);
    action.innerHTML = "<button onclick='deleteStudent(this)'>Delete</button>";

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("department").value = "";
}

function deleteStudent(btn){
    btn.parentElement.parentElement.remove();
}