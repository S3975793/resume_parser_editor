import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
    resolve: {
        alias: {
            "@": fileURLToPath(
                new URL("./src", import.meta.url)
            ),
        },
    },

    oxc: {
        jsx: {
            runtime: "automatic",
        },
    },

    test: {
        environment: "node",
        include: ["tests/**/*.test.ts"],

        coverage: {
            provider: "v8",
            reporter: ["text", "html", "lcov"],
            include: [
                "src/lib/**/*.ts",
                "src/schemas/**/*.ts",
            ],
        },
    },
});
