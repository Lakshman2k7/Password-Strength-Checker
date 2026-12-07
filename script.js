var COMMON = ["password", "123456", "qwerty", "admin", "letmein"];
 
var input = document.getElementById("password");
var toggle = document.getElementById("toggle");
var strengthText = document.getElementById("strength-text");
var barFill = document.getElementById("bar-fill");
var recList = document.getElementById("recommendations");
 
var reqEls = {
  length: document.getElementById("req-length"),
  upper: document.getElementById("req-upper"),
  lower: document.getElementById("req-lower"),
  number: document.getElementById("req-number"),
  special: document.getElementById("req-special")
};
 
function analyse(pw) {
  var checks = {
    length: pw.length >= 12,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    number: /[0-9]/.test(pw),
    special: /[^A-Za-z0-9]/.test(pw)
  };
 
  var score = 0;
  for (var key in checks) {
    if (checks[key]) { score += 1; }
  }
 
  var lower = pw.toLowerCase();
  var isCommon = false;
  for (var i = 0; i < COMMON.length; i++) {
    if (lower.indexOf(COMMON[i]) !== -1) { isCommon = true; }
  }
 
  var allSame = pw.length > 0 && pw.split("").every(function (c) { return c === pw[0]; });
 
  if (isCommon) { score = Math.min(score, 2); }
  if (pw.length < 8) { score = Math.min(score, 1); }
  if (allSame) { score = 0; }
 
  return { checks: checks, score: score, isCommon: isCommon, allSame: allSame };
}
 
function render() {
  var pw = input.value;
 
  if (pw.length === 0) {
    strengthText.textContent = "WAITING";
    strengthText.className = "waiting";
    barFill.style.width = "0%";
    for (var k in reqEls) { reqEls[k].classList.remove("met"); }
    recList.innerHTML = "<li>Start typing to see recommendations.</li>";
    return;
  }
 
  var r = analyse(pw);
  var label = "WEAK";
  var cls = "weak";
  var color = "#c0392b";
  if (r.score >= 5) { label = "STRONG"; cls = "strong"; color = "#2e8b57"; }
  else if (r.score >= 3) { label = "MEDIUM"; cls = "medium"; color = "#d68910"; }
 
  strengthText.textContent = label;
  strengthText.className = cls;
  barFill.style.width = (r.score / 5 * 100) + "%";
  barFill.style.background = color;
 
  for (var name in reqEls) {
    if (r.checks[name]) { reqEls[name].classList.add("met"); }
    else { reqEls[name].classList.remove("met"); }
  }
 
  var tips = [];
  if (!r.checks.length) { tips.push("Use at least 12 characters."); }
  if (!r.checks.upper) { tips.push("Add an uppercase letter."); }
  if (!r.checks.lower) { tips.push("Add a lowercase letter."); }
  if (!r.checks.number) { tips.push("Add a number."); }
  if (!r.checks.special) { tips.push("Add a special character such as ! @ # $."); }
  if (r.isCommon) { tips.push("Avoid common words and patterns like 'password' or '123456'."); }
  if (r.allSame) { tips.push("Do not repeat a single character."); }
  if (tips.length === 0) { tips.push("Great job. This password meets all requirements."); }
 
  recList.innerHTML = "";
  tips.forEach(function (t) {
    var li = document.createElement("li");
    li.textContent = t;
    recList.appendChild(li);
  });
}
 
input.addEventListener("input", render);
 
toggle.addEventListener("click", function () {
  if (input.type === "password") {
    input.type = "text";
    toggle.textContent = "Hide";
  } else {
    input.type = "password";
    toggle.textContent = "Show";
  }
});
 
render();
 
