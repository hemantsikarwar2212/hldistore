// Shared validators
module.exports = {
  isEmail: (email) => /.+@.+\..+/.test(email),
  isPositive: (num) => num > 0,
};
