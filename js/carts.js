let productsInCart = localStorage.getItem("ProductsInCart");
let allProducts = document.querySelector(".products");
let favoriteProductsDiv = document.querySelector(".favorite_products");
let totalDiv = document.querySelector(".total");

if (productsInCart) {
  let item = JSON.parse(productsInCart);
  drawCartProducts(item);
}

function drawCartProducts(items) {
  let totalPrice = 0;

  let y = items
    .map((item) => {
      totalPrice += item.price * (item.qty || 1);

      return `
    <div class="card mb-3 cardss" style="max-width: 540px;">
    <div class="row g-0">
    <div class="col-md-4">
    <img src="${
      item.imageUrl
    }" class="img-fluid rounded-start product_item_img" alt="..."/>
    </div>
    <div class="col-md-8">
    <div class="card-body product_item_desc">
        <h3 class="card-title">${item.name}</h3>
        <p class="card-text price_cart">Price: $${item.price}</p>
        <p class="card-text name_product"> catogery: ${item.catogery}</p>
        <div class="dislay mb-4 align-items-center">
          <button class="btn btn-sm btn-secondary me-2 hov" onclick="decreaseQty(${
            item.id
          })">-</button>
          <span class="fw-bold">${item.qty || 1}</span>
          <button class="btn btn-sm btn-secondary ms-2 hov" onclick="increaseQty(${
            item.id
          })">+</button>
        </div>

        <a href="#" class="btn btn-danger coloor" onclick="removeFromCart(${
          item.id
        })">Remove from cart</a>
    </div>
</div>
</div>
</div>
    `;
    })
    .join("");
  allProducts.innerHTML = y;
  totalDiv.innerHTML = `<h3>Total Price: $${totalPrice.toFixed(2)}</h3>`;

}

function drawFavoriteProducts() {
  let favorites = JSON.parse(localStorage.getItem("FavoriteItems")) || [];
  let y = favorites
    .map((item) => {
      return `
    <div class="card product_item me-5 mt-5" style="width: 18rem;">
    <img src="${item.imageUrl}" class="card-img-top product_item_img" alt="..."/>
    <div class="card-body product_item_desc">
        <h3 class="card-title">${item.name}</h3>
        <p class="card-text price_cart">Price: $${item.price}</p>
        <p class="card-text name_product"> catogery: ${item.catogery}</p>
        <i class="far fa-heart fav"onclick="removeFromFav(${item.id})"></i>
        </div>
    </div>
    `;
    })
    .join("");
  favoriteProductsDiv.innerHTML = y;
}
drawFavoriteProducts();

function removeFromFav(id) {
  let favorites = JSON.parse(localStorage.getItem("FavoriteItems")) || [];
  let filteredFavorites = favorites.filter((item) => item.id != id);
  localStorage.setItem("FavoriteItems", JSON.stringify(filteredFavorites));
  drawFavoriteProducts(filteredFavorites);
}

function removeFromCart(id) {
  let products = JSON.parse(localStorage.getItem("ProductsInCart")) || [];

  let index = products.findIndex((item) => item.id == id);

  if (index !== -1) {
    products.splice(index, 1);
  }

  localStorage.setItem("ProductsInCart", JSON.stringify(products));

  drawCartProducts(products);
}

function increaseQty(id) {
  let products = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
  let item = products.find((p) => p.id == id);
  if (item) {
    item.qty = (item.qty || 1) + 1;
  }
  localStorage.setItem("ProductsInCart", JSON.stringify(products));
  drawCartProducts(products);
}

function decreaseQty(id) {
  let products = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
  let item = products.find((p) => p.id == id);
  if (item && item.qty > 1) {
    item.qty -= 1;
  }
  localStorage.setItem("ProductsInCart", JSON.stringify(products));
  drawCartProducts(products);
}
