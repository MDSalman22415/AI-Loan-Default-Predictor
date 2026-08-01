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

  // API Config
  const API_URL = "http://127.0.0.1:8000/predict";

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

    // Field Validation
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Collect Data matching LoanFeatures Schema strictly
    const payload = {
      Age: parseInt(document.getElementById("Age").value, 10),
      Gender: document.getElementById("Gender").value,
      Marital_Status: document.getElementById("Marital_Status").value,
      Education: document.getElementById("Education").value,
      Employment_Type: document.getElementById("Employment_Type").value,
      Annual_Income: parseFloat(document.getElementById("Annual_Income").value),
      Monthly_Income: parseFloat(document.getElementById("Monthly_Income").value),
      Existing_Loan: document.getElementById("Existing_Loan").value,
      Loan_Amount: parseFloat(document.getElementById("Loan_Amount").value),
      Loan_Term: parseInt(document.getElementById("Loan_Term").value, 10),
      Interest_Rate: parseFloat(document.getElementById("Interest_Rate").value),
      Credit_Score: parseInt(document.getElementById("Credit_Score").value, 10),
      Debt_to_Income_Ratio: parseFloat(document.getElementById("Debt_to_Income_Ratio").value),
      Property_Area: document.getElementById("Property_Area").value,
      Previous_Defaults: parseInt(document.getElementById("Previous_Defaults").value, 10),
      Bank_Balance: parseFloat(document.getElementById("Bank_Balance").value),
      Employment_Length: parseFloat(document.getElementById("Employment_Length").value)
    };

    // UI State: Loading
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
        throw new Error(`Server returned HTTP ${response.status}`);
      }

      const result = await response.json();

      // Handle Prediction Response
      if (result.prediction === "Approved") {
        showCard(approvedCard);
      } else if (result.prediction === "Rejected") {
        showCard(rejectedCard);
      } else {
        throw new Error("Unexpected prediction value received.");
      }

    } catch (err) {
      console.error("Prediction API Error:", err);
      errorMessage.textContent = err.message || "Failed to reach prediction backend.";
      showCard(errorCard);
    } finally {
      setLoading(false);
    }
  });

  // Helper Functions
  function setLoading(isLoading) {
    if (isLoading) {
      submitBtn.disabled = true;
      spinner.classList.remove("hidden");
      btnText.textContent = "Processing...";
    } else {
      submitBtn.disabled = false;
      spinner.classList.add("hidden");
      btnText.textContent = "Predict Loan Approval";
    }
  }

  function showCard(cardToShow) {
    [placeholderCard, approvedCard, rejectedCard, errorCard].forEach((card) => {
      card.classList.add("hidden");
    });
    cardToShow.classList.remove("hidden");
  }
});