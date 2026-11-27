/*======= CAR CATALOG =======*/
/* Shared data used by the car detail page and the checkout */
const CARS = [
  {
    id: "porsche-turbo-s",
    brand: "Porsche",
    model: "Turbo S",
    price: 175900,
    image: "assets/img/popular1.png",
    description:
      "O Mission E em sua versão mais radical. Dois motores elétricos, tração integral e a aceleração de um superesportivo, com o conforto de um sedan de luxo.",
    specs: [
      { icon: "ri-dashboard-3-line", value: "3.7 s", label: "0-100 km/h" },
      { icon: "ri-funds-box-line", value: "356 km/h", label: "Velocidade máx." },
      { icon: "ri-charging-pile-2-line", value: "300 km", label: "Autonomia" },
      { icon: "ri-flashlight-fill", value: "671 cv", label: "Potência" },
    ],
    features: [
      "Bateria de 800V com carga ultrarrápida",
      "Tração integral com dois motores",
      "Interior em couro e fibra de carbono",
      "Piloto automático adaptativo",
    ],
  },
  {
    id: "porsche-taycan",
    brand: "Porsche",
    model: "Taycan",
    price: 114000,
    image: "assets/img/popular2.png",
    description:
      "O elétrico que inaugurou a nova era da Porsche. Silencioso na cidade e afiado na pista, com uma dirigibilidade que só a marca alemã entrega.",
    specs: [
      { icon: "ri-dashboard-3-line", value: "4.8 s", label: "0-100 km/h" },
      { icon: "ri-funds-box-line", value: "230 km/h", label: "Velocidade máx." },
      { icon: "ri-charging-pile-2-line", value: "414 km", label: "Autonomia" },
      { icon: "ri-flashlight-fill", value: "408 cv", label: "Potência" },
    ],
    features: [
      "Arquitetura elétrica de 800V",
      "Suspensão pneumática adaptativa",
      "Painel digital curvado",
      "Faróis Matrix LED",
    ],
  },
  {
    id: "porsche-turbo-s-cross",
    brand: "Porsche",
    model: "Turbo S Cross",
    price: 150000,
    image: "assets/img/popular3.png",
    description:
      "A versão aventureira da linha elétrica, com altura elevada, tração integral e acabamento robusto para qualquer tipo de estrada.",
    specs: [
      { icon: "ri-dashboard-3-line", value: "4.1 s", label: "0-100 km/h" },
      { icon: "ri-funds-box-line", value: "250 km/h", label: "Velocidade máx." },
      { icon: "ri-charging-pile-2-line", value: "360 km", label: "Autonomia" },
      { icon: "ri-flashlight-fill", value: "598 cv", label: "Potência" },
    ],
    features: [
      "Suspensão elevada para fora de estrada",
      "Tração integral com vetorização",
      "Modos de condução off-road",
      "Bancos esportivos aquecidos",
    ],
  },
  {
    id: "porsche-boxster-718",
    brand: "Porsche",
    model: "Boxster 718",
    price: 125000,
    image: "assets/img/popular4.png",
    description:
      "Roadster de dois lugares com o equilíbrio de peso perfeito do motor central. Um clássico moderno para quem gosta de dirigir com o teto aberto.",
    specs: [
      { icon: "ri-dashboard-3-line", value: "4.4 s", label: "0-100 km/h" },
      { icon: "ri-funds-box-line", value: "285 km/h", label: "Velocidade máx." },
      { icon: "ri-charging-pile-2-line", value: "320 km", label: "Autonomia" },
      { icon: "ri-flashlight-fill", value: "400 cv", label: "Potência" },
    ],
    features: [
      "Capota de lona com acionamento elétrico",
      "Motor central com equilíbrio ideal",
      "Escape esportivo com som ajustável",
      "Bancos em Alcantara",
    ],
  },
  {
    id: "porsche-cayman",
    brand: "Porsche",
    model: "Cayman",
    price: 128000,
    image: "assets/img/popular5.png",
    description:
      "A versão cupê do Boxster, com estrutura mais rígida e foco total em performance. Um dos esportivos mais precisos da marca.",
    specs: [
      { icon: "ri-dashboard-3-line", value: "4.2 s", label: "0-100 km/h" },
      { icon: "ri-funds-box-line", value: "295 km/h", label: "Velocidade máx." },
      { icon: "ri-charging-pile-2-line", value: "330 km", label: "Autonomia" },
      { icon: "ri-flashlight-fill", value: "420 cv", label: "Potência" },
    ],
    features: [
      "Cupê de motor central",
      "Chassi esportivo ajustado",
      "Freios de alto desempenho",
      "Painel digital com telemetria",
    ],
  },
  {
    id: "tesla-model-x",
    brand: "Tesla",
    model: "Model X",
    price: 98900,
    image: "assets/img/featured1.png",
    description:
      "SUV elétrico de sete lugares com portas Falcon Wing, teto panorâmico e o pacote completo de assistência ao motorista da Tesla.",
    specs: [
      { icon: "ri-dashboard-3-line", value: "3.9 s", label: "0-100 km/h" },
      { icon: "ri-funds-box-line", value: "250 km/h", label: "Velocidade máx." },
      { icon: "ri-charging-pile-2-line", value: "560 km", label: "Autonomia" },
      { icon: "ri-flashlight-fill", value: "670 cv", label: "Potência" },
    ],
    features: [
      "Portas traseiras Falcon Wing",
      "Autopilot com navegação assistida",
      "Teto solar panorâmico",
      "Atualizações de software remotas",
    ],
  },
  {
    id: "tesla-model-3",
    brand: "Tesla",
    model: "Model 3",
    price: 45900,
    image: "assets/img/featured2.png",
    description:
      "O sedan elétrico mais vendido do mundo. Eficiente, silencioso e com uma central multimídia que concentra todo o controle do carro.",
    specs: [
      { icon: "ri-dashboard-3-line", value: "5.6 s", label: "0-100 km/h" },
      { icon: "ri-funds-box-line", value: "225 km/h", label: "Velocidade máx." },
      { icon: "ri-charging-pile-2-line", value: "510 km", label: "Autonomia" },
      { icon: "ri-flashlight-fill", value: "325 cv", label: "Potência" },
    ],
    features: [
      "Central multimídia de 15 polegadas",
      "Autopilot de série",
      "Teto de vidro panorâmico",
      "Rede Supercharger inclusa",
    ],
  },
  {
    id: "audi-e-tron",
    brand: "Audi",
    model: "E-tron",
    price: 175900,
    image: "assets/img/featured3.png",
    description:
      "SUV premium com tração quattro elétrica, acabamento refinado e uma experiência de condução confortável em qualquer terreno.",
    specs: [
      { icon: "ri-dashboard-3-line", value: "5.7 s", label: "0-100 km/h" },
      { icon: "ri-funds-box-line", value: "200 km/h", label: "Velocidade máx." },
      { icon: "ri-charging-pile-2-line", value: "436 km", label: "Autonomia" },
      { icon: "ri-flashlight-fill", value: "408 cv", label: "Potência" },
    ],
    features: [
      "Tração quattro elétrica",
      "Faróis Matrix LED",
      "Virtual Cockpit com navegação",
      "Carregamento rápido de 150 kW",
    ],
  },
  {
    id: "porsche-boxster-987",
    brand: "Porsche",
    model: "Boxster 987",
    price: 126900,
    image: "assets/img/featured4.png",
    description:
      "A geração que consolidou o roadster da Porsche. Linhas atemporais, som inconfundível e prazer de dirigir em estado puro.",
    specs: [
      { icon: "ri-dashboard-3-line", value: "4.9 s", label: "0-100 km/h" },
      { icon: "ri-funds-box-line", value: "275 km/h", label: "Velocidade máx." },
      { icon: "ri-charging-pile-2-line", value: "310 km", label: "Autonomia" },
      { icon: "ri-flashlight-fill", value: "385 cv", label: "Potência" },
    ],
    features: [
      "Capota elétrica em lona",
      "Motor central aspirado",
      "Câmbio de dupla embreagem",
      "Rodas de liga leve aro 19",
    ],
  },
  {
    id: "porsche-panamera",
    brand: "Porsche",
    model: "Panamera",
    price: 126900,
    image: "assets/img/featured5.png",
    description:
      "Sedan esportivo de quatro portas que combina luxo, tecnologia e desempenho. O equilíbrio perfeito entre conforto e adrenalina.",
    specs: [
      { icon: "ri-dashboard-3-line", value: "4.3 s", label: "0-100 km/h" },
      { icon: "ri-funds-box-line", value: "270 km/h", label: "Velocidade máx." },
      { icon: "ri-charging-pile-2-line", value: "380 km", label: "Autonomia" },
      { icon: "ri-flashlight-fill", value: "462 cv", label: "Potência" },
    ],
    features: [
      "Bancos traseiros individuais",
      "Suspensão pneumática adaptativa",
      "Som surround de alta fidelidade",
      "Assistente de estacionamento",
    ],
  },
];

/*======= HELPERS =======*/
const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const getCarById = (id) => CARS.find((car) => car.id === id);

const getCarIdFromUrl = () =>
  new URLSearchParams(window.location.search).get("id");
