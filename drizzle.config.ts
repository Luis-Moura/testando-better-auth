import { env } from "@/env";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
	dialect: "postgresql",
	schema: "./src/database/schema/**",
	out: "./src/database/migrations",
	dbCredentials: {
		url: env.DATABASE_URL,
	},
	casing: "snake_case",
});
