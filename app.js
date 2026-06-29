let ageBtn = document.getElementById("checkAgeBtn");

ageBtn.addEventListener("click", () => {

  let dob = document.getElementById("dob").value;
  let showingAge = document.getElementById("showingAge");

  let today = new Date().getFullYear()
  let birthDate = new Date(dob).getFullYear()

  let age = today - birthDate

  showingAge.textContent = "Age :" + age

  document.getElementById("dob").value =""
});
