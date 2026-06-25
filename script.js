const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");
const scoreText = document.getElementById("score");

const level = document.getElementById("level");
const crackTime = document.getElementById("crackTime");
const combinations = document.getElementById("combinations");

const themeToggle = document.getElementById("themeToggle");

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

function generatePassword() {

    let chars = "";

    if (uppercase.checked) chars += UPPER;
    if (lowercase.checked) chars += LOWER;
    if (numbers.checked) chars += NUMBERS;
    if (symbols.checked) chars += SYMBOLS;

    if (!chars) {
        passwordInput.value = "";
        return;
    }

    let password = "";

    for (let i = 0; i < lengthSlider.value; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordInput.value = password;

    updateStrength(chars.length);
}

function updateStrength(poolSize) {

    const length = Number(lengthSlider.value);

    const entropy = Math.log2(Math.pow(poolSize, length));

    let score = Math.min(
        100,
        Math.round((entropy / 128) * 100)
    );

    let color = "#dc2626";
    let label = "Muito Fraca";

    if(score >= 20){
        color = "#f97316";
        label = "Fraca";
    }

    if(score >= 40){
        color = "#eab308";
        label = "Média";
    }

    if(score >= 60){
        color = "#84cc16";
        label = "Forte";
    }

    if(score >= 80){
        color = "#16a34a";
        label = "Extremamente Forte";
    }

    strengthFill.style.width = score + "%";
    strengthFill.style.background = color;

    strengthText.textContent = label;
    level.textContent = label;

    scoreText.textContent = score + "/100";

    const totalCombinations = BigInt(
        Math.floor(poolSize)
    ) ** BigInt(length);

    combinations.textContent =
        totalCombinations.toString().slice(0,12) + "...";

    crackTime.textContent =
        estimateCrackTime(entropy);
}

function estimateCrackTime(entropy){

    if(entropy < 28) return "Segundos";
    if(entropy < 36) return "Minutos";
    if(entropy < 60) return "Horas";
    if(entropy < 80) return "Dias";
    if(entropy < 100) return "Anos";
    if(entropy < 128) return "Séculos";

    return "Milhões de anos";
}

lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value;
    generatePassword();
});

[
uppercase,
lowercase,
numbers,
symbols
].forEach(el=>{
    el.addEventListener("change",generatePassword);
});

generateBtn.addEventListener(
    "click",
    generatePassword
);

copyBtn.addEventListener("click", async ()=>{

    if(!passwordInput.value) return;

    await navigator.clipboard.writeText(
        passwordInput.value
    );

    copyBtn.textContent = "✅";

    setTimeout(()=>{
        copyBtn.textContent = "📋";
    },1500);

});

themeToggle.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
});

generatePassword();