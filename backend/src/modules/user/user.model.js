// Operator ও User একই collection ব্যবহার করে, তাই schema এক জায়গায় রাখা হয়েছে
const { User, Order, Payment } = require("../operator/operator.model.js");

module.exports = { User, Order, Payment };
