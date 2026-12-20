(function () {
  "use strict";

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_REGEX = /^\d{10}$/;
  const SVG_NS = "http://www.w3.org/2000/svg";

  const form = document.getElementById("registration-form");
  const formContainer = document.getElementById("form-container");
  const errorSummary = document.getElementById("error-summary");
  const errorSummaryText = document.getElementById("error-summary-text");

  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const yearSelect = document.getElementById("year-of-study");
  const workshopFieldset = document.getElementById("workshop-group");
  const workshopRadios = Array.from(document.querySelectorAll('input[name="workshop"]'));
  const termsCheckbox = document.getElementById("terms");
  const termsContainer = termsCheckbox.closest(".checkbox-option");

  const confirmationCard = document.getElementById("confirmation-card");
  const registerAnotherBtn = document.getElementById("register-another-btn");
  const summaryName = document.getElementById("summary-name");
  const summaryEmail = document.getElementById("summary-email");
  const summaryPhone = document.getElementById("summary-phone");
  const summaryYear = document.getElementById("summary-year");
  const summaryWorkshop = document.getElementById("summary-workshop");

  function createWarningIcon() {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z");

    const line1 = document.createElementNS(SVG_NS, "line");
    line1.setAttribute("x1", "12");
    line1.setAttribute("y1", "9");
    line1.setAttribute("x2", "12");
    line1.setAttribute("y2", "13");

    const line2 = document.createElementNS(SVG_NS, "line");
    line2.setAttribute("x1", "12");
    line2.setAttribute("y1", "17");
    line2.setAttribute("x2", "12.01");
    line2.setAttribute("y2", "17");

    svg.append(path, line1, line2);
    return svg;
  }

  function renderErrorMessage(errorEl, message) {
    errorEl.textContent = "";
    const icon = createWarningIcon();
    const textSpan = document.createElement("span");
    textSpan.textContent = "Error: " + message;
    errorEl.append(icon, textSpan);
    errorEl.hidden = false;
  }

  function clearErrorMessage(errorEl) {
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  function setDescribedByToken(el, token, add) {
    const current = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter(Boolean);
    const next = add
      ? Array.from(new Set([...current, token]))
      : current.filter((item) => item !== token);

    if (next.length > 0) {
      el.setAttribute("aria-describedby", next.join(" "));
    } else {
      el.removeAttribute("aria-describedby");
    }
  }

  function setFieldError(targetEl, errorEl, message, extraInvalidContainer) {
    targetEl.setAttribute("aria-invalid", "true");
    setDescribedByToken(targetEl, errorEl.id, true);
    if (extraInvalidContainer) {
      extraInvalidContainer.classList.add("is-invalid");
    }
    renderErrorMessage(errorEl, message);
  }

  function clearFieldError(targetEl, errorEl, extraInvalidContainer) {
    targetEl.removeAttribute("aria-invalid");
    setDescribedByToken(targetEl, errorEl.id, false);
    if (extraInvalidContainer) {
      extraInvalidContainer.classList.remove("is-invalid");
    }
    clearErrorMessage(errorEl);
  }

  function validateFullName() {
    const value = fullNameInput.value.trim();
    if (!value) {
      return "Enter your full name.";
    }
    if (value.length < 2) {
      return "Full name must be at least 2 characters.";
    }
    return "";
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      return "Enter your email address.";
    }
    if (!EMAIL_REGEX.test(value)) {
      return "Enter a valid email address, such as name@example.com.";
    }
    return "";
  }

  function validatePhone() {
    const raw = phoneInput.value.trim();
    if (!raw) {
      return "Enter your 10-digit phone number.";
    }
    const stripped = raw.replace(/[\s-]+/g, "");
    if (!PHONE_REGEX.test(stripped)) {
      return "Enter a valid 10-digit phone number (digits only; spaces or dashes allowed).";
    }
    return "";
  }

  function validateYear() {
    if (!yearSelect.value) {
      return "Select your year of study.";
    }
    return "";
  }

  function validateWorkshop() {
    const selected = workshopRadios.some((radio) => radio.checked);
    if (!selected) {
      return "Choose one workshop.";
    }
    return "";
  }

  function validateTerms() {
    if (!termsCheckbox.checked) {
      return "You must agree to the event terms and conditions.";
    }
    return "";
  }

  const fields = [
    {
      name: "fullName",
      targetEl: fullNameInput,
      focusEl: fullNameInput,
      errorEl: document.getElementById("full-name-error"),
      validate: validateFullName,
      liveEvent: "input",
      blurTargets: [fullNameInput],
      extraContainer: null
    },
    {
      name: "email",
      targetEl: emailInput,
      focusEl: emailInput,
      errorEl: document.getElementById("email-error"),
      validate: validateEmail,
      liveEvent: "input",
      blurTargets: [emailInput],
      extraContainer: null
    },
    {
      name: "phone",
      targetEl: phoneInput,
      focusEl: phoneInput,
      errorEl: document.getElementById("phone-error"),
      validate: validatePhone,
      liveEvent: "input",
      blurTargets: [phoneInput],
      extraContainer: null
    },
    {
      name: "yearOfStudy",
      targetEl: yearSelect,
      focusEl: yearSelect,
      errorEl: document.getElementById("year-of-study-error"),
      validate: validateYear,
      liveEvent: "change",
      blurTargets: [yearSelect],
      extraContainer: null
    },
    {
      name: "workshop",
      targetEl: workshopFieldset,
      focusEl: workshopRadios[0],
      errorEl: document.getElementById("workshop-error"),
      validate: validateWorkshop,
      liveEvent: "change",
      blurTargets: workshopRadios,
      extraContainer: null
    },
    {
      name: "terms",
      targetEl: termsCheckbox,
      focusEl: termsCheckbox,
      errorEl: document.getElementById("terms-error"),
      validate: validateTerms,
      liveEvent: "change",
      blurTargets: [termsCheckbox],
      extraContainer: termsContainer
    }
  ];

  function validateSingleField(field, showIfInvalid) {
    const message = field.validate();
    if (message) {
      if (showIfInvalid) {
        setFieldError(field.targetEl, field.errorEl, message, field.extraContainer);
      }
      return false;
    }
    clearFieldError(field.targetEl, field.errorEl, field.extraContainer);
    return true;
  }

  function countActiveErrors() {
    return fields.filter((f) => f.targetEl.getAttribute("aria-invalid") === "true").length;
  }

  function updateErrorSummary(count) {
    if (count === 0) {
      errorSummaryText.textContent = "";
      errorSummary.hidden = true;
      return;
    }
    const noun = count === 1 ? "error" : "errors";
    const verb = count === 1 ? "is" : "are";
    errorSummaryText.textContent = `There ${verb} ${count} ${noun} in the form. Please review and correct the highlighted fields below.`;
    errorSummary.hidden = false;
  }

  fields.forEach((field) => {
    const targets = field.name === "workshop" ? workshopRadios : [field.targetEl];

    targets.forEach((el) => {
      el.addEventListener(field.liveEvent, function () {
        const isCurrentlyInvalid = field.targetEl.getAttribute("aria-invalid") === "true";
        if (isCurrentlyInvalid) {
          const validNow = validateSingleField(field, false);
          if (validNow && !errorSummary.hidden) {
            updateErrorSummary(countActiveErrors());
          }
        }
      });

      el.addEventListener("blur", function (event) {
        if (field.name === "workshop") {
          const related = event.relatedTarget;
          if (related && workshopRadios.includes(related)) {
            return;
          }
        }
        validateSingleField(field, true);
        if (!errorSummary.hidden) {
          updateErrorSummary(countActiveErrors());
        }
      });
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let firstInvalidField = null;
    let errorCount = 0;

    fields.forEach((field) => {
      const valid = validateSingleField(field, true);
      if (!valid) {
        errorCount += 1;
        if (!firstInvalidField) {
          firstInvalidField = field;
        }
      }
    });

    if (errorCount > 0) {
      updateErrorSummary(errorCount);
      firstInvalidField.focusEl.focus();
      return;
    }

    updateErrorSummary(0);

    const selectedWorkshop = workshopRadios.find((radio) => radio.checked);
    const cleanedPhone = phoneInput.value.trim().replace(/[\s-]+/g, "");

    summaryName.textContent = fullNameInput.value.trim();
    summaryEmail.textContent = emailInput.value.trim();
    summaryPhone.textContent = cleanedPhone;
    summaryYear.textContent = yearSelect.value;
    summaryWorkshop.textContent = selectedWorkshop ? selectedWorkshop.value : "";

    formContainer.hidden = true;
    confirmationCard.hidden = false;
    confirmationCard.focus();
  });

  registerAnotherBtn.addEventListener("click", function () {
    form.reset();
    fields.forEach((field) => {
      clearFieldError(field.targetEl, field.errorEl, field.extraContainer);
    });
    updateErrorSummary(0);

    confirmationCard.hidden = true;
    formContainer.hidden = false;
    fullNameInput.focus();
  });
})();
