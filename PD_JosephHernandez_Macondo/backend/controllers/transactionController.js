const db = require('../config/db');

// Get all transactions
exports.getAllTransactions = async (req, res) => {
  try {
    const [transactions] = await db.query(`
      SELECT t.*, c.full_name, i.invoice_number 
      FROM transactions t
      JOIN customers c ON t.customer_id = c.customer_id
      JOIN invoices i ON t.invoice_id = i.invoice_id
    `);
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create new transaction
exports.createTransaction = async (req, res) => {
  const { transaction_id, customer_id, invoice_id, transaction_type, status, transaction_date, amount } = req.body;
  
  // Validation
  if (!transaction_id || !customer_id || !invoice_id) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    await db.query(
      `INSERT INTO transactions 
      (transaction_id, customer_id, invoice_id, transaction_type, status, transaction_date, amount) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [transaction_id, customer_id, invoice_id, transaction_type, status, transaction_date, amount]
    );
    res.status(201).json({ message: 'Transaction created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update transaction
exports.updateTransaction = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  try {
    // Build dynamic update query
    const setClause = Object.keys(updates)
      .map(key => `${key} = ?`)
      .join(', ');
    
    const values = [...Object.values(updates), id];
    
    await db.query(
      `UPDATE transactions SET ${setClause} WHERE transaction_id = ?`,
      values
    );
    
    res.json({ message: 'Transaction updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete transaction
exports.deleteTransaction = async (req, res) => {
  const { id } = req.params;
  
  try {
    await db.query('DELETE FROM transactions WHERE transaction_id = ?', [id]);
    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};