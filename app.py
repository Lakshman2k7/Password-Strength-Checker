
import tkinter as tk
from tkinter import ttk
import re

# ---------- COLORS ----------
BG = "#101820"
PANEL = "#1b2836"
ACCENT = "#00d4a6"
WHITE = "#f1f5f9"
MUTED = "#9ca3af"
RED = "#ff5c70"
YELLOW = "#ffc857"
GREEN = "#00d4a6"

# ---------- PASSWORD ANALYSIS ----------
def analyze_password(password):
    checks = [
        ("At least 12 characters", len(password) >= 12),
        ("Uppercase letter (A-Z)", bool(re.search(r"[A-Z]", password))),
        ("Lowercase letter (a-z)", bool(re.search(r"[a-z]", password))),
        ("Number (0-9)", bool(re.search(r"[0-9]", password))),
        ("Special character (!@#$...)", bool(re.search(r"[^A-Za-z0-9]", password)))
    ]

    score = sum(passed for _, passed in checks)

    common = ["password", "123456", "qwerty", "admin", "letmein"]
    if any(word in password.lower() for word in common):
        score = min(score, 2)

    if len(password) < 8:
        score = min(score, 1)

    if password and len(set(password)) == 1:
        score = 0

    if not password:
        return 0, "Enter a password", checks, []

    if score <= 2:
        strength, color = "WEAK", RED
    elif score <= 4:
        strength, color = "MEDIUM", YELLOW
    else:
        strength, color = "STRONG", GREEN

    suggestions = [name for name, passed in checks if not passed]

    if any(word in password.lower() for word in common):
        suggestions.append("Avoid common password patterns")

    return score, strength, checks, suggestions


# ---------- LIVE UPDATE ----------
def update_strength(*args):
    password = password_var.get()
    score, strength, checks, suggestions = analyze_password(password)

    strength_label.config(text=strength)
    if not password:
        strength_label.config(text="WAITING", fg=MUTED)
    elif strength == "WEAK":
        strength_label.config(fg=RED)
    elif strength == "MEDIUM":
        strength_label.config(fg=YELLOW)
    else:
        strength_label.config(fg=GREEN)

    progress["value"] = score * 20

    for widget in checklist_frame.winfo_children():
        widget.destroy()

    for name, passed in checks:
        symbol = "✓" if passed else "✗"
        color = GREEN if passed else RED
        tk.Label(
            checklist_frame,
            text=f"{symbol}  {name}",
            bg=PANEL,
            fg=color,
            font=("Arial", 11)
        ).pack(anchor="w", pady=4)

    for widget in suggestions_frame.winfo_children():
        widget.destroy()

    if not password:
        message = "Start typing to analyse your password."
    elif suggestions:
        message = "Improve your password by:"
        for item in suggestions:
            tk.Label(
                suggestions_frame,
                text=f"• {item}",
                bg=PANEL,
                fg=YELLOW,
                font=("Arial", 10)
            ).pack(anchor="w", pady=2)
    else:
        message = "Great! All password requirements are satisfied."

    suggestion_label.config(text=message)


# ---------- SHOW / HIDE ----------
def toggle_password():
    if show_var.get():
        password_entry.config(show="")
    else:
        password_entry.config(show="*")


# ---------- MAIN WINDOW ----------
root = tk.Tk()
root.title("Password Strength Checker")
root.geometry("650x720")
root.minsize(550, 650)
root.configure(bg=BG)

password_var = tk.StringVar()
show_var = tk.BooleanVar()

# Header
tk.Label(
    root,
    text="PASSWORD SECURITY",
    bg=BG,
    fg=ACCENT,
    font=("Arial", 11, "bold")
).pack(pady=(25, 5))

tk.Label(
    root,
    text="Password Strength Checker",
    bg=BG,
    fg=WHITE,
    font=("Arial", 23, "bold")
).pack(pady=5)

tk.Label(
    root,
    text="Check how strong your password is",
    bg=BG,
    fg=MUTED,
    font=("Arial", 11)
).pack(pady=(0, 25))

# Main panel
panel = tk.Frame(root, bg=PANEL, padx=25, pady=25)
panel.pack(fill="both", expand=True, padx=35, pady=(0, 25))

tk.Label(
    panel,
    text="ENTER YOUR PASSWORD",
    bg=PANEL,
    fg=WHITE,
    font=("Arial", 11, "bold")
).pack(anchor="w", pady=(0, 10))

password_entry = tk.Entry(
    panel,
    textvariable=password_var,
    show="*",
    bg="#263747",
    fg=WHITE,
    insertbackground=WHITE,
    relief="flat",
    font=("Arial", 14)
)
password_entry.pack(fill="x", ipady=13)

tk.Checkbutton(
    panel,
    text="Show password",
    variable=show_var,
    command=toggle_password,
    bg=PANEL,
    fg=MUTED,
    activebackground=PANEL,
    activeforeground=WHITE,
    selectcolor=BG,
    font=("Arial", 10)
).pack(anchor="w", pady=10)

# Strength
tk.Label(
    panel,
    text="PASSWORD STRENGTH",
    bg=PANEL,
    fg=MUTED,
    font=("Arial", 10, "bold")
).pack(anchor="w", pady=(15, 5))

strength_label = tk.Label(
    panel,
    text="WAITING",
    bg=PANEL,
    fg=MUTED,
    font=("Arial", 18, "bold")
)
strength_label.pack(anchor="w")

style = ttk.Style()
style.theme_use("clam")
style.configure(
    "Custom.Horizontal.TProgressbar",
    troughcolor="#263747",
    background=ACCENT,
    bordercolor=PANEL,
    lightcolor=ACCENT,
    darkcolor=ACCENT
)

progress = ttk.Progressbar(
    panel,
    style="Custom.Horizontal.TProgressbar",
    maximum=100
)
progress.pack(fill="x", pady=12)

# Checklist
tk.Label(
    panel,
    text="SECURITY REQUIREMENTS",
    bg=PANEL,
    fg=WHITE,
    font=("Arial", 11, "bold")
).pack(anchor="w", pady=(15, 8))

checklist_frame = tk.Frame(panel, bg=PANEL)
checklist_frame.pack(fill="x")

# Suggestions
tk.Label(
    panel,
    text="SECURITY RECOMMENDATIONS",
    bg=PANEL,
    fg=WHITE,
    font=("Arial", 11, "bold")
).pack(anchor="w", pady=(22, 8))

suggestion_label = tk.Label(
    panel,
    text="Start typing to analyse your password.",
    bg=PANEL,
    fg=MUTED,
    font=("Arial", 10),
    wraplength=520,
    justify="left"
)
suggestion_label.pack(anchor="w")

suggestions_frame = tk.Frame(panel, bg=PANEL)
suggestions_frame.pack(fill="x", pady=5)

# Footer
tk.Label(
    root,
    text="LOCAL ANALYSIS ONLY • PASSWORDS ARE NOT STORED",
    bg=BG,
    fg=MUTED,
    font=("Arial", 9)
).pack(pady=(0, 15))

password_var.trace_add("write", update_strength)
password_entry.focus()
update_strength()

root.mainloop()
