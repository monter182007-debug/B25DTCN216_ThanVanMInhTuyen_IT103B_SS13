const btnElement = document.querySelector("#btn");
const inputElement = document.querySelector("#input");
const handleClick = () => {
  console.log("Clicked");
};

// Lang nghe su kien(C2)
btnElement.onclick = () => {
  console.log("Clicked");
};

// Lang nghe su kien (C3)
btnElement.addEventListener("click", (event) => {
  console.log("Clicked", event.target);
});

inputElement.addEventListener("input", (event) => {});
