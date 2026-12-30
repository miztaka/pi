import { lazyApi } from "./lazy.js";
let bedrockModuleLoader;
/**
 * Overrides the dynamically imported bedrock implementation. Used by the Bun
 * binary build, where the variable-specifier import cannot be bundled; the
 * build registers a statically imported module instead.
 */
export function setBedrockProviderModule(module) {
    bedrockModuleLoader = async () => module;
}
/**
 * Overrides how the bedrock implementation is imported, loaded on the first
 * bedrock request. Used by Node bundles that split at dynamic imports (see
 * `@earendil-works/pi-ai/lazy-bedrock-provider`): the loader's literal
 * `import()` lets the bundler keep the implementation in a lazy chunk.
 */
export function setBedrockProviderLoader(load) {
    bedrockModuleLoader = load;
}
export const bedrockConverseStreamApi = () => lazyApi(async () => bedrockModuleLoader
    ? await bedrockModuleLoader()
    : (await import("./bedrock-converse-stream.js")));
//# sourceMappingURL=bedrock-converse-stream.lazy.js.map