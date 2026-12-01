const weakPasswords = new Set([
  '123456', '12345678', '1234567890', 'admin', 'admin123',
  'karyawan123', 'superadmin', 'password', 'password123', 'qwerty123',
]);

function isAcceptablePassword(value) {
  const password = String(value || '');
  return password.length >= 10 && /[A-Za-z]/.test(password) && /\d/.test(password) &&
    !weakPasswords.has(password.toLowerCase());
}

module.exports = { isAcceptablePassword };
