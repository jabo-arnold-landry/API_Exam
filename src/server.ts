import app from "./app";
import { prismaInstance } from "./config/prisma";

async function startServer() {
  try {
    //staring Prisma
    await prismaInstance.$connect();
    console.log("the database is connected");

    //start  server
    app.listen(process.env.PORT, () =>
      console.log(`The server is running on port ${process.env.PORT}`),
    );
  } catch (error) {
    console.error(`something went wrong `, error);
    process.exitCode = 1;
  }
}

startServer();
