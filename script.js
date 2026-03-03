const smile = document.getElementById('smile');
const messageBtn = document.getElementById('message-button')
const words = ["visualize", "build", "create", "connect"];
const wordEl = document.getElementById("word");

messageBtn.addEventListener("mouseenter", () => {
    smile.style.display = "block";
})

messageBtn.addEventListener("mouseleave", () => {
    smile.style.display = "none";
})



  let index = 0;

  setInterval(() => {
    wordEl.style.opacity = 0;

    setTimeout(() => {
      index = (index + 1) % words.length;
      wordEl.textContent = words[index];
      wordEl.style.opacity = 1;
    }, 400);
  }, 2000);