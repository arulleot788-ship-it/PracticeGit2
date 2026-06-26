/**
 * Centralized test data. Real projects NEVER hardcode usernames/passwords
 * inside test files — they keep data here (or in .env / JSON files) so
 * it's reusable and easy to update in one place.
 */
export const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
  glitch: { username: 'performance_glitch_user', password: 'secret_sauce' },
  invalidPassword: { username: 'standard_user', password: 'wrong_password' },
};

export const checkoutInfo = {
  valid: { firstName: 'Praveen', lastName: 'Kumar', zip: '600001' },
};

export const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTshirt: 'Sauce Labs Bolt T-Shirt',
};
