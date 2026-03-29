import { defineConfig } from 'i18next-cli'

export default defineConfig({
  locales: ['en', 'ru'],
  extract: {
    input: 'src/**/*.ts',
    output: 'locales/{{language}}/{{namespace}}.yaml',
    defaultValue: ''
  }
})
