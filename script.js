// =========================
// LOCAL STORAGE HELPERS
// =========================

// Function to get all users from localStorage
function fetchStoredUsers() {

  // Read users from localStorage
  // If nothing exists, return empty array
  return JSON.parse(localStorage.getItem("registeredUsers")) || [];
}

// Function to save users into localStorage
function updateStoredUsers(userArray) {

  // Convert array into JSON string and save
  localStorage.setItem("registeredUsers", JSON.stringify(userArray));
}

// =========================
// ERROR DISPLAY FUNCTIONS
// =========================

// Function to show error message
function displayError(errorMessage, targetInput) {

  // Select error display box
  const errorBox = document.getElementById("errorDisplay");

  // Make error box visible
  errorBox.style.display = "block";

  // Insert error text into box
  errorBox.textContent = errorMessage;

  // If input exists, focus cursor on it
  if (targetInput) {
    targetInput.focus();
  }
}

// Function to hide error message
function hideError() {

  // Select error display container
  const errorBox = document.getElementById("errorDisplay");

  // Hide the box
  errorBox.style.display = "none";

  // Remove existing text
  errorBox.textContent = "";
}

// =========================
// REGISTRATION FORM
// =========================

// Select registration form
const registrationForm = document.getElementById("registration");

// Listen for form submission
registrationForm.addEventListener("submit", function (event) {

  // Prevent page refresh
  event.preventDefault();

  // Remove previous errors
  hideError();

  // =========================
  // GET FORM INPUTS
  // =========================

  // Select username input
  const regUsernameField = registrationForm.querySelector(
    'input[name="username"]'
  );

  // Select email input
  const regEmailField = registrationForm.querySelector(
    'input[name="email"]'
  );

  // Select password input
  const regPasswordField = registrationForm.querySelector(
    'input[name="password"]'
  );

  // Select repeat password input
  const regPasswordRepeatField = registrationForm.querySelector(
    'input[name="passwordCheck"]'
  );

  // Select terms checkbox
  const regTermsCheckbox = registrationForm.querySelector(
    'input[name="terms"]'
  );

  // =========================
  // GET INPUT VALUES
  // =========================

  // Get username value and remove spaces
  const regUsernameValue = regUsernameField.value.trim();

  // Get email value and remove spaces
  const regEmailValue = regEmailField.value.trim();

  // Get password value
  const regPasswordValue = regPasswordField.value;

  // Get repeat password value
  const regPasswordRepeatValue = regPasswordRepeatField.value;

  // =========================
  // LOAD USERS
  // =========================

  // Get existing users from storage
  const savedUsersList = fetchStoredUsers();

  // =========================
  // USERNAME VALIDATION
  // =========================

  // Check if username is empty
  if (regUsernameValue === "") {

    // Show error and stop execution
    return displayError(
      "Username cannot be blank.",
      regUsernameField
    );
  }

  // Check username minimum length
  if (regUsernameValue.length < 4) {

    // Show error if too short
    return displayError(
      "Username must be at least 4 characters long.",
      regUsernameField
    );
  }

  // Count unique characters
  const uniqueCharacterCount = new Set(regUsernameValue).size;

  // Check unique character requirement
  if (uniqueCharacterCount < 2) {

    // Show error if not enough unique characters
    return displayError(
      "Username must contain at least 2 unique characters.",
      regUsernameField
    );
  }

  // Check for letters and numbers only
  if (!/^[a-zA-Z0-9]+$/.test(regUsernameValue)) {

    // Show error for invalid characters
    return displayError(
      "Username cannot contain spaces or special characters.",
      regUsernameField
    );
  }

  // Convert username to lowercase
  const normalizedUsername = regUsernameValue.toLowerCase();

  // Check if username already exists
  const duplicateUser = savedUsersList.some(function (storedUser) {

    // Compare usernames
    return storedUser.username === normalizedUsername;
  });

  // If duplicate found
  if (duplicateUser) {

    // Show duplicate error
    return displayError(
      "Username already exists.",
      regUsernameField
    );
  }

  // =========================
  // EMAIL VALIDATION
  // =========================

  // Check if email is empty
  if (regEmailValue === "") {

    // Show error
    return displayError(
      "Email cannot be blank.",
      regEmailField
    );
  }

  // Email validation pattern
  const validEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Check email format
  if (!validEmailPattern.test(regEmailValue)) {

    // Show invalid email error
    return displayError(
      "Please enter a valid email.",
      regEmailField
    );
  }

  // Prevent example.com emails
  if (regEmailValue.toLowerCase().endsWith("@example.com")) {

    // Show blocked domain error
    return displayError(
      "Emails from example.com are not allowed.",
      regEmailField
    );
  }

  // =========================
  // PASSWORD VALIDATION
  // =========================

  // Check password length
  if (regPasswordValue.length < 12) {

    // Show password length error
    return displayError(
      "Password must be at least 12 characters.",
      regPasswordField
    );
  }

  // Check uppercase and lowercase letters
  if (
    !/[a-z]/.test(regPasswordValue) ||
    !/[A-Z]/.test(regPasswordValue)
  ) {

    // Show letter requirement error
    return displayError(
      "Password must contain uppercase and lowercase letters.",
      regPasswordField
    );
  }

  // Check for number
  if (!/[0-9]/.test(regPasswordValue)) {

    // Show number requirement error
    return displayError(
      "Password must contain at least one number.",
      regPasswordField
    );
  }

  // Check for special character
  if (!/[^a-zA-Z0-9]/.test(regPasswordValue)) {

    // Show special character error
    return displayError(
      "Password must contain a special character.",
      regPasswordField
    );
  }

  // Prevent word "password"
  if (regPasswordValue.toLowerCase().includes("password")) {

    // Show forbidden word error
    return displayError(
      'Password cannot contain the word "password".',
      regPasswordField
    );
  }

  // Prevent username inside password
  if (
    regPasswordValue.toLowerCase().includes(normalizedUsername)
  ) {

    // Show username inside password error
    return displayError(
      "Password cannot contain username.",
      regPasswordField
    );
  }

  // Check password match
  if (regPasswordValue !== regPasswordRepeatValue) {

    // Show mismatch error
    return displayError(
      "Passwords do not match.",
      regPasswordRepeatField
    );
  }

  // =========================
  // TERMS VALIDATION
  // =========================

  // Check if checkbox selected
  if (!regTermsCheckbox.checked) {

    // Show checkbox error
    return displayError(
      "You must accept the Terms of Use.",
      regTermsCheckbox
    );
  }

  // =========================
  // SAVE USER
  // =========================

  // Create new user object
  const createdUserObject = {

    // Store lowercase username
    username: normalizedUsername,

    // Store lowercase email
    email: regEmailValue.toLowerCase(),

    // Store password
    password: regPasswordValue
  };

  // Add user to array
  savedUsersList.push(createdUserObject);

  // Save updated users
  updateStoredUsers(savedUsersList);

  // Show success message
  alert("Registration successful!");

  // Reset form fields
  registrationForm.reset();
});

// =========================
// LOGIN FORM
// =========================

// Select login form
const loginFormElement = document.getElementById("login");

// Listen for login form submission
loginFormElement.addEventListener("submit", function (event) {

  // Prevent page refresh
  event.preventDefault();

  // Remove old errors
  hideError();

  // =========================
  // GET LOGIN INPUTS
  // =========================

  // Select username input
  const loginUsernameField = loginFormElement.querySelector(
    'input[name="username"]'
  );

  // Select password input
  const loginPasswordField = loginFormElement.querySelector(
    'input[name="password"]'
  );

  // Select persist checkbox
  const loginPersistCheckbox = loginFormElement.querySelector(
    'input[name="persist"]'
  );

  // =========================
  // GET INPUT VALUES
  // =========================

  // Get username and remove spaces
  const loginUsernameValue =
    loginUsernameField.value.trim().toLowerCase();

  // Get password value
  const loginPasswordValue = loginPasswordField.value;

  // =========================
  // LOAD USERS
  // =========================

  // Get saved users
  const registeredUsers = fetchStoredUsers();

  // =========================
  // USERNAME VALIDATION
  // =========================

  // Check empty username
  if (loginUsernameValue === "") {

    // Show error
    return displayError(
      "Username cannot be blank.",
      loginUsernameField
    );
  }

  // Find matching user
  const matchedUser = registeredUsers.find(function (savedUser) {

    // Compare usernames
    return savedUser.username === loginUsernameValue;
  });

  // Check if user exists
  if (!matchedUser) {

    // Show user not found error
    return displayError(
      "Username does not exist.",
      loginUsernameField
    );
  }

  // =========================
  // PASSWORD VALIDATION
  // =========================

  // Check empty password
  if (loginPasswordValue === "") {

    // Show password empty error
    return displayError(
      "Password cannot be blank.",
      loginPasswordField
    );
  }

  // Compare passwords
  if (matchedUser.password !== loginPasswordValue) {

    // Show incorrect password error
    return displayError(
      "Incorrect password.",
      loginPasswordField
    );
  }

  // =========================
  // LOGIN SUCCESS
  // =========================

  // Default success message
  let successText = "Login successful!";

  // Check keep logged in checkbox
  if (loginPersistCheckbox.checked) {

    // Add extra message
    successText += " You will remain logged in.";
  }

  // Show success alert
  alert(successText);

  // Reset form
  loginFormElement.reset();
});

