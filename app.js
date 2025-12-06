function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

document.addEventListener('DOMContentLoaded', () => {
  const envBadge = document.getElementById('environment-badge');
  const envValue = document.getElementById('environment-value');
  const closeButton = document.getElementById('close-button');
  const closeHint = document.getElementById('close-hint');
  const companyName = getQueryParam("company_name") || "Your company";
  document.getElementById("company-name").textContent = companyName;

  // Hide the environment badge if no environment was provided.
  if (envBadge && envValue) {
    const value = (envValue.textContent || '').trim();
    if (!value || value.includes('{{environment}}')) {
      envBadge.hidden = true;
    } else {
      envValue.textContent = value;
    }
  }

  // Clean placeholder text for company name if needed.
  if (companyName) {
    const nameValue = (companyName.textContent || '').trim();
    if (!nameValue || nameValue.includes('{{company_name}}')) {
      companyName.textContent = 'Your QuickBooks company';
    }
  }

  if (closeButton) {
    closeButton.addEventListener('click', () => {
      const canClose = window.close();
      // If the browser blocks closing, show a hint.
      if (closeHint && canClose === undefined) {
        closeHint.hidden = false;
      }
    });
  }
});
