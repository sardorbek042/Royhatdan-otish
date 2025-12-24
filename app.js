document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const gender = document.querySelector('input[name="gender"]:checked').value;

  const userData = {
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    password: password.value,
    birthDate: birthDate.value,
    gender: gender,
    height: height.value,
    weight: weight.value,
    image: ""
  };

  const file = profilePic.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function () {
      userData.image = reader.result;
      localStorage.setItem("userData", JSON.stringify(userData));
      window.location.href = "profile.html";
    };
    reader.readAsDataURL(file);
  } else {
    localStorage.setItem("userData", JSON.stringify(userData));
    window.location.href = "profile.html";
  }
});
