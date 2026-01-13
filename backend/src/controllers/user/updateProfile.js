const pool = require("../../config/db");

const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, location, profile_photo } = req.body;

    const result = await pool.query(
      `UPDATE users
       SET name = COALESCE($1, name),
           location = COALESCE($2, location),
           profile_photo = COALESCE($3, profile_photo),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4
       RETURNING id, name, email, location, profile_photo, role`,
      [name, location, profile_photo, userId]
    );

    res.json({
      message: "Profile updated successfully",
      user: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = updateProfile;
