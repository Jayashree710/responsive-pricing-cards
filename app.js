
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

function setPeriod(period) {
  prices.forEach(price => {
    const currency = price.querySelector(".currency");
    const amount = price.dataset[period];

    price.replaceChildren(
      currency,
      document.createTextNode(amount)
    );
  });

  units.forEach(unit => {
    unit.textContent =
      period === "monthly" ? "per month" : "per year";
  });

  monthlyButton.classList.toggle("active", period === "monthly");
  yearlyButton.classList.toggle("active", period === "yearly");

  monthlyButton.setAttribute(
    "aria-pressed",
    String(period === "monthly")
  );

  yearlyButton.setAttribute(
    "aria-pressed",
    String(period === "yearly")
  );
}

monthlyButton.addEventListener("click", () => {
  setPeriod("monthly");
});

yearlyButton.addEventListener("click", () => {
  setPeriod("yearly");
});

// Show monthly prices when the page first loads.
setPeriod("monthly");
