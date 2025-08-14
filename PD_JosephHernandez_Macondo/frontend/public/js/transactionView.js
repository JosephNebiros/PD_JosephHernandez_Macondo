// Transaction View Controller
export default class TransactionView {
  constructor() {
    this.app = document.getElementById('content');
  }

  render(transactions) {
    this.app.innerHTML = `
      <section class="transaction-section">
        <h2>Transaction Management</h2>
        <button id="createTransactionBtn">Create New Transaction</button>
        
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Customer</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${transactions.map(transaction => `
              <tr>
                <td>${transaction.transaction_id}</td>
                <td>${new Date(transaction.transaction_date).toLocaleString()}</td>
                <td>$${transaction.amount.toFixed(2)}</td>
                <td class="status-${transaction.status.toLowerCase()}">${transaction.status}</td>
                <td>${transaction.full_name}</td>
                <td>
                  <button class="edit-btn" data-id="${transaction.transaction_id}">Edit</button>
                  <button class="delete-btn" data-id="${transaction.transaction_id}">Delete</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </section>
    `;
  }

  bindCreateTransaction(handler) {
    document.getElementById('createTransactionBtn').addEventListener('click', handler);
  }

  bindEditTransaction(handler) {
    document.querySelectorAll('.edit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        handler(e.target.dataset.id);
      });
    });
  }

  bindDeleteTransaction(handler) {
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        handler(e.target.dataset.id);
      });
    });
  }
}