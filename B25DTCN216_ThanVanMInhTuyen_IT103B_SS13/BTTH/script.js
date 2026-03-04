// Dữ liệu sản phẩm có sẵn
const products = [
  { id: 1, name: "Bánh Chưng", price: 150000, img: "../img/banhchung.webp" },
  { id: 2, name: "Giò Lụa", price: 180000, img: "../img/giolua.jpg" },
  { id: 3, name: "Cành Đào", price: 500000, img: "../img/canhdao.webp" },
  { id: 4, name: "Mứt Tết", price: 120000, img: "../img/muttet.webp" },
  { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "../img/lixi.webp" },
  { id: 6, name: "Dưa Hấu", price: 60000, img: "../img/duahau.jpg" },
];

const productListElement = document.querySelector("#product-list");
const cartListElement = document.querySelector("#cart-list");
const totalPriceElement = document.querySelector("#total-price");

let total = 0; // Biến tích lũy tổng tiền cho Chức năng 3

// Hàm định dạng tiền tệ
const formatCurrency = (price) => {
  return price.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
};

// Chức năng 1: Hiển thị sản phẩm
const renderProducts = (products) => {
  if (Array.isArray(products)) {
    const productMaps = products.map((product) => {
      // Dùng onclick trực tiếp và truyền ID sản phẩm vào hàm xử lý
      return `
        <div class="product-card">
          <img src="${product.img}" alt="Hinh anh ${product.name}" />
          <h3>${product.name}</h3>
          <p class="price">${formatCurrency(product.price)}</p>
          <button class="btn-add" onclick="handleAddToCart(${product.id})">
            Thêm vào giỏ
          </button>
        </div>
      `;
    });
    productListElement.innerHTML = productMaps.join("");
  }
};

// Chức năng 2 & 3: Xử lý thêm vào giỏ và Tính tổng tiền
window.handleAddToCart = (productId) => {
  // 1. Tìm thông tin sản phẩm dựa trên ID
  const product = products.find((item) => item.id === productId);

  if (product) {
    // 2. Xóa dòng "Giỏ hàng đang trống" nếu có
    const emptyMsg = document.querySelector(".empty-msg");
    if (emptyMsg) {
      emptyMsg.remove();
    }

    // 3. Tạo thẻ <li> mới chứa tên và giá tiền
    const cartItem = document.createElement("li");
    cartItem.innerHTML = `
      <span class="cart-item-name">${product.name}</span>
      <span class="cart-item-price">${formatCurrency(product.price)}</span>
    `;

    // 4. Thêm thẻ <li> đó vào trong #cart-list
    cartListElement.appendChild(cartItem);

    // 5. Cập nhật tổng tiền (Chức năng 3)
    total += product.price;
    totalPriceElement.innerText = formatCurrency(total);
  }
};

// Khởi tạo hiển thị ban đầu
renderProducts(products);
