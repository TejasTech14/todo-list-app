function confirmDelete() {
    let id = selectedRow.getAttribute("data-id");

    window.location.href = "/TodoList/Delete/" + id;
}