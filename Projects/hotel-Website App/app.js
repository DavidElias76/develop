// Accessible mobile nav toggle
    (function () {
      const navToggle = document.getElementById('nav-toggle');
      const navList = document.getElementById('nav-list');

      navToggle.addEventListener('click', function () {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        navList.classList.toggle('open');
      });
    })();

    // Booking form basic client-side validation (non-blocking)
    (function () {
      const form = document.getElementById('booking-form');
      const feedback = document.getElementById('booking-feedback');

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        feedback.textContent = ''; // clear previous messages

        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        const guests = document.getElementById('guests').value;
        const roomType = document.getElementById('room-type').value;

        // Basic validations
        if (!checkin || !checkout || !guests || !roomType) {
          feedback.textContent = 'Please complete all fields before checking availability.';
          feedback.className = 'form-feedback error';
          return;
        }

        if (new Date(checkout) <= new Date(checkin)) {
          feedback.textContent = 'Check-out date must be after check-in date.';
          feedback.className = 'form-feedback error';
          return;
        }

        // Simulate success - in a real site this would call your server
        feedback.textContent = 'Great — rooms appear available. We would now proceed to booking (demo).';
        feedback.className = 'form-feedback success';
      });
    })();

    // Footer year
    (function () {
      const yearEl = document.getElementById('current-year');
      if (yearEl) yearEl.textContent = new Date().getFullYear();
    })();