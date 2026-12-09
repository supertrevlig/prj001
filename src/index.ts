export default {
	fetch(): Response {
		return new Response("Not found", {
			status: 404,
			headers: { "content-type": "text/plain; charset=utf-8" },
		});
	},
} satisfies ExportedHandler;
