document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loanForm");
  const resetBtn = document.getElementById("resetBtn");
  const submitBtn = document.getElementById("submitBtn");
  const btnText = submitBtn.querySelector(".btn-text");
  const spinner = document.getElementById("spinner");
  const themeToggle = document.getElementById("themeToggle");

  // Result Card Containers
  const placeholderCard = document.getElementById("placeholderCard");
  const approvedCard = document.getElementById("approvedCard");
  const rejectedCard = document.getElementById("rejectedCard");
  const errorCard = document.getElementById("errorCard");
  const errorMessage = document.getElementById("errorMessage");

  // API URL (Works on Render and locally when served by FastAPI)
  const API_URL = "/predict";

  // --- Dark Mode Handling ---
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.body.removeAttribute("data-theme");
      themeToggle.innerHTML = `<i class="fa-solid fa-moon"></i>`;
    } else {
      document.body.setAttribute("data-theme", "dark");
      themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i>`;
    }
  });

  // --- Reset Form ---
  resetBtn.addEventListener("click", () => {
    form.reset();
    showCard(placeholderCard);
  });

  // --- Form Submission ---
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const payload = {
      Age: parseInt(document.getElementById("Age").value),
      Gender: document.getElementById("Gender").value,
      Marital_Status: document.getElementById("Marital_Status").value,
      Education: document.getElementById("Education").value,
      Employment_Type: document.getElementById("Employment_Type").value,
      Annual_Income: parseFloat(document.getElementById("Annual_Income").value),
      Monthly_Income: parseFloat(document.getElementById("Monthly_Income").value),
      Existing_Loan: document.getElementById("Existing_Loan").value,
      Loan_Amount: parseFloat(document.getElementById("Loan_Amount").value),
      Loan_Term: parseInt(document.getElementById("Loan_Term").value),
      Interest_Rate: parseFloat(document.getElementById("Interest_Rate").value),
      Credit_Score: parseInt(document.getElementById("Credit_Score").value),
      Debt_to_Income_Ratio: parseFloat(document.getElementById("Debt_to_Income_Ratio").value),
      Property_Area: document.getElementById("Property_Area").value,
      Previous_Defaults: parseInt(document.getElementById("Previous_Defaults").value),
      Bank_Balance: parseFloat(document.getElementById("Bank_Balance").value),
      Employment_Length: parseFloat(document.getElementById("Employment_Length").value)
    };

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`HTTP ${response.status}: ${text}`);
      }

      const result = await response.json();

      if (result.prediction === "Approved") {
        showCard(approvedCard);
      } else if (result.prediction === "Rejected") {
        showCard(rejectedCard);
      } else {
        throw new Error("Unexpected response received from API.");
      }

    } catch (err) {
      console.error(err);
      errorMessage.textContent = err.message;
      showCard(errorCard);
    } finally {
      setLoading(false);
    }
  });

  function setLoading(isLoading) {
    submitBtn.disabled = isLoading;

    if (isLoading) {
      spinner.classList.remove("hidden");
      btnText.textContent = "Processing...";
    } else {
      spinner.classList.add("hidden");
      btnText.textContent = "Predict Loan Approval";
    }
  }

  function showCard(card) {
    placeholderCard.classList.add("hidden");
    approvedCard.classList.add("hidden");
    rejectedCard.classList.add("hidden");
    errorCard.classList.add("hidden");

    card.classList.remove("hidden");
  }
});