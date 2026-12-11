// Toggle the small chat popup when the chat button is clicked
const chatBtn = document.getElementById("chat-btn");
const chatBox = document.getElementById("chat-box");

chatBtn.addEventListener("click", function () {
  chatBox.classList.toggle("hidden");
});

// Close the popup when the Escape key is pressed
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    chatBox.classList.add("hidden");
  }
});
