/**
 * Contact Form Handler (Vanilla JS)
 * Aegan Anegan Industries Private Limited
 */

document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('mainContactForm');
  const formSuccess = document.getElementById('formSuccess');
  const formError = document.getElementById('formError');
  const whatsappDirectLink = document.getElementById('whatsappDirectLink');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const machine = document.getElementById('contactMachine').value;
      const powerInput = document.querySelector('input[name="powerSupply"]:checked');
      const power = powerInput ? powerInput.value : 'Not specified';
      const message = document.getElementById('contactMessage').value.trim();

      if (formError) {
        formError.style.display = 'none';
      }

      if (!name || !phone) {
        if (formError) {
          formError.style.display = 'block';
        }
        return;
      }

      const formattedMessage = encodeURIComponent(
        '*Aegan Anegan Industries — Machinery Enquiry*\n' +
        '*Name:* ' + name + '\n' +
        '*Phone:* ' + phone + '\n' +
        '*Email:* ' + (email || 'Not provided') + '\n' +
        '*Machine Interest:* ' + machine + '\n' +
        '*Electrical Supply:* ' + power + '\n' +
        '*Message:* ' + (message || 'Please send pricing and delivery details.')
      );

      const whatsappUrl = 'https://wa.me/918220501051?text=' + formattedMessage;

      if (whatsappDirectLink) {
        whatsappDirectLink.href = whatsappUrl;
      }

      const tempLink = document.createElement('a');
      tempLink.href = whatsappUrl;
      tempLink.target = '_blank';
      tempLink.rel = 'noopener noreferrer';
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);

      if (formSuccess) {
        formSuccess.style.display = 'block';
      }
      contactForm.reset();
    });
  }
});
