/* Author: Dinara Stears
    Project: CA2 - Reelhouse Cinema
    Page: Movies
    Module: Web Design and Client-Side Scripting */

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
        var cardGenre = card.getAttribute("data-genre");
        var cardClassification = card.getAttribute("data-classification");

        var matchesGenre = true;
        var matchesClassification = true;

        if (selectedGenre !== "") {
            matchesGenre = (cardGenre === selectedGenre);
        }

        if (selectedClassification !== "") {
            matchesClassification = (cardClassification === selectedClassification);
        }

        if (matchesGenre && matchesClassification) {
            card.style.display = "";
            visibleCount = visibleCount + 1;
        } else {
            card.style.display = "none";
        }
    }

    if (noResultsMessage !== null) {
        if (visibleCount === 0) {
            noResultsMessage.hidden = false;
        } else {
            noResultsMessage.hidden = true;
        }
    }
}

genreSelect.addEventListener("change", filterMovies);
classificationSelect.addEventListener("change", filterMovies);

if (clearFiltersButton !== null) {
    clearFiltersButton.addEventListener("click", function () {
        genreSelect.value = "";
        classificationSelect.value = "";
        filterMovies();
    });
}
