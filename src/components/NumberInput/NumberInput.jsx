// Numeric text field that accepts both "12,50" and "12.50".
// <input type="number"> silently drops the comma in some browser languages
// (12,50 becomes 1250), so the value is handled as text and the comma is
// always turned into a dot, ready for Number().
function NumberInput({ onChange, allowNegative = false, ...props }) {
  const allowedPattern = allowNegative ? /^-?\d*\.?\d*$/ : /^\d*\.?\d*$/;

  function handleChange(e) {
    const value = e.target.value.trim().replace(",", ".");

    // ignore anything that can't be part of a number (letters, second comma...)
    if (!allowedPattern.test(value)) return;

    onChange({ target: { name: e.target.name, value } });
  }

  return (
    <input
      {...props}
      type="text"
      // the "decimal" keyboard on iPhone has no minus sign
      inputMode={allowNegative ? "text" : "decimal"}
      autoComplete="off"
      onChange={handleChange}
    />
  );
}

export default NumberInput;
