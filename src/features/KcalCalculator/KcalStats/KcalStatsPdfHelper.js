import jsPDF from "jspdf";
import t from "../../../i18n/kcal";
import { formatNumber } from "../../../i18n";

export function generatePDF(userKcalFormData, statsResults, logoPath) {
  const doc = new jsPDF();
  const margin = 20;
  const pageWidth = doc.internal.pageSize.width;
  const lineWidth = pageWidth - margin * 2;
  let currentY = margin;

  // Set default font to Helvetica
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0); // Set text color to black

  // Function to add footer
  const addFooter = () => {
    const pageHeight = doc.internal.pageSize.height;
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text(t.pdf.footer, margin, pageHeight - 10);
  };

  // Create an image element
  const logoImage = new Image();
  logoImage.src = logoPath;

  // Wait for the image to load before proceeding
  logoImage.onload = function () {
    const originalWidth = 1024;
    const originalHeight = 512;
    const desiredWidth = 60; // Adjust this value as needed
    const aspectRatio = originalHeight / originalWidth;
    const desiredHeight = desiredWidth * aspectRatio;

    doc.addImage(
      logoImage,
      "PNG",
      margin,
      currentY,
      desiredWidth,
      desiredHeight
    );
    currentY += desiredHeight + 10;

    // Add title below the logo
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text(t.results.personal, margin, currentY);
    currentY += 10;

    // Add personal details
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`${t.form.gender}: ${t.genders[userKcalFormData.gender]}`, margin, currentY);
    currentY += 10;
    doc.text(`${t.form.age}: ${userKcalFormData.age} ${t.form.years}`, margin, currentY);
    currentY += 10;
    doc.text(`${t.form.height}: ${formatNumber(userKcalFormData.height, 0, 3)} cm`, margin, currentY);
    currentY += 10;
    doc.text(`${t.form.weight}: ${formatNumber(userKcalFormData.weight, 0, 3)} kg`, margin, currentY);
    currentY += 10;
    doc.text(`${t.results.multiplier}: ${formatNumber(userKcalFormData.pal, 0, 3)}`, margin, currentY);
    currentY += 10;
    doc.text(`${t.results.goal}: ${t.goals[userKcalFormData.goal]}`, margin, currentY);
    currentY += 10;

    // Draw a line before kcal stats section
    doc.line(margin, currentY, margin + lineWidth, currentY);
    currentY += 10;

    // Add title for kcal stats
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text(t.results.kcal, margin, currentY);
    currentY += 10;

    // Add kcal stats details
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`${t.results.bmi}: ${formatNumber(statsResults.bmi)}`, margin, currentY);
    currentY += 10;
    doc.text(`${t.results.bmr}: ${formatNumber(statsResults.bmr, 0)} kcal`, margin, currentY);
    currentY += 10;
    doc.text(`${t.results.tdee}: ${formatNumber(statsResults.tdee, 0)} kcal`, margin, currentY);
    currentY += 10;
    if (userKcalFormData.goal === "weight" && !statsResults.isUnderweight) {
      doc.text(
        `${t.results.goalKcal}: ${formatNumber(statsResults.goalKcal, 0)} kcal`,
        margin,
        currentY
      );
      currentY += 10;
    }

    // Draw a line before macronutrient distribution section
    doc.line(margin, currentY, margin + lineWidth, currentY);
    currentY += 10;

    // Add macronutrient distribution section
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(t.results.macros, margin, currentY);
    currentY += 10;

    // Add macronutrient distribution details
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(
      `${t.results.carbs}: ${statsResults.macros.carbs} g`,
      margin,
      currentY
    );
    currentY += 10;
    doc.text(
      `${t.results.proteins}: ${statsResults.macros.proteins} g`,
      margin,
      currentY
    );
    currentY += 10;
    doc.text(
      `${t.results.fats}: ${statsResults.macros.fats} g`,
      margin,
      currentY
    );
    currentY += 10;

    // Warnings: who reads the PDF may not have seen the page
    doc.setFontSize(9);
    const warning =
      userKcalFormData.goal === "weight" && statsResults.isUnderweight
        ? `${t.results.underweightNotice} ${t.disclaimer}`
        : t.disclaimer;
    doc.text(doc.splitTextToSize(warning, lineWidth), margin, currentY);

    // Add footer
    addFooter();

    // Save the PDF
    doc.save(t.pdf.fileName);
  };
}
