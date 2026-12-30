// Creates a .json file on the user's device: nothing is sent anywhere
export function downloadJson(text, fileName) {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// year-month-day in the local time zone, for the names of the files
export function todayForFile() {
  return new Date().toLocaleDateString("sv-SE");
}
