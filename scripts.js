// Add your API endpoint here
var API_ENDPOINT = "https://dl5jbca5s4.execute-api.ap-south-1.amazonaws.com/empapi";

// AJAX POST request to save employee data
document.getElementById("saveemployee").onclick = function(){
    var inputData = {
        "employeeid": $('#employeeid').val(),
        "name": $('#name').val(),
        "department": $('#department').val(),
        "salary": $('#salary').val()
    };
    $.ajax({
        url: API_ENDPOINT,
        type: 'POST',
        data:  JSON.stringify(inputData),
        contentType: 'application/json; charset=utf-8',
        success: function (response) {
            document.getElementById("EmployeeSaved").innerHTML = "Employee Data Saved!";
            resetForm();
            getEmployees();
        },
        error: function () {
            alert("Error saving Employee data.");
        }
    });
}

// AJAX PUT request to update employee data

document.getElementById("updateemployee").onclick = function(){

    var updateData = {
        "employeeid": $('#employeeid').val(),
        "name": $('#name').val(),
        "department": $('#department').val(),
        "salary": $('#salary').val()
    };

    $.ajax({
        url: API_ENDPOINT,
        type: 'PUT',
        data: JSON.stringify(updateData),
        contentType: 'application/json',
        success: function(response){
            alert("Employee Updated Successfully!")
	// Reset form + refresh table
               resetForm();
    getEmployees();
        },
        error: function(){
            alert("Error updating employee");
        }
    });
};



// DELETE EMPLOYEE (DELETE) — From Delete Button

document.getElementById("deleteemployee").onclick = function(){

    var deleteData = {
        "employeeid": $('#employeeid').val()
    };

    $.ajax({
        url: API_ENDPOINT,
        type: 'DELETE',
        data: JSON.stringify(deleteData),
        contentType: 'application/json',
        success: function(response){
            alert("Employee Deleted Successfully!");
            $("#getemployees").click(); 
        },
        error: function(){
            alert("Error deleting employee");
        }
    });
};

// --------------Table Rendering Function---------------------
function renderTable() {
    $('#EmployeeTable tbody').empty();

    let start = (currentPage - 1) * rowsPerPage;
    let end = start + rowsPerPage;

    let rowsToDisplay = filteredData.slice(start, end);

    rowsToDisplay.forEach(function(data){
        $("#EmployeeTable tbody").append(`
            <tr>
                <td>${data.employeeid}</td>
                <td>${data.name}</td>
                <td>${data.department}</td>
                <td>${data.salary}</td>

                <td class="action-btns">
                    <button class="edit-btn" onclick="loadEmployee('${data.employeeid}', '${data.name}', '${data.department}', '${data.salary}')">Edit</button>
                    <button class="delete-btn" onclick="deleteEmployee('${data.employeeid}')">Delete</button>
                </td>
            </tr>
        `);
    });
}

// ----------------Pagination Rendering Function----------------------
function renderPagination() {
    let totalPages = Math.ceil(filteredData.length / rowsPerPage);

    let html = "";

    // previous button
    html += `<button onclick="changePage(${currentPage - 1})" ${currentPage == 1 ? "disabled" : ""}>Prev</button>`;

    // page numbers
    for (let i = 1; i <= totalPages; i++) {
        html += `<button onclick="changePage(${i})" style="${i == currentPage ? 'background:#1a73e8;color:white;' : ''}">${i}</button>`;
    }

    // next button
    html += `<button onclick="changePage(${currentPage + 1})" ${currentPage == totalPages ? "disabled" : ""}>Next</button>`;

    document.getElementById("pagination").innerHTML = html;
}

//-----Change Page Function---------------------
function changePage(page) {
    let totalPages = Math.ceil(filteredData.length / rowsPerPage);

    if (page < 1 || page > totalPages) return;

    currentPage = page;
    renderTable();
    renderPagination();
}

//----------- Search Logic -----------------------------

document.getElementById("searchBox").addEventListener("keyup", function() {
    const query = this.value.toLowerCase();

    filteredData = employeeData.filter(emp =>
        emp.employeeid.toLowerCase().includes(query) ||
        emp.name.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query) ||
        emp.salary.toString().includes(query)
    );

    currentPage = 1;
    renderTable();
    renderPagination();
});

function getEmployees() {
    $.ajax({
        url: API_ENDPOINT,
        type: 'GET',
        success: function (response) {
            employeeData = response;
            filteredData = employeeData;
            currentPage = 1;
            renderTable();
            renderPagination();
        },
        error: function () {
            alert("Error retrieving employee data.");
        }
    });
}

function resetForm() {
    $('#employeeid').val("").prop("readonly", false);
    $('#name').val("");
    $('#department').val("");
    $('#salary').val("");

    $("#saveemployee").show();
    $("#updateemployee").hide();
    $("#cancelemployee").hide();
}


function loadEmployee(id, name, department, salary){
    $('#employeeid').val(id).prop("readonly", true);
    $('#name').val(name);
    $('#department').val(department);
    $('#salary').val(salary);

    // Switch to update mode
    $("#saveemployee").hide();
    $("#updateemployee").show();
    $("#cancelemployee").show();
}

// ----------------------------------------------
// HELPER FUNCTION — DELETE FROM TABLE BUTTON
// ----------------------------------------------
function deleteEmployee(id){
    $.ajax({
        url: API_ENDPOINT,
        type: "DELETE",
        data: JSON.stringify({ employeeid: id }),
        contentType: "application/json",

        success: function(){
            alert("Employee deleted!");
            $("#getemployees").click();  
        },

        error: function(){
            alert("Error deleting employee");
        }
    });
}

document.getElementById("cancelemployee").onclick = resetForm;
