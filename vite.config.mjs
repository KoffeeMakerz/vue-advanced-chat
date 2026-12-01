import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
	plugins: [vue()],
	css: {
		preprocessorOptions: {
			// The styles still use @import; silence that notice until they move to @use.
			scss: { api: 'modern-compiler', silenceDeprecations: ['import'] }
		}
	},
	build: {
		lib: {
			entry: fileURLToPath(new URL('./src/ChatWindow/index.js', import.meta.url)),
			name: 'VueAdvancedChat',
			fileName: format =>
				format === 'es' ? 'vue-advanced-chat.esm.js' : 'vue-advanced-chat.umd.js',
			formats: ['es', 'umd']
		},
		sourcemap: true,
		rollupOptions: {
			// The app provides Vue. lamejs is optional and only loaded when audio recording starts.
			external: ['vue', 'lamejs'],
			output: {
				globals: { vue: 'Vue', lamejs: 'lamejs' },
				// Consumers import the stylesheet as vue-advanced-chat/dist/vue-advanced-chat.css.
				assetFileNames: asset =>
					asset.name === 'style.css' ? 'vue-advanced-chat.css' : asset.name
			}
		}
	},
	test: {
		environment: 'jsdom'
	}
})
