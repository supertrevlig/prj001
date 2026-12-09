import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

it("serves the robot page", async () => {
	const response = await exports.default.fetch("https://example.com/");
	expect(response.status).toBe(200);
	expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");

	const html = await response.text();
	expect(html).toContain('src="/robot.webp"');
	expect(html).toContain("color-scheme: dark");
});

it("returns 404 for unknown paths", async () => {
	const response = await exports.default.fetch("https://example.com/missing");
	expect(response.status).toBe(404);
});
