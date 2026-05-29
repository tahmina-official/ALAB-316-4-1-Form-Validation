# Form Validation Practice

A simple registration and login form project built using HTML, CSS, and JavaScript.
This project demonstrates client-side form validation, localStorage usage, and user authentication logic.

---

- 🚀 Live Preview: https://tahmina-official.github.io/ALAB-316-4-1-Form-Validation/

# Features

## Registration Form Validation

The registration form validates:

* Username cannot be blank
* Username must be at least 4 characters
* Username must contain at least 2 unique characters
* Username cannot contain spaces or special characters
* Username must be unique

## Email Validation

The email field validates:

* Email cannot be blank
* Email must follow proper email format
* Emails from `example.com` are not allowed

## Password Validation

The password field validates:

* Minimum 12 characters
* Must contain uppercase letters
* Must contain lowercase letters
* Must contain at least one number
* Must contain at least one special character
* Cannot contain the word `"password"`
* Cannot contain the username
* Passwords must match

## Login Validation

The login form validates:

* Username exists
* Password matches stored password
* Optional "Keep me logged in" checkbox

---

# Technologies Used

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* LocalStorage API
* Font Awesome Icons

---

# Project Structure

```bash
project-folder/
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

---

# How to Run the Project

1. Download or clone the project
2. Open the project folder
3. Open `index.html` in your browser

No installation required.

---

# LocalStorage

Registered users are stored in browser localStorage using:

```javascript
localStorage.setItem()
localStorage.getItem()
```

User data is saved as JSON.

---

# Validation Methods Used

## String Methods

```javascript
trim()
toLowerCase()
includes()
endsWith()
```

## Array Methods

```javascript
push()
find()
some()
```

## Regular Expressions

Used for:

* Email validation
* Username validation
* Password strength validation

---

# Security Note

Passwords are stored in plain text for learning purposes only.

In real applications:

* Passwords should be hashed
* Authentication should happen on the server
* Sensitive data should never be stored directly in localStorage

---

# Future Improvements

* Add password visibility toggle
* Add dark mode
* Add backend database support
* Encrypt passwords
* Add session authentication
* Add responsive mobile design

---

## 👩‍💻 Author

**Tahmina Akter**