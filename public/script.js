const menuData = [
  {
    category: "Hot Drinks ☕",
    items: [
      { name: "Espresso", price: 15, img: "https://picsum.photos/200?1" },
      { name: "Coffee", price: 18, img: "https://picsum.photos/200?2" },
      { name: "Cappuccino", price: 22, img: "https://picsum.photos/200?3" },
      { name: "Latte", price: 24, img: "https://picsum.photos/200?4" }
      
      
    ]
  },
  {
    category: "Cold Drinks 🧊",
    items: [
      { name: "Iced Coffee", price: 22, img: "https://picsum.photos/200?5" },
      { name: "Iced Latte", price: 25, img: "https://picsum.photos/200?6" },
      { name: "Lemonade", price: 15, img: "https://picsum.photos/200?7" }
    ]
  },
  {
    category: "Fresh Juice 🧃",
    items: [
      { name: "Orange", price: 18, img: "https://picsum.photos/200?8" },
      { name: "Mango", price: 20, img: "https://picsum.photos/200?9" },
      { name: "Strawberry", price: 22, img: "https://picsum.photos/200?10" }
    ]
  },
  {
    category: "Snacks 🍟",
    items: [
      { name: "Chips", price: 8, img: "https://picsum.photos/200?11" },
      { name: "Cookies", price: 10, img: "https://picsum.photos/200?12" },
      { name: "Chocolate", price: 12, img: "https://picsum.photos/200?13" }
    ]
  },
  {
    category: "Bakery 🥐",
    items: [
      { name: "Croissant", price: 15, img: "https://picsum.photos/200?14" },
      { name: "Muffin", price: 18, img: "https://picsum.photos/200?15" },
      { name: "Molto", price: 20, img: "https://picsum.photos/200?16" },
      { name: "Pate", price: 25, img: "https://picsum.photos/200?17" }
    ]
  },
  {
    category: "Water 💧",
    items: [
      { name: "Mineral Water", price: 5, img: "https://picsum.photos/200?18" }
    ]
  }
];


const menu = document.getElementById("menu");
let quantities = [];

menuData.forEach(cat => {
  const categoryDiv = document.createElement("div");
  categoryDiv.className = "category";

  const title = document.createElement("h2");
  title.textContent = cat.category;

  const grid = document.createElement("div");
  grid.className = "items-grid";

  categoryDiv.appendChild(title);
  categoryDiv.appendChild(grid);

  cat.items.forEach(item => {
    const index = quantities.length;
    quantities.push(0);

    const card = document.createElement("div");
    card.className = "item";

    card.innerHTML = `
      <img src="${item.img}">
      <h3>${item.name}</h3>
      <span>${item.price} جنيه</span>
      <div class="qty">
        <button onclick="dec(${index})">−</button>
        <div class="count" id="c${index}">0</div>
        <button onclick="inc(${index})">+</button>
      </div>
    `;

    grid.appendChild(card);
  });

  menu.appendChild(categoryDiv);
});

function inc(i) { quantities[i]++; document.getElementById("c" + i).innerText = quantities[i]; }
function dec(i) { if (quantities[i] > 0) quantities[i]--; document.getElementById("c" + i).innerText = quantities[i]; }

const socket = io();

document.getElementById("sendOrder").onclick = () => {
  const order = [];

  quantities.forEach((q, i) => {
    if (q > 0) {
      order.push({
        item: document.querySelectorAll(".item h3")[i].innerText,
        qty: q
      });
    }
  });

  if (order.length === 0) { alert("اختر طلبك الأول"); return; }

  const tableNumber = new URLSearchParams(window.location.search).get("table") || 1;
  socket.emit("newOrder", { table: tableNumber, items: order });

  alert("✅ تم إرسال الطلب");

  quantities.fill(0);
  document.querySelectorAll(".count").forEach(c => c.innerText = 0);
};


