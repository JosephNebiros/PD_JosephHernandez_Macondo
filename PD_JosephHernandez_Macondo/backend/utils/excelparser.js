const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

// Convert Excel to CSV
const convertExcelToCsv = (inputPath, outputPath) => {
  try {
    const workbook = xlsx.readFile(inputPath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const csv = xlsx.utils.sheet_to_csv(worksheet);
    
    fs.writeFileSync(outputPath, csv, 'utf8');
    return { success: true, message: 'Conversion successful' };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// Parse CSV to JSON
const parseCsvToJson = (filePath) => {
  try {
    const file = fs.readFileSync(filePath, 'utf8');
    const lines = file.split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    
    return lines.slice(1).map(line => {
      const values = line.split(',');
      return headers.reduce((obj, header, index) => {
        obj[header] = values[index] ? values[index].trim() : '';
        return obj;
      }, {});
    });
  } catch (error) {
    return { error: error.message };
  }
};

module.exports = { convertExcelToCsv, parseCsvToJson };