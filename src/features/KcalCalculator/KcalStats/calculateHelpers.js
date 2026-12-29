// ----- HELPER FUNCTIONS TO CALUCLATE NUTRITION STATS -----

const UNDERWEIGHT_BMI = 18.5;

// function to calculate BMI
export function calculateBMI(dataStats) {
  // FORMULA to Calculate Body Mass Index:
  // BMI = weight / (height * height)

  // transform cm height in m
  const heightMeters = dataStats.height / 100;

  // calculate the actual BMI
  const correctBMI = dataStats.weight / (heightMeters * heightMeters);

  return correctBMI;
}

// function to calculate BMR
export function calculateBMR(dataStats) {
  // FORMULA to Calculate Basal Metabolic Rate (BMR)
  // For men: BMR = (10 * weight in kg) + (6.25 * height in cm) - (5 * age in years) + 5
  // For women: BMR = (10 * weight in kg) + (6.25 * height in cm) - (5 * age in years) - 161

  const wightKg = dataStats.weight;
  const heightCm = dataStats.height;
  const ageYears = dataStats.age;

  const neutralBMR = 10 * wightKg + 6.25 * heightCm - 5 * ageYears;
  let correctBMR;

  if (dataStats.gender === `male`) correctBMR = neutralBMR + 5;
  if (dataStats.gender === `female`) correctBMR = neutralBMR - 161;

  return Math.round(correctBMR);
}

// PAL = total daily energy / BMR (FAO/WHO/UNU 2001), so the result already
// includes the energy used for digestion (TEF): nothing is added for it.
export function calculateTDEE(bmr, pal) {
  return bmr * pal;
}

// Calories for the chosen goal. The reduction is a general estimate: it never goes
// below the BMR and is not applied to people who are already underweight.
export function calculateGoalKcal(tdee, bmr, bmi, goal) {
  if (goal !== "weight" || bmi < UNDERWEIGHT_BMI) return tdee;
  return Math.max(tdee - 500, bmr);
}

export function calculateStats(data) {
  const bmi = calculateBMI(data);
  const bmr = calculateBMR(data);
  const tdee = calculateTDEE(bmr, data.pal);
  const isUnderweight = bmi < UNDERWEIGHT_BMI;
  const goalKcal = calculateGoalKcal(tdee, bmr, bmi, data.goal);
  // without a reduction the split is the one for keeping the weight
  const goal =
    data.goal === "weight" && isUnderweight ? "maintenance" : data.goal;
  return {
    bmi,
    bmr,
    tdee,
    goalKcal,
    isUnderweight,
    macros: calculateMacronutrientDistribution({ goal }, goalKcal),
  };
}

// function to calculate Macronutrient Distribution
export function calculateMacronutrientDistribution(data, kcal) {
  // Default percentages
  let carbsPercentage;
  let proteinPercentage;
  let fatPercentage;

  // Set percentages based on user's goal
  if (data.goal === "weight") {
    carbsPercentage = 0.4; // 40% carbs
    proteinPercentage = 0.35; // 35% protein
    fatPercentage = 0.25; // 25% fat
  } else if (data.goal === "muscle") {
    carbsPercentage = 0.5; // 50% carbs
    proteinPercentage = 0.3; // 30% protein
    fatPercentage = 0.2; // 20% fat
  } else if (data.goal === "maintenance") {
    carbsPercentage = 0.5; // 50% carbs
    proteinPercentage = 0.2; // 20% protein
    fatPercentage = 0.3; // 30% fat
  }

  // Calculate actual grams of macronutrients
  const carbsGrams = (kcal * carbsPercentage) / 4;
  const proteinGrams = (kcal * proteinPercentage) / 4;
  const fatGrams = (kcal * fatPercentage) / 9;

  // Return the calculated distribution
  return {
    carbs: Math.round(carbsGrams),
    proteins: Math.round(proteinGrams),
    fats: Math.round(fatGrams),
  };
}
