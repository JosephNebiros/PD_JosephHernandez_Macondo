const express = require('express');
const router = express.Router();
const { convertExcelToCsv, parseCsvToJson } = require('../utils/excelparser');
const fs = require('fs');
const path = require('path');
const db = require('../config/db');

// Endpoint to handle Excel upload and bulk load
router.post('/upload', async (req, res) => {
  if (!req.files || !req.files.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const excelFile = req.files.file;
  const uploadPath = path.join(__dirname, '../../data', excelFile.name);
  
  try {
    // Save uploaded file
    await excelFile.mv(uploadPath);
    
    // Convert to CSV
    const csvPath = path.join(__dirname, '../../data/transactions.csv');
    const conversion = convertExcelToCsv(uploadPath, csvPath);
    
    if (!conversion.success) {
      return res.status(500).json({ error: conversion.message });
    }
    
    // Parse CSV
    const transactions = parseCsvToJson(csvPath);
    
    // Insert into database (simplified example)
    for (const transaction of transactions) {
      // Actual implementation would include validation and relational inserts
      await db.query(
        `INSERT INTO transactions SET ?`, 
        transaction
      );
    }
    
    res.json({ message: 'Bulk load completed successfully', count: transactions.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;