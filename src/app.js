require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const { createHandler } = require("graphql-http/lib/use/express");
const schema = require("./schema");
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

async function main() {
  await mongoose.connect(MONGO_URI);

  const app = express();

  app.use(express.json());

  app.use("/graphql", createHandler({ schema }));

  app.listen(PORT, () => {
    console.error("Servidor corriendo");
  });
}

main().catch((error) => {
  console.error("Error al iniciar el servidor", error);

  process.exit(1);
});
