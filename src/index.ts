import { page } from "./page.ts";

export default {
	fetch(request: Request): Response {
		const { pathname } = new URL(request.url);

		if (pathname !== "/") {
			return new Response("Not found", {
				status: 404,
				headers: { "content-type": "text/plain; charset=utf-8" },
			});
		}

		return new Response(page, {
			headers: {
				"content-type": "text/html; charset=utf-8",
				"cache-control": "public, max-age=0, must-revalidate",
			},
		});
	},
} satisfies ExportedHandler;
