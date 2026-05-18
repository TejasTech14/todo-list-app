let selectedRow = null;

function showMenu(event, row) {
    event.preventDefault();

    selectedRow = row;

    let menu = document.getElementById("contextMenu");

    menu.style.display = "block";
    menu.style.left = event.pageX + "px";
    menu.style.top = event.pageY + "px";
}

document.addEventListener("click", function () {
    document.getElementById("contextMenu").style.display = "none";
});


function editTask() {
    let cells = selectedRow.getElementsByTagName("td");

    document.getElementById("editTaskId").value =
        selectedRow.getAttribute("data-id");

    document.getElementById("editTitle").value = cells[0].innerText;
    document.getElementById("editDescription").value = cells[1].innerText;
    document.getElementById("editProgress").value = cells[2].innerText;
    document.getElementById("editCategories").value = cells[3].innerText;
    document.getElementById("editPriority").value = cells[4].innerText;

    let modal = new bootstrap.Modal(
        document.getElementById("editModal"));

    modal.show();
}
