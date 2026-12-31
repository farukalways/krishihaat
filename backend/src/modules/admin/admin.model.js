// সব dashboard একই collection ব্যবহার করে, তাই schema এক জায়গায় রাখা হয়েছে
const { User, Crop, Batch, Payment } = require("../operator/operator.model.js");

module.exports = { User, Crop, Batch, Payment };
