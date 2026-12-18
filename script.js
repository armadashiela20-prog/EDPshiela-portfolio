
document.addEventListener("DOMContentLoaded", function () {

    // Kini nga message mogawas kung ready na ang website.
    console.log("Portfolio website is ready!");

    // ===================================
    // CLICKABLE BEDROOM OBJECTS
    // Mga objects sa bedroom nga pwede i-click.
    // ===================================

    // Pangitaon ang clickable portrait, book, ug lamp.
    const portrait = document.querySelector(".portrait-link");
    const book = document.querySelector(".book-link");
    const lamp = document.querySelector(".lamp-link");

    // Kung i-click ang portrait, mo-display og message sa console.
    if (portrait) {
        portrait.addEventListener("click", function () {
            console.log("Opening About Me page...");
        });
    }

    // Kung i-click ang book, mo-display og message sa console.
    if (book) {
        book.addEventListener("click", function () {
            console.log("Opening Portfolio page...");
        });
    }

    // Kung i-click ang lamp, mo-display og message sa console.
    if (lamp) {
        lamp.addEventListener("click", function () {
            console.log("Opening Contact page...");
        });
    }

    // ===================================
    // CONTACT PAGE INTERACTIVE MAP
    // Para sa interactive map sa Contact page.
    // ===================================

    // Pangitaon ang map container gamit ang ID nga contact-map.
    const mapElement = document.getElementById("contact-map");

    // Kung walay map container, ihunong ang map script.
    if (!mapElement) {
        return;
    }

    // I-check kung na-load ba ang Leaflet library.
    if (typeof L === "undefined") {
        console.error("Leaflet library was not loaded.");
        mapElement.innerHTML =
            "Map could not be loaded. Please check your internet connection.";
        return;
    }

    // CREATE MAP
    // Maghimo og map gamit ang Leaflet.
    const contactMap = L.map("contact-map", {
        zoomControl: true,
        scrollWheelZoom: true
    });

    // OPENSTREETMAP LAYER
    // Magbutang og OpenStreetMap tiles para makita ang mapa.
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(contactMap);

    // ===================================
    // TEN LOCATIONS
    // Listahan sa napulo ka locations ug ilang coordinates.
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
    // Maghimo og markers para sa matag location.
    // ===================================

    // I-group ang tanang markers aron dali ma-manage.
    const markerGroup = L.featureGroup().addTo(contactMap);

    // Loop nga mo-process sa matag location sa list.
    locations.forEach(function (place) {

        // Maghimo og Google Maps search link para sa location.
        const googleMapsLink =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(place.search);

        // CREATE POPUP CONTENT
        // Maghimo og popup nga adunay name, address, ug link.
        const popupContent = document.createElement("div");
        popupContent.className = "map-popup";

        // Ibutang ang pangalan sa location.
        const title = document.createElement("h3");
        title.textContent = place.name;

        // Ibutang ang address sa location.
        const address = document.createElement("p");
        address.textContent = place.address;

        // Maghimo og link nga mo-open sa Google Maps.
        const link = document.createElement("a");
        link.href = googleMapsLink;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View on Google Maps";

        // Idugang ang title, address, ug link sa popup.
        popupContent.appendChild(title);
        popupContent.appendChild(address);
        popupContent.appendChild(link);

        // CREATE MARKER
        // Maghimo og marker gamit ang coordinates sa location.
        const marker = L.marker(place.coords, {
            interactive: true,
            keyboard: true,
            riseOnHover: true,
            title: "Click to view " + place.name,
            alt: place.name
        });

        // Idugang ang marker sa map.
        marker.addTo(markerGroup);

        // ATTACH POPUP TO MARKER
        // I-connect ang popup content sa marker.
        marker.bindPopup(popupContent, {
            closeButton: true,
            autoClose: true,
            closeOnClick: false
        });

        // Ipakita ang pangalan sa location kung i-hover ang marker.
        marker.bindTooltip(place.name);

        // OPEN POPUP WHEN MARKER IS CLICKED
        // Kung i-click ang marker, mo-open ang iyang popup.
        marker.on("click", function () {
            marker.openPopup();
            console.log("Selected location: " + place.name);
        });

    });

    // ===================================
    // DISPLAY ALL TEN LOCATIONS
    // I-adjust ang map view aron makita ang tanang markers.
    // ===================================

    if (locations.length > 0) {
        contactMap.fitBounds(markerGroup.getBounds(), {
            padding: [35, 35],
            maxZoom: 13
        });
    }

    // FIX MAP DISPLAY
    // I-refresh ang map size aron sakto ang display.
    setTimeout(function () {
        contactMap.invalidateSize();
    }, 300);

    // Confirmation message kung na-load na ang tanang markers.
    console.log("All ten clickable map markers loaded!");

});
