/* Author: Dinara Stears
    Project: CA2 - Reelhouse Cinema
    Page: Tickets
    Module: Web Design and Client-Side Scripting */

// tickets.js - booking calculator for the Tickets page

// Film array used by the booking steps (info copied from movies.html)
var films = [
    {
        id: "last-lightkeeper",
        title: "The Last Lightkeeper (12A)",
        days: ["FRI", "SAT", "SUN", "TUE"],
        times: ["14:00", "19:15"]
    },
    {
        id: "ballymore",
        title: "The Great Ballymore Mix-Up (12A)",
        days: ["FRI", "SAT", "SUN", "WED"],
        times: ["12:30", "17:15"]
    },
    {
        id: "seventh-moon",
        title: "Beyond the Seventh Moon (12A)",
        days: ["FRI", "SAT", "MON", "THU"],
        times: ["14:15", "19:30"]
    },
    {
        id: "hollow-house",
        title: "The Hollow House (16)",
        days: ["FRI", "SAT", "SUN"],
        times: ["15:15", "19:45"]
    },
    {
        id: "finn-forest",
        title: "Finn and the Floating Forest (G)",
        days: ["SAT", "SUN", "WED"],
        times: ["12:00"]
    },
    {
        id: "midnight-pursuit",
        title: "Midnight Pursuit (15A)",
        days: ["FRI", "SAT", "MON", "TUE"],
        times: ["14:45", "19:30"]
    },
    {
        id: "letters-paris",
        title: "Letters from Paris (PG)",
        days: ["SUN", "TUE", "THU"],
        times: ["12:00"]
    },
    {
        id: "13th-passenger",
        title: "The Thirteenth Passenger (15A)",
        days: ["FRI", "SAT", "SUN", "THU"],
        times: ["13:00", "17:30"]
    },
    {
        id: "ash-gold",
        title: "The Kingdom of Ash and Gold (12A)",
        days: ["SAT", "SUN", "MON", "WED"],
        times: ["16:30"]
    },
    {
        id: "harbour-secrets",
        title: "Harbour of Secrets (12A)",
        days: ["MON", "TUE", "WED", "THU"],
        times: ["17:00"]
    }
];

var currentStep = 1;
var totalSteps = 5;

var filmField = document.getElementById("movie");
var dateField = document.getElementById("date");
var timeField = document.getElementById("showtime");
var totalTicketsText = document.getElementById("total-tickets");
var totalPriceText = document.getElementById("total-price");
var bookingForm = document.getElementById("booking-form");
var bookingFooter = document.getElementById("booking-footer");
var confirmationBox = document.getElementById("confirmation-panel");
var confirmationThanks = document.getElementById("confirmation-thanks");
var confirmationDetails = document.getElementById("confirmation-details");
var confirmationTotal = document.getElementById("confirmation-total");
var stepErrorBox = document.getElementById("booking-step-error");
var dateHint = document.getElementById("date-hint");
var timeHint = document.getElementById("time-hint");
var backButton = document.getElementById("booking-back-btn");
var nextButton = document.getElementById("booking-next-btn");

// Reads a string input and turns it into a number (never below 0)
function getQuantity(id) {
    var value = parseInt(document.getElementById(id).value, 10);
    if (isNaN(value) || value < 0) {
        return 0;
    }
    return value;
}

// Keep quantity inputs within their min/max
function fixQuantity(input) {
    var value = parseInt(input.value, 10);
    var min = parseInt(input.getAttribute("min"), 10);
    var max = parseInt(input.getAttribute("max"), 10);

    /*if (isNaN(min)) {
        min = 0;
    }*/

    if (isNaN(value) || value < min) { // if the value is not a number or the value is less than the min, set the value to the min
        input.value = min;
        return;
    }

    if (!isNaN(max) && value > max) {
        input.value = max;
    }
}

// Showtime is bookable if it is in the future
function isShowtimeBookable(dateValue, timeValue) {
    var showStart = new Date(dateValue + "T" + timeValue + ":00"); // build a new date object for the show start time by concatenating the date and time values
    return showStart >= Date.now();
}

// Date has bookable showtimes if it has at least one showtime that is in the future
function dateHasBookableShowtimes(film, dateValue) {
    for (var i = 0; i < film.times.length; i++) {
        if (isShowtimeBookable(dateValue, film.times[i])) {
            return true;
        }
    }
    return false;
}

// Gets the film object that matches the selected film id from the array
function getSelectedFilm() {
    for (var i = 0; i < films.length; i++) {
        if (films[i].id == filmField.value) {
            return films[i];
        }
    }
}

function clearStepError() {
    stepErrorBox.hidden = true;
    stepErrorBox.textContent = "";
}

function showStepError(message) {
    stepErrorBox.hidden = false;
    stepErrorBox.textContent = message;
}

function countTickets() {
    var adultMealDeal = getQuantity("deal-adult-med");
    var midweekMealDeal = getQuantity("deal-adult-midweek");
    var studentMealDeal = getQuantity("deal-student");
    var adult = getQuantity("adult");
    var child = getQuantity("child");
    var student = getQuantity("student");
    var senior = getQuantity("oap");
    var family = getQuantity("family");

    return adultMealDeal + midweekMealDeal + studentMealDeal +
        adult + child + student + senior + (family * 4); // Family counts as 4 people
}

function countExtras() {
    return getQuantity("glasses-3d") +
        getQuantity("large-popcorn") +
        getQuantity("medium-popcorn") +
        getQuantity("nacho-meal") +
        getQuantity("sweet-pack");
}

// Price calculator and footer summary

function updateTotal() {
    var adultMealDeal = getQuantity("deal-adult-med");
    var midweekMealDeal = getQuantity("deal-adult-midweek");
    var studentMealDeal = getQuantity("deal-student");
    var adult = getQuantity("adult");
    var child = getQuantity("child");
    var student = getQuantity("student");
    var senior = getQuantity("oap");
    var family = getQuantity("family");

    var glasses3d = getQuantity("glasses-3d");
    var largePopcorn = getQuantity("large-popcorn");
    var mediumPopcorn = getQuantity("medium-popcorn");
    var nachoMeal = getQuantity("nacho-meal");
    var sweetPack = getQuantity("sweet-pack");

    var totalTickets = countTickets();

    var totalPrice =
        (adultMealDeal * 18.00) +
        (midweekMealDeal * 15.00) +
        (studentMealDeal * 16.00) +
        (adult * 10.00) +
        (child * 5.00) +
        (student * 9.00) +
        (senior * 9.00) +
        (family * 28.00) +
        (glasses3d * 4.00) +
        (largePopcorn * 12.00) +
        (mediumPopcorn * 10.00) +
        (nachoMeal * 12.00) +
        (sweetPack * 5.00);

    totalTicketsText.textContent = totalTickets;
    totalPriceText.textContent = totalPrice;

    updateSummary();
}

function updateSummary() {
    var film = getSelectedFilm();
    var summaryFilm = document.getElementById("summary-film");
    var summaryDateAndTime = document.getElementById("summary-datetime");
    var summaryExtras = document.getElementById("summary-extras");

    if (!film) {
        summaryFilm.textContent = "No film selected";
    } else {
        summaryFilm.textContent = film.title;
    }

    // only show date and time if both are set
    if (dateField.value != "" && timeField.value != "") {
        summaryDateAndTime.textContent = dateField.value + " at " + timeField.value;
    } else if (dateField.value != "") {
        summaryDateAndTime.textContent = dateField.value;
    } else {
        summaryDateAndTime.textContent = "Date & time not set";
    }

    var extrasCount = countExtras();
    if (extrasCount == 0) {
        summaryExtras.textContent = "None";
    } else {
        summaryExtras.textContent = extrasCount;
    }
}

// Step 1: Choosing a film

function selectFilm(filmId) {
    if (!filmId) {
        return;
    }

    filmField.value = filmId;

    var filmButtons = document.getElementsByClassName("movie-card");
    for (var i = 0; i < filmButtons.length; i++) {
        var button = filmButtons[i];
        if (button.getAttribute("data-film-id") == filmId) {
            button.classList.add("is-selected");
        } else {
            button.classList.remove("is-selected");
        }
    }

    dateField.value = "";
    timeField.value = "";
    updateDateChoices();
    hideTimeChoices();
    updateTotal();
    clearStepError();
}

var filmButtons = document.getElementsByClassName("movie-card");
for (var i = 0; i < filmButtons.length; i++) {
    filmButtons[i].addEventListener("click", function () {
        selectFilm(this.getAttribute("data-film-id"));
    });
}

// Step 2: Date and time

var dateLocale = "en-IE";

// YYYY-MM-DD for the hidden field (en-CA formats dates this way)
function formatDateValue(date) {
    return date.toLocaleDateString("en-CA");
}

// Label shown on the button, e.g. "Sun 29 Nov"
function formatDateLabel(date) {
    return date.toLocaleDateString(dateLocale, {
        weekday: "short",
        day: "numeric",
        month: "short"
    }).replace(",", "");
}

// MON, TUE, ... to match the film.days values
function formatDayCode(date) {
    return date.toLocaleDateString(dateLocale, { weekday: "short" }).toUpperCase();
}

// Build date buttons for today and the next 6 days
function buildDateButtons() {
    var dateButtonsContainer = document.getElementById("date-buttons");
    dateButtonsContainer.innerHTML = "";

    var today = new Date();

    for (var i = 0; i < 7; i++) {
        var date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
        var button = document.createElement("button");
        button.type = "button";
        button.className = "choice-btn date-choice";
        button.setAttribute("data-date", formatDateValue(date));
        button.setAttribute("data-day", formatDayCode(date));
        button.hidden = true;
        button.textContent = formatDateLabel(date);

        button.addEventListener("click", function () {
            selectDate(this.getAttribute("data-date"));
        });

        dateButtonsContainer.appendChild(button);
    }
}

// Only show date buttons for weekdays this film actually plays,
// and skip dates where every showtime started in the past
function updateDateChoices() {
    var film = getSelectedFilm();
    var dateButtons = document.getElementsByClassName("date-choice");
    var visibleCount = 0;
    var selectedDateStillVisible = false;

    for (var i = 0; i < dateButtons.length; i++) {
        var button = dateButtons[i];
        var weekday = button.getAttribute("data-day");
        var dateValue = button.getAttribute("data-date");
        var filmPlaysOnThisDay = false;

        button.classList.remove("is-selected");
        button.hidden = true;

        if (film) {
            for (var d = 0; d < film.days.length; d++) {
                if (film.days[d] == weekday) {
                    filmPlaysOnThisDay = true;
                }
            }
        }

        if (filmPlaysOnThisDay == true && dateHasBookableShowtimes(film, dateValue)) {
            button.hidden = false;
            visibleCount = visibleCount + 1;

            if (dateField.value == dateValue) {
                button.classList.add("is-selected");
                selectedDateStillVisible = true;
            }
        }
    }

    if (dateField.value != "" && selectedDateStillVisible == false) {
        dateField.value = "";
        timeField.value = "";
        hideTimeChoices();
        updateSummary();
    }

    if (!film) {
        dateHint.textContent = "Select a film first.";
        dateHint.hidden = false;
    } else if (visibleCount == 0) {
        dateHint.textContent = "No upcoming dates available for this film.";
        dateHint.hidden = false;
    } else {
        dateHint.hidden = true;
    }
}

function selectDate(dateValue) {
    dateField.value = dateValue;

    var dateButtons = document.getElementsByClassName("date-choice");
    for (var i = 0; i < dateButtons.length; i++) {
        if (dateButtons[i].getAttribute("data-date") == dateValue) {
            dateButtons[i].classList.add("is-selected");
        } else {
            dateButtons[i].classList.remove("is-selected");
        }
    }

    timeField.value = "";
    updateTimeChoices();
    updateSummary();
    clearStepError();
}

// Clear and hide all time buttons until a date is chosen
function hideTimeChoices() {
    timeHint.textContent = "Pick a date first to see available times.";
    timeHint.hidden = false;

    var timeButtons = document.getElementsByClassName("time-choice");
    for (var i = 0; i < timeButtons.length; i++) {
        timeButtons[i].hidden = true;
        timeButtons[i].classList.remove("is-selected");
        timeButtons[i].setAttribute("data-time", "");
        timeButtons[i].textContent = "";
    }
}

// Fill the time buttons from the selected film's showtimes
// (hides any that started in the past)
function updateTimeChoices() {
    var film = getSelectedFilm();
    var timeButtons = document.getElementsByClassName("time-choice");
    var visibleCount = 0;
    var selectedTimeStillVisible = false;

    if (!film || dateField.value == "") {
        hideTimeChoices();
        return;
    }

    for (var i = 0; i < timeButtons.length; i++) {
        timeButtons[i].hidden = true;
        timeButtons[i].classList.remove("is-selected");
        timeButtons[i].setAttribute("data-time", "");
        timeButtons[i].textContent = "";
    }

    for (var t = 0; t < film.times.length; t++) {
        var time = film.times[t];

        if (isShowtimeBookable(dateField.value, time) && visibleCount < timeButtons.length) {
            var button = timeButtons[visibleCount];
            button.setAttribute("data-time", time);
            button.textContent = time;
            button.hidden = false;

            if (timeField.value == time) {
                button.classList.add("is-selected");
                selectedTimeStillVisible = true;
            }

            visibleCount = visibleCount + 1;
        }
    }

    if (timeField.value != "" && selectedTimeStillVisible == false) {
        timeField.value = "";
        updateSummary();
    }

    if (visibleCount == 0) {
        timeHint.textContent = "No upcoming showtimes left for this date.";
        timeHint.hidden = false;
    } else {
        timeHint.hidden = true;
    }
}

function selectTime(timeValue) {
    timeField.value = timeValue;

    var timeButtons = document.getElementsByClassName("time-choice");
    for (var i = 0; i < timeButtons.length; i++) {
        if (timeButtons[i].getAttribute("data-time") == timeValue) {
            timeButtons[i].classList.add("is-selected");
        } else {
            timeButtons[i].classList.remove("is-selected");
        }
    }

    updateSummary();
    clearStepError();
}

var timeButtons = document.getElementsByClassName("time-choice");
for (var i = 0; i < timeButtons.length; i++) {
    timeButtons[i].addEventListener("click", function () {
        selectTime(this.getAttribute("data-time"));
    });
}

// Moving between steps

// Show one step panel and hide the others
function showStep(stepNumber) {
    currentStep = stepNumber;

    for (var i = 1; i <= totalSteps; i++) {
        var stepPanel = document.getElementById("step-" + i);
        if (i == stepNumber) {
            stepPanel.hidden = false;
        } else {
            stepPanel.hidden = true;
        }
    }

    confirmationBox.hidden = true;
    bookingForm.hidden = false;
    bookingFooter.hidden = false;

    // Back is hidden on the first step. Next becomes Confirm on the last step
    if (stepNumber == 1) {
        backButton.hidden = true;
    } else {
        backButton.hidden = false;
    }

    if (stepNumber == totalSteps) {
        nextButton.textContent = "Confirm booking";
    } else {
        nextButton.textContent = "Next";
    }

    // Refresh date/time choices when the user reaches that step.
    if (stepNumber == 2) {
        updateDateChoices();
        if (dateField.value != "") {
            updateTimeChoices();
        } else {
            hideTimeChoices();
        }
    }

    if (stepNumber == 3) {
        updateTotal();
    }

    clearStepError();
}

function showConfirmation() {
    var film = getSelectedFilm();
    var email = document.getElementById("email").value;

    if (email != "") {
        confirmationThanks.textContent = "Thank you, " + email + ".";
    } else {
        confirmationThanks.textContent = "Thank you.";
    }

    confirmationDetails.textContent =
        "Your " + totalTicketsText.textContent + " ticket(s) for " + film.title +
        " on " + dateField.value + " at " + timeField.value + " are reserved.";

    confirmationTotal.textContent =
        "Total paid: €" + totalPriceText.textContent;

    bookingForm.hidden = true;
    bookingFooter.hidden = true;
    confirmationBox.hidden = false;
    clearStepError();
}

// Step validation

function validateFilm() {
    if (filmField.value == "") {
        showStepError("Please select a film to continue.");
        return false;
    }
    return true;
}

function validateDateAndTime() {
    if (dateField.value == "") {
        showStepError("Please select a date.");
        return false;
    }
    if (timeField.value == "") {
        showStepError("Please select a showtime.");
        return false;
    }
    if (isShowtimeBookable(dateField.value, timeField.value) == false) {
        showStepError("That showtime has already started. Please choose another."); // this should only ever happen if the user takes too long to select a date and time
        timeField.value = "";
        updateTimeChoices();
        updateSummary();
        return false;
    }
    return true;
}

function validateTickets() {
    var quantityBoxes = document.getElementsByClassName("quantity");
    for (var i = 0; i < quantityBoxes.length; i++) {
        fixQuantity(quantityBoxes[i]);
    }
    updateTotal();

    var ticketCount = countTickets();
    if (ticketCount == 0) {
        showStepError("Please choose at least one ticket.");
        return false;
    }
    return true;
}

// Cardholder names: letters, spaces, hyphens and apostrophes only (no digits)
function isValidCardName(name) {
    cardNamePattern = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]*$/;
    return cardNamePattern.test(name);
}

function validateExtras() {
    var quantityBoxes = document.getElementsByClassName("quantity");
    for (var i = 0; i < quantityBoxes.length; i++) {
        fixQuantity(quantityBoxes[i]);
    }
    updateTotal();
    return true;
}

// Basic email shape: text@text.text
function isValidEmail(email) {
    emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Expiry must look like MM/YY (month 01-12)
function isValidExpiry(expiry) {
    expiryPattern = /^(0[1-9]|1[0-2])\/\d{2}$/;
    return expiryPattern.test(expiry);
}

function validateEmailAndPayment() {
    var email = document.getElementById("email").value.trim();
    var cardName = document.getElementById("card-name").value.trim();
    var cardNumber = document.getElementById("card-number").value.trim();
    var cardExpiry = document.getElementById("card-expiry").value.trim();
    var cardSecurityCode = document.getElementById("card-cvv").value.trim();

    if (email == "") {
        showStepError("Please enter your email.");
        return false;
    }
    if (isValidEmail(email) == false) {
        showStepError("Please enter a valid email address (for example name@example.com).");
        return false;
    }

    if (cardName == "") {
        showStepError("Please enter the cardholder name.");
        return false;
    }
    if (isValidCardName(cardName) == false) {
        showStepError("Cardholder name can only contain letters (no numbers).");
        return false;
    }

    // Allow optional spaces between digit groups
    var cardDigits = cardNumber.replace(/\s/g, "");
    if (cardDigits == "") {
        showStepError("Please enter the card number.");
        return false;
    }
    cardDigitsPattern = /^\d{16}$/;
    if (cardDigitsPattern.test(cardDigits) == false) {
        showStepError("Please enter a card number with 16 digits.");
        return false;
    }

    if (cardExpiry == "") {
        showStepError("Please enter the card expiry date.");
        return false;
    }
    if (isValidExpiry(cardExpiry) == false) {
        showStepError("Please enter expiry as MM/YY (for example 03/28).");
        return false;
    }

    if (cardSecurityCode == "") {
        showStepError("Please enter the CVV security code.");
        return false;
    }
    if (/^\d{3}$/.test(cardSecurityCode) == false) {
        showStepError("Please enter a CVV with 3 digits.");
        return false;
    }

    return true;
}

function validateCurrentStep() {
    if (currentStep == 1) {
        return validateFilm();
    }
    if (currentStep == 2) {
        return validateDateAndTime();
    }
    if (currentStep == 3) {
        return validateTickets();
    }
    if (currentStep == 4) {
        return validateExtras();
    }
    if (currentStep == 5) {
        return validateEmailAndPayment();
    }
    return true;
}

function resetBooking() {
    bookingForm.reset();
    filmField.value = "";
    dateField.value = "";
    timeField.value = "";

    var filmButtons = document.getElementsByClassName("movie-card");
    for (var i = 0; i < filmButtons.length; i++) {
        filmButtons[i].classList.remove("is-selected");
    }

    // Clear genre and age rating filters
    document.getElementById("filter-genre").value = "";
    document.getElementById("filter-classification").value = "";
    filterMovies();
    updateFilmCarouselButtons();

    hideTimeChoices();
    updateDateChoices();
    updateTotal();
    showStep(1);
}

// Next only advances if the current step is valid. The last step shows confirmation
function goNextStep() {
    if (validateCurrentStep() == false) {
        return;
    }

    if (currentStep < totalSteps) {
        showStep(currentStep + 1);
        return;
    }

    showConfirmation();
}

function goBackStep() {
    if (currentStep > 1) {
        showStep(currentStep - 1);
    }
}

// Event listeners

var quantityBoxes = document.getElementsByClassName("quantity");
for (var i = 0; i < quantityBoxes.length; i++) {
    quantityBoxes[i].addEventListener("input", function () {
        fixQuantity(this);
        updateTotal();
        clearStepError();
    });
}

backButton.addEventListener("click", function (event) {
    event.preventDefault();
    goBackStep();
});

nextButton.addEventListener("click", function (event) {
    event.preventDefault();
    goNextStep();
});

document.getElementById("book-another-btn").addEventListener("click", function () {
    resetBooking();
});

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
});

// Film carousel: scroll the film picker left or right
var filmPicker = document.getElementById("film-picker");
var filmCarouselPrev = document.getElementById("film-carousel-prev");
var filmCarouselNext = document.getElementById("film-carousel-next");

// About one movie card width
var filmCarouselScrollAmount = 160;

// Turn the left/right arrows off when you cannot scroll any further.
function updateFilmCarouselButtons() {
    var atStart = filmPicker.scrollLeft == 0;
    var atEnd = filmPicker.scrollLeft + filmPicker.clientWidth >= filmPicker.scrollWidth;

    filmCarouselPrev.disabled = atStart;
    filmCarouselNext.disabled = atEnd;
}

filmCarouselPrev.addEventListener("click", function () {
    filmPicker.scrollLeft = filmPicker.scrollLeft - filmCarouselScrollAmount;
    updateFilmCarouselButtons();
});

filmCarouselNext.addEventListener("click", function () {
    filmPicker.scrollLeft = filmPicker.scrollLeft + filmCarouselScrollAmount;
    updateFilmCarouselButtons();
});

filmPicker.addEventListener("scroll", function () {
    updateFilmCarouselButtons();
});

var filterGenre = document.getElementById("filter-genre");
var filterClassification = document.getElementById("filter-classification");
var clearFiltersBtn = document.getElementById("clear-filters");

filterGenre.addEventListener("change", updateFilmCarouselButtons);
filterClassification.addEventListener("change", updateFilmCarouselButtons);
clearFiltersBtn.addEventListener("click", updateFilmCarouselButtons);

window.addEventListener("resize", updateFilmCarouselButtons);

buildDateButtons();
updateTotal();
showStep(1); // Start on step 1
updateFilmCarouselButtons();
