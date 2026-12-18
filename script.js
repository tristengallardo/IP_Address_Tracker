// Puts my custom API key in
const API_KEY = "at_94Zui7vKpHDJy9eOlmihDHd5V0s1k";
const API_URL ="https://geo.ipify.org/api/v2/country,city";

// Keeps past results
var cache ={};

// loads loadleaflet
function loadLeaflet(callback) {
  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
  document.head.appendChild(css);

  var js = document.createElement("script");
  js.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
  js.onload = callback;
  document.head.appendChild(js);
}

function startApp() {
  var form = document.getElementById("search-form");
  var input = document.getElementById("search-input");
  var ipEl = document.getElementById("ip");
  var locationEl = document.getElementById("location");
  var timezoneEl = document.getElementById("timezone");
  var ispEl = document.getElementById("isp");

// Adding map into mapDisplay
  var map = L.map("mapDisplay", { zoomControl: false }).setView([0, 0], 2);
  L.control.zoom({ position: "bottomleft" }).addTo(map);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  var markerIcon = L.icon({
    iconUrl: "./images/icon-location.svg",
    iconSize: [46, 56],
    iconAnchor: [23, 56]
  });
  var marker = L.marker([0, 0], { icon: markerIcon }).addTo(map);

 
  function buildUrl(query) {
    var url = API_URL + "?apiKey=" + API_KEY;

    if (query !== "") {
      // treat input as domain if it has letters
      if (/[a-zA-Z]/.test(query)) {
        url = url + "&domain=" + query;
      } else {
        url = url + "&ipAddress=" + query;
      }
    }
    return url;
  }

//  Displays data in the designated boxes at top
  function showData(data) {
    console.log(data);

    ipEl.textContent = data.ip;
    locationEl.textContent =
    data.location.city + ", " + data.location.region + " " + data.location.postalCode;
    timezoneEl.textContent = "UTC " + data.location.timezone;

    if (data.isp !== "") {
    ispEl.textContent = data.isp;
  } else if (data.as && data.as.name) {
    ispEl.textContent = data.as.name;  
  } else {
    ispEl.textContent = "N/A";
  }

  map.setView([data.location.lat, data.location.lng], 13);
  marker.setLatLng([data.location.lat, data.location.lng]);
}

  // Fetches data from geoifpy
  async function trackIp(query) {
    var key = query.toLowerCase();

    // If already searched, keeps value
    if (cache[key]) {
      showData(cache[key]);
      return;
    }

    try {
      var response = await fetch(buildUrl(query));

      if (!response.ok) {
        throw new Error("Request failed: " + response.status);
      }

      var data = await response.json();
      cache[key] = data;    
      showData(data);
    } catch (error) {
      console.log(error);
      alert("Couldn't find that IP address or domain. Please try again.");
    }
  }

  // Makes search form useable
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    trackIp(input.value.trim());
  });

  // Displays user information
  trackIp("");
}

loadLeaflet(startApp);