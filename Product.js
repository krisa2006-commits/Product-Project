let productList = JSON.parse(localStorage.getItem("products")) || [];

let editId = null;

const form = document.getElementById("productForm");

const title = document.getElementById("title");
const price = document.getElementById("price");
const image = document.getElementById("image");
const category = document.getElementById("category");

const crudProducts = document.getElementById("crudProducts");

const searchInput = document.getElementById("searchInput");
const sortPrice = document.getElementById("sortPrice");
const filterCategory = document.getElementById("filterCategory");

// ADD & UPDATE

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (
    title.value === "" ||
    price.value === "" ||
    image.value === "" ||
    category.value === ""
  ) {
    alert("Please Fill All Fields");
    return;
  }

  if (editId === null) {
    let product = {
      id: Date.now(),
      title: title.value,
      price: Number(price.value),
      image: image.value,
      category: category.value,
    };

    productList.push(product);
  } else {
    productList = productList.map((item) => {
      if (item.id === editId) {
        return {
          ...item,
          title: title.value,
          price: Number(price.value),
          image: image.value,
          category: category.value,
        };
      }

      return item;
    });

    editId = null;

    form.querySelector("button").innerText = "+ Add Product";
  }

  saveData();

  form.reset();
});

// DISPLAY PRODUCTS

function displayCrudProducts(data) {
  crudProducts.innerHTML = "";

  data.forEach((product) => {
    let card = document.createElement("div");

    card.className = "crud-card";

    card.innerHTML = `

            <img src="${product.image}" alt="">

            <div class="card-body">

                <h3>${product.title}</h3>

                <p class="price">
                    ₹${product.price}
                </p>

                <span class="category">
                    ${product.category}
                </span>

                <div class="btn-group">

                    <button
                    class="edit-btn"
                    onclick="editProduct(${product.id})">
                    ✏️ Edit
                    </button>

                    <button
                    class="delete-btn"
                    onclick="deleteProduct(${product.id})">
                    🗑 Delete
                    </button>

                </div>

            </div>

        `;

    crudProducts.append(card);
  });
}

// DELETE

function deleteProduct(id) {
  productList = productList.filter((item) => {
    return item.id !== id;
  });

  saveData();
}

window.deleteProduct = deleteProduct;

// EDIT

function editProduct(id) {
  let product = productList.find((item) => {
    return item.id === id;
  });

  title.value = product.title;
  price.value = product.price;
  image.value = product.image;
  category.value = product.category;

  editId = id;

  form.querySelector("button").innerText = "Update Product";
}

window.editProduct = editProduct;

// SAVE DATA

function saveData() {
  localStorage.setItem("products", JSON.stringify(productList));

  displayCrudProducts(productList);

  loadCategories();

  updateStats();
}

// SEARCH

searchInput.addEventListener("input", () => {
  let value = searchInput.value.toLowerCase();

  let filtered = productList.filter((item) => {
    return item.title.toLowerCase().includes(value);
  });

  displayCrudProducts(filtered);
});

// SORT

sortPrice.addEventListener("change", () => {
  let sorted = [...productList];

  if (sortPrice.value === "low") {
    sorted.sort((a, b) => {
      return a.price - b.price;
    });
  }

  if (sortPrice.value === "high") {
    sorted.sort((a, b) => {
      return b.price - a.price;
    });
  }

  displayCrudProducts(sorted);
});

// CATEGORY FILTER

function loadCategories() {
  let categories = [...new Set(productList.map((item) => item.category))];

  filterCategory.innerHTML = `<option value="all">
            All Categories
        </option>`;

  categories.forEach((cat) => {
    filterCategory.innerHTML += `

            <option value="${cat}">
                ${cat}
            </option>

        `;
  });
}

filterCategory.addEventListener("change", () => {
  let value = filterCategory.value;

  if (value === "all") {
    displayCrudProducts(productList);

    return;
  }

  let filtered = productList.filter((item) => {
    return item.category === value;
  });

  displayCrudProducts(filtered);
});

// STATS

function updateStats() {
  document.getElementById("totalProducts").innerText = productList.length;

  let categories = new Set(productList.map((item) => item.category));

  document.getElementById("totalCategories").innerText = categories.size;

  let total = productList.reduce((sum, item) => sum + item.price, 0);

  document.getElementById("totalValue").innerText = "₹" + total;
}

// INITIAL LOAD

displayCrudProducts(productList);

loadCategories();

updateStats();
