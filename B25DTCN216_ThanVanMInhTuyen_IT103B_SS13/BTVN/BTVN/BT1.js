// 1. Dữ liệu gốc (Đã thêm thuộc tính img để không bị lỗi)
const products = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành Đào", price: 500000 },
];

const productListElement = document.querySelector("#product-list");

// 2. Hàm định dạng tiền tệ)
const formatCurrency = (price) => {
  return price.toLocaleString("it-IT", { style: "currency", currency: "VND" });
};

// 3. Hàm render (Dùng Arrow Function và map)
const renderProducts = (data) => {
  if (!Array.isArray(data)) return;

  const productMaps = data.map((product) => {
    return `
      <li class="product-card">
          <h3>${product.name}</h3>
          <p class="price">${formatCurrency(product.price)}</p
      </li>
    `;
  });

  productListElement.innerHTML = productMaps.join("");
};

renderProducts(products);
