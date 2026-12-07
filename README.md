Password Strength Checker

A beginner-level cybersecurity project that evaluates password strength against a set of basic security requirements and gives suggestions to improve it.

Live website: (https://password-strength-checker-8kocmzd3j-lux-dev1.vercel.app/)

The project has two versions: the original Python desktop application (Tkinter) and a browser-based website (HTML, CSS, JavaScript) that gives live feedback as you type.

Features
Live strength rating: WEAK, MEDIUM or STRONG
Progress bar that updates as you type
Checklist of the five security requirements
Personalised recommendations for improving the password
Show / Hide password button
Responsive layout for desktop and mobile
All analysis happens locally in the browser. No password is stored or sent anywhere.
How it works

Five requirements are checked, and each one met adds one point.

Requirement	Description
Length	At least 12 characters
Uppercase	Contains A-Z
Lowercase	Contains a-z
Number	Contains 0-9
Special character	Contains a special character
Score	Strength
0-2	WEAK
3-4	MEDIUM
5	STRONG

Additional rules:

Common patterns such as password, 123456, qwerty, admin and letmein cap the score at 2.
Passwords shorter than 8 characters are capped at 1.
A password made of a single repeated character scores 0.
Technologies used
Python and Tkinter (original desktop app)
HTML, CSS and JavaScript (website)
GitHub (version control)
Vercel (deployment)
Project structure
Password-Strength-Checker/
  app.py        Original Python desktop application
  index.html    Website structure
  style.css     Website styling
  script.js     Password analysis and interaction
  README.md     Project documentation
Running locally

Website: download the repository and open index.html in any browser. No build step or server is needed.

Desktop app:

python app.py
Deployment

The website is a static site hosted on Vercel and connected to the main branch of this repository. Every commit to main triggers an automatic redeployment.

Framework preset: Other
Build, output and install commands: none
Limitations

This is a learning project based on simple rule checks. It does not use breach databases, entropy analysis or cryptographic auditing, so it should not be treated as a complete measure of real-world password security.

Author

Lakshman N S
