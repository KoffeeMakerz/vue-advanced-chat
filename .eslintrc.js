module.exports = {
	root: true,
	// Third-party emoji data, kept as published.
	ignorePatterns: ['src/utils/emojis.js'],
	env: {
		browser: true,
		node: true
	},
	extends: ['standard', 'plugin:vue/vue3-recommended'],
	rules: {
		// Internal component names (Room, Message, Loader) predate this rule.
		'vue/multi-word-component-names': 'off',
		'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
		'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
		'vue/no-unused-properties': [
			'error',
			{
				groups: ['props', 'data', 'computed', 'methods', 'setup'],
				deepData: true
			}
		],
		'no-empty-pattern': 'off',
		'no-unused-vars': 'warn',
		'valid-typeof': 'off',
		indent: 'off',
		'no-tabs': 'off',
		'vue/html-indent': 'off',
		'space-before-function-paren': 'off',
		'vue/max-attributes-per-line': 'off',
		'vue/html-self-closing': [
			'error',
			{
				html: {
					void: 'always',
					normal: 'always',
					component: 'always'
				}
			}
		]
	},
	parserOptions: {
		ecmaVersion: 'latest',
		sourceType: 'module'
	}
}
