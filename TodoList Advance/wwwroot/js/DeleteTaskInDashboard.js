function deleteTask() {
    let id = document.getElementById("taskId").value;

    if (!id || id == "0") {
        alert("Please select a task first!");
        return;
    }

    if (confirm("Are you sure you want to delete this task?")) {
        window.location.href = "/TodoList/Delete/" + id;
    }
}