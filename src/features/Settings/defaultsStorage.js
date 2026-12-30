import { getStorageItem, setStorageItem } from "../../store/storageHelpers";
import { cleanDefaults } from "./fullBackup";

const KEY = "TheFoodItDefaults";

export function readDefaults() {
  return cleanDefaults(getStorageItem(KEY));
}

export function saveDefaults(defaults, dispatch) {
  setStorageItem(KEY, cleanDefaults(defaults), dispatch);
}
