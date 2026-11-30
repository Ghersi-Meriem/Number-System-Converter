function isValidNumber(value, base) {
  const patterns = {
    2: /^[01]+$/,
    8: /^[0-7]+$/,
    10: /^[0-9]+$/,
    16: /^[0-9a-fA-F]+$/,
  };
  return patterns[base] ? patterns[base].test(value) : false;
}
let message = document.getElementById("message");
document
  .getElementById("converterForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    message.textContent = "";
    const numValue = document.getElementById("numberInput").value.trim();
    const fromBase = Number(document.getElementById("fromBaseSelect").value);
    const toBase = Number(document.getElementById("toBaseSelect").value);

    if (!numValue || !fromBase || !toBase) {
      message.textContent = "Please enter a number and select the bases";
      return;
    }

    if (!isValidNumber(numValue, fromBase)) {
      message.textContent =
        "The entered number is not valid for the selected base.";
      return;
    }
    const decimalValue = parseInt(numValue, fromBase);
    let finalResult = decimalValue.toString(toBase);

    if (toBase === 16) {
      finalResult = finalResult.toUpperCase();
    }
    document.getElementById("resultOutput").textContent = finalResult;
  });
