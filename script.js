let money = 0;
let autoPrinting = false;
let printerInterval;

const balanceDisplay = document.getElementById("balance");
const moneyBtn = document.getElementById("moneyBtn");
const autoBtn = document.getElementById("autoBtn");

function checkLimit() {
    if (money >= 1000000) {
        money = 1000000;
        balanceDisplay.textContent = money.toLocaleString();
        
        clearInterval(printerInterval);
        moneyBtn.disabled = true;
        autoBtn.disabled = true;
        autoBtn.textContent = "Limit Reached";
        
        alert("Get a job!");
    }
}

moneyBtn.addEventListener("click", function() {
    money += 1000;
    balanceDisplay.textContent = money.toLocaleString();
    checkLimit();
});

autoBtn.addEventListener("click", function() {
    if (!autoPrinting) {
        autoPrinting = true;
        autoBtn.textContent = "Printing Forever...";
        
        printerInterval = setInterval(function() {
            money += 5000;
            balanceDisplay.textContent = money.toLocaleString();
            checkLimit();
        }, 50);
    }
});
