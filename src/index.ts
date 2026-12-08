import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import contactsRoutes from "./modules/contacts/contacts.routes";
import authRoutes from "./modules/auth/auth.routes";
import { errorHandler } from "./shared/middleware/error-handler";
import { NotFoundError } from "./shared/errors/custom-errors";

const app = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ success: true, message: "OK" });
});

app.use("/api/auth", authRoutes);

app.use("/api/contacts", contactsRoutes);

app.use((req: Request, res: Response, next: NextFunction) => {
  next(
    new NotFoundError(`Route ${req.route} ${req.originalUrl} was not found`),
  );
});
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
