const textInput = document.getElementById("textInput");
const letterCount = document.getElementById("letterCount");

textInput.addEventListener("input", function () {
  const text = textInput.value;

  letterCount.textContent = text.length;
});
