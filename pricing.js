const pricingLoads = [
  { name: "1/8 Trailer", price: "$80-120", fits: ["A single couch or chair", "A fridge, washer or dryer", "A mattress and box spring"] },
  { name: "1/4 Trailer", price: "$140-210", fits: ["Quick pickups and light cleanup", "A few bulky household items", "A couch and a loveseat"] },
  { name: "3/8 Trailer", price: "$200-300", fits: ["A bedroom set", "A small patio or balcony cleanout", "A few bags of yard waste and a chair or two"] },
  { name: "1/2 Trailer", price: "$260-390", fits: ["A medium residential or commercial cleanup", "Half a garage", "A trailer of furniture and boxes"] },
  { name: "5/8 Trailer", price: "$304-456", fits: ["A one or two room cleanout", "A side yard full of remodel leftovers", "A big pile of brush and palm fronds"] },
  { name: "3/4 Trailer", price: "$348-522", fits: ["Heavier cleanouts", "Construction debris", "Larger furniture and appliance loads"] },
  { name: "7/8 Trailer", price: "$380-570", fits: ["A whole garage", "A rental turnover", "An overgrown yard's worth of green waste"] },
  { name: "Full Trailer", price: "$400-600", fits: ["Large cleanouts", "Bulk junk", "Heavy-duty removal jobs"] }
];

const pricingSlider = document.querySelector("#load-slider");
const pricingButtons = [...document.querySelectorAll("[data-load]")];

function setPricingLoad(index) {
  const load = pricingLoads[index];
  if (!load) return;
  pricingSlider.value = String(index);
  pricingSlider.setAttribute("aria-valuetext", load.name);
  document.querySelector("#load-image").src = `pricing-assets/load-${index + 1}.webp`;
  document.querySelector("#load-image").alt = `${load.name} trailer load — example load`;
  document.querySelector("#load-name").textContent = load.name;
  document.querySelector("#load-price").textContent = load.price;
  document.querySelector("#common-badge").hidden = index !== 3;
  document.querySelector("#load-fits").innerHTML = load.fits.map((item) => `<li>${item}</li>`).join("");
  pricingButtons.forEach((button) => button.classList.toggle("selected", Number(button.dataset.load) === index));
}

pricingSlider?.addEventListener("input", () => setPricingLoad(Number(pricingSlider.value)));
pricingButtons.forEach((button) => button.addEventListener("click", () => setPricingLoad(Number(button.dataset.load))));

const pricingMenu = document.querySelector(".pricing-menu");
const pricingNav = document.querySelector("#pricing-nav-links");
pricingMenu?.addEventListener("click", () => {
  const open = pricingNav.classList.toggle("open");
  pricingMenu.setAttribute("aria-expanded", String(open));
});

