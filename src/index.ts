import openapi from "@elysiajs/openapi";
import { Elysia } from "elysia";
import { auth } from "./auth";
import { betterAuthPlugin, OpenAPI } from "./http/plugins/better-auth";
import { z } from "zod";

type User = (typeof auth.$Infer.Session)["user"];

const app = new Elysia()
	.use(
		openapi({
			documentation: {
				components: await OpenAPI.components,
				paths: await OpenAPI.getPaths(),
			},
		})
	)
	.use(betterAuthPlugin)
	.get(
		"/me",
		({ user }) => {
			return user;
		},
		{
			auth: true,
			detail: {
				summary: "busca um usuário autenticado",
				description: "retorna os dados do usuário autenticado",
				tags: ["User"],
			},
			response: {
				200: z.object({
					id: z.string(),
					createdAt: z.date(),
					updatedAt: z.date(),
					email: z.string(),
					emailVerified: z.boolean(),
					name: z.string(),
					image: z.string().nullable().optional(),
				}),
			},
		}
	)
	.listen(3000);

console.log(
	`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port} \n \ndocs: http://localhost:3000/openapi`
);
