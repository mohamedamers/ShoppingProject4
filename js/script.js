let allProducts = document.querySelector(".products");
let products = [
  {
    id: 0,
    name: "airpods White",
    imageUrl: "./images/airpods.jpg",
    catogery: "headphone",
    price: 500,
  },
  {
    id: 1,
    name: "black bracelet",
    imageUrl: "./images/blackbracelet.jpg",
    catogery: "bracelet",
    price: 1000,
  },
  {
    id: 2,
    name: "black watch",
    imageUrl: "./images/blackwatch.jpg",
    catogery: "watch",
    price: 1500,
  },
  {
    id: 3,
    name: "golden Erring",
    imageUrl: "./images/goldenErring.jpg",
    catogery: "bracelet",
    price: 2000,
  },
  {
    id: 4,
    name: "golden set blacelet",
    imageUrl: "./images/goldensetblacelet.jpg",
    catogery: "bracelet",
    price: 1000,
  },
  {
    id: 5,
    name: "golden watch",
    imageUrl: "./images/goldenwatch.jpg",
    catogery: "watch",
    price: 1590,
  },
  {
    id: 6,
    name: "headphone",
    imageUrl: "./images/headphones1.jpg",
    catogery: "headphone",
    price: 1500,
  },
  {
    id: 7,
    name: "set necklace",
    imageUrl: "./images/setnecklace.jpg",
    catogery: "bracelet",
    price: 2000,
  },
  {
    id: 8,
    name: "silver necklace",
    imageUrl: "./images/silvernecklace.jpg",
    catogery: "bracelet",
    price: 2000,
  },
  {
    id: 9,
    name: "silver set ringes",
    imageUrl: "./images/silversetringes.jpg",
    catogery: "bracelet",
    price: 500,
  },
];

function drawItems() {
  let y = products.map((item) => {
    return `
    <div class="card product_item me-5 mt-5" style="width: 18rem;">
    <img src="${item.imageUrl}" class="card-img-top product_item_img" alt="...">
    <div class="card-body product_item_desc">
        <h3 class="card-title">${item.name}</h3>
        <p class="card-text price_cart">Price: $${item.price}</p>
        <p class="card-text name_product"> catogery: ${item.catogery}</p>
        <i class="far fa-heart fav" onclick="addToFav(${item.id})"></i>
        <a href="#" class="btn btn-primary coloor" onclick="addToCart(${item.id})">Add To Cart</a>
    </div>
</div>
    `;
  }).join("");

  allProducts.innerHTML = y;
}
drawItems();

let cartProductDiv = document.querySelector(".carts_products div");
let badge = document.querySelector(".badge");

let addedItem = localStorage.getItem("ProductsInCart")
  ? JSON.parse(localStorage.getItem("ProductsInCart"))
  : [];

if (addedItem) {
  addedItem.map((item) => {
    cartProductDiv.innerHTML += `<p>${item.name}</p>`;
  });
  badge.style.display = "block";
  badge.innerHTML = addedItem.length;
}

let favoriteItems = localStorage.getItem("FavoriteItems")
  ? JSON.parse(localStorage.getItem("FavoriteItems"))
  : [];
function addToFav(id) {
    if (!localStorage.getItem("username")) {
    window.location = "login.html";
    return;
  }
  
  let chosenItem = products.find((item) => item.id === id);
  if (!favoriteItems.some((item) => item.id === chosenItem.id)) {
    favoriteItems.push(chosenItem);
    localStorage.setItem("FavoriteItems", JSON.stringify(favoriteItems));
    alert(` has been added to favorites!`);
  } else {
    alert(`is already in favorites!`);
  }
}

function addToCart(id) {
  // لو مش عامل تسجيل دخول
  if (!localStorage.getItem("username")) {
    window.location = "login.html";
    return;
  }

  // لو عامل تسجيل دخول
  let choosenItem = products.find((item) => item.id === id);
  let existingItem = addedItem.find((item) => item.id === choosenItem.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    choosenItem.quantity = 1;
    addedItem.push(choosenItem);
  }

  localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
  drawCartProducts();

  // نفتح الكارت مرة واحدة ونسيبه مفتوح
  cartsProducts.style.display = "block";
}


let shoppingCartIcon = document.querySelector(".shopping_cart");
let cartsProducts = document.querySelector(".carts_products");
shoppingCartIcon.addEventListener("click", opencart);

function opencart() {
  if (cartsProducts.style.display === "none") {
    cartsProducts.style.display = "block";
  } else {
    cartsProducts.style.display = "none";
  }
}

function drawCartProducts() {
    let isOpen = cartsProducts.style.display === "block";

  cartProductDiv.innerHTML = "";
  addedItem.forEach((item) => {
    let totalPrice = item.price * item.quantity;
    cartProductDiv.innerHTML += `
      <div class="cart-item">
        <p>${item.name}</p>
        <p>Price: $<span id="price-${item.id}">${totalPrice}</span></p>
        </div>

        <div class="quantity-control">
          <button onclick="decreaseQuantity(${item.id} , event)">-</button>
          <span id="qty-${item.id}">${item.quantity}</span>
          <button onclick="increaseQuantity(${item.id} , event)">+</button>
      </div>
      <hr>
    `;
  });

  updateBadge();

   if (isOpen) {
    cartsProducts.style.display = "block";
  } else {
    cartsProducts.style.display = "none";
  }
}

function increaseQuantity(id, event) {
  event.stopPropagation(); // ✅ يمنع الكارت من الفتح/القفل
  let item = addedItem.find((el) => el.id === id);
  item.quantity += 1;
  localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
  drawCartProducts();
  cartsProducts.style.display = "block"; // يخلي الكارت يفضل مفتوح
}

function decreaseQuantity(id, event) {
  event.stopPropagation(); // ✅ نفس الكلام هنا
  let item = addedItem.find((el) => el.id === id);
  if (item.quantity > 1) {
    item.quantity -= 1;
  } else {
    addedItem = addedItem.filter((el) => el.id !== id);
  }
  localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
  drawCartProducts();
  cartsProducts.style.display = "block"; // يخلي الكارت يفضل مفتوح
}

// ====== تحديث رقم الكارت ======
function updateBadge() {
  let totalQty = addedItem.reduce((sum, item) => sum + item.quantity, 0);
  if (totalQty > 0) {
    badge.style.display = "block";
    badge.innerHTML = totalQty;
  } else {
    badge.style.display = "none";
  }
}

drawCartProducts();

function searchProducts() {
  const searchType = document.getElementById("searchType").value;
  const searchText = document.getElementById("searchInput").value.toLowerCase().trim();

  // لو الانبوت فاضي رجّع كل المنتجات
  if (searchText === "") {
    drawItems();
    return;
  }

  // فلترة المنتجات (لازم يبدأ بالحرف المكتوب)
  const filtered = products.filter(item => {
    if (searchType === "name") {
      return item.name.toLowerCase().startsWith(searchText);
    } else if (searchType === "catogery") {
      return item.catogery.toLowerCase().startsWith(searchText);
    }
  });

  // عرض المنتجات بعد الفلترة
  allProducts.innerHTML = filtered.map((item) => {
    return `
      <div class="card product_item me-5 mt-5" style="width: 18rem;">
        <img src="${item.imageUrl}" class="card-img-top product_item_img" alt="...">
        <div class="card-body product_item_desc">
            <h3 class="card-title">${item.name}</h3>
            <p class="card-text price_cart">Price: $${item.price}</p>
            <p class="card-text name_product"> catogery: ${item.catogery}</p>
            <i class="far fa-heart fav" onclick="addToFav(${item.id})"></i>
            <a href="#" class="btn btn-primary coloor" onclick="addToCart(${item.id})">Add To Cart</a>
        </div>
      </div>
    `;
  }).join("");
}
