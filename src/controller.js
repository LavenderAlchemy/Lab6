import { searchProduct } from "./api.js";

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

    handleAdd = async (desc, amt) => {
    const apiData = await searchProduct(desc);

    let finalDesc = desc;

    if (apiData) {
        finalDesc = `${apiData.title || desc} ${apiData.brand ? `(${apiData.brand})` : ""}`;
    } else {
        finalDesc = `${desc} (product lookup unavailable)`;
    }

    this.model.addExpense(finalDesc, amt);
};

    handleDelete = (index) => {
        this.model.deleteExpense(index);
    };
}