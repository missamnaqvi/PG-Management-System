import userRoutes from "./userRoutes.js";
import residentRoutes from "./residentRoutes.js";
import authMiddleware from "../middlewares/authMiddleware.js";

export const initializeRoutes = (app) => {
  app.use("/api/users", userRoutes); // Users routes
  app.use("/api/residents", residentRoutes); // Register resident-related routes with auth middleware

  // Catch-all for undefined routes
  app.get("/", (req, res) => {
    res.send("Hello World!");
  });

  app.use((req, res) => {
    res.status(404).json({
      message: "Route Not Found",
      path: req.path,
    });
  });
};
