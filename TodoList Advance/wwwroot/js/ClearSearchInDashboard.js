function clearSearch() {
    let input =
        document.getElementById("searchInput");

    input.value = "";

    document.getElementById("clearSearch")
        .style.display = "none";

    searchTasks();
}