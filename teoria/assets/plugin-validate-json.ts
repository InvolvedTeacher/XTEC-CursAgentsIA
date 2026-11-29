// .agents/plugins/validate-json.ts
// Eina pròpia d'OpenCode 2: valida que un arxiu JSON es pot llegir.
import { Plugin } from "@opencode/plugin"
import { readFile } from "node:fs/promises"

export default Plugin.define({
  id: "validate-json",
  async setup(ctx) {
    await ctx.tool.transform((editor) => {
      editor.add({
        name: "validate_json",
        description: "Validate that a JSON file parses correctly",
        input: {
          type: "object",
          properties: { path: { type: "string", description: "Path to the JSON file" } },
          required: ["path"],
          additionalProperties: false,
        },
        async execute(input) {
          const { path } = input as { path: string }
          JSON.parse(await readFile(path, "utf8"))
          return { content: `${path} is valid JSON` }
        },
      })
    })
  },
})
