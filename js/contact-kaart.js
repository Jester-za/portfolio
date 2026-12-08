const kaart = L.map("kaart").setView([51.22463, 4.40518], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

L.marker([51.22463, 4.40518])
    .addTo(kaart)
    .bindPopup("Klapdorp, 2000 Antwerpen")
    .openPopup();