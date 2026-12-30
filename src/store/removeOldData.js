import { removeStorageItem } from "./storageHelpers";

// Data of tools that no longer exist. The calorie calculator kept weight, height
// and age: they must not stay in the browser now that nobody can delete them.
const oldKeys = ["TheFoodItUserKcalData"];

export default function removeOldData() {
  oldKeys.forEach((key) => removeStorageItem(key));
}
