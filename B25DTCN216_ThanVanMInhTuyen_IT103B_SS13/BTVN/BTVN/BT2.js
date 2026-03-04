// --- PHẦN 1: HIỂN THỊ DANH SÁCH CÓ SẴN ---
const products = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành Đào", price: 500000 },
];

const productListElement = document.querySelector("#product-list");

const formatCurrency = (price) => {
  return price.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
};

const renderProducts = (data) => {
  if (!Array.isArray(data)) return;
  // Lưu ý: Tôi sửa class thành "product-item" cho giống phần thêm mới
  const productMaps = data.map((product) => {
    return `
      <li class="product-item">
          <strong>${product.name}</strong> - <span class="price">${formatCurrency(product.price)}</span>
      </li>
    `;
  });
  productListElement.innerHTML = productMaps.join("");
};

renderProducts(products);

// --- PHẦN 2: XỬ LÝ THÊM SẢN PHẨM MỚI ---
const productForm = document.querySelector("#product-form");
const nameInput = document.querySelector("#product-name");
const priceInput = document.querySelector("#product-price");

productForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Ngăn load lại trang

  const name = nameInput.value;
  const price = priceInput.value;

  // 1. Tạo thẻ <li> mới
  const newLi = document.createElement("li");
  newLi.classList.add("product-item");

  // 2. Định dạng lại giá người dùng vừa nhập để hiện cho đẹp
  const formattedPrice = formatCurrency(Number(price));

  // 3. Gán nội dung (Giống hệt cấu trúc trong hàm render ở trên)
  newLi.innerHTML = `<strong>${name}</strong> - <span class="price">${formattedPrice}</span>`;

  // 4. Thêm vào productListElement (Đã sửa đúng tên biến)
  productListElement.appendChild(newLi);

  // 5. Xóa sạch ô nhập
  nameInput.value = "";
  priceInput.value = "";
});
