let tasks=[
    {
        course:"HTML"
    },
    {
        course:"CSS"
    }
]

const form = document.getElementById("personForm")
const courseInput = document.getElementById("course")
const tableBody = document.querySelector("#dataTable tbody")
const saveBtn = document.getElementById("saveBtn")

let editIndex = null;

 form.addEventListener("submit", (e)=>{
    e.preventDefault();
     let course = courseInput.value.trim();

      if (!course) return alert("Please fill all fields!");

         if (editIndex === null) {
                tasks.push({ course:course});
        } else {
            tasks[editIndex].course = course;
            editIndex = null;
            saveBtn.textContent = "Add";
        }

      form.reset();
        displayData();
 })

 function displayData(){
    tableBody.innerHTML="";
    tasks.forEach((course,index)=>{
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${index + 1}</td>
        <td>${course.course}</td>
        <td class="action-btns">
            <button class="edit" onclick="editPerson(${index})">Edit</button>
            <button class="delete" onclick="deletePerson(${index})">Delete</button>
        </td>`;
        tableBody.appendChild(row);

    })

 }

displayData()

function editPerson(index) {
    const item = tasks[index];
    courseInput.value = item.course;
    editIndex = index;
    saveBtn.textContent = "Update";
}

function deletePerson(index) {
    if (confirm("Are you sure you want to delete this entry?")) {
        tasks.splice(index, 1);
        displayData();
    }
}