```javascript
const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("togglePassword");
const strengthLabel = document.getElementById("strengthLabel");
const progressBar = document.getElementById("progressBar");
const checklist = document.getElementById("checklist");
const suggestionMessage = document.getElementById("suggestionMessage");
const suggestionsList = document.getElementById("suggestions");

function analyzePassword(password) {
    const checks = [
        ["At least 12 characters", password.length >= 12],
        ["Uppercase letter (A-Z)", /[A-Z]/.test(password)],
        ["Lowercase letter (a-z)", /[a-z]/.test(password)],
        ["Number (0-9)", /[0-9]/.test(password)],
        ["Special character (!@#$...)", /[^A-Za-z0-9]/.test(password)]
    ];

    let score = checks.filter(([, passed]) => passed).length;

    const common = ["password", "123456", "qwerty", "admin", "letmein"];

    const containsCommon = common.some(word =>
        password.toLowerCase().includes(word)
    );

    if (containsCommon) {
        score = Math.min(score, 2);
    }

    if (password.length < 8) {
        score = Math.min(score, 1);
    }

    if (password && new Set(password).size === 1) {
        score = 0;
    }

    if (!password) {
        return {
            score: 0,
            strength: "WAITING",
            checks,
            suggestions: []
        };
    }

    let strength;

    if (score <= 2) {
        strength = "WEAK";
    } else if (score <= 4) {
        strength = "MEDIUM";
    } else {
        strength = "STRONG";
    }

    const suggestions = checks
        .filter(([, passed]) => !passed)
        .map(([name]) => name);

    if (containsCommon) {
        suggestions.push("Avoid common password patterns");
    }

    return { score, strength, checks, suggestions };
}

function updateStrength() {
    const password = passwordInput.value;
    const result = analyzePassword(password);

    strengthLabel.textContent = result.strength;
    strengthLabel.className = "strength-label";

    if (result.strength === "WEAK") {
        strengthLabel.classList.add("weak");
    } else if (result.strength === "MEDIUM") {
        strengthLabel.classList.add("medium");
    } else if (result.strength === "STRONG") {
        strengthLabel.classList.add("strong");
    } else {
        strengthLabel.classList.add("waiting");
    }

    progressBar.style.width = (result.score * 20) + "%";

    if (result.strength === "WEAK") {
        progressBar.style.background = "#d65b5b";
    } else if (result.strength === "MEDIUM") {
        progressBar.style.background = "#c18b36";
    } else {
        progressBar.style.background = "#78a58c";
    }

    checklist.innerHTML = "";

    if (!password) {
        checklist.innerHTML =
            '<li class="pending">Enter a password to begin.</li>';
    } else {
        result.checks.forEach(([name, passed]) => {
            const item = document.createElement("li");
            item.className = passed ? "pass" : "fail";
            item.textContent = (passed ? "✓" : "✗") + "  " + name;
            checklist.appendChild(item);
        });
    }

    suggestionsList.innerHTML = "";

    if (!password) {
        suggestionMessage.textContent =
            "Start typing to analyse your password.";
    } else if (result.suggestions.length > 0) {
        suggestionMessage.textContent = "Improve your password by:";

        result.suggestions.forEach(suggestion => {
            const item = document.createElement("li");
            item.textContent = `• ${suggestion}`;
            suggestionsList.appendChild(item);
        });
    } else {
        suggestionMessage.textContent =
            "Great! All password requirements are satisfied.";
    }
}

toggleButton.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";
    toggleButton.textContent = isHidden ? "Hide" : "Show";
});

passwordInput.addEventListener("input", updateStrength);

updateStrength();
```
