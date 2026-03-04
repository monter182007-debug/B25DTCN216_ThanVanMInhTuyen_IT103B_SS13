// 1. Dữ liệu và các phần tử DOM
const products = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành Đào", price: 500000 },
];

const productListElement = document.querySelector("#product-list");
const productForm = document.querySelector("#product-form");
const nameInput = document.querySelector("#product-name");
const priceInput = document.querySelector("#product-price");

// 2. Các hàm bổ trợ
const formatCurrency = (price) => {
  return price.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
};

const handleDelete = (button) => {
  if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
    button.parentElement.remove();
  }
};

// 3. Hàm hiển thị danh sách ban đầu
const renderProducts = (data) => {
  if (!Array.isArray(data)) return;

  const htmlContent = data
    .map(
      (product) => `
      <li class="product-item">
          <strong>${product.name}</strong> - ${formatCurrency(product.price)}
          <button class="delete-btn">Xóa</button>
      </li>
    `,
    )
    .join("");

  productListElement.innerHTML = htmlContent;

  // Gắn sự kiện xóa cho các nút vừa render
  const deleteButtons = productListElement.querySelectorAll(".delete-btn");
  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", () => handleDelete(btn));
  });
};

// 4. Lắng nghe sự kiện thêm sản phẩm
productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value;
  const price = priceInput.value;

  // Tạo thẻ mới bằng createElement
  const newLi = document.createElement("li");
  newLi.classList.add("product-item");
  newLi.innerHTML = `
    <strong>${name}</strong> - ${formatCurrency(Number(price))}
    <button class="delete-btn">Xóa</button>
  `;

  // Gắn sự kiện xóa ngay cho nút mới tạo
  const delBtn = newLi.querySelector(".delete-btn");
  delBtn.addEventListener("click", () => handleDelete(delBtn));

  productListElement.appendChild(newLi);
  productForm.reset();
});

// Chạy khởi tạo
renderProducts(products);
