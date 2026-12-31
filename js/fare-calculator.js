/* ==========================================================
   ESCAPE TOURISMS — Fare calculator (homepage)
   Added 25 Dec 2026. Plain client-side JS, no dependencies.
   Prices are ONLY those published on the site or supplied
   by the owner on 25 Dec 2026. Unpriced combinations show
   "WhatsApp for exact quote" — no price is ever invented.
   ========================================================== */
(function () {
  "use strict";

  var WHATSAPP = "https://wa.me/919497665450?text=";

  /* price = number (INR) or null = no published price */
  var ROUTES = {
    sightseeing: {
      label: "Munnar sightseeing",
      unit: "per day",
      note: "Fares are per vehicle, per day.",
      vehicles: {
        "Swift Dzire": 2000, "Etios": 2300, "Ertiga": 2500,
        "Off-road Jeep": 3000, "Innova Crysta": 3500, "Traveller Urbania": 4500
      }
    },
    airport: {
      label: "Cochin Airport to Munnar",
      unit: "one-way",
      note: "Sedan ₹3,500 and Innova ₹4,000 when a one-way taxi is available; Sedan ₹4,500 and Innova ₹5,500 when not. Innova Crysta ₹6,000 per vehicle. Toll and parking included. Rate varies by season and vehicle availability — confirm on WhatsApp.",
      vehicles: {
        "Sedan (one-way taxi available)": 3500, "Innova (one-way taxi available)": 4000,
        "Sedan (no one-way taxi)": 4500, "Innova (no one-way taxi)": 5500,
        "Ertiga (one-way taxi available)": 4500, "Ertiga (no one-way taxi)": 5000,
        "Traveller (one-way taxi available)": 5500, "Traveller (no one-way taxi)": 6500,
        "Innova Crysta": 6000
      }
    },
    madurai: {
      label: "Munnar to Madurai",
      trips: true,
      note: "Included in the fare: parking, permit, driver bata, food and fuel. Price may vary by season and vehicle availability.",
      allVehicles: ["Swift", "Etios", "Ertiga", "Innova", "Traveller"],
      oneway: { "Swift": 4000, "Etios": 4000, "Innova": 5000 },
      round: { "Swift": 5000, "Etios": 5500, "Innova": 6500 }
    },
    kodaikanal: {
      label: "Munnar to Kodaikanal",
      trips: true,
      note: "Included in the fare: parking, permit, driver bata, food and fuel. Price may vary by season and vehicle availability.",
      allVehicles: ["Swift", "Etios", "Ertiga", "Innova", "Traveller"],
      oneway: { "Swift": 5000, "Etios": 5000, "Ertiga": 6500, "Innova": 6500 },
      round: { "Swift": 6000, "Etios": 6500, "Ertiga": 7000, "Innova": 7500 }
    },
    thekkady: {
      label: "Munnar to Thekkady (round trip)",
      unit: "round trip, per vehicle",
      note: "Round-trip fare only; one-way drop is not offered for Thekkady. Price may vary by season and vehicle availability — confirm exact fare on WhatsApp.",
      vehicles: { "Swift": 3500, "Etios": 4000, "Innova": 5000 }
    },
    kolukkumalai: {
      label: "Kolukkumalai jeep safari",
      unit: "per jeep (up to 6 people)",
      note: "₹3,200 per jeep, up to 6 people. Sunrise jeeps leave around 4:00 AM.",
      vehicles: { "Off-road Jeep": 3200 }
    },
    chaduranga: {
      label: "Chaduranga Para jeep safari",
      unit: "per jeep",
      note: "₹3,500 per jeep.",
      vehicles: { "Off-road Jeep": 3500 }
    },
    kerala: {
      label: "Kerala taxi package (3/4/5 days)",
      unit: "per day",
      note: "80 km/day included, service 7 AM–7 PM. 3 days from ₹6,900, 4 days from ₹9,200, 5 days from ₹11,500. Extra km: Swift ₹17, Etios ₹18, Ertiga ₹20, Innova ₹22, Crysta ₹25, Jeep Commander ₹22/km. Night service ₹500 + ₹100/hour. Fuel, toll, parking, driver bata and driver accommodation included. Price varies by season, traffic condition and vehicle availability. Traveller/Urbania: WhatsApp for exact quote.",
      vehicles: {
        "Swift": 2300, "Etios": 2500, "Ertiga": 2700, "Innova": 3000,
        "Innova Crysta": 3500, "Jeep Commander": 3000
      }
    }
  };

  function inr(n) {
    return "₹" + n.toLocaleString("en-IN");
  }

  function init() {
    var routeEl = document.getElementById("fxRoute");
    var tripWrap = document.getElementById("fxTripWrap");
    var tripEl = document.getElementById("fxTrip");
    var vehicleEl = document.getElementById("fxVehicle");
    var resultEl = document.getElementById("fxResult");
    if (!routeEl || !vehicleEl || !resultEl) return;

    function currentRoute() { return ROUTES[routeEl.value]; }

    function buildVehicles() {
      var route = currentRoute();
      var names = route.trips ? route.allVehicles : Object.keys(route.vehicles);
      vehicleEl.innerHTML = "";
      names.forEach(function (name) {
        var opt = document.createElement("option");
        opt.value = name;
        opt.textContent = name;
        vehicleEl.appendChild(opt);
      });
      if (tripWrap) tripWrap.hidden = !route.trips;
    }

    function priceFor() {
      var route = currentRoute();
      var vehicle = vehicleEl.value;
      if (route.trips) {
        var table = tripEl && tripEl.value === "round" ? route.round : route.oneway;
        return { price: (vehicle in table) ? table[vehicle] : null, unit: tripEl && tripEl.value === "round" ? "round trip" : "one-way" };
      }
      return { price: route.vehicles[vehicle], unit: route.unit };
    }

    function update() {
      var route = currentRoute();
      var vehicle = vehicleEl.value;
      if (!route || !vehicle) return;
      var res = priceFor();
      var tripText = route.trips ? (res.unit === "round trip" ? "Round trip" : "One-way") + " · " : "";
      if (res.price === null || res.price === undefined) {
        var msg = "Hello Escape Tourisms, I need a " + route.label + " taxi. Vehicle: " + vehicle + ". Please share the exact fare. Date: ___, passengers: ___.";
        resultEl.innerHTML =
          '<p class="fxPrice">WhatsApp for exact quote</p>' +
          '<p class="fxResultMeta">' + tripText + route.label + " · " + vehicle + "</p>" +
          '<p class="fxResultNote">No published fare for this combination yet. Message us and we will quote it.</p>' +
          '<div class="fxActions"><a class="fxBtn fxBtnPrimary" href="' + WHATSAPP + encodeURIComponent(msg) + '" target="_blank" rel="noopener">WhatsApp for quote</a>' +
          '<a class="fxBtn fxBtnGlass" href="tel:+919497665450">Call +91 94976 65450</a></div>';
        return;
      }
      var fareText = inr(res.price) + " " + res.unit;
      var msg2 = "Hello Escape Tourisms, I need a " + route.label + " taxi. Vehicle: " + vehicle + ". Fare shown: " + fareText + ". Date: ___, passengers: ___.";
      resultEl.innerHTML =
        '<p class="fxPrice">' + inr(res.price) + " <small>" + res.unit + "</small></p>" +
        '<p class="fxResultMeta">' + tripText + route.label + " · " + vehicle + " · per vehicle</p>" +
        '<p class="fxResultNote">' + route.note + "</p>" +
        '<div class="fxActions"><a class="fxBtn fxBtnPrimary" href="' + WHATSAPP + encodeURIComponent(msg2) + '" target="_blank" rel="noopener">Book on WhatsApp</a>' +
        '<a class="fxBtn fxBtnGlass" href="tel:+919497665450">Call +91 94976 65450</a></div>';
    }

    routeEl.addEventListener("change", function () { buildVehicles(); update(); });
    if (tripEl) tripEl.addEventListener("change", update);
    vehicleEl.addEventListener("change", update);
    buildVehicles();
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
