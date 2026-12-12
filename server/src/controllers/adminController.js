
const { getDashboardStats } = require('../services/adminService');

const getStats = async (req, res) => {
  try {
    const stats = await getDashboardStats();

    return res.status(200).json({
      status: 'success',
      data: stats
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch dashboard statistics'
    });
  }
};

module.exports = { getStats };
