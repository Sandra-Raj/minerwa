const bcrypt = require('bcrypt');
const saltRounds = 10;

// To hash password when creating user
const hash = await bcrypt.hash(plainPassword, saltRounds);

// To verify login
const match = await bcrypt.compare(enteredPassword, storedHash);
