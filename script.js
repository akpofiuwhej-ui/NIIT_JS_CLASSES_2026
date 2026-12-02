const title = document.querySelector("#title");
title.textContent = "Welcome!";
title.style.color = "purple";
title.style.backgroundColor = "White";
title.classList.add("big");
title.classList.remove("big");
title.classList.toggle("hidden");
title.innerHTML = "<b>Bold</b> welcome";

const note = document.querySelector(".note");
const notes = document.querySelectorAll(".note");
const btn = document.querySelector("#btn");
btn.style.backgroundColor = "lightgray";
btn.style.color = "black";
btn.style.borderRadius = "10px";
btn.style.width = "170px";
btn.style.height = "70px";
btn.style.fontSize = "18px"


btn.addEventListener("click", function () {
  alert("You clicked me");
});

const note1 = document.querySelector(".note1");
note1.style.color = "blue";
note1.style.backgroundColor = "pink";

const note2 = document.querySelector(".note2");
note2.style.color = "blue";
note2.style.backgroundColor = "pink";

const input = document.querySelector("#nameInput");
const output = document.querySelector("#output");
document.querySelector("#hiBtn").addEventListener("click",() => {
  output.textContent = `Hello, ${input.value}!`;
});