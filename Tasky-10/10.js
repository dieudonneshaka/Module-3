document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = document.querySelector('input[name="firstname"]').value;
  const lastName = document.querySelector('input[name="lastname"]').value;

  document.getElementById("target").textContent =
    "Your name is " + firstName + " " + lastName;
});