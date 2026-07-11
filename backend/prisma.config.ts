import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",

  datasource: {
    url: "postgresql://postgres:gustaa@localhost:5432/locbrink",
  },
});