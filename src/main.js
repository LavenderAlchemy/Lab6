import ExpenseModel from "./model.js";
import ExpenseView from "./view.js";
import ExpenseController from "./controller.js";

document.addEventListener("DOMContentLoaded", () => {
  new ExpenseController(new ExpenseModel(), new ExpenseView());
});