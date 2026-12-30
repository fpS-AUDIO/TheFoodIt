import { getStorageItem, removeStorageItem, setStorageItem } from "../../store/storageHelpers";
import { cleanRecipe } from "./scalerModel";

// Only the recipe on the screen. The archive, with its backup, is the food cost.
const KEY = "TheFoodItScalerRecipe";

export function readRecipe() {
  return cleanRecipe(getStorageItem(KEY));
}

export function saveRecipe(recipe, dispatch) {
  setStorageItem(KEY, recipe, dispatch);
}

export function deleteRecipe() {
  removeStorageItem(KEY);
}
