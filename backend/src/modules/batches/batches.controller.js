const { BatchServices } = require("./batches.service.js");

const getOpenHarvestBatches = async (req, res) => {
  try {
    const limit = Number(req.query.limit) > 0 ? Number(req.query.limit) : 6;
    const batches = await BatchServices.getOpenHarvestBatchesFromDB(limit);

    return res.status(200).json({
      success: true,
      count: batches.length,
      message: "Latest diverse open harvest batches retrieved successfully",
      data: batches,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve open harvest batches",
      error: error.message,
    });
  }
};

const getBatches = async (req, res) => {
  try {
    const result = await BatchServices.getBatchesFromDB(req.query);

    return res.status(200).json({
      success: true,
      count: result.data.length,
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
      filters: result.filters,
      message: "Open harvest batches retrieved successfully",
      data: result.data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve harvest batches",
      error: error.message,
    });
  }
};

const getBatchById = async (req, res) => {
  try {
    const { id } = req.params;
    const { invalidId, data } = await BatchServices.getBatchByIdFromDB(id);

    if (invalidId) {
      return res.status(400).json({
        success: false,
        message: "Invalid batch ID",
      });
    }

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Batch not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Batch details retrieved successfully",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve batch details",
      error: error.message,
    });
  }
};

const BatchControllers = {
  getOpenHarvestBatches,
  getBatches,
  getBatchById,
};

module.exports = { BatchControllers };
