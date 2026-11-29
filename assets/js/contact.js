/* Author: Nuno Nunes
    Project: CA2 - Reelhouse Cinema
    Page: Contact - Form Validation
    Module: Web Design and Client-Side Scripting */

'use strict';

// Get the form elements from the page.
const contactForm = document.getElementById('contact-form');
const contactFormContent = document.getElementById('contact-form-content');
const contactSuccess = document.getElementById('contact-success');
const contactSuccessHeading = document.getElementById('contact-success-heading');
const contactBack = document.getElementById('contact-back');

// Pair each input with its error message.
const contactFields = [{
    input: document.getElementById('contact-name'),
    error: document.getElementById('name-error'),
    empty: 'Please enter your name.'
  },
  {
    input: document.getElementById('contact-email'),
    error: document.getElementById('email-error'),
    empty: 'Please enter your email address.'
  },
  {
    input: document.getElementById('contact-message'),
    error: document.getElementById('message-error'),
    empty: 'Please enter a message.'
  }
];

// Use our own validation messages instead of browser pop-ups.
contactForm.noValidate = true;

// Enable Submit so JavaScript can validate the form.
contactForm.querySelector('button[type="submit"]').disabled = false;

// Validate one field and show its error, if needed.
function validateField(field) {
  let message = '';

  // Reject an empty field, including one with only spaces.
  if (field.input.value.trim() === '') {
    message = field.empty;
  // Require a valid email format and a dot in the domain (for example, example.com).
  } else if (field.input.type === 'email' &&
    (field.input.validity.typeMismatch ||
      !field.input.value.trim().split('@')[1].includes('.'))) {
    message = 'Please enter a valid email address.';
  }

  // Show the error beside the field.
  field.error.textContent = message;

  // Add or remove the error style.
  field.input.classList.toggle('is-invalid', message !== '');

  // Mark the field's error state for assistive technology.
  if (message) {
    field.input.setAttribute('aria-invalid', 'true');
  } else {
    field.input.removeAttribute('aria-invalid');
  }

  // Return whether the field is valid.
  return message === '';
}

// Update a field's error as the visitor corrects it.
contactFields.forEach(function (field) {
  field.input.addEventListener('input', function () {
    // Hide the success message when editing resumes.
    contactSuccess.hidden = true;

    // Recheck only fields that already showed an error.
    if (field.input.classList.contains('is-invalid')) validateField(field);
  });
});

// Validate the form when it is submitted.
contactForm.addEventListener('submit', function (event) {
  // Keep the form on this page; this demo does not send email.
  event.preventDefault();

  // Clear the old success message and track the first invalid field.
  contactSuccess.hidden = true;
  let firstInvalid = null;

  // Check every field.
  contactFields.forEach(function (field) {
    if (!validateField(field) && !firstInvalid) firstInvalid = field.input;
  });

  // Focus the first invalid field and stop if there is an error.
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  // If all fields are valid, reset the form and show success.
  contactForm.reset();
  contactFormContent.hidden = true;
  contactSuccess.hidden = false;

  // Move focus to the success heading.
  contactSuccessHeading.focus();
});

// Return to the form to write another message.
contactBack.addEventListener('click', function () {
  // Show the form again.
  contactSuccess.hidden = true;
  contactFormContent.hidden = false;

  // Focus the first field.
  contactFields[0].input.focus();
});
