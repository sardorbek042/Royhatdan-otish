const data = JSON.parse(localStorage.getItem("userData"));

if (data) {
  document.getElementById("name").textContent =
    data.firstName + " " + data.lastName;

  document.getElementById("email").textContent = data.email;
  document.getElementById("birth").textContent = data.birthDate;
  document.getElementById("gender").textContent = data.gender;
  document.getElementById("height").textContent = data.height;
  document.getElementById("weight").textContent = data.weight;

  if (data.image) {
    document.getElementById("userImage").src = data.image;
  }
}
