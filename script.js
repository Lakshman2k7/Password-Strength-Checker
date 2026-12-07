"use strict";

var passwordInput = document.getElementById("password");
var toggleButton = document.getElementById("togglePassword");
var strengthLabel = document.getElementById("strengthLabel");
var progressBar = document.getElementById("progressBar");
var checklist = document.getElementById("checklist");
var suggestionMessage = document.getElementById("suggestionMessage");
var suggestionsList = document.getElementById("suggestions");

function analyzePassword(password) {
    var checks = [
        ["At least 12 characters", password.length >= 12],
        ["Uppercase letter (A-Z)", /[A-Z]/.test(password)],
        ["Lowercase letter (a-z)", /[a-z]/.test(password)],
        ["Number (0-9)", /[0-9]/.test(password)],
        ["Special character (!@#$...)", /[^A-Za-z0-9]/.test(password)]
    ];

    var score = 0;
    var i;

    for (i = 0; i < checks.length; i++) {
        if (checks[i][1]) {
            score++;
        }
    }

    var common = ["password", "123456", "qwerty", "admin", "letmein"];
    var lowerPassword = password.toLowerCase();
    var containsCommon = false;

    for (i = 0; i < common.length; i++) {
        if (lowerPassword.indexOf(common[i]) !== -1) {
            containsCommon = true;
            break;
        }
    }

    if (containsCommon) {
        score = Math.min(score, 2);
    }

    if (password.length < 8) {
        score = Math.min(score, 1);
    }

    if (password.length > 0) {
        var uniqueCharacters = {};
        for (i = 0; i < password.length; i++) {
            uniqueCharacters[password.charAt(i)] = true;
        }

        if (Object.keys(uniqueCharacters).length === 1) {
            score = 0;
        }
    }

    var strength = "WAITING";

    if (password.length > 0) {
        if (score <= 2) {
            strength = "WEAK";
        } else if (score <= 4) {
            strength = "MEDIUM";
        } else {
            strength = "STRONG";
        }
    }

    var suggestions = [];

    for (i = 0; i < checks.length; i++) {
        if (!checks[i][1]) {
            suggestions.push(checks[i][0]);
        }
    }

    if (containsCommon) {
        suggestions.push("Avoid common password patterns");
    }

    return {
        score: score,
        strength: strength,
        checks: checks,
        suggestions: suggestions
    };
}

function updateStrength() {
    var password = passwordInput.value;
    var result = analyzePassword(password);
    var k;
    var j;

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
        progressBar.style.backgroundColor = "#d65b5b";
    } else if (result.strength === "MEDIUM") {
        progressBar.style.backgroundColor = "#c18b36";
    } else {
        progressBar.style.backgroundColor = "#78a58c";
    }

    while (checklist.firstChild) {
        checklist.removeChild(checklist.firstChild);
    }

    if (password.length === 0) {
        var emptyItem = document.createElement("li");
        emptyItem.className = "pending";
        emptyItem.textContent = "Enter a password to begin.";
        checklist.appendChild(emptyItem);
    } else {
        for (k = 0; k < result.checks.length; k++) {
            var item = document.createElement("li");
            var passed = result.checks[k][1];

            item.className = passed ? "pass" : "fail";
            item.textContent =
                (passed ? "[PASS] " : "[FAIL] ") + result.checks[k][0];

            checklist.appendChild(item);
        }
    }

    while (suggestionsList.firstChild) {
        suggestionsList.removeChild(suggestionsList.firstChild);
    }

    if (password.length === 0) {
        suggestionMessage.textContent =
            "Start typing to analyse your password.";
    } else if (result.suggestions.length > 0) {
        suggestionMessage.textContent = "Improve your password by:";

        for (j = 0; j < result.suggestions.length; j++) {
            var suggestionItem = document.createElement("li");
            suggestionItem.textContent = result.suggestions[j];
            suggestionsList.appendChild(suggestionItem);
        }
    } else {
        suggestionMessage.textContent =
            "Great! All password requirements are satisfied.";
    }
}

toggleButton.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "Show";
    }
});

passwordInput.addEventListener("input", updateStrength);

updateStrength();
