const params = new URLSearchParams(window.location.search);
fetch("https://script.google.com/macros/s/AKfycbzRV-A2t-2g9NlMgF8KfXAuLAZ-_KgNg7LKUHt4Ii2pp-GvgsWHgd-ElPKACYKRROLZaA/exec")
const code = params.get("code") || "INVALID";
const creatorName = params.get("name") || "CREATOR";
const skin = params.get("skin") || "Exclusive Reward";

const welcomeTitle = document.getElementById("welcomeTitle");
const rewardSkin = document.getElementById("rewardSkin");
const unlockBox = document.getElementById("unlockBox");
const overlay = document.getElementById("overlay");
const codeBox = document.getElementById("codeBox");
const copyBtn = document.getElementById("copyBtn");
const copiedText = document.getElementById("copiedText");

let revealed = false;

welcomeTitle.innerText = `WELCOME ${creatorName.toUpperCase()}`;
rewardSkin.innerText = `Reward: ${skin}`;

codeBox.innerText = code;

unlockBox.addEventListener("click", () => {
  if (!revealed) {
    revealed = true;

    overlay.classList.add("hide");
    codeBox.classList.add("show");
    copyBtn.style.display = "inline-block";

    setTimeout(() => {
      welcomeTitle.innerText = "ACCESS GRANTED";
    }, 400);
  }
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(code);

  copiedText.classList.add("show");

  setTimeout(() => {
    copiedText.classList.remove("show");
  }, 2000);
});
