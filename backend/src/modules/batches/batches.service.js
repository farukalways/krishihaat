const mongoose = require("mongoose");
const { Batch } = require("./batches.model.js");

const escapeRegex = (value = "") =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const SORT_MAP = {
  latest: { createdAt: -1, _id: -1 },
  harvest: { harvestDate: 1, _id: 1 },
  price_asc: { pricePerKg: 1, _id: 1 },
  price_desc: { pricePerKg: -1, _id: -1 },
  available: { availableKg: -1, _id: -1 },
};

const getOpenHarvestBatchesFromDB = async (limit = 6) => {
  const safeLimit =
    Number.isFinite(Number(limit)) && Number(limit) > 0 ? Number(limit) : 6;

  const candidates = await Batch.find({
    status: "open",
    availableKg: { $gt: 0 },
  })
    .sort({ createdAt: -1, _id: -1 })
    .limit(safeLimit * 10)
    .lean();

  const selected = [];
  const selectedIds = new Set();
  const seenCategories = new Set();

  // Pass 1: diversity-first (1 per category)
  for (const batch of candidates) {
    if (selected.length >= safeLimit) break;
    const categoryKey = String(batch.category || "")
      .trim()
      .toLowerCase();
    if (!seenCategories.has(categoryKey)) {
      seenCategories.add(categoryKey);
      selectedIds.add(String(batch._id));
      selected.push(batch);
    }
  }

  // Pass 2: fallback to newest remaining open in-stock batches
  for (const batch of candidates) {
    if (selected.length >= safeLimit) break;
    const idKey = String(batch._id);
    if (!selectedIds.has(idKey)) {
      selectedIds.add(idKey);
      selected.push(batch);
    }
  }

  return selected;
};

const getBatchesFromDB = async (query = {}) => {
  const filter = { status: "open" };

  if (typeof query.search === "string" && query.search.trim()) {
    const safeSearch = escapeRegex(query.search.trim());
    const regex = new RegExp(safeSearch, "i");
    filter.$or = [{ title: regex }, { cropName: regex }];
  }

  if (
    typeof query.category === "string" &&
    query.category.trim() &&
    query.category !== "all"
  ) {
    filter.category = new RegExp(
      `^${escapeRegex(query.category.trim())}$`,
      "i",
    );
  }

  if (
    typeof query.district === "string" &&
    query.district.trim() &&
    query.district !== "all"
  ) {
    filter.district = new RegExp(
      `^${escapeRegex(query.district.trim())}$`,
      "i",
    );
  }

  const sortKey = typeof query.sort === "string" ? query.sort : "latest";
  const sort = SORT_MAP[sortKey] || SORT_MAP.latest;

  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 12, 1), 100);
  const skip = (page - 1) * limit;

  const [batches, total, categories, districts] = await Promise.all([
    Batch.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Batch.countDocuments(filter),
    Batch.distinct("category", { status: "open" }),
    Batch.distinct("district", { status: "open" }),
  ]);

  return {
    data: batches,
    total,
    page,
    limit,
    totalPages: Math.max(Math.ceil(total / limit), 1),
    filters: {
      categories: categories.filter(Boolean).sort((a, b) => a.localeCompare(b)),
      districts: districts.filter(Boolean).sort((a, b) => a.localeCompare(b)),
    },
  };
};

const getBatchByIdFromDB = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return { invalidId: true, data: null };
  }

  const batch = await Batch.findById(id).lean();
  return { invalidId: false, data: batch };
};

const BatchServices = {
  getOpenHarvestBatchesFromDB,
  getBatchesFromDB,
  getBatchByIdFromDB,
};

module.exports = { BatchServices };
