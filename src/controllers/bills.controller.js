import Bill from "../models/Bill.js";

/**
 * GET /bills/latest
 * Get the latest bill for a user.
 * Access: Authenticated User
 */
export const getLatestBill = async (req, res) => {
  try {
    const userId = req.user.id;
    const { billType } = req.query; // optional filter

    const query = { userId };
    if (billType) {
      query.billType = billType;
    }

    // Find the most recent unpaid bill
    const bill = await Bill.findOne(query)
      .sort({ dueDate: -1 });

    if (!bill) {
      return res.status(404).json({ message: "No bills found" });
    }

    res.json(bill);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
