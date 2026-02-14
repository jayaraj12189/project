// Typing Effect
const text = ["JayMart 🔥", "Best Deals 💎", "Shop Now 🛒"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){
    if(count === text.length){
        count = 0;
    }
    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".typing").textContent = letter;
    if(letter.length === currentText.length){
        count++;
        index = 0;
    }
    setTimeout(type, 150);
})();

// Add to Cart Popup
const buttons = document.querySelectorAll(".add-cart");
const popup = document.getElementById("popup");

buttons.forEach(button=>{
    button.addEventListener("click",()=>{
        popup.style.opacity="1";
        setTimeout(()=>popup.style.opacity="0",2000);
    });
});

// Dark Mode
const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
});
