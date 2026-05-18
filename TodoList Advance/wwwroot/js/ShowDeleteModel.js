function showDeleteModal() {
    let title =
        selectedRow.getElementsByTagName("td")[0].innerText;

    document.getElementById("deleteMessage").innerText =
        `Do you want to delete "${title}" ?`;

    let modal = new bootstrap.Modal(
        document.getElementById("deleteModal"));

    modal.show();
}