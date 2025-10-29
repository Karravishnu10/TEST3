// ------------------------------
// Service URLs
// ------------------------------
const SERVICE_URLS = {
  PRODUCTS: "/sap/odata/terminal/Products",
  CUSTOMERS: "/sap/odata/terminal/Customers",
  ORDERS: "/sap/odata/terminal/Orders",
  ORDERITEMS: "/sap/odata/terminal/OrderItems",
  ORDERSUMMARY: "/sap/odata/terminal/OrderSummary"
};

// ------------------------------
// Generic fetch function
// ------------------------------
async function fetchData(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.statusText}`);
  return res.json();
}

// ------------------------------
// Build OData query string for filters/sorting
// ------------------------------
function buildQuery(params) {
  let filters = [];
  if (params.priceMin) filters.push(`price ge ${params.priceMin}`);
  if (params.priceMax) filters.push(`price le ${params.priceMax}`);
  if (params.stockMin) filters.push(`stock ge ${params.stockMin}`);
  if (params.stockMax) filters.push(`stock le ${params.stockMax}`);
  if (params.category) filters.push(`contains(category,'${params.category}')`);

  const filterQuery = filters.length ? `$filter=${filters.join(" and ")}` : "";
  const sortQuery = params.sortBy
    ? `$orderby=${params.sortBy} ${params.sortOrder || "asc"}`
    : "";

  return [filterQuery, sortQuery].filter(Boolean).join("&");
}

// ------------------------------
/// ------------------------------
// Load Products with Edit/Save (Integer ID version)
// ------------------------------
async function loadProducts(params = {}) {
  try {
    const query = buildQuery(params);
    const url = query ? `${SERVICE_URLS.PRODUCTS}?${query}` : SERVICE_URLS.PRODUCTS;
    const data = await fetchData(url);

    const container = document.getElementById("products-container");
    container.innerHTML = "";

    data.value.forEach((p) => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${p.imageURL || "https://via.placeholder.com/200"}" alt="${p.name}">
        
        <div class="display-view">
          <h3>${p.name}</h3>
          <p><b>ID:</b> ${p.ID}</p>
          <p>Description: ${p.description}</p>
          <p>Category: ${p.category || "N/A"}</p>
          <p>Price: $${p.price}</p>
          <p>Stock: ${p.stock}</p>
          <p>Rating: ${p.rating || "-"}</p>
          <button class="edit-btn">Edit</button>
        </div>

        <div class="edit-view" style="display:none;">
          <label>ID: <input type="text" class="edit-id" value="${p.ID}" readonly></label>
          <label>Name: <input type="text" class="edit-name" value="${p.name}"></label>
          <label>Description: <input type="text" class="edit-description" value="${p.description}"></label>
          <label>Category: <input type="text" class="edit-category" value="${p.category || ""}"></label>
          <label>Price: <input type="number" class="edit-price" value="${p.price}" step="0.01"></label>
          <label>Stock: <input type="number" class="edit-stock" value="${p.stock}"></label>
          <label>Image URL: <input type="text" class="edit-imageURL" value="${p.imageURL || ""}"></label>
          <button class="save-btn">Save</button>
          <button class="cancel-btn">Cancel</button>
        </div>
      `;

      container.appendChild(card);

      const displayView = card.querySelector(".display-view");
      const editView = card.querySelector(".edit-view");
      const editBtn = card.querySelector(".edit-btn");
      const cancelBtn = card.querySelector(".cancel-btn");
      const saveBtn = card.querySelector(".save-btn");

      // Switch to edit mode
      editBtn.addEventListener("click", () => {
        displayView.style.display = "none";
        editView.style.display = "block";
      });

      // Cancel edit
      cancelBtn.addEventListener("click", () => {
        editView.style.display = "none";
        displayView.style.display = "block";
      });

      // Save changes
      saveBtn.addEventListener("click", async () => {
        const updatedProduct = {
          name: card.querySelector(".edit-name").value.trim(),
          description: card.querySelector(".edit-description").value.trim(),
          category: card.querySelector(".edit-category").value.trim(),
          price: parseFloat(card.querySelector(".edit-price").value),
          stock: parseInt(card.querySelector(".edit-stock").value),
          imageURL: card.querySelector(".edit-imageURL").value.trim()
        };

        // Skip invalid numeric values
        if (isNaN(updatedProduct.price) || isNaN(updatedProduct.stock)) {
          alert("⚠️ Please enter valid numeric values for price and stock.");
          return;
        }

        try {
          // Use integer key directly in PATCH URL
          const patchURL = `${SERVICE_URLS.PRODUCTS}(${parseInt(p.ID)})`;

          const res = await fetch(patchURL, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              "If-Match": "*"
            },
            body: JSON.stringify(updatedProduct)
          });

          if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.error?.message || "Failed to update product");
          }

          alert("✅ Product updated successfully!");
          await loadProducts(params); // reload list
        } catch (err) {
          console.error("Error updating product:", err);
          alert("❌ Error updating product: " + err.message);
        }
      });
    });
  } catch (err) {
    console.error("Error loading products:", err);
  }
}


// ------------------------------
// Load Orders
// ------------------------------
async function loadOrders() {
  try {
    const data = await fetchData(SERVICE_URLS.ORDERSUMMARY);
    const container = document.getElementById("orders-container");
    container.innerHTML = "";

    data.value.forEach((o) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>Order Item ID: ${o.OrderItemID}</h3>
        <p>Customer: ${o.CustomerName}</p>
        <p>Product: ${o.ProductName}</p>
        <p>Quantity: ${o.Quantity}</p>
        <p>Unit Price: $${o.UnitPrice}</p>
        <p>Total Amount: $${o.TotalPrice}</p>
        <p>Order Date: ${o.OrderDate}</p>
        <p>Status: ${o.Status}</p>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    console.error("Error loading orders:", err);
  }
}

// ------------------------------
// Add a New Product
// ------------------------------
async function addProduct(event) {
  event.preventDefault();

  const form = event.target;
  const newProduct = {
    name: form.name.value,
    description: form.description.value,
    price: parseFloat(form.price.value),
    stock: parseInt(form.stock.value),
    category: form.category.value || "",
    imageURL: form.imageURL.value || ""
  };

  try {
    const res = await fetch(SERVICE_URLS.PRODUCTS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct)
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error?.message || "Failed to add product");
    }

    form.reset();
    alert("✅ Product added successfully!");
    loadProducts();
  } catch (err) {
    console.error("Error adding product:", err);
    alert("❌ Error adding product: " + err.message);
  }
}

// ------------------------------
// Initialize
// ------------------------------
window.onload = () => {
  loadProducts();
  loadOrders();

  const productForm = document.getElementById("product-form");
  productForm.addEventListener("submit", addProduct);

  document.getElementById("apply-filters").addEventListener("click", () => {
    const params = {
      priceMin: document.getElementById("price-min").value,
      priceMax: document.getElementById("price-max").value,
      stockMin: document.getElementById("stock-min").value,
      stockMax: document.getElementById("stock-max").value,
      category: document.getElementById("category-filter")?.value || "",
      sortBy: document.getElementById("sort-by").value,
      sortOrder: document.getElementById("sort-order").value
    };
    loadProducts(params);
  });
};
