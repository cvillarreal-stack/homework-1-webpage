(function () {
  const statusMessages = [
    "Current focus: Building interactive web pages and clean HTML/CSS.",
    "Current focus: Coding games on Godot.",
    "Current focus: Watching anime and reading books."
  ];
  let statusIndex = 0;

  // Deliverable 1: DOM interactions (including querySelector + addEventListener)
  const statusToggleBtn = document.querySelector("#statusToggleBtn");
  const statusOutput = document.querySelector("#statusOutput");

  const accentLiveInput = document.querySelector("#accentLiveInput");
  const liveAccentCard = document.querySelector("#liveAccentCard");

  const dynamicItemForm = document.querySelector("#dynamicItemForm");
  const dynamicItemInput = document.querySelector("#dynamicItemInput");
  const dynamicItemList = document.querySelector("#dynamicItemList");

  const toggleNotesBtn = document.querySelector("#toggleNotesBtn");
  const extraNotesPanel = document.querySelector("#extraNotesPanel");

  if (statusToggleBtn && statusOutput) {
    statusToggleBtn.addEventListener("click", () => {
      statusIndex = (statusIndex + 1) % statusMessages.length;
      statusOutput.textContent = statusMessages[statusIndex];
    });
  }

  if (accentLiveInput && liveAccentCard) {
    accentLiveInput.addEventListener("input", (event) => {
      const typedValue = event.target.value.trim();

      if (!typedValue) {
        liveAccentCard.classList.remove("live-accent-active");
        liveAccentCard.style.borderColor = "";
        return;
      }

      liveAccentCard.classList.add("live-accent-active");
      if (CSS.supports("color", typedValue)) {
        liveAccentCard.style.borderColor = typedValue;
      }
    });
  }

  if (toggleNotesBtn && extraNotesPanel) {
    toggleNotesBtn.addEventListener("click", () => {
      const isExpanded = toggleNotesBtn.getAttribute("aria-expanded") === "true";
      toggleNotesBtn.setAttribute("aria-expanded", String(!isExpanded));
      extraNotesPanel.hidden = isExpanded;
    });
  }

  function createDynamicListItem(text) {
    const listItem = document.createElement("li");

    const textSpan = document.createElement("span");
    textSpan.textContent = text;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${text}`);
    removeButton.addEventListener("click", () => {
      listItem.remove();
    });

    listItem.appendChild(textSpan);
    listItem.appendChild(removeButton);
    return listItem;
  }

  if (dynamicItemForm && dynamicItemInput && dynamicItemList) {
    dynamicItemForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const itemText = dynamicItemInput.value.trim();
      if (!itemText) {
        return;
      }

      const newItem = createDynamicListItem(itemText);
      dynamicItemList.appendChild(newItem);

      dynamicItemInput.value = "";
      dynamicItemInput.focus();
    });
  }

  // Deliverable 2: Accessible form validation (4 fields, no alert(), auto-clear on edit)
  const accessibleForm = document.querySelector("#accessibleForm");
  if (accessibleForm) {
    const validators = [
      {
        input: accessibleForm.querySelector("#fullName"),
        errorEl: accessibleForm.querySelector("#fullNameError"),
        validate: (val) => (val.length > 0 ? "" : "Please enter your full name.")
      },
      {
        input: accessibleForm.querySelector("#email"),
        errorEl: accessibleForm.querySelector("#emailError"),
        validate: (val) => {
          if (!val) return "Please enter your email address.";
          if (!val.includes("@")) return "Email address must contain '@'.";
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
            ? ""
            : "Please enter a valid email address (e.g., name@example.com).";
        }
      },
      {
        input: accessibleForm.querySelector("#topic"),
        errorEl: accessibleForm.querySelector("#topicError"),
        validate: (val) => (val.length > 0 ? "" : "Please select an inquiry topic.")
      },
      {
        input: accessibleForm.querySelector("#message"),
        errorEl: accessibleForm.querySelector("#messageError"),
        validate: (val) => (val.length > 0 ? "" : "Please enter a message.")
      }
    ];

    const confirmationEl = accessibleForm.querySelector("#formSuccess");

    function checkField(field) {
      if (!field.input || !field.errorEl) return true;
      const errorMessage = field.validate(field.input.value.trim());

      if (errorMessage) {
        field.input.setAttribute("aria-invalid", "true");
        field.input.classList.add("input-error");
        field.errorEl.textContent = errorMessage;
        return false;
      }

      field.input.removeAttribute("aria-invalid");
      field.input.classList.remove("input-error");
      field.errorEl.textContent = "";
      return true;
    }

    validators.forEach((field) => {
      if (!field.input) return;
      const eventName = field.input.tagName === "SELECT" ? "change" : "input";
      field.input.addEventListener(eventName, () => {
        checkField(field);
        if (confirmationEl) {
          confirmationEl.textContent = "";
        }
      });
    });

    accessibleForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (confirmationEl) {
        confirmationEl.textContent = "";
      }

      const results = validators.map(checkField);
      const firstInvalid = validators.find((_, index) => !results[index]);

      if (firstInvalid && firstInvalid.input) {
        firstInvalid.input.focus();
        return;
      }

      if (confirmationEl) {
        confirmationEl.textContent = "Form validated — thanks for reaching out!";
      }

      accessibleForm.reset();
      validators.forEach((field) => {
        if (field.input) {
          field.input.removeAttribute("aria-invalid");
          field.input.classList.remove("input-error");
        }
        if (field.errorEl) {
          field.errorEl.textContent = "";
        }
      });
    });
  }

  // Deliverable 3 (Bonus): Public API fetch on #loadQuoteBtn with response.ok and .catch()
  const loadQuoteBtn = document.querySelector("#loadQuoteBtn");
  const apiResult = document.querySelector("#apiResult");

  if (loadQuoteBtn && apiResult) {
    loadQuoteBtn.addEventListener("click", () => {
      apiResult.textContent = "Loading quote...";

      fetch("https://dummyjson.com/quotes/random")
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
          }
          return response.json();
        })
        .then((data) => {
          apiResult.innerHTML = "";

          const quotePara = document.createElement("p");
          quotePara.textContent = `"${data.quote}"`;

          const authorPara = document.createElement("p");
          const authorStrong = document.createElement("strong");
          authorStrong.textContent = `— ${data.author}`;
          authorPara.appendChild(authorStrong);

          apiResult.append(quotePara, authorPara);
        })
        .catch((error) => {
          console.error("Quote fetch error:", error);
          apiResult.innerHTML =
            '<p class="error-message" role="alert">Could not load quote right now. Please try again later.</p>';
        });
    });
  }
})();
