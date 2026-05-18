function selectionRow(row) {
    let cells = row.getElementsByTagName("td");

    document.getElementById("taskId").value = row.getAttribute("data-id");
    document.getElementById("title").value = cells[0].innerText;
    document.getElementById("description").value = cells[1].innerText;
    document.getElementById("taskProgress").value = cells[2].innerText;
    document.getElementById("taskCategories").value = cells[3].innerText;
    document.getElementById("priority").value = cells[4].innerText;

    let rows = document.querySelectorAll("tbody tr");
    rows.forEach(r => r.classList.remove("selected"));

    row.classList.add("selected");
}
