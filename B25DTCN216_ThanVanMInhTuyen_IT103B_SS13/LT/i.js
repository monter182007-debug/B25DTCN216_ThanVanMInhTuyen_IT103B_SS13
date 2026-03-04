// Lay ra phan tu co id la heading-1
// getElementById(): Hay su dung khi lay ra 1 phan tu id duy nhat
console.log(document.getElementById("heading-1"));

// Lay ra tat ca cac the h1
// getElement
console.log(document.getElementsByTagName("h1"));

// Lay ra phan tu co id la heading-2
console.log(document.querySelector("#heading-2"));

// Lay ra danh sach tat ca cac the p
console.log(document.querySelectorAll(".paragraph"));
// Sự khác nhau giữa NodeList và Array
// NodeList cũng là 1 mảng nx mà nó chỉ có thể chi cập phần tử và chí có thể sử dụng forEach , value,key,length
