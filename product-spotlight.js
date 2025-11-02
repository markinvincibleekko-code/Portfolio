document.addEventListener("DOMContentLoaded", function () {
  //Add to Cart Button
  const addToCartBtn = document.createElement("button");
  addToCartBtn.textContent = "Add to Cart";
  addToCartBtn.type = "button";
  addToCartBtn.style.cssText = `
      padding: 10px 20px;
      background-color: #28a745;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      margin: 20px auto;
      display: block;
    `;
  document.querySelector("img").insertAdjacentElement("afterend", addToCartBtn);

  addToCartBtn.addEventListener("click", function () {
    this.textContent = "Added!";
    this.style.backgroundColor = "#6c757d";
  });

  //Toggle Product Features
  const featuresHeading = document.querySelector("h2");
  const featuresList = document.getElementById("features-list");

  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "Hide Features";
  toggleBtn.type = "button";
  toggleBtn.style.cssText = `
      padding: 5px 10px;
      background-color: #17a2b8;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      margin-bottom: 10px;
      display: block;
    `;
  featuresHeading.insertAdjacentElement("afterend", toggleBtn);

  toggleBtn.addEventListener("click", function () {
    if (featuresList.style.display === "none") {
      featuresList.style.display = "block";
      this.textContent = "Hide Features";
    } else {
      featuresList.style.display = "none";
      this.textContent = "Show Features";
    }
  });

  //Highlight Helpful Links on Click
  const learnMoreLinks = document.querySelectorAll("h2:nth-of-type(2) + ul a");
  learnMoreLinks.forEach((link) => {
    link.addEventListener("click", function () {
      this.classList.add("visited-link");
    });
  });

  //Form Submit Alert + Hover Highlight
  const orderForm = document.getElementById("checkout-form");

  if (orderForm) {
    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Order received! Thank you for your purchase!");
      orderForm.reset();
    });

    orderForm.addEventListener("mouseenter", function () {
      this.classList.add("form-highlight");
    });

    orderForm.addEventListener("mouseleave", function () {
      this.classList.remove("form-highlight");
    });
  }
});
