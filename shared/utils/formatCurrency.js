// Format currency helper
module.exports = function formatCurrency(amount) {
  return '$' + Number(amount).toFixed(2);
};
