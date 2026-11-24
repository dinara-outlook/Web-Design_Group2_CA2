/* Contact form validation. This project does not send messages to a server. */
'use strict';

const contactForm = document.getElementById('contact-form');
const contactFormContent = document.getElementById('contact-form-content');
const contactSuccess = document.getElementById('contact-success');
const contactSuccessHeading = document.getElementById('contact-success-heading');
const contactBack = document.getElementById('contact-back');
const contactFields = [
  { input: document.getElementById('contact-name'), error: document.getElementById('name-error'), empty: 'Please enter your name.' },
  { input: document.getElementById('contact-email'), error: document.getElementById('email-error'), empty: 'Please enter your email address.' },
  { input: document.getElementById('contact-message'), error: document.getElementById('message-error'), empty: 'Please enter a message.' }
];

// Only turn on custom validation and the submit button when the script loads.
// HTML5 required and email constraints still provide the validity information.
contactForm.noValidate = true;
contactForm.querySelector('button[type="submit"]').disabled = false;

function validateField(field) {
  let message = '';

  // Trimming prevents a field containing only spaces from being accepted.
  if (field.input.value.trim() === '') {
    message = field.empty;
  } else if (field.input.type === 'email' && field.input.validity.typeMismatch) {
    message = 'Please enter a valid email address.';
  }

  field.error.textContent = message;
  field.input.classList.toggle('is-invalid', message !== '');
  if (message) {
    field.input.setAttribute('aria-invalid', 'true');
  } else {
    field.input.removeAttribute('aria-invalid');
  }
  return message === '';
}

// Once an error is visible, update it as the visitor corrects the field.
contactFields.forEach(function (field) {
  field.input.addEventListener('input', function () {
    contactSuccess.hidden = true;
    if (field.input.classList.contains('is-invalid')) validateField(field);
  });
});

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();
  contactSuccess.hidden = true;
  let firstInvalid = null;

  contactFields.forEach(function (field) {
    if (!validateField(field) && !firstInvalid) firstInvalid = field.input;
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  contactForm.reset();
  contactFormContent.hidden = true;
  contactSuccess.hidden = false;
  contactSuccessHeading.focus();
});

// Return to a blank form when the visitor chooses to write another message.
contactBack.addEventListener('click', function () {
  contactSuccess.hidden = true;
  contactFormContent.hidden = false;
  contactFields[0].input.focus();
});
