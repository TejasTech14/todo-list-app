function searchTasks() {
    let input =
        document.getElementById("searchInput");

    let filter =
        input.value.toLowerCase();

    let rows =
        document.querySelectorAll("tbody tr");

    let clearBtn =
        document.getElementById("clearSearch");

    // Show or hide X button
    if (filter.length > 0) {
        clearBtn.style.display = "block";
    }
    else {
        clearBtn.style.display = "none";
    }

    // Search rows
    rows.forEach(row => {
        let text =
            row.innerText.toLowerCase();

        if (text.includes(filter)) {
            row.style.display = "";
        }
        else {
            row.style.display = "none";
        }
    });
}
