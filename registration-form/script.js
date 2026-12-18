
const form = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsInput = document.getElementById("terms");

const clearBtn = document.getElementById("clearBtn");
const successMessage = document.getElementById("successMessage");
const termsError = document.getElementById("termsError");

// Перевірка окремого поля
function validateField(input) {
    const value = input.value.trim();
    let error = "";

    if (input.id === "name") {
        if (value.length === 0) {
            error = "Введіть ім'я";
        } else if (value.length < 2) {
            error = "Ім'я повинно містити мінімум 2 символи";
        }
    }

    if (input.id === "email") {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (value === "") {
            error = "Введіть email";
        } else if (!emailPattern.test(value)) {
            error = "Введіть коректну електронну адресу";
        }
    }

    if (input.id === "password") {
        if (value.length === 0) {
            error = "Введіть пароль";
        } else if (value.length < 6) {
            error = "Пароль повинен містити мінімум 6 символів";
        }
    }

    if (input.id === "confirmPassword") {
        if (value === "") {
            error = "Підтвердіть пароль";
        } else if (value !== passwordInput.value) {
            error = "Паролі не збігаються";
        }
    }

    const errorElement = input.parentElement.querySelector(".error");

    if (error) {
        input.classList.add("invalid");
        input.classList.remove("valid");
        errorElement.textContent = error;
        return false;
    } else {
        input.classList.add("valid");
        input.classList.remove("invalid");
        errorElement.textContent = "";
        return true;
    }
}

// Подія input — перевірка під час введення
const inputs = [
    nameInput,
    emailInput,
    passwordInput,
    confirmPasswordInput
];

inputs.forEach(input => {
    input.addEventListener("input", () => {
        validateField(input);
        successMessage.textContent = "";

        if (input === passwordInput && confirmPasswordInput.value !== "") {
            validateField(confirmPasswordInput);
        }
    });

    // Подія blur — перевірка після втрати фокуса
    input.addEventListener("blur", () => {
        validateField(input);
    });
});

// Перевірка checkbox
termsInput.addEventListener("change", () => {
    termsError.textContent = termsInput.checked
        ? ""
        : "Потрібно погодитися з умовами";
});

// Подія submit — перевірка всієї форми
form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isFormValid = true;

    inputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });

    if (!termsInput.checked) {
        termsError.textContent = "Потрібно погодитися з умовами";
        isFormValid = false;
    } else {
        termsError.textContent = "";
    }

    if (isFormValid) {
        successMessage.textContent = "Форму успішно заповнено!";
    } else {
        successMessage.textContent = "";
    }
});

// Подія click — очищення форми
clearBtn.addEventListener("click", () => {
    form.reset();

    inputs.forEach(input => {
        input.classList.remove("valid", "invalid");

        const errorElement = input.parentElement.querySelector(".error");
        errorElement.textContent = "";
    });

    termsError.textContent = "";
    successMessage.textContent = "";
});
