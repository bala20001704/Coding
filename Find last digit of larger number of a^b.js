function getLastDigit(a, b) {
  // Handle edge case 0^0
  if (a === "0" && b === "0") {
    return 1;
  } // Any number power zero
  else if (b === "0") {
    return 1;
  } // Zero power positive number
  else if (a === "0") {
    return 0;
  } else {
    const numA = Number(a[a.length - 1]); // Get last digit base
    const numB = Number(b.slice(b.length - 2)); // Last two digits exponent
    const modifiedValue = numB % 4; // Find remainder modulo four

    // Remainder zero means cycle end
    if (modifiedValue === 0) {
      // Use power four result
      const res = String(Math.pow(numA, 4)); // Return final last digit
      return res[res.length - 1];
    } else {
      // Use remainder as power
      const res = String(Math.pow(numA, modifiedValue)); // Return final last digit
      return res[res.length - 1];
    }
  }
}
