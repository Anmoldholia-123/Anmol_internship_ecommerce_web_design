document.querySelectorAll(".heart").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.color = btn.style.color === "red" ? "black" : "red";
  });
});

const brandCheckboxes = document.querySelectorAll(".brand");
const ratingCheckboxes = document.querySelectorAll(".rating-filter");
const products = document.querySelectorAll(".card");

function filterProducts() {

  let selectedBrands = [];
  let selectedRatings = [];

  brandCheckboxes.forEach(cb => {
    if (cb.checked) selectedBrands.push(cb.value);
  });

  ratingCheckboxes.forEach(cb => {
    if (cb.checked) selectedRatings.push(cb.value);
  });

  products.forEach(product => {
    let brand = product.dataset.brand;
    let rating = product.dataset.rating;

    let show =
      (selectedBrands.length === 0 || selectedBrands.includes(brand)) &&
      (selectedRatings.length === 0 || selectedRatings.includes(rating));

    product.style.display = show ? "flex" : "none";
  });
}

brandCheckboxes.forEach(cb => cb.addEventListener("change", filterProducts));
ratingCheckboxes.forEach(cb => cb.addEventListener("change", filterProducts));

function clearFilters() {
  brandCheckboxes.forEach(cb => cb.checked = false);
  ratingCheckboxes.forEach(cb => cb.checked = false);
  products.forEach(p => p.style.display = "flex");
  
}

