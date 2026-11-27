/*======= CAR DETAIL PAGE =======*/
const carDetails = document.getElementById("car-details"),
  relatedSection = document.getElementById("related"),
  relatedCars = document.getElementById("related-cars"),
  currentCar = getCarById(getCarIdFromUrl());

const specTemplate = (spec) => `
  <div class="car__spec">
    <i class="${spec.icon}"></i>
    <span class="car__spec-value">${spec.value}</span>
    <span class="car__spec-label">${spec.label}</span>
  </div>
`;

const relatedTemplate = (car) => `
  <article class="related__card">
    <div class="shape shape__smaller"></div>
    <span class="related__brand">${car.brand}</span>
    <h3 class="related__title">${car.model}</h3>
    <img
      src="${car.image}"
      alt="${car.brand} ${car.model}"
      class="related__img"
    />
    <div class="related__footer">
      <span class="related__price">${formatPrice(car.price)}</span>
      <a href="car.html?id=${car.id}" class="related__link">
        Ver detalhes <i class="ri-arrow-right-line"></i>
      </a>
    </div>
  </article>
`;

if (!currentCar) {
  carDetails.innerHTML = `
    <div class="car__empty">
      <p>Não encontramos esse carro na nossa seleção.</p>
      <a href="index.html#featured" class="button">Ver todos os carros</a>
    </div>
  `;
  if (relatedSection) relatedSection.remove();
} else {
  document.title = `${currentCar.brand} ${currentCar.model} — Elecar`;

  carDetails.innerHTML = `
    <div class="car__gallery">
      <div class="shape shape__smaller car__glow"></div>
      <span class="car__tags">
        <span class="car__tag">Elétrico</span>
        <span class="car__tag">2024</span>
      </span>
      <img
        src="${currentCar.image}"
        alt="${currentCar.brand} ${currentCar.model}"
        class="car__img"
      />
    </div>

    <div class="car__info">
      <span class="car__brand">${currentCar.brand}</span>
      <h1 class="car__title">${currentCar.model}</h1>
      <p class="car__price">${formatPrice(currentCar.price)}</p>
      <p class="car__description">${currentCar.description}</p>

      <div class="car__specs">
        ${currentCar.specs.map(specTemplate).join("")}
      </div>

      <ul class="car__features">
        ${currentCar.features
          .map((feature) => `<li><i class="ri-check-line"></i>${feature}</li>`)
          .join("")}
      </ul>

      <div class="car__actions">
        <a href="checkout.html?id=${currentCar.id}" class="button car__buy">
          <i class="ri-shopping-bag-2-line"></i> Comprar agora
        </a>
        <a href="index.html#featured" class="car__secondary">
          Continuar navegando
        </a>
      </div>
    </div>
  `;

  const related = CARS.filter((car) => car.id !== currentCar.id).slice(0, 3);
  if (relatedCars) relatedCars.innerHTML = related.map(relatedTemplate).join("");
}
