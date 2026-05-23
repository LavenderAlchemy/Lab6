export default class ExpenseView {
  constructor() {
    this.app = document.querySelector(".expense-list");
    this.form = document.querySelector(".expense-form");
    this.descriptionInput = document.getElementById("description");
    this.amountInput = document.getElementById("amount");
  }

  get description() {
    return this.descriptionInput.value.trim();
  }

  get amount() {
    return this.amountInput.value.trim();
  }

  resetForm() {
    this.form.reset();
  }

  displayExpenses(expenses) {
    this.app.innerHTML = expenses.map((expense, i) => `
      <div class="list-group-item d-flex justify-content-between align-items-center" data-index="${i}">
        <div>
          <h5>${expense.description}</h5>
          <span class="badge bg-success">$${expense.amount}</span>
        </div>
        <button name="deleteExpense" class="btn btn-sm btn-danger">
          <i class="bi-trash"></i>
        </button>
      </div>
    `).join("");
  }

  onAddExpense(handler) {
  this.form.addEventListener("submit", e => {
    e.preventDefault();

    if (!this.form.checkValidity()) {
      this.form.reportValidity();
      return;
    }

    handler(this.description, this.amount);
    this.resetForm();
  });
}

  onDeleteExpense(handler) {
    this.app.addEventListener("click", e => {
      const btn = e.target.closest('button[name="deleteExpense"]');
      if (!btn) return;
      const index = parseInt(btn.closest("[data-index]").dataset.index);
      handler(index);
    });
  }
}