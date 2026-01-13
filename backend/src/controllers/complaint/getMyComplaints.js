const pool = require("../../config/db");

const getMyComplaints = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT id, title, description, status, created_at
       FROM complaints
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json({ complaints: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = getMyComplaints;
