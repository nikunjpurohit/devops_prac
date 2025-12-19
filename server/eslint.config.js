module.exports = [
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    }, // only check .js files in server directory
    rules: {
      semi: 'error', //force semicolons
      'no-unused-vars': 'warn', //warn if variables are unused
    },
  },
];
