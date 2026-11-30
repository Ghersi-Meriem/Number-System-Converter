function isValidNumber(value, base) {
  const patterns = {
    2: /^[01]+$/,
    8: /^[0-7]+$/,
    10: /^[0-9]+$/,
    16: /^[0-9a-fA-F]+$/,
  };
  return patterns[base] ? patterns[base].test(value) : false;
}
document
  .getElementById("converterForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const numValue = document.getElementById("numberInput").value.trim();
    const fromBase = Number(document.getElementById("fromBaseSelect").value);
    const toBase = Number(document.getElementById("toBaseSelect").value);

    if (!numValue || !fromBase || !toBase)
      return alert("يرجى إدخال الرقم واختيار الأساسين");
    if (!isValidNumber(numValue, fromBase)) {
      return alert("الرقم المدخل غير صحيح للنظام المختار");
    }
    let finalResult = decimalValue.toString(toBase);

    switch (fromBase) {
      case 2:
      case 8:
      case 10:
      case 16:
        break;
      default:
        return alert("النظام المختار غير مدعوم");
    }

    if (toBase === 16) {
      finalResult = finalResult.toUpperCase();
    }
    document.getElementById("resultOutput").textContent = finalResult;
  });
