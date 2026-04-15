const trigger = document.getElementById("trigger");
const image = document.getElementById("target");

trigger.addEventListener("mouseover", function () {
  image.src = "picB.jpg";
});

trigger.addEventListener("mouseout", function () {
  image.src = "picA.jpg";
});