
const properties = [
  {
    name: "The Pearl Residence",
    location: "THE PEARL · DOHA",
    price: "QAR 2,850,000",
    type: "Apartment",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900"
  },
  {
    name: "West Bay Penthouse",
    location: "WEST BAY · DOHA",
    price: "QAR 4,200,000",
    type: "Penthouse",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900"
  },
  {
    name: "Private Garden Villa",
    location: "LUSAIL · QATAR",
    price: "QAR 5,600,000",
    type: "Villa",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"
  },
  {
    name: "Marina View Apartment",
    location: "LUSAIL MARINA · QATAR",
    price: "QAR 1,950,000",
    type: "Apartment",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
  },
  {
    name: "The Signature Villa",
    location: "AL WAAB · DOHA",
    price: "QAR 6,800,000",
    type: "Villa",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900"
  },
  {
    name: "Skyline Residence",
    location: "WEST BAY · DOHA",
    price: "QAR 3,400,000",
    type: "Apartment",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"
  },
  {
    name: "The Contemporary Estate",
    location: "LUSAIL · QATAR",
    price: "QAR 7,250,000",
    type: "Villa",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900"
  },
  {
    name: "Azure Waterfront Suite",
    location: "THE PEARL · DOHA",
    price: "QAR 2,300,000",
    type: "Apartment",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
  },
  {
    name: "Grand Modern Penthouse",
    location: "WEST BAY · DOHA",
    price: "QAR 4,950,000",
    type: "Penthouse",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900"
  }
];

const propertyGrid = document.getElementById("property-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("property-search");

const modal = document.getElementById("property-modal");
const modalClose = document.getElementById("modal-close");

let activeFilter = "all";
let searchTerm = "";

function displayProperties() {
  const filteredProperties = properties.filter(property => {
    const matchesFilter =
      activeFilter === "all" || property.type === activeFilter;

    const matchesSearch =
      property.name.toLowerCase().includes(searchTerm) ||
      property.location.toLowerCase().includes(searchTerm);

    return matchesFilter && matchesSearch;
  });

  if (filteredProperties.length === 0) {
    propertyGrid.innerHTML = "<p>No properties found. Try another search.</p>";
    return;
  }

  propertyGrid.innerHTML = filteredProperties.map(property => `
    <article class="property-card" data-property="${property.name}" tabindex="0">
      <img src="${property.image}" alt="${property.name}">
      <div class="property-info">
        <p>${property.location} · ${property.type.toUpperCase()}</p>
        <h3>${property.name}</h3>
        <strong>${property.price}</strong>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".property-card").forEach(card => {
    card.addEventListener("click", () => {
      const selected = properties.find(
        property => property.name === card.dataset.property
      );
      if (selected) openProperty(selected);
    });
  });
}

function openProperty(property) {
  document.getElementById("modal-image").src = property.image;
  document.getElementById("modal-name").textContent = property.name;
  document.getElementById("modal-location").textContent = property.location;
  document.getElementById("modal-price").textContent = property.price;
  document.getElementById("modal-type").textContent = property.type;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeProperty() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeProperty);

modal.addEventListener("click", event => {
  if (event.target === modal) closeProperty();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeProperty();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    displayProperties();
  });
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.toLowerCase().trim();
  displayProperties();
});

displayProperties();



const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});


navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});
// HIDE LOADING SCREEN

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hidden");
  }, 1200);
});
// CONTACT FORM

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  formMessage.textContent =
    "Thank you for your enquiry. We will be in touch soon.";

  contactForm.reset();
});
// BACK TO TOP BUTTON

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ANIMATED STATISTICS

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const target = Number(counter.dataset.target);
      let current = 0;

      const increment = Math.ceil(target / 60);

      const timer = setInterval(() => {
        current += increment;

        if (current >= target) {
          current = target;
          clearInterval(timer);
        }

        counter.textContent = current;
      }, 30);

      counterObserver.unobserve(counter);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));
// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  ".about, .statistics, .properties, .featured-property, .gallery, .testimonials, .why-us, .newsletter, .contact"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(element => {
  revealObserver.observe(element);
});