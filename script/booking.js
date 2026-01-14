const products = [
  {
    image: "../images/88aac0_42e4e05ed5434b9f9ff48be9c13a4a9b~mv2.jpg",
    name: "Post-Operative Therapy",
    time: "1 hr",
    price: "$120",
  },
  {
    image: "../images/88aac0_446cab588007490596a9d54c692285ad~mv2.jpg",
    name: "Sports Injury Rehabilitation",
    time: "1 hr",
    price: "$100",
  },
  {
    image: "../images/88aac0_51318256eeca48ab9e9c6fe587d1c46c~mv2.jpg",
    name: "Chronic Pain Management",
    time: "1 hr 30 min",
    price: "$150",
  },
];

const productContainer = document.getElementById("product-container");

products.forEach((product) => {
  const productHTML = `
   <div class="border h-140">
          <img
            src="${product.image}"
            alt=""
          />
          <div class="pt-6 pb-6 pl-4 pr-4 flex flex-col">
            <a href="" class="border-b text-2xl pb-4">${product.name}</a>
            <p class="pt-4">${product.time}</p>
            <p class="pb-4">${product.price}</p>
            <button class="border w-40 rounded-full">BOOK NOW</button>
          </div>
        </div>
  `;

  productContainer.innerHTML += productHTML;
});

const menuBtn = document.getElementById("menu-btn");
const sideBar = document.getElementById("sidebar");
const closeBtn = document.getElementById("close-btn");
const overlay = document.getElementById("overlay");

menuBtn.addEventListener("click", (e) => {
  sideBar.classList.remove("translate-x-full");
  overlay.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  sideBar.classList.add("translate-x-full");
  overlay.classList.add("hidden");
});
