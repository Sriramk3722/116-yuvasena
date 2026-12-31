// Fun Services List
const services = [
  {
    icon: "🚗",
    title: "Solo Drive Companion",
    desc: "Driving solo? Hire a companion who can be your DJ, drive for some time, and suggest good places to stop and eat.",
    price: "Treat / ₹116+"
  },
  {
    icon: "🎉",
    title: "Party & Event Buddy",
    desc: "Going to a party or function alone? Take a fun companion so you never feel awkward or bored.",
    price: "Fun Rate"
  },
  {
    icon: "🎮",
    title: "Gaming & Chill Partner",
    desc: "Need a duo partner, squad mate, or late-night gaming company? Hire a friend.",
    price: "Snacks + Fun"
  },
  {
    icon: "🛍️",
    title: "Shopping & Street Food",
    desc: "Roam the market, eat street food, and hang out with a friendly companion.",
    price: "Foodie Split"
  },
  {
    icon: "🎬",
    title: "Movie & Hangout Buddy",
    desc: "Don't want to watch a movie or sit at a cafe alone? Book a companion for good vibes.",
    price: "Ticket + Fun"
  },
  {
    icon: "🗣️",
    title: "Late-Night Talk Buddy",
    desc: "Bored or need someone to listen, motivate, or roast you? Hire a friendly ear.",
    price: "Free / Chai"
  },
  {
    icon: "🏏",
    title: "Sports & Outdoor Partner",
    desc: "Cricket, gym, cycling, or walking partner whenever you need company.",
    price: "Drinks on You"
  },
  {
    icon: "✈️",
    title: "Trip / Travel Companion",
    desc: "Solo trip boredom? Take a friend along for photos, navigation, and laughs.",
    price: "Custom Plan"
  }
];

// ============================================
// 4 Companions with their own WhatsApp numbers
// IMPORTANT: Replace the whatsapp numbers below with real numbers
// Format: Country code + number, NO "+" and NO spaces (e.g., 919876543210)
// ============================================
const members = [
  {
    name: "Bhargav",
    role: "Sleep Master",
    bio: "Arrives late leaves early",
    photo: "images/member 1.jpg",
    seed: "bhargav",
    whatsapp: "917680840985"   // <-- Replace with Bhargav's real WhatsApp number
  },
  {
    name: "Nagarjuna",
    role: "Roast king",
    bio: "Always roasts",
    photo: "images/member 2.jpg",
    seed: "nagarjuna",
    whatsapp: "918219888238"   // <-- Replace with Nagarjuna's real WhatsApp number
  },
  {
    name: "Karthik",
    role: "Chill guy",
    bio: "Vibe keeper",
    photo: "images/member 3.jpg",
    seed: "karthik",
    whatsapp: "916302716313"   // <-- Replace with Karthik's real WhatsApp number
  },
  {
    name: "Mass Mithra",
    role: "Foodie",
    bio: "First to order last to pay",
    photo: "images/member 4.jpg",
    seed: "massmithra",
    whatsapp: "919701427307"   // <-- Replace with Mass Mithra's real WhatsApp number
  }
];

// Default fallback WhatsApp number if a member number is missing
const DEFAULT_WHATSAPP = "919876543210";

// 1. Render Intro Member Cards (Photo + Name + Role + Bio)
const introMembers = document.getElementById("intro-members");
if (introMembers) {
  members.forEach((m) => {
    const fallback = `https://api.dicebear.com/7.x/bottts/svg?seed=${m.seed}`;
    const item = document.createElement("div");
    item.className = "intro-member";
    item.innerHTML = `
      <img src="${m.photo}" alt="${m.name}" onerror="this.onerror=null;this.src='${fallback}';" />
      <strong>${m.name}</strong>
      <span>${m.role}</span>
      <small>${m.bio}</small>
    `;
    introMembers.appendChild(item);
  });
}

// 2. Render Companions Section (Photo + Name + Hire button)
const squadGrid = document.getElementById("squad-grid");
if (squadGrid) {
  members.forEach((m) => {
    const fallback = `https://api.dicebear.com/7.x/bottts/svg?seed=${m.seed}`;
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <img src="${m.photo}" alt="${m.name}" onerror="this.onerror=null;this.src='${fallback}';" />
        <h3>${m.name}</h3>
      </div>
      <button class="hire-btn" onclick="prefillCompanion('${m.name}')">Hire ${m.name}</button>
    `;
    squadGrid.appendChild(card);
  });
}

// 3. Render Services
const servicesGrid = document.getElementById("services-grid");
if (servicesGrid) {
  services.forEach((s) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <div>
        <div class="service-icon">${s.icon}</div>
        <h3>${s.title}</h3>
        <div class="price-tag">${s.price}</div>
        <p class="bio">${s.desc}</p>
      </div>
      <a href="#book" class="hire-btn" style="text-decoration:none;display:inline-block;">Hire for This</a>
    `;
    servicesGrid.appendChild(div);
  });
}

// 4. Populate Booking Dropdowns
const companionSelect = document.getElementById("book-companion");
const serviceSelect = document.getElementById("book-service");

if (companionSelect) {
  members.forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m.name;
    opt.textContent = `${m.name} (${m.role})`;
    companionSelect.appendChild(opt);
  });
}

if (serviceSelect) {
  services.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.title;
    opt.textContent = `${s.icon} ${s.title}`;
    serviceSelect.appendChild(opt);
  });
}

// Prefill companion when clicking Hire
function prefillCompanion(name) {
  if (companionSelect) companionSelect.value = name;
  const bookSection = document.getElementById("book");
  if (bookSection) bookSection.scrollIntoView({ behavior: "smooth" });
}

// Booking Handler (Option 2: Direct to selected companion's WhatsApp)
function handleBooking() {
  const companionName = companionSelect.value;
  const service = serviceSelect.value;
  const visitorName = document.getElementById("book-name").value.trim();
  const note = document.getElementById("book-note").value.trim();
  const result = document.getElementById("booking-result");

  if (!visitorName) {
    result.style.color = "#dc2626";
    result.textContent = "Please enter your name first!";
    return;
  }

  // Find the selected companion's WhatsApp number
  const selectedMember = members.find((m) => m.name === companionName);
  const targetNumber = selectedMember?.whatsapp || DEFAULT_WHATSAPP;

  // Message sent to the companion
  const message = `Hi ${companionName}! 👋

I want to hire you from 116 Yuvasena - Fun Service Party.

Companion: ${companionName}
Service: ${service}
My Name: ${visitorName}
Plan / Note: ${note || "No extra note"}

Please confirm my booking!`;

  const whatsappURL = `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;

  result.style.color = "#16a34a";
  result.textContent = `✅ Opening WhatsApp to contact ${companionName}...`;

  window.open(whatsappURL, "_blank");
}