const Record = require("../models/Record");

exports.getSummary = async (req, res) => {
  const records = await Record.find();

  const income = records
    .filter(r => r.type === "income")
    .reduce((sum, r) => sum + r.amount, 0);

  const expense = records
    .filter(r => r.type === "expense")
    .reduce((sum, r) => sum + r.amount, 0);

  res.json({
    totalIncome: income,
    totalExpense: expense,
    netBalance: income - expense,
  });
};