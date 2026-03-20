const checkbox = document.getElementById("theme-switch");
const trangThaiDaLuu = localStorage.getItem("theme");

if (trangThaiDaLuu !== "dark") {
  document.body.classList.remove("dark");
  checkbox.checked = false;
} else {
  checkbox.checked = true;
}

checkbox.onchange = function () {
  if (checkbox.checked) {
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
    checkbox.checked = localStorage.setItem("check");
  } else {
    document.body.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
};
