
"use strict";

// ==========================================
// DAMMYLUXURYHOMES - COMPLETE WEBSITE SYSTEM
// ==========================================

const $ = id => document.getElementById(id);

// ==========================================
// WHATSAPP SETTINGS
// ==========================================

const WHATSAPP_NUMBER = "2349010724342";

function getWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = $("menuToggle");
const mainNav = $("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");

    menuToggle.textContent =
      mainNav.classList.contains("open") ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });
}

// ==========================================
// APARTMENT FILTERS
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const propertyCards = document.querySelectorAll(".property-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    filterButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    const filter = button.dataset.filter;

    propertyCards.forEach(card => {

      const matches =
        filter === "all" ||
        card.dataset.category === filter;

      card.classList.toggle("hidden", !matches);

    });

  });
});

// ==========================================
// FAVORITE APARTMENTS
// ==========================================

document.querySelectorAll(".favorite-btn").forEach(button => {

  button.addEventListener("click", () => {

    button.classList.toggle("liked");

    button.textContent =
      button.classList.contains("liked") ? "♥" : "♡";

  });

});

// ==========================================
// APARTMENT INFORMATION
// ==========================================

const properties = {

  "Royal Residence": {
    location: "Victoria Island, Lagos",
    price: "₦180,000",
    bedrooms: "3 Bedrooms",
    bathrooms: "3 Bathrooms",
    guests: "6 Guests",
    description:
      "Enjoy a beautiful luxury stay in this spacious apartment, designed for relaxation and comfort.",
    amenities: [
      "📶 Free Wi-Fi",
      "❄️ Air Conditioning",
      "📺 Smart TV",
      "🍽️ Fully Equipped Kitchen",
      "🚗 Parking",
      "🛡️ Security"
    ]
  },

  "Grand Residence": {
    location: "Lekki Phase 1, Lagos",
    price: "₦120,000",
    bedrooms: "2 Bedrooms",
    bathrooms: "2 Bathrooms",
    guests: "4 Guests",
    description:
      "Experience modern living in this elegant apartment with beautiful interiors.",
    amenities: [
      "📶 Free Wi-Fi",
      "❄️ Air Conditioning",
      "📺 Smart TV",
      "🍽️ Kitchen",
      "🛡️ Security"
    ]
  },

  "White Pearl": {
    location: "Ikoyi, Lagos",
    price: "₦200,000",
    bedrooms: "3 Bedrooms",
    bathrooms: "3 Bathrooms",
    guests: "6 Guests",
    description:
      "A sophisticated residence offering comfort, privacy and a premium atmosphere.",
    amenities: [
      "📶 Free Wi-Fi",
      "❄️ Air Conditioning",
      "📺 Smart TV",
      "🍽️ Kitchen",
      "🚗 Parking"
    ]
  },

  "Comfort Suite": {
    location: "Ajah, Lagos",
    price: "₦85,000",
    bedrooms: "2 Bedrooms",
    bathrooms: "2 Bathrooms",
    guests: "4 Guests",
    description:
      "A comfortable apartment suitable for relaxing getaways and short stays.",
    amenities: [
      "📶 Free Wi-Fi",
      "❄️ Air Conditioning",
      "📺 Smart TV",
      "🧹 Cleaning Services"
    ]
  },

  "Golden Haven": {
    location: "Abuja, Nigeria",
    price: "₦150,000",
    bedrooms: "3 Bedrooms",
    bathrooms: "3 Bathrooms",
    guests: "6 Guests",
    description:
      "Discover a beautiful space with an elegant atmosphere and comfortable facilities.",
    amenities: [
      "📶 Free Wi-Fi",
      "❄️ Air Conditioning",
      "📺 Smart TV",
      "🍽️ Kitchen",
      "🛡️ Security"
    ]
  },

  "Coastal Escape": {
    location: "Lagos, Nigeria",
    price: "₦250,000",
    bedrooms: "4 Bedrooms",
    bathrooms: "4 Bathrooms",
    guests: "8 Guests",
    description:
      "Enjoy a relaxing holiday experience in this exclusive luxury getaway.",
    amenities: [
      "📶 Free Wi-Fi",
      "❄️ Air Conditioning",
      "📺 Smart TV",
      "🏖️ Beach Access",
      "🚗 Parking"
    ]
  }

};

// ==========================================
// LARGE APARTMENT DETAILS POPUP
// ==========================================

const propertyModal = $("propertyModal");
const modalDetails = $("modalDetails");
const modalClose = $("modalClose");

function openPropertyDetails(button) {

  const name = button.dataset.property;

  const property = properties[name];

  if (!property || !propertyModal || !modalDetails) {
    return;
  }

  // Get the actual image belonging to this apartment
  const card = button.closest(".property-card");

  if (!card) return;

  const imageElement = card.querySelector(".property-image img");

  const apartmentImage = imageElement
    ? imageElement.src
    : "";

  // Get the actual image description
  const imageAlt = imageElement
    ? imageElement.alt
    : name;

  // Create WhatsApp booking message
  let bookingMessage =
    `Hello DammyLuxuryHomes!\n\n` +
    `I am interested in booking ${name}.\n` +
    `Location: ${property.location}\n` +
    `Price: ${property.price} per night.\n\n`;

  const checkin = $("checkin");
  const checkout = $("checkout");

  if (checkin && checkin.value) {
    bookingMessage += `Check-in: ${checkin.value}\n`;
  }

  if (checkout && checkout.value) {
    bookingMessage += `Check-out: ${checkout.value}\n`;
  }

  bookingMessage +=
    "\nPlease provide availability and booking information.";

  // Build apartment popup
  modalDetails.innerHTML = `

    <div class="modal-apartment-photo">

      <img
        src="${apartmentImage}"
        class="modal-apartment-image"
        alt="${imageAlt}"
      >

    </div>

    <div class="modal-apartment-info">

      <span class="section-label">
        DAMMYLUXURYHOMES
      </span>

      <h2>${name}</h2>

      <p class="modal-location">
        📍 ${property.location}
      </p>

      <div class="modal-price">
        ${property.price}
        <small>/ night</small>
      </div>

      <div class="modal-specs">

        <div>
          🛏️
          <br>
          ${property.bedrooms}
        </div>

        <div>
          🚿
          <br>
          ${property.bathrooms}
        </div>

        <div>
          👥
          <br>
          ${property.guests}
        </div>

      </div>

      <h3>About This Apartment</h3>

      <p class="modal-description">
        ${property.description}
      </p>

      <h3>Apartment Amenities</h3>

      <div class="modal-amenities">

        ${property.amenities.map(item => `
          <span>${item}</span>
        `).join("")}

      </div>

      <h3>Reserve Your Stay</h3>

      <p class="modal-description">
        Interested in this apartment?
        Contact our booking team to confirm availability,
        ask questions and complete your reservation.
      </p>

      <a
        href="${getWhatsAppLink(bookingMessage)}"
        target="_blank"
        rel="noopener"
        class="modal-booking"
      >
        BOOK THIS APARTMENT ON WHATSAPP ↗
      </a>

    </div>

  `;

  // Show popup
  propertyModal.classList.add("show");

  document.body.style.overflow = "hidden";

}

// Connect every View Details button
document.querySelectorAll(".details-btn").forEach(button => {

  button.addEventListener("click", () => {
    openPropertyDetails(button);
  });

});

// ==========================================
// CLOSE APARTMENT POPUP
// ==========================================

function closeModal() {

  if (!propertyModal) return;

  propertyModal.classList.remove("show");

  document.body.style.overflow = "";

}

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

if (propertyModal) {

  propertyModal.addEventListener("click", event => {

    if (event.target === propertyModal) {
      closeModal();
    }

  });

}

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeModal();
  }

});

// ==========================================
// DATE VALIDATION
// ==========================================

const checkin = $("checkin");
const checkout = $("checkout");

const today = new Date();

const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

if (checkin && checkout) {

  checkin.min = todayString;
  checkout.min = todayString;

  checkin.addEventListener("change", () => {

    if (checkin.value) {

      checkout.min = checkin.value;

      if (
        checkout.value &&
        checkout.value <= checkin.value
      ) {
        checkout.value = "";
      }

    }

  });

}

// ==========================================
// BOOKING SEARCH
// ==========================================

const searchForm = $("searchForm");

if (searchForm) {

  searchForm.addEventListener("submit", event => {

    event.preventDefault();

    const start = checkin.value;
    const end = checkout.value;

    if (!start || !end) {

      alert("Please select your check-in and check-out dates.");

      return;

    }

    if (end <= start) {

      alert("Check-out must be after check-in.");

      return;

    }

    const guests = $("guests").value;
    const rooms = $("rooms").value;

    const message =

      "Hello DammyLuxuryHomes!\n\n" +
      "I would like to enquire about apartment availability.\n\n" +
      "Check-in: " + start + "\n" +
      "Check-out: " + end + "\n" +
      "Guests: " + guests + "\n" +
      "Rooms: " + rooms + "\n\n" +
      "Please send me available apartments and prices.";

    window.open(
      getWhatsAppLink(message),
      "_blank"
    );

  });

}

// ==========================================
// FLOATING SCROLL ANIMATIONS
// ==========================================

const revealElements = document.querySelectorAll(`

  .property-card,
  .service-card,
  .review-card,
  .amenity,
  .about-content,
  .about-image,
  .section-heading,
  .contact-inner

`);

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("revealed");

        observer.unobserve(entry.target);

      }

    });

  }, {

    threshold: 0.10

  });

  revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

  });

} else {

  revealElements.forEach(element => {
    element.classList.add("revealed");
  });

}

// ==========================================
// WEBSITE READY
// ==========================================

console.log(
  "DammyLuxuryHomes: All website features loaded successfully."
);
