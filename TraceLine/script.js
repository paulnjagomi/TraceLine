// Default parcels
let parcels = JSON.parse(localStorage.getItem("parcels")) || {
  "ABC123": {
    status: "In Transit",
    origin: "Douala",
    destination: "Yaoundé",
    lat: 4.0511,
    lng: 9.7679
  },
  "XYZ789": {
    status: "Delivered",
    origin: "Buea",
    destination: "Bamenda",
    lat: 5.9631,
    lng: 10.1591
  }
};

// Save parcels to localStorage
function saveToStorage() {
  localStorage.setItem("parcels", JSON.stringify(parcels));
}

// ===== USER PAGE FUNCTIONS =====
function trackParcel() {
  const id = document.getElementById("trackingId").value.trim();
  const resultDiv = document.getElementById("result");
  const mapDiv = document.getElementById("map");

  resultDiv.innerHTML = "";
  mapDiv.innerHTML = "";

  if (parcels[id]) {
    const p = parcels[id];
    resultDiv.innerHTML = `
      <h2>Tracking ID: ${id}</h2>
      <p><strong>Status:</strong> ${p.status}</p>
      <p><strong>Origin:</strong> ${p.origin}</p>
      <p><strong>Destination:</strong> ${p.destination}</p>
    `;

    // Map
    const map = L.map("map").setView([p.lat, p.lng], 10);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap"
    }).addTo(map);

    L.marker([p.lat, p.lng]).addTo(map)
      .bindPopup(`<b>${id}</b><br>${p.status}`)
      .openPopup();
  } else {
    resultDiv.innerHTML = "<p style='color:red;'>Tracking ID not found.</p>";
  }
}

// ===== ADMIN PAGE FUNCTIONS =====
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const msg = document.getElementById("loginMessage");

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("adminSection").style.display = "block";
    renderParcelList();
  } else {
    msg.textContent = "Invalid login!";
    msg.style.color = "red";
  }
}

function saveParcel(event) {
  event.preventDefault();

  const id = document.getElementById("parcelId").value.trim();
  const origin = document.getElementById("origin").value.trim();
  const destination = document.getElementById("destination").value.trim();
  const status = document.getElementById("status").value.trim();
  const lat = parseFloat(document.getElementById("lat").value);
  const lng = parseFloat(document.getElementById("lng").value);

  parcels[id] = { origin, destination, status, lat, lng };
  saveToStorage();
  renderParcelList();
  document.getElementById("parcelForm").reset();
}

function renderParcelList() {
  const list = document.getElementById("parcelList");
  list.innerHTML = "";

  for (let id in parcels) {
    const li = document.createElement("li");
    const p = parcels[id];
    li.innerHTML = `
      <strong>${id}</strong> - ${p.status} (${p.origin} → ${p.destination})
      <button onclick="deleteParcel('${id}')">Delete</button>
    `;
    list.appendChild(li);
  }
}

function deleteParcel(id) {
  delete parcels[id];
  saveToStorage();
  renderParcelList();
}