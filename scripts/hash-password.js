const bcrypt = require("bcryptjs");

async function hashPassword() {
  const password = "admin123"; // Replace with your password
  const hash = await bcrypt.hash(password, 10);

  console.log("Hashed Password:");
  console.log(hash);
}

hashPassword();