
const sequelize = require("./config/database");

async function testDatabase() {
  try {
    await sequelize.authenticate();
    console.log("✅ MySQL connected successfully!");
  } catch (error) {
    console.error("❌ MySQL connection failed:", error.message);
  } finally {
    await sequelize.close();
  }
}

testDatabase();
