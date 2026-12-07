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

  // Deliverable 2: Accessible contact form validation (4+ fields, no alert())
  const contactForm = document.querySelector("#contactForm");
  if (contactForm) {
    const validators = [
      {
        input: contactForm.querySelector("#contactName"),
        errorEl: contactForm.querySelector("#contactNameError"),
        validate: (val) => (val.length > 0 ? "" : "Please enter your name.")
      },
      {
        input: contactForm.querySelector("#contactEmail"),
        errorEl: contactForm.querySelector("#contactEmailError"),
        validate: (val) => {
          if (!val) return "Please enter your email address.";
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
            ? ""
            : "Please enter a valid email address (must include @ and a domain).";
        }
      },
      {
        input: contactForm.querySelector("#contactTopic"),
        errorEl: contactForm.querySelector("#contactTopicError"),
        validate: (val) => (val.length > 0 ? "" : "Please select or enter a topic.")
      },
      {
        input: contactForm.querySelector("#contactMessage"),
        errorEl: contactForm.querySelector("#contactMessageError"),
        validate: (val) => (val.length > 0 ? "" : "Please enter a message.")
      }
    ];

    function checkField(field) {
      if (!field.input || !field.errorEl) return true;
      const errorMessage = field.validate(field.input.value.trim());

      if (errorMessage) {
        field.input.setAttribute("aria-invalid", "true");
        field.input.classList.add("input-error");
        field.errorEl.textContent = errorMessage;
        return false;
      }

      field.input.setAttribute("aria-invalid", "false");
      field.input.classList.remove("input-error");
      field.errorEl.textContent = "";
      return true;
    }

    validators.forEach((field) => {
      if (!field.input) return;
      const eventName = field.input.tagName === "SELECT" ? "change" : "input";
      field.input.addEventListener(eventName, () => checkField(field));
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const results = validators.map(checkField);
      const firstInvalid = validators.find((_, index) => !results[index]);

      if (firstInvalid && firstInvalid.input) {
        firstInvalid.input.focus();
        return;
      }

      const confirmationEl = contactForm.querySelector("#contactSuccess");
      if (confirmationEl) {
        confirmationEl.textContent = "Message ready — thanks for reaching out!";
      }
      contactForm.reset();
      validators.forEach((field) => {
        if (field.input) {
          field.input.setAttribute("aria-invalid", "false");
          field.input.classList.remove("input-error");
        }
        if (field.errorEl) {
          field.errorEl.textContent = "";
        }
      });
    });
  }

  // Deliverable 3 (Bonus): Public GitHub API fetch with error handling
  const githubCard = document.querySelector("#githubProfileCard");
  if (githubCard) {
    githubCard.textContent = "Loading GitHub profile...";

    fetch("https://api.github.com/users/cvillarreal-stack")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      })
      .then((profile) => {
        githubCard.innerHTML = "";

        const nameHeading = document.createElement("h3");
        nameHeading.textContent = profile.name || profile.login;

        const bioPara = document.createElement("p");
        bioPara.textContent = profile.bio || "GitHub user profile";

        const repoPara = document.createElement("p");
        repoPara.textContent = `Public repos: ${profile.public_repos}`;

        githubCard.append(nameHeading, bioPara, repoPara);
      })
      .catch(() => {
        githubCard.textContent = "Could not load GitHub profile right now.";
      });
  }
})();
