export const page = String.raw`<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
		<meta name="theme-color" content="#060913" />
		<meta
			name="description"
			content="A friendly humanoid robot on a colorful gradient background."
		/>
		<title>Robot</title>
		<link
			rel="icon"
			href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='46' fill='%23060913'/%3E%3Ccircle cx='35' cy='45' r='9' fill='%2367e8f9'/%3E%3Ccircle cx='65' cy='45' r='9' fill='%2367e8f9'/%3E%3Crect x='32' y='66' width='36' height='7' rx='3.5' fill='%23a78bfa'/%3E%3C/svg%3E"
		/>
		<style>
			:root {
				color-scheme: dark;
			}

			* {
				box-sizing: border-box;
			}

			html,
			body {
				height: 100%;
			}

			html {
				background-color: #060913;
			}

			/* Fine engineering grid, faded toward the edges. */
			html::before {
				content: "";
				position: fixed;
				inset: 0;
				z-index: 0;
				background-image:
					linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
					linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
				background-size: 72px 72px;
				mask-image: radial-gradient(ellipse at center, #000 0%, transparent 78%);
				-webkit-mask-image: radial-gradient(
					ellipse at center,
					#000 0%,
					transparent 78%
				);
				pointer-events: none;
			}

			body {
				margin: 0;
				overflow: hidden;
				display: grid;
				place-items: center;
				background:
					radial-gradient(120% 90% at 50% 115%, #131a33 0%, transparent 60%),
					radial-gradient(90% 70% at 50% -10%, #0d1730 0%, transparent 65%),
					linear-gradient(180deg, #070b16 0%, #05070f 100%);
			}

			/* CSS-only aurora: layered radial gradients, slowly drifting. */
			body::before {
				content: "";
				position: fixed;
				inset: -25%;
				z-index: 0;
				background:
					radial-gradient(
						42% 48% at 22% 26%,
						rgba(56, 132, 255, 0.85),
						transparent 70%
					),
					radial-gradient(
						38% 42% at 78% 20%,
						rgba(167, 84, 255, 0.78),
						transparent 70%
					),
					radial-gradient(
						46% 46% at 74% 82%,
						rgba(255, 64, 160, 0.6),
						transparent 72%
					),
					radial-gradient(
						40% 42% at 20% 80%,
						rgba(20, 200, 180, 0.62),
						transparent 72%
					),
					radial-gradient(
						30% 32% at 50% 50%,
						rgba(255, 176, 96, 0.3),
						transparent 75%
					);
				filter: blur(55px) saturate(145%);
				mix-blend-mode: screen;
				animation: drift 26s ease-in-out infinite alternate;
				will-change: transform;
				pointer-events: none;
			}

			/* Film grain and vignette, drawn with CSS and an inline SVG. */
			body::after {
				content: "";
				position: fixed;
				inset: 0;
				z-index: 2;
				background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
				background-size: 160px 160px;
				opacity: 0.05;
				mix-blend-mode: overlay;
				pointer-events: none;
			}

			main {
				position: relative;
				z-index: 1;
				display: grid;
				place-items: center;
				width: 100%;
				height: 100%;
				padding: clamp(1rem, 4vmin, 3rem);
				padding-top: max(clamp(1rem, 4vmin, 3rem), env(safe-area-inset-top));
				padding-bottom: max(
					clamp(1rem, 4vmin, 3rem),
					env(safe-area-inset-bottom)
				);
			}

			/* Soft spotlight so the robot feels grounded in the scene. */
			main::before {
				content: "";
				position: absolute;
				z-index: -1;
				width: min(78vmin, 720px);
				aspect-ratio: 1;
				border-radius: 50%;
				background: radial-gradient(
					circle,
					rgba(148, 210, 255, 0.2) 0%,
					rgba(122, 92, 255, 0.12) 42%,
					transparent 68%
				);
				filter: blur(18px);
				pointer-events: none;
			}

			img {
				display: block;
				width: auto;
				height: auto;
				max-width: min(92vw, 760px);
				max-height: min(78vh, 780px);
				object-fit: contain;
				filter: drop-shadow(0 28px 40px rgba(3, 6, 18, 0.55))
					drop-shadow(0 0 46px rgba(103, 232, 249, 0.2));
				animation: float 7s ease-in-out infinite;
				will-change: transform;
				user-select: none;
				-webkit-user-drag: none;
			}

			@keyframes drift {
				0% {
					transform: translate3d(-4%, -3%, 0) scale(1.06) rotate(-2deg);
				}
				50% {
					transform: translate3d(3%, 2%, 0) scale(1.12) rotate(2deg);
				}
				100% {
					transform: translate3d(-2%, 4%, 0) scale(1.04) rotate(-1deg);
				}
			}

			@keyframes float {
				0%,
				100% {
					transform: translate3d(0, -1.1%, 0);
				}
				50% {
					transform: translate3d(0, 1.1%, 0);
				}
			}

			@media (prefers-reduced-motion: reduce) {
				body::before,
				img {
					animation: none;
				}
			}
		</style>
	</head>
	<body>
		<main>
			<img
				src="/robot.webp"
				alt="A friendly humanoid robot with a white shell and glowing cyan eyes"
				width="864"
				height="1152"
				decoding="async"
			/>
		</main>
	</body>
</html>
`;
