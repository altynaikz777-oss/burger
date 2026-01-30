const burger = document.querySelector(".burger");
const meow = document.querySelector(".meow");
const container = document.querySelector(".container");
const remove = document.querySelector(".close");

burger.addEventListener("click", function () {
  meow.classList.toggle("open");
});

remove.addEventListener("click", function () {
  meow.classList.toggle("open");
});
