// booking calculator for the tickets page

// grab the main bits of the page we need
const movieSelect = document.getElementById("movie");
const totalTicketsSpan = document.getElementById("total-tickets");
const totalPriceSpan = document.getElementById("total-price");
const bookingForm = document.getElementById("booking-form");
const confirmationBox = document.getElementById("confirmation-message");

// gets the number from an input (turns the text into a number)
function getQuantity(id) {
    return parseInt(document.getElementById(id).value);
}

// adds up tickets and price and shows them on the page
function updateTotal() {
    // meal deals
    const dealAdultMed = getQuantity("deal-adult-med");
    const dealAdultMidweek = getQuantity("deal-adult-midweek");
    const dealStudent = getQuantity("deal-student");

    // normal tickets
    const adult = getQuantity("adult");
    const child = getQuantity("child");
    const student = getQuantity("student");
    const oap = getQuantity("oap");
    const family = getQuantity("family");

    // snacks etc
    const glasses3d = getQuantity("glasses-3d");
    const largePopcorn = getQuantity("large-popcorn");
    const mediumPopcorn = getQuantity("medium-popcorn");
    const nachoMeal = getQuantity("nacho-meal");
    const sweetPack = getQuantity("sweet-pack");

    // family booking counts as 4 tickets
    const totalTickets =
        dealAdultMed + dealAdultMidweek + dealStudent +
        adult + child + student + oap + (family * 4);

    // multiply each amount by its price, then add them up
    const totalPrice =
        (dealAdultMed * 18.00) +
        (dealAdultMidweek * 15.00) +
        (dealStudent * 16.00) +
        (adult * 10.00) +
        (child * 5.00) +
        (student * 9.00) +
        (oap * 9.00) +
        (family * 28.00) +
        (glasses3d * 4.00) +
        (largePopcorn * 12.00) +
        (mediumPopcorn * 10.00) +
        (nachoMeal * 12.00) +
        (sweetPack * 5.00);

    // put the new totals on the page
    totalTicketsSpan.textContent = totalTickets;
    totalPriceSpan.textContent = totalPrice;
}

// find every quantity box (they all share class="quantity")
const allNumberInputs = document.getElementsByClassName("quantity");

// when someone changes a quantity, update the total
for (let i = 0; i < allNumberInputs.length; i++) {
    allNumberInputs[i].addEventListener("input", updateTotal);
}

// when the form is submitted
bookingForm.addEventListener("submit", function(event) {
    // stop the page from refreshing
    event.preventDefault();

    // make sure they picked at least one ticket
    const totalTickets = parseInt(totalTicketsSpan.textContent);
    if (totalTickets === 0) {
        alert("Please select at least one ticket or meal deal before booking.");
        return;
    }

    // get the film name the user selected
    const movieTitle = movieSelect.options[movieSelect.selectedIndex].text;
    const date = document.getElementById("date").value;

    // find which showtime radio button is selected
    const showtimeRadioButtons = document.getElementsByName("showtime");

    let showtime = "";
    // loop through the radio buttons and find the one that is checked
    for (let i = 0; i < showtimeRadioButtons.length; i++) {
        if (showtimeRadioButtons[i].checked) {
            showtime = showtimeRadioButtons[i].value;
        }
    }

    const name = document.getElementById("full-name").value;
    const totalPrice = totalPriceSpan.textContent;

    // show the confirmation message
    confirmationBox.hidden = false;
    confirmationBox.innerHTML =
        "<h2>Booking Confirmed!</h2>" +
        "<p>Thank you, " + name + ". Your " + totalTickets + " ticket(s) for " +
        movieTitle + " on " + date + " at " + showtime +
        " are reserved. Total: &euro;" + totalPrice + ".</p>";
});

// clear form - put the totals back to 0
// (calling updateTotal here doesn't work properly after reset)
bookingForm.addEventListener("reset", function() {
    confirmationBox.hidden = true;
    totalTicketsSpan.textContent = "0";
    totalPriceSpan.textContent = "0.00";
});
