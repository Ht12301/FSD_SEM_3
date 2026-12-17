import express from "express";
import connectDB from "./config/db.js";
import employeeRoutes from "./routes/employee.routes.js";

const app = express();

app.use(express.json());
app.use("/api/employees", employeeRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
