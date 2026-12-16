
document.addEventListener("DOMContentLoaded", function () {

    console.log("Portfolio website is ready!");

    // ===================================
    // CLICKABLE BEDROOM OBJECTS
    // ===================================

    const portrait = document.querySelector(".portrait-link");
    const book = document.querySelector(".book-link");
    const lamp = document.querySelector(".lamp-link");

    if (portrait) {
        portrait.addEventListener("click", function () {
            console.log("Opening About Me page...");
        });
    }

    if (book) {
        book.addEventListener("click", function () {
            console.log("Opening Portfolio page...");
        });
    }

    if (lamp) {
        lamp.addEventListener("click", function () {
            console.log("Opening Contact page...");
        });
    }

    // ===================================
    // CONTACT PAGE INTERACTIVE MAP
    // ===================================

    const mapElement = document.getElementById("contact-map");

    if (!mapElement) {
        return;
    }

    if (typeof L === "undefined") {
        console.error("Leaflet library was not loaded.");
        mapElement.innerHTML =
            "Map could not be loaded. Please check your internet connection.";
        return;
    }

    // CREATE MAP
    const contactMap = L.map("contact-map", {
        zoomControl: true,
        scrollWheelZoom: true
    });

    // OPENSTREETMAP LAYER
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(contactMap);

    // ===================================
    // TEN LOCATIONS
    // ===================================

    const locations = [
        {
            name: "Home Area",
            address: "Crossing, Libona, Bukidnon (general area only)",
            coords: [8.31901, 124.79372],
            search: "Crossing, Libona, Bukidnon"
        },
        {
            name: "Boarding House Area",
            address: "Tankulan, Manolo Fortich, Bukidnon (general area only)",
            coords: [8.36300, 124.87040],
            search: "Tankulan, Manolo Fortich, Bukidnon"
        },
        {
            name: "Northern Bukidnon State College",
            address: "Kihare, Tankulan, Manolo Fortich, Bukidnon",
            coords: [8.36071, 124.86942],
            search: "Northern Bukidnon State College, Manolo Fortich, Bukidnon"
        },
        {
            name: "Jollibee Manolo Fortich",
            address: "Manolo Fortich, Bukidnon",
            coords: [8.36783, 124.86631],
            search: "Jollibee Manolo Fortich, Bukidnon"
        },
        {
            name: "Iglesia Ni Cristo - Crossing Libona",
            address: "Crossing, Libona, Bukidnon",
            coords: [8.31950, 124.79410],
            search: "Iglesia Ni Cristo Crossing, Libona, Bukidnon"
        },
        {
            name: "Manolo Fortich Municipal Police Station",
            address: "Tankulan, Manolo Fortich, Bukidnon",
            coords: [8.36954, 124.86806],
            search: "Manolo Fortich Municipal Police Station, Bukidnon"
        },
        {
            name: "Manolo Fortich Fire Station",
            address: "Tankulan, Manolo Fortich, Bukidnon",
            coords: [8.36975, 124.86830],
            search: "Manolo Fortich Fire Station, Bukidnon"
        },
        {
            name: "Cowboy's Camp",
            address: "Libona, Bukidnon",
            coords: [8.3424702, 124.7124534],
            search: "Cowboy's Camp, Libona, Bukidnon"
        },
        {
            name: "Camp Alexander",
            address: "Libona, Bukidnon",
            coords: [8.33700, 124.78500],
            search: "Camp Alexander, Libona, Bukidnon"
        },
        {
            name: "Dahilayan Adventure Park",
            address: "Barangay Dahilayan, Manolo Fortich, Bukidnon",
            coords: [8.20258, 124.85905],
            search: "Dahilayan Adventure Park, Manolo Fortich, Bukidnon"
        }
    ];

    // ===================================
    // CREATE CLICKABLE BLUE MARKERS
    // ===================================

    const markerGroup = L.featureGroup().addTo(contactMap);

    locations.forEach(function (place) {

        const googleMapsLink =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(place.search);

        // CREATE POPUP CONTENT
        const popupContent = document.createElement("div");
        popupContent.className = "map-popup";

        const title = document.createElement("h3");
        title.textContent = place.name;

        const address = document.createElement("p");
        address.textContent = place.address;

        const link = document.createElement("a");
        link.href = googleMapsLink;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View on Google Maps";

        popupContent.appendChild(title);
        popupContent.appendChild(address);
        popupContent.appendChild(link);

        // CREATE MARKER
        const marker = L.marker(place.coords, {
            interactive: true,
            keyboard: true,
            riseOnHover: true,
            title: "Click to view " + place.name,
            alt: place.name
        });

        marker.addTo(markerGroup);

        // ATTACH POPUP TO MARKER
        marker.bindPopup(popupContent, {
            closeButton: true,
            autoClose: true,
            closeOnClick: false
        });

        // SHOW LOCATION NAME WHEN HOVERING
        marker.bindTooltip(place.name);

        // OPEN POPUP WHEN MARKER IS CLICKED
        marker.on("click", function () {
            marker.openPopup();
            console.log("Selected location: " + place.name);
        });

    });

    // ===================================
    // DISPLAY ALL TEN LOCATIONS
    // ===================================

    if (locations.length > 0) {
        contactMap.fitBounds(markerGroup.getBounds(), {
            padding: [35, 35],
            maxZoom: 13
        });
    }

    // FIX MAP DISPLAY
    setTimeout(function () {
        contactMap.invalidateSize();
    }, 300);

    console.log("All ten clickable map markers loaded!");

});
