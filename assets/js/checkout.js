/*======= CHECKOUT =======*/
const checkoutCar = getCarById(getCarIdFromUrl()),
  checkoutContainer = document.getElementById("checkout-container"),
  checkoutForm = document.getElementById("checkout-form"),
  checkoutSuccess = document.getElementById("checkout-success"),
  checkoutAlert = document.getElementById("checkout-alert"),
  summaryCar = document.getElementById("summary-car"),
  summaryPrice = document.getElementById("summary-price"),
  summaryDiscount = document.getElementById("summary-discount"),
  summaryDiscountValue = document.getElementById("summary-discount-value"),
  summaryTotal = document.getElementById("summary-total"),
  cardFields = document.getElementById("card-fields");

const PIX_DISCOUNT = 0.05;

const getPayment = () =>
  checkoutForm.querySelector('input[name="payment"]:checked').value;

const getOrderTotal = () => {
  const discount =
    getPayment() === "pix" ? Math.round(checkoutCar.price * PIX_DISCOUNT) : 0;
  return { discount, total: checkoutCar.price - discount };
};

const updateOrder = () => {
  const { discount, total } = getOrderTotal();

  summaryPrice.textContent = formatPrice(checkoutCar.price);
  summaryDiscountValue.textContent = `- ${formatPrice(discount)}`;
  summaryDiscount.classList.toggle("show", discount > 0);
  summaryTotal.textContent = formatPrice(total);

  const isCreditCard = getPayment() === "credit";
  cardFields.classList.toggle("show", isCreditCard);
  cardFields.querySelectorAll("input").forEach((input) => {
    input.required = isCreditCard;
    if (!isCreditCard) input.classList.remove("is-invalid");
  });
};

if (!checkoutCar) {
  checkoutContainer.innerHTML = `
    <div class="checkout__empty">
      <p>Nenhum carro selecionado para o checkout.</p>
      <a href="index.html#featured" class="button">Escolher um carro</a>
    </div>
  `;
} else {
  summaryCar.innerHTML = `
    <img
      src="${checkoutCar.image}"
      alt="${checkoutCar.brand} ${checkoutCar.model}"
      class="summary__car-img"
    />
    <div>
      <span class="summary__car-brand">${checkoutCar.brand}</span>
      <h3 class="summary__car-title">${checkoutCar.model}</h3>
    </div>
  `;

  updateOrder();

  checkoutForm
    .querySelectorAll('input[name="payment"]')
    .forEach((input) => input.addEventListener("change", updateOrder));

  checkoutForm.querySelectorAll(".form__input").forEach((input) => {
    input.addEventListener("input", () => input.classList.remove("is-invalid"));
  });

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = Array.from(checkoutForm.querySelectorAll("input[required]"));
    let firstInvalid = null;

    fields.forEach((field) => {
      const isInvalid = !field.value.trim() || !field.checkValidity();
      field.classList.toggle("is-invalid", isInvalid);
      if (isInvalid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      checkoutAlert.classList.add("show");
      firstInvalid.focus();
      return;
    }

    checkoutAlert.classList.remove("show");

    const { total } = getOrderTotal();
    const paymentLabels = { pix: "Pix", credit: "Cartão de crédito", boleto: "Boleto" };
    const orderCode =
      "ELC-" + Math.random().toString(36).slice(2, 8).toUpperCase();

    document.getElementById("success-code").textContent = orderCode;
    document.getElementById("success-message").textContent =
      `${checkoutCar.brand} ${checkoutCar.model} reservado por ` +
      `${formatPrice(total)} — pagamento via ${paymentLabels[getPayment()]}.`;

    checkoutContainer.classList.add("hidden");
    checkoutSuccess.classList.add("show");
    checkoutSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}
