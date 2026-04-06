const Record = require("../models/Record");

// 🔹 CREATE RECORD
exports.createRecord = async (req, res) => {
  try {
    const { amount, type, category, date, notes } = req.body;

    if (!amount || !type || !category) {
      return res.status(400).json({ message: "Amount, type, and category are required" });
    }

    const record = new Record({
      amount,
      type,
      category,
      date: date || Date.now(),
      notes,
      createdBy: req.user.id, // from auth middleware
    });

    await record.save();
/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Update a record by ID
 * @param {string} req.params.id - the ID of the record to update
 * @param {object} req.body - the updated record data
 * @returns {object} the updated record
 */
/*******  6c3cf504-8665-48f0-8ebe-a104f4975b44  *******/    res.status(201).json({ message: "Record created", record });
  } catch (err) {
    console.error("Create Record Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// 🔹 GET ALL RECORDS (with optional filtering)
exports.getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;
    const filter = { createdBy: req.user.id };

    if (type) filter.type = type;
    if (category) filter.category = category;
    if (startDate || endDate) filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);

    const records = await Record.find(filter).sort({ date: -1 });
    res.json({ records });
  } catch (err) {
    console.error("Get Records Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// 🔹 GET SINGLE RECORD
exports.getRecordById = async (req, res) => {
  try {
    const record = await Record.findOne({ _id: req.params.id, createdBy: req.user.id });
    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json({ record });
  } catch (err) {
    console.error("Get Record Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// 🔹 UPDATE RECORD
exports.updateRecord = async (req, res) => {
  try {
    const updated = await Record.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.id },
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Record not found or not authorized" });
    res.json({ message: "Record updated", record: updated });
  } catch (err) {
    console.error("Update Record Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// 🔹 DELETE RECORD
exports.deleteRecord = async (req, res) => {
  try {
    const deleted = await Record.findOneAndDelete({ _id: req.params.id, createdBy: req.user.id });
    if (!deleted) return res.status(404).json({ message: "Record not found or not authorized" });
    res.json({ message: "Record deleted" });
  } catch (err) {
    console.error("Delete Record Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


// Dashboard summary for logged-in user
exports.getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    // Filter records owned by user (admins can pass 'all' to get all records)
    const match = req.user.role === "admin" ? {} : { createdBy: userId };

    const records = await Record.find(match);

    const summary = {
      totalIncome: 0,
      totalExpense: 0,
      balance: 0,
      categoryTotals: {},
      monthlyStats: {}, // { "2026-04": { income, expense } }
    };

    records.forEach(r => {
      if (r.type === "income") summary.totalIncome += r.amount;
      else if (r.type === "expense") summary.totalExpense += r.amount;

      // Category totals
      if (!summary.categoryTotals[r.category]) summary.categoryTotals[r.category] = 0;
      summary.categoryTotals[r.category] += r.amount;

      // Monthly stats
      const month = r.date.toISOString().slice(0, 7); // YYYY-MM
      if (!summary.monthlyStats[month]) summary.monthlyStats[month] = { income: 0, expense: 0 };
      if (r.type === "income") summary.monthlyStats[month].income += r.amount;
      else summary.monthlyStats[month].expense += r.amount;
    });

    summary.balance = summary.totalIncome - summary.totalExpense;

    res.json({ summary });

  } catch (err) {
    console.error("Dashboard Summary Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};