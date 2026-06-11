require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");

const port = process.env.PORT || 3031;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`The server is up at \n http://localhost:${port}`);
    });
  } catch (error) {
    console.error(`Failed to start the application: ${error.message}`);
    process.exit(1);
  }
};

startServer();
