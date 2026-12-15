import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: { coverage: {
        provider: 'v8', reporter: ["text", "lcov"],
        reportsDirectory: "coverage", include: ["src/**/*.js"],
        exclude: ["src/server.js"],
// server.js excluded because it is not tested and does not contain any logic, only a call to app.listen()
        tresholds: { lines: 80, functions: 80, statements: 80 }
    }}
});