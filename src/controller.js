export default class ExpenseController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.model.subscribeExpenseListChanged(this.onChange);
    this.view.onAddExpense(this.handleAdd);
    this.view.onDeleteExpense(this.handleDelete);

    this.onChange(this.model.expenses);
  }

  onChange = (expenses) => {
    this.view.displayExpenses(expenses);
  };

  handleAdd = (desc, amt) => {
    this.model.addExpense(desc, amt);
  };

  handleDelete = (index) => {
    this.model.deleteExpense(index);
  };
}