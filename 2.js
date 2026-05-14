function showResult() {
  document.getElementById("rLast").textContent  = document.getElementById("lastName").value;
  document.getElementById("rFirst").textContent = document.getElementById("firstName").value;
  document.getElementById("rEmail").textContent = document.getElementById("email").value;
  document.getElementById("rPhone").textContent = document.getElementById("phone").value;
  document.getElementById("result").style.display = "block";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}
