let products = [
  { product_id: 1, product_name: "Roti Coklat", category_name: "Makanan", price: 5000, stock: 50 },
  { product_id: 2, product_name: "Kopi Susu", category_name: "Minuman", price: 15000, stock: 30 },
  { product_id: 3, product_name: "Matcha Latte", category_name: "Minuman", price: 18000, stock: 8 }
];

let totalCategories = 2;
let totalTransactions = 1;

function renderUI() {
  document.getElementById("total-prod").innerText = products.length;
  document.getElementById("total-cat").innerText = totalCategories;
  document.getElementById("total-trx").innerText = totalTransactions;

  const tbody = document.getElementById("product-table");
  const select = document.getElementById("trx-product");
  tbody.innerHTML = "";
  select.innerHTML = "";

  products.forEach(p => {
    const statusBadge = p.stock > 10
      ? `<span class="badge bg-success-subtle text-success">Tersedia</span>`
      : p.stock > 0
        ? `<span class="badge bg-warning-subtle text-warning-emphasis">Menipis</span>`
        : `<span class="badge bg-danger-subtle text-danger">Habis</span>`;

    tbody.innerHTML += `
      <tr>
        <td class="fw-semibold">#${p.product_id}</td>
        <td class="fw-semibold">${p.product_name}</td>
        <td>${p.category_name}</td>
        <td>Rp ${p.price.toLocaleString("id-ID")}</td>
        <td class="fw-bold">${p.stock}</td>
        <td>${statusBadge}</td>
      </tr>`;

    if (p.stock > 0) {
      select.innerHTML += `<option value="${p.product_id}">${p.product_name} — Rp ${p.price.toLocaleString("id-ID")} (Stok: ${p.stock})</option>`;
    }
  });
}

document.getElementById("trx-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const prodId = parseInt(document.getElementById("trx-product").value);
  const qty = parseInt(document.getElementById("trx-qty").value);
  const prod = products.find(p => p.product_id === prodId);

  if (!prod || prod.stock < qty) {
    alert("Stok produk tidak mencukupi!");
    return;
  }

  prod.stock -= qty;
  totalTransactions += 1;
  document.getElementById("trx-qty").value = "";
  renderUI();
  alert(`Transaksi berhasil! Stok ${prod.product_name} berkurang menjadi ${prod.stock}.`);
});

document.getElementById("prod-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("prod-name").value.trim();
  const category = document.getElementById("prod-cat").value;
  const price = parseInt(document.getElementById("prod-price").value);
  const stock = parseInt(document.getElementById("prod-stock").value);

  const newId = products.length ? Math.max(...products.map(p => p.product_id)) + 1 : 1;
  products.push({ product_id: newId, product_name: name, category_name: category, price, stock });

  e.target.reset();
  renderUI();
});

renderUI();