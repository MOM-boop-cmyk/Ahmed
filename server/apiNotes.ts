import type { Edition, MinecraftVersionSpec } from '../src/types.ts';

export const API_NOTES_BY_RANGE: Record<string, string> = {
  java_26_era: `Java 26.x Era (26.1 -> 26.3+):
- Year-based versioning: use exact year-based version (e.g., 26.3) and never invent 1.22.
- Requires Java 21+ runtime.
- Data Packs use singular directories: function/, recipe/, loot_table/, advancement/, predicate/.
- Items use Data Components (minecraft:custom_data, minecraft:max_stack_size, minecraft:tool) instead of legacy NBT tags.
- Recipe JSON uses "id" inside "result" object (not "item").`,

  java_1_21: `Java 1.21.x (1.21 -> 1.21.11):
- Requires Java 21 runtime.
- Data Pack folder names are SINGULAR: function/, recipe/, loot_table/, advancement/, structure/.
- Item syntax uses Data Components: give @s diamond_sword[custom_name='"Blade"'].
- Fabric/NeoForge use Registry.register / DeferredRegister.Items with ResourceKey-backed IDs (mandatory in 1.21.2+ for Item.Properties().setId(...)).`,

  java_1_20_5_plus: `Java 1.20.5 - 1.20.6:
- Transition to Java 21 and Item Components replacing legacy {NBT} strings in commands and recipes.
- Data Pack folders are still plural (functions/, recipes/) until 1.21.`,

  java_1_16_to_1_20_4: `Java 1.16.5 - 1.20.4:
- Uses Java 8 (1.16.5) or Java 17 (1.17 - 1.20.4).
- Data Pack folders are PLURAL: functions/, recipes/, loot_tables/, advancements/.
- Commands and recipes use legacy {NBT} syntax (e.g., result.item instead of result.id).
- Forge uses ForgeRegistries + @Mod; Fabric uses FabricItemSettings.`,

  java_1_13_to_1_15: `Java 1.13 - 1.15.2:
- Flattening update: numeric block/item IDs removed, namespaced IDs required.
- Uses Java 8 and plural data pack folders.`,

  java_1_7_to_1_12: `Java 1.7.10 - 1.12.2 (Legacy Forge):
- Java 8 required. Fabric/NeoForge/Quilt do NOT exist for this range; ONLY Forge is supported.
- Data Packs do NOT exist before 1.13 (pack_format 3 is Resource Pack only). If user selects Data Pack on <= 1.12.2, warn and provide Resource Pack or Forge Mod alternative.
- 1.7.10 uses GameRegistry.registerItem without JSON blockstates/recipes; 1.12.2 uses RegistryEvent.Register<Item> and JSON recipes.`,

  java_archived: `Archived Classic/Alpha/Beta:
- Mod code generation is not supported for pre-1.0 archived builds. Explain clearly and recommend upgrading to 1.20.1, 1.21.1, or 26.3.`,

  bedrock_26_era: `Bedrock 26.x Era (26.0, 26.10 -> 26.66+):
- Display versions follow 26.0, 26.10..26.66; internal manifest min_engine_version uses [1, 26, <minor>].
- Script API uses @minecraft/server 2.x stable (system.runInterval, world.afterEvents, ItemComponentTypes).
- Custom items & blocks use format_version 1.21.50+ / 1.26.0 with minecraft:custom_components v2 (avoid deprecated Holiday Creator Features / events block).`,

  bedrock_1_21: `Bedrock 1.21.x:
- Script API @minecraft/server 1.14.0+ (world.beforeEvents.itemUse, system.run).
- Use minecraft:custom_components instead of deprecated minecraft:on_use events in item/block JSONs.
- Behavior & Resource manifests require format_version: 2 with UUID v4 dependencies.`,

  bedrock_1_19_to_1_20: `Bedrock 1.19.x - 1.20.x:
- Script API @minecraft/server 1.3.0 - 1.11.0.
- Recipes require "format_version": "1.20.10" with "unlock" array.`,

  bedrock_legacy: `Bedrock Legacy (< 1.19):
- Script API (@minecraft/server) is NOT stable; prefer JSON entities/items/recipes or GameTest framework.`,
};

export function getApiNotesForVersion(spec: MinecraftVersionSpec): string {
  const baseNotes = API_NOTES_BY_RANGE[spec.apiNotesRangeId] ?? '';
  const compatibilitySummary =
    spec.edition === 'java'
      ? `Compatibility Matrix: JDK ${spec.javaRuntime ?? 21}, dataPackFormat=${
          spec.dataPackFormat ?? spec.packFormat
        }, resourcePackFormat=${spec.resourcePackFormat ?? spec.packFormat}, loaders=${Object.keys(
          spec.loaders || {}
        ).join(', ') || 'none'}`
      : `Compatibility Matrix: min_engine_version=${JSON.stringify(
          spec.bedrockEngineVersion ?? [1, 21, 0]
        )}, format_version=${spec.bedrockFormatVersion ?? spec.id}, @minecraft/server=${
          spec.scriptApiVersion ?? '1.14.0'
        }, toggles=${(spec.experimentalToggles || []).join(', ') || 'none'}`;

  const tierRule =
    spec.supportTier === 'legacy'
      ? 'SUPPORT TIER 3 (LEGACY): Keep mechanics compatible with this legacy API. If the user asks for a modern feature unavailable in this version, explain the limitation in compatibilityNote and propose upgrading or a compatible workaround.'
      : spec.supportTier === 'experimental'
      ? 'SUPPORT TIER 4 (EXPERIMENTAL): Include a clear warning in compatibilityNote that snapshot/preview APIs may change before release.'
      : spec.supportTier === 'archived'
      ? 'ARCHIVED BUILD: Do not fabricate mod code; explain in compatibilityNote why generation is unsupported and suggest a modern version.'
      : '';

  return `${baseNotes}\n${compatibilitySummary}\n${tierRule}`.trim();
}

export function buildVersionDiffNotes(
  fromSpec: MinecraftVersionSpec,
  toSpec: MinecraftVersionSpec
): string {
  const changes: string[] = [
    `Source Version: ${fromSpec.id} (${fromSpec.supportTier}) -> Target Version: ${toSpec.id} (${toSpec.supportTier})`,
  ];

  if (fromSpec.edition === 'java' && toSpec.edition === 'java') {
    changes.push(
      `pack_format: data ${fromSpec.dataPackFormat ?? fromSpec.packFormat} -> ${
        toSpec.dataPackFormat ?? toSpec.packFormat
      }, resource ${fromSpec.resourcePackFormat ?? fromSpec.packFormat} -> ${
        toSpec.resourcePackFormat ?? toSpec.packFormat
      }`
    );
    changes.push(
      `Java Runtime: ${fromSpec.javaRuntime ?? 17} -> ${toSpec.javaRuntime ?? 21}`
    );
    if ((fromSpec.dataPackFormat ?? 0) < 48 && (toSpec.dataPackFormat ?? 0) >= 48) {
      changes.push(
        'CRITICAL MIGRATION: Rename plural data pack folders (functions, recipes, loot_tables, advancements) to SINGULAR (function, recipe, loot_table, advancement).'
      );
    }
    if ((fromSpec.dataPackFormat ?? 0) < 41 && (toSpec.dataPackFormat ?? 0) >= 41) {
      changes.push(
        'CRITICAL MIGRATION: Convert legacy item NBT strings and recipe result.item to 1.20.5+ Item Data Components and result.id.'
      );
    }
  } else if (fromSpec.edition === 'bedrock' && toSpec.edition === 'bedrock') {
    changes.push(
      `min_engine_version: ${JSON.stringify(
        fromSpec.bedrockEngineVersion
      )} -> ${JSON.stringify(toSpec.bedrockEngineVersion)}`
    );
    changes.push(
      `@minecraft/server: ${fromSpec.scriptApiVersion ?? '1.11.0'} -> ${
        toSpec.scriptApiVersion ?? '2.0.0'
      }`
    );
    changes.push(
      'Migrate deprecated item/block event triggers to minecraft:custom_components if targeting 1.21+ or 26.x.'
    );
  }

  changes.push(`Target API Notes:\n${getApiNotesForVersion(toSpec)}`);
  return changes.join('\n');
}

export const SQL_DATABASE_SCHEMA = `-- ModCraft (modcraft.app) Version & Compatibility Database Schema (PostgreSQL / SQLite)

CREATE TABLE IF NOT EXISTS versions (
  id TEXT PRIMARY KEY,                      -- e.g. 'java:26.3', 'bedrock:26.66'
  edition TEXT NOT NULL CHECK (edition IN ('java', 'bedrock')),
  version_code TEXT NOT NULL,               -- e.g. '26.3', '1.21.11', '26.66'
  label TEXT NOT NULL,
  release_type TEXT NOT NULL,               -- 'release' | 'snapshot' | 'preview' | 'archived'
  release_date TEXT NOT NULL,
  support_tier TEXT NOT NULL,               -- 'full' | 'stable' | 'legacy' | 'experimental' | 'archived'
  is_latest BOOLEAN DEFAULT FALSE,
  is_popular BOOLEAN DEFAULT FALSE,
  is_new BOOLEAN DEFAULT FALSE,
  pack_format INTEGER NOT NULL,
  data_pack_format INTEGER,
  resource_pack_format INTEGER,
  java_runtime INTEGER,
  bedrock_engine_version TEXT,              -- JSON array e.g. '[1, 26, 66]'
  script_api_version TEXT,
  api_notes_range_id TEXT NOT NULL,
  success_rate REAL DEFAULT 100.0,
  last_tested_at TEXT,
  source TEXT NOT NULL DEFAULT 'seed',
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS loaders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  version_id TEXT NOT NULL REFERENCES versions(id) ON DELETE CASCADE,
  loader_name TEXT NOT NULL CHECK (loader_name IN ('fabric', 'forge', 'neoforge', 'quilt')),
  loader_version TEXT NOT NULL,
  api_version TEXT,
  mappings TEXT NOT NULL,                   -- Official Mojang | Yarn | Parchment | MCP
  gradle_template_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS compatibility (
  version_id TEXT PRIMARY KEY REFERENCES versions(id) ON DELETE CASCADE,
  experimental_toggles TEXT,                -- JSON array for Bedrock
  supported_outputs TEXT NOT NULL,          -- JSON array e.g. '["datapack","mod","shader"]'
  api_notes TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS templates (
  id TEXT PRIMARY KEY,                      -- e.g. 'gradle_fabric_26x', 'bedrock_addon_26x'
  edition TEXT NOT NULL,
  output_type TEXT NOT NULL,
  min_version TEXT NOT NULL,
  max_version TEXT,
  files_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);`;
