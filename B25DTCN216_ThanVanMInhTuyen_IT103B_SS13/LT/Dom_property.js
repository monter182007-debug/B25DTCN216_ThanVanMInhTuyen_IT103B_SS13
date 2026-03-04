// Lay ra noi dung cua 1 the
// Bc Lay ra phan tu do
const headingElement = document.querySelector("#heading-1");
const heading2Element = document.querySelector("#heading-2");
const listElement = document.querySelector("#list");
const contentElement = document.querySelector("#content");
const bodyElement = document.body;
// Bc 2: Thong qua phan tu do truy cap vao noio dung
console.log("textContent:", headingElement.textContent);

console.log("innerHTML:", headingElement.innerHTML);

console.log("innerText:", headingElement.innerText);
// Hay so sanh 3 cau truc cua 3 thang tren

// Thay doi noi dung cua the
headingElement.textContent = "Nội dung đã được thay đổi"; // THay doi noi dung truc tiep cua the
heading2Element.innerText = "Noi dung 2 bi thay doi";

listElement.innerHTML = "<li>Noi dung 1</li>"; // Chen truc tiep 1 the

// Thay doi style cua 1 phan tu bang html bang js
// contentElement.style.color = "red";
// contentElement.style.fontWeight = "700";
// Them class
contentElement.classList.add("content");

// Xoa class
contentElement.classList.remove("text");

bodyElement.classList.add("dark");

// Tao 1 the HTML bang js
const divElemetn = document.createElement("div");
divElemetn.textContent = "Noi dung div";
divElemetn.setAttribute("class", "content");
// Gan the vua tao vao 1 vi tri cu the
bodyElement.append(divElemetn);
