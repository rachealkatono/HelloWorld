// Simple Hello World script
function sayHello() {
  const greeting = document.getElementById("greeting");
  greeting.textContent = "Hello World 🌍!";
  console.log("Hello World printed successfully!");
}

// Display initial message on load
window.onload = () => {
  document.getElementById("greeting").textContent = "Hello World ";
};
