/* Question 8: JavaScript Variables, Functions, and Events */
/* These variables store the page elements and data that the functions below use. */
var messageButton = document.getElementById("message-button");
var messageText = document.getElementById("message");
var dreamSelect = document.getElementById("dream-select");
var dreamMessage = document.getElementById("dream-message");
var clickCount = 0;

/* A list of car facts. Each click shows the next fact. */
var carFacts = [
    "The Nissan GTR R32 was nicknamed Godzilla.",
    "The Mazda RX-7 FD uses a rotary engine instead of pistons.",
    "RWB Porsches are known for their wide body kits.",
    "The Toyota Supra A80 has a famous 2JZ engine."
];

/* Question 8: Reusable function that changes the displayed message. */
/* It takes the text to show as a parameter so it can be used more than once. */
function showMessage(element, text) {
    element.textContent = text;
}

/* Question 8: Reusable function that picks the next car fact. */
/* It uses the click counter to move through the list and starts over at the end. */
function getNextFact() {
    var fact = carFacts[clickCount % carFacts.length];
    clickCount = clickCount + 1;
    return fact;
}

/* Question 8: Event listener 1 - when the button is clicked, a new car fact is displayed. */
messageButton.addEventListener("click", function () {
    showMessage(messageText, getNextFact());
});

/* Question 8: Event listener 2 - when a car is chosen in the select menu, a matching message is displayed. */
dreamSelect.addEventListener("change", function () {
    var choice = dreamSelect.value;

    if (choice === "gtr") {
        showMessage(dreamMessage, "I love the GTR R32 for its power and its legendary reputation.");
    } else if (choice === "rx7") {
        showMessage(dreamMessage, "I love the RX-7 FD for its beautiful design and unique engine.");
    } else if (choice === "porsche") {
        showMessage(dreamMessage, "I love the Porsche 911 RWB for its wide body and custom style.");
    } else {
        showMessage(dreamMessage, "");
    }
});

/* Question 9: DOM Manipulation and Interactive Form Feedback */
/* Gets the form and the paragraph where the confirmation will be displayed. */
var clubForm = document.getElementById("club-form");
var confirmation = document.getElementById("confirmation");

/* Question 9: Runs when the browser finds an invalid field. */
/* Replaces any old success message with an error, so an invalid form never shows a success confirmation. */
clubForm.addEventListener("invalid", function () {
    showMessage(confirmation, "Please fix the errors in the form before submitting.");
    confirmation.className = "error";
}, true);

/* Question 9: Runs when the visitor clicks Submit. */
clubForm.addEventListener("submit", function (event) {
    /* Stops the page from reloading so the message can be shown on the page. */
    event.preventDefault();

    /* Question 9: If any field is invalid, show an error and do NOT show a success message. */
    if (!clubForm.checkValidity()) {
        showMessage(confirmation, "Please fix the errors in the form before submitting.");
        confirmation.className = "error";
        /* Shows the browser's validation messages on the invalid fields. */
        clubForm.reportValidity();
        return;
    }

    /* Question 9: Gets the name, car type, and experience from the form fields. */
    /* The password field is never read or displayed. */
    var name = document.getElementById("name").value;
    var experience = document.getElementById("experience").value;
    var carType = document.querySelector('input[name="car-type"]:checked').value;

    /* Question 9: Uses textContent to display a personalized confirmation. */
    showMessage(confirmation, "Thank you, " + name + "! You joined as a " + experience + " who loves " + carType + " cars.");
    confirmation.className = "success";
});

/* Question 9: When the form is reset, the confirmation message is cleared too. */
clubForm.addEventListener("reset", function () {
    showMessage(confirmation, "");
    confirmation.className = "";
});
