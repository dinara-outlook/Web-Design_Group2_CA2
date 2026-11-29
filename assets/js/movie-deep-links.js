/*
    Author: Nuno Nunes
    Project: CA2 - Reelhouse Cinema
    Purpose: Open the movie details named in a link, for example:
    movies.html#modal-finn-forest
*/

// Wait until the movie page has finished loading.
document.addEventListener("DOMContentLoaded", function () {
    // Get the name after # in the address bar, such as modal-finn-forest.
    var modalId = window.location.hash.slice(1);

    // If there is no name after #, there is no movie details window to open.
    if (modalId === "") {
        return;
    }

    // Find the movie details window with the same name.
    var modalElement = document.getElementById(modalId);

    // Check that the name belongs to a movie details window on this page.
    if (modalElement && modalElement.classList.contains("modal")) {
        // Tell Bootstrap to show that movie details window.
        bootstrap.Modal.getOrCreateInstance(modalElement).show();
    }
});
