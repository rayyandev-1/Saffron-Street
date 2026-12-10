document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Signature Menu Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuItems = document.querySelectorAll(".menu-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-category");

      menuItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");
        if (selectedCategory === "all" || itemCategory === selectedCategory) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  // 3. Demo Table Reservation Form
  const reserveForm = document.getElementById("reservation-form");
  const reserveStatus = document.getElementById("reserve-status");

  if (reserveForm && reserveStatus) {
    reserveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = reserveForm.querySelector('input[name="guestName"]');
      const guestsSelect = reserveForm.querySelector('select[name="guests"]');
      const timeSelect = reserveForm.querySelector('select[name="time"]');

      const guestName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Guest";
      const guests = guestsSelect ? guestsSelect.value : "2 Guests";
      const time = timeSelect ? timeSelect.value : "8:30 PM";

      reserveStatus.textContent = `Reserved! Table for ${guests} under ${guestName} at ${time} (Demo Preview).`;
      reserveForm.reset();
    });
  }
});