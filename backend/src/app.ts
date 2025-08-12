import express, { Express } from "express";
import dotenv from "dotenv";
import http from "http";
import { UserRoute } from "./frameworks/routes/userRoutes";
import { ConnectDB } from "./frameworks/database/connectDB";
import { AdminRoute } from "./frameworks/routes/adminRoutes";

export class App {
  private app: Express;
  private database: ConnectDB;
  private server!: http.Server;

  constructor() {
    dotenv.config();
    this.app = express();
    this.database = new ConnectDB();
    this.setMiddleWares();
    this.SetUserRoute();
    this.SetAdminRoute()
  }

  private setMiddleWares(): void {
    this.app.use(express.json());
  }

  private SetUserRoute(): void {
    this.app.use("/", new UserRoute().userRouter);
  }
  private SetAdminRoute():void{
    this.app.use("/admin",new AdminRoute().adminRouter);
  }

  public async listen(): Promise<void> {
    const port = process.env.PORT || 1111;

    try {
      await this.database.connect();
      this.server = this.app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
      });
    } catch (error) {
      console.error("Failed to connect to DB:", error);
      process.exit(1);
    }
  }
}

(async () => {
  const app = new App();
  await app.listen();
})();
