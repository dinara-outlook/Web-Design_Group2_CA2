/* Author: Dinara Stears
    Project: CA2 - Reelhouse Cinema
    Page: Tickets
    Module: Web Design and Client-Side Scripting */

// Shared filter for movie cards on What's On and Tickets
// Uses the genre and age-rating dropdowns to hide cards that do not match

var genreSelect = document.getElementById("filter-genre");
var classificationSelect = document.getElementById("filter-classification");
var clearFiltersButton = document.getElementById("clear-filters");
var noResultsMessage = document.getElementById("no-results");
var movieCards = document.getElementsByClassName("movie-card");

function filterMovies() {
    var selectedGenre = genreSelect.value;
    var selectedClassification = classificationSelect.value;
    var visibleCount = 0;

    for (var i = 0; i < movieCards.length; i++) {
        var card = movieCards[i];
        // Each card stores its genre and age rating in data attributes
        var cardGenre = card.getAttribute("data-genre");
        var cardClassification = card.getAttribute("data-classification");

        // Start as true so an empty dropdown means "show everything"
        var matchesGenre = true;
        var matchesClassification = true;

        if (selectedGenre != "" && cardGenre != selectedGenre) {
            matchesGenre = false;
        }

        if (selectedClassification != "" && cardClassification != selectedClassification) {
            matchesClassification = false;
        }

        // A card must match both filters (if a filter is chosen)
        if (matchesGenre && matchesClassification) {
            // Empty string puts the card back to its normal CSS display
            card.style.display = "";
            visibleCount = visibleCount + 1;
        } else {
            card.style.display = "none";
        }
    }

    // Show a message only when every card was hidden
    if (noResultsMessage != null) {
        if (visibleCount == 0) {
            noResultsMessage.hidden = false;
        } else {
            noResultsMessage.hidden = true;
        }
    }
}

genreSelect.addEventListener("change", filterMovies);
classificationSelect.addEventListener("change", filterMovies);

if (clearFiltersButton != null) {
    clearFiltersButton.addEventListener("click", function () {
        // Reset both dropdowns, then run the filter again to show all cards
        genreSelect.value = "";
        classificationSelect.value = "";
        filterMovies();
    });
}
