export default class ExpenseModel {
  constructor() {
    try {
      const savedExpenses = JSON.parse(localStorage.getItem("expenses"));

      if (!Array.isArray(savedExpenses) || !this.allValid(savedExpenses)) {
        throw new Error("Invalid expense payload");
      }

      this.expenses = savedExpenses;
    } catch (e) {
      this.expenses = [
        { description: "Coffee", amount: "4.50" },
        { description: "Lunch", amount: "12.00" }
      ];
      this.commit(this.expenses);
    }
  }

  isValidExpense(expense) {
    return (
      typeof expense === "object" &&
      expense !== null &&
      typeof expense.description === "string" &&
      typeof expense.amount === "string"
    );
  }

  allValid(expenses) {
    return expenses.every(e => this.isValidExpense(e));
  }

  commit(expenses) {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    if (this.onExpenseListChanged) {
      this.onExpenseListChanged(expenses);
    }
  }

  subscribeExpenseListChanged(callback) {
    this.onExpenseListChanged = callback;
  }

  addExpense(description, amount) {
    this.expenses.push({ description, amount });
    this.commit(this.expenses);
  }

  deleteExpense(index) {
    this.expenses.splice(index, 1);
    this.commit(this.expenses);
  }
}