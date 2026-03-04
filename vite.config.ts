import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit(),
		{
			name: 'preview-cache-headers',
			configurePreviewServer(server) {
				server.middlewares.use((req, res, next) => {
					const url = (req as { url?: string }).url ?? '';
					if (url.startsWith('/_app/immutable/') || url.startsWith('/images/')) {
						res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
					} else if (url === '/favicon.png') {
						res.setHeader('Cache-Control', 'public, max-age=604800');
					}
					next();
				});
			}
		}
	]
});
