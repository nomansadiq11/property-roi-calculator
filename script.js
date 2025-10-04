function calculateROI() {
  const price = parseFloat(document.getElementById("price").value);
  const rent = parseFloat(document.getElementById("rent").value);
  const expenses = parseFloat(document.getElementById("expenses").value || 0);

  if (!price || !rent) {
    alert("Please enter Property Price and Rent");
    return;
  }

  const grossROI = (rent / price) * 100;
  const netIncome = rent - expenses;
  const netROI = (netIncome / price) * 100;
  const monthlyCashflow = netIncome / 12;

  document.getElementById("gross").innerText = `Gross ROI: ${grossROI.toFixed(2)}%`;
  document.getElementById("net").innerText = `Net ROI: ${netROI.toFixed(2)}%`;
  document.getElementById("cashflow").innerText = `Monthly Cashflow: AED ${monthlyCashflow.toFixed(2)}`;
}
