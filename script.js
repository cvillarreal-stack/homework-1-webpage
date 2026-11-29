(function () {
  const statusMessages = [
    "Interactive mode ready — click the button to cycle this status.",
    "Status updated via addEventListener('click') using your card layout.",
    "DOM interactions verified — ready for GitHub Pages and Campuswire."
  ];
  let statusIndex = 0;

  const statusToggleBtn = document.getElementById("statusToggleBtn");
  const statusOutput = document.getElementById("statusOutput");

  const accentLiveInput = document.getElementById("accentLiveInput");
  const liveAccentCard = document.getElementById("liveAccentCard");

  const dynamicItemForm = document.getElementById("dynamicItemForm");
  const dynamicItemInput = document.getElementById("dynamicItemInput");
  const dynamicItemList = document.getElementById("dynamicItemList");

  // 1. Button updates visible text on click
  if (statusToggleBtn && statusOutput) {
    statusToggleBtn.addEventListener("click", () => {
      statusIndex = (statusIndex + 1) % statusMessages.length;
      statusOutput.textContent = statusMessages[statusIndex];
    });
  }

  // 2. Style & class change in real time as user types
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

  // Helper to create an <li> with a Remove button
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

  // 3. Add items with createElement + appendChild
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
})();
