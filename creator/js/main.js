const menuBtn = document.getElementById("menuBtn");
const closeSidebar = document.getElementById("closeSidebar");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

function openSidebar() {
  sidebar.classList.remove("-translate-y-full");
  overlay.classList.remove("hidden");
}

function closeSidebarMenu() {
  sidebar.classList.add("-translate-y-full");
  overlay.classList.add("hidden");
}

menuBtn.addEventListener("click", openSidebar);
closeSidebar.addEventListener("click", closeSidebarMenu);
overlay.addEventListener("click", closeSidebarMenu);
