const db = require('../config/db');

// 1. Total paid by each customer
exports.getTotalPaidByCustomer = async (req, res) => {
  try {
    const [results] = await db.query(`
      SELECT c.customer_id, c.full_name, SUM(t.amount) AS total_paid
      FROM customers c
      JOIN transactions t ON c.customer_id = t.customer_id
      WHERE t.status = 'Completed'
      GROUP BY c.customer_id
    `);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Pending invoices with customer info
exports.getPendingInvoices = async (req, res) => {
  try {
    const [results] = await db.query(`
      SELECT i.invoice_id, i.invoice_number, 
             (i.billed_amount - i.paid_amount) AS pending_amount,
             c.full_name, c.email, c.phone
      FROM invoices i
      JOIN customers c ON i.customer_id = c.customer_id
      WHERE i.billed_amount > i.paid_amount
    `);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. Transactions by platform
exports.getTransactionsByPlatform = async (req, res) => {
  const { platform } = req.params;
  try {
    const [results] = await db.query(`
      SELECT t.*, c.full_name, i.invoice_number
      FROM transactions t
      JOIN invoices i ON t.invoice_id = i.invoice_id
      JOIN customers c ON t.customer_id = c.customer_id
      WHERE i.platform_name = ?
    `, [platform]);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};