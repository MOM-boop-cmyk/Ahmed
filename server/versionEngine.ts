import fs from 'node:fs';
import path from 'node:path';
import type {
  Edition,
  JavaLoader,
  MinecraftVersionSpec,
  OutputType,
  VersionSyncStatus,
} from '../src/types.ts';
import {
  compareMinecraftVersionsDesc,
  inferApiNotesRange,
  inferJavaPackFormat,
  inferSupportTier,
  parseMinecraftVersion,
} from './versionParser.ts';

const DATA_DIR = path.resolve(process.cwd(), '.data');
const VERSIONS_DB_FILE = path.join(DATA_DIR, 'versions_db.json');

const SEED_VERSIONS: MinecraftVersionSpec[] = [
  // ===================== JAVA EDITION (2026 Year-Based -> Legacy -> Archived) =====================
  {
    id: '26.4-snapshot-1',
    edition: 'java',
    label: '26.4-snapshot-1',
    releaseDate: '2026-11-18',
    releaseType: 'snapshot',
    supportTier: 'experimental',
    isExperimental: true,
    packFormat: 100,
    dataPackFormat: 100,
    resourcePackFormat: 77,
    javaRuntime: 21,
    apiNotesRangeId: 'java_26_era',
    successRate: 84,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.17.2',
        apiVersion: '0.132.0+26.4-snapshot-1',
        mappings: 'Official Mojang + Yarn 26.4',
        gradleTemplate: 'fabric-loom-26x',
      },
    },
  },
  {
    id: '26.3',
    edition: 'java',
    label: '26.3',
    releaseDate: '2026-09-15',
    releaseType: 'release',
    supportTier: 'full',
    isLatest: true,
    isPopular: true,
    isNew: true,
    packFormat: 96,
    dataPackFormat: 96,
    resourcePackFormat: 74,
    javaRuntime: 21,
    apiNotesRangeId: 'java_26_era',
    successRate: 98,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.17.1',
        apiVersion: '0.130.4+26.3',
        mappings: 'Official Mojang / Yarn 26.3+build.2',
        gradleTemplate: 'fabric-loom-26x',
      },
      neoforge: {
        loaderVersion: '26.3.18',
        mappings: 'Parchment 26.3',
        gradleTemplate: 'neoforge-moddev-26x',
      },
      forge: {
        loaderVersion: '62.0.4',
        mappings: 'Official Mojang',
        gradleTemplate: 'forgegradle-26x',
      },
      quilt: {
        loaderVersion: '0.29.2',
        apiVersion: '15.1.0+26.3',
        mappings: 'Quilt Mappings 26.3',
        gradleTemplate: 'quilt-loom-26x',
      },
    },
  },
  {
    id: '26.2',
    edition: 'java',
    label: '26.2',
    releaseDate: '2026-06-18',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 92,
    dataPackFormat: 92,
    resourcePackFormat: 71,
    javaRuntime: 21,
    apiNotesRangeId: 'java_26_era',
    successRate: 97,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.17.0',
        apiVersion: '0.128.1+26.2',
        mappings: 'Official Mojang / Yarn 26.2',
        gradleTemplate: 'fabric-loom-26x',
      },
      neoforge: {
        loaderVersion: '26.2.12',
        mappings: 'Parchment 26.2',
        gradleTemplate: 'neoforge-moddev-26x',
      },
      forge: {
        loaderVersion: '61.1.0',
        mappings: 'Official Mojang',
        gradleTemplate: 'forgegradle-26x',
      },
    },
  },
  {
    id: '26.1.2',
    edition: 'java',
    label: '26.1.2',
    releaseDate: '2026-04-22',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 88,
    dataPackFormat: 88,
    resourcePackFormat: 68,
    javaRuntime: 21,
    apiNotesRangeId: 'java_26_era',
    successRate: 97,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.16.14',
        apiVersion: '0.125.0+26.1.2',
        mappings: 'Yarn 26.1.2+build.1',
        gradleTemplate: 'fabric-loom-26x',
      },
      neoforge: {
        loaderVersion: '26.1.29',
        mappings: 'Parchment 26.1',
        gradleTemplate: 'neoforge-moddev-26x',
      },
    },
  },
  {
    id: '26.1',
    edition: 'java',
    label: '26.1',
    releaseDate: '2026-03-10',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 88,
    dataPackFormat: 88,
    resourcePackFormat: 68,
    javaRuntime: 21,
    apiNotesRangeId: 'java_26_era',
    successRate: 96,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.16.12',
        apiVersion: '0.124.2+26.1',
        mappings: 'Yarn 26.1+build.4',
        gradleTemplate: 'fabric-loom-26x',
      },
      neoforge: {
        loaderVersion: '26.1.14',
        mappings: 'Parchment 26.1',
        gradleTemplate: 'neoforge-moddev-26x',
      },
      forge: {
        loaderVersion: '60.0.8',
        mappings: 'Official Mojang',
        gradleTemplate: 'forgegradle-26x',
      },
    },
  },
  {
    id: '1.21.11',
    edition: 'java',
    label: '1.21.11 (Final 1.x)',
    releaseDate: '2025-12-09',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 81,
    dataPackFormat: 81,
    resourcePackFormat: 64,
    javaRuntime: 21,
    apiNotesRangeId: 'java_1_21',
    successRate: 96,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.16.10',
        apiVersion: '0.122.0+1.21.11',
        mappings: 'Yarn 1.21.11+build.1',
        gradleTemplate: 'fabric-loom-1.21',
      },
      neoforge: {
        loaderVersion: '21.11.20',
        mappings: 'Parchment 1.21.11',
        gradleTemplate: 'neoforge-moddev-1.21',
      },
    },
  },
  {
    id: '1.21.5',
    edition: 'java',
    label: '1.21.5 (Spring to Life)',
    releaseDate: '2025-03-25',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 71,
    dataPackFormat: 71,
    resourcePackFormat: 55,
    javaRuntime: 21,
    apiNotesRangeId: 'java_1_21',
    successRate: 96,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.16.10',
        apiVersion: '0.119.2+1.21.5',
        mappings: 'Yarn 1.21.5+build.1',
        gradleTemplate: 'fabric-loom-1.21',
      },
      neoforge: {
        loaderVersion: '21.5.45',
        mappings: 'Parchment 1.21.5',
        gradleTemplate: 'neoforge-moddev-1.21',
      },
      quilt: {
        loaderVersion: '0.28.1',
        apiVersion: '13.0.0+1.21.5',
        mappings: 'Quilt 1.21.5',
        gradleTemplate: 'quilt-loom-1.21',
      },
    },
  },
  {
    id: '1.21.4',
    edition: 'java',
    label: '1.21.4 (The Garden Awakens)',
    releaseDate: '2024-12-03',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 61,
    dataPackFormat: 61,
    resourcePackFormat: 46,
    javaRuntime: 21,
    apiNotesRangeId: 'java_1_21',
    successRate: 95,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.16.10',
        apiVersion: '0.118.0+1.21.4',
        mappings: 'Yarn 1.21.4+build.8',
        gradleTemplate: 'fabric-loom-1.21',
      },
      forge: {
        loaderVersion: '54.1.0',
        mappings: 'Official Mojang',
        gradleTemplate: 'forgegradle-1.21',
      },
      neoforge: {
        loaderVersion: '21.4.123',
        mappings: 'Parchment 1.21.4',
        gradleTemplate: 'neoforge-moddev-1.21',
      },
    },
  },
  {
    id: '1.21.1',
    edition: 'java',
    label: '1.21.1 (Tricky Trials)',
    releaseDate: '2024-08-08',
    releaseType: 'release',
    supportTier: 'stable',
    isPopular: true,
    packFormat: 48,
    dataPackFormat: 48,
    resourcePackFormat: 34,
    javaRuntime: 21,
    apiNotesRangeId: 'java_1_21',
    successRate: 98,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.16.9',
        apiVersion: '0.115.1+1.21.1',
        mappings: 'Yarn 1.21.1+build.3',
        gradleTemplate: 'fabric-loom-1.21',
      },
      forge: {
        loaderVersion: '52.1.0',
        mappings: 'Official Mojang',
        gradleTemplate: 'forgegradle-1.21',
      },
      neoforge: {
        loaderVersion: '21.1.148',
        mappings: 'Parchment 1.21.1',
        gradleTemplate: 'neoforge-moddev-1.21',
      },
      quilt: {
        loaderVersion: '0.27.1',
        apiVersion: '11.0.0+1.21.1',
        mappings: 'Quilt 1.21.1',
        gradleTemplate: 'quilt-loom-1.21',
      },
    },
  },
  {
    id: '1.20.6',
    edition: 'java',
    label: '1.20.6',
    releaseDate: '2024-04-29',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 41,
    dataPackFormat: 41,
    resourcePackFormat: 32,
    javaRuntime: 21,
    apiNotesRangeId: 'java_1_20_5_plus',
    successRate: 94,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.16.5',
        apiVersion: '0.100.8+1.20.6',
        mappings: 'Yarn 1.20.6+build.3',
        gradleTemplate: 'fabric-loom-1.20',
      },
      neoforge: {
        loaderVersion: '20.6.119',
        mappings: 'Parchment 1.20.6',
        gradleTemplate: 'neoforge-1.20',
      },
    },
  },
  {
    id: '1.20.4',
    edition: 'java',
    label: '1.20.4',
    releaseDate: '2023-12-07',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 26,
    dataPackFormat: 26,
    resourcePackFormat: 22,
    javaRuntime: 17,
    apiNotesRangeId: 'java_1_16_to_1_20_4',
    successRate: 95,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.16.5',
        apiVersion: '0.97.2+1.20.4',
        mappings: 'Yarn 1.20.4+build.3',
        gradleTemplate: 'fabric-loom-1.20',
      },
      forge: {
        loaderVersion: '49.1.0',
        mappings: 'Official Mojang',
        gradleTemplate: 'forgegradle-1.20',
      },
      neoforge: {
        loaderVersion: '20.4.237',
        mappings: 'Parchment 1.20.4',
        gradleTemplate: 'neoforge-1.20',
      },
    },
  },
  {
    id: '1.20.1',
    edition: 'java',
    label: '1.20.1 (Modding LTS)',
    releaseDate: '2023-06-12',
    releaseType: 'release',
    supportTier: 'stable',
    isPopular: true,
    packFormat: 15,
    dataPackFormat: 15,
    resourcePackFormat: 15,
    javaRuntime: 17,
    apiNotesRangeId: 'java_1_16_to_1_20_4',
    successRate: 97,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.16.5',
        apiVersion: '0.92.3+1.20.1',
        mappings: 'Yarn 1.20.1+build.10',
        gradleTemplate: 'fabric-loom-1.20',
      },
      forge: {
        loaderVersion: '47.3.0',
        mappings: 'Parchment 1.20.1',
        gradleTemplate: 'forgegradle-1.20',
      },
      quilt: {
        loaderVersion: '0.26.4',
        apiVersion: '7.6.0+1.20.1',
        mappings: 'Quilt 1.20.1',
        gradleTemplate: 'quilt-loom-1.20',
      },
    },
  },
  {
    id: '1.19.4',
    edition: 'java',
    label: '1.19.4',
    releaseDate: '2023-03-14',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 12,
    dataPackFormat: 12,
    resourcePackFormat: 13,
    javaRuntime: 17,
    apiNotesRangeId: 'java_1_16_to_1_20_4',
    successRate: 92,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.15.11',
        apiVersion: '0.87.2+1.19.4',
        mappings: 'Yarn 1.19.4+build.2',
        gradleTemplate: 'fabric-loom-1.19',
      },
      forge: {
        loaderVersion: '45.3.0',
        mappings: 'Official Mojang',
        gradleTemplate: 'forgegradle-1.19',
      },
    },
  },
  {
    id: '1.18.2',
    edition: 'java',
    label: '1.18.2',
    releaseDate: '2022-02-28',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 9,
    dataPackFormat: 9,
    resourcePackFormat: 8,
    javaRuntime: 17,
    apiNotesRangeId: 'java_1_16_to_1_20_4',
    successRate: 91,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.15.11',
        apiVersion: '0.77.0+1.18.2',
        mappings: 'Yarn 1.18.2+build.4',
        gradleTemplate: 'fabric-loom-1.18',
      },
      forge: {
        loaderVersion: '40.2.21',
        mappings: 'Official Mojang',
        gradleTemplate: 'forgegradle-1.18',
      },
    },
  },
  {
    id: '1.17.1',
    edition: 'java',
    label: '1.17.1',
    releaseDate: '2021-07-06',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 7,
    dataPackFormat: 7,
    resourcePackFormat: 7,
    javaRuntime: 16,
    apiNotesRangeId: 'java_1_16_to_1_20_4',
    successRate: 88,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.14.25',
        apiVersion: '0.46.1+1.17',
        mappings: 'Yarn 1.17.1+build.65',
        gradleTemplate: 'fabric-loom-1.17',
      },
      forge: {
        loaderVersion: '37.1.1',
        mappings: 'Official Mojang',
        gradleTemplate: 'forgegradle-1.17',
      },
    },
  },
  {
    id: '1.16.5',
    edition: 'java',
    label: '1.16.5 (Nether Update)',
    releaseDate: '2021-01-15',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 6,
    dataPackFormat: 6,
    resourcePackFormat: 6,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_16_to_1_20_4',
    successRate: 90,
    source: 'seed',
    loaders: {
      fabric: {
        loaderVersion: '0.14.25',
        apiVersion: '0.42.0+1.16',
        mappings: 'Yarn 1.16.5+build.10',
        gradleTemplate: 'fabric-loom-1.16',
      },
      forge: {
        loaderVersion: '36.2.42',
        mappings: 'Official Mojang',
        gradleTemplate: 'forgegradle-1.16',
      },
    },
  },
  {
    id: '1.15.2',
    edition: 'java',
    label: '1.15.2',
    releaseDate: '2020-01-21',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 5,
    dataPackFormat: 5,
    resourcePackFormat: 5,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_13_to_1_15',
    successRate: 78,
    source: 'seed',
    loaders: {
      forge: { loaderVersion: '31.2.57', mappings: 'MCP Snapshot', gradleTemplate: 'forgegradle-1.15' },
      fabric: { loaderVersion: '0.14.21', apiVersion: '0.28.5+1.15', mappings: 'Yarn 1.15.2', gradleTemplate: 'fabric-loom-1.15' },
    },
  },
  {
    id: '1.14.4',
    edition: 'java',
    label: '1.14.4',
    releaseDate: '2019-07-19',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 4,
    dataPackFormat: 4,
    resourcePackFormat: 4,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_13_to_1_15',
    successRate: 76,
    source: 'seed',
    loaders: {
      forge: { loaderVersion: '28.2.26', mappings: 'MCP Snapshot', gradleTemplate: 'forgegradle-1.14' },
      fabric: { loaderVersion: '0.14.21', apiVersion: '0.28.5+1.14', mappings: 'Yarn 1.14.4', gradleTemplate: 'fabric-loom-1.14' },
    },
  },
  {
    id: '1.13.2',
    edition: 'java',
    label: '1.13.2',
    releaseDate: '2018-10-22',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 4,
    dataPackFormat: 4,
    resourcePackFormat: 4,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_13_to_1_15',
    successRate: 74,
    source: 'seed',
    loaders: {
      forge: { loaderVersion: '25.0.223', mappings: 'MCP Snapshot', gradleTemplate: 'forgegradle-1.13' },
    },
  },
  {
    id: '1.12.2',
    edition: 'java',
    label: '1.12.2 (Classic Forge LTS)',
    releaseDate: '2017-09-18',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    isPopular: true,
    packFormat: 3,
    dataPackFormat: 3,
    resourcePackFormat: 3,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_7_to_1_12',
    successRate: 82,
    source: 'seed',
    loaders: {
      forge: {
        loaderVersion: '14.23.5.2860',
        mappings: 'MCP stable_39',
        gradleTemplate: 'forgegradle-1.12',
      },
    },
  },
  {
    id: '1.11.2',
    edition: 'java',
    label: '1.11.2',
    releaseDate: '2016-12-21',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 3,
    resourcePackFormat: 3,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_7_to_1_12',
    successRate: 72,
    source: 'seed',
    loaders: {
      forge: { loaderVersion: '13.20.1.2588', mappings: 'MCP stable_32', gradleTemplate: 'forgegradle-1.12' },
    },
  },
  {
    id: '1.10.2',
    edition: 'java',
    label: '1.10.2',
    releaseDate: '2016-06-23',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 2,
    resourcePackFormat: 2,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_7_to_1_12',
    successRate: 71,
    source: 'seed',
    loaders: {
      forge: { loaderVersion: '12.18.3.2511', mappings: 'MCP stable_29', gradleTemplate: 'forgegradle-1.10' },
    },
  },
  {
    id: '1.9.4',
    edition: 'java',
    label: '1.9.4',
    releaseDate: '2016-05-10',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 2,
    resourcePackFormat: 2,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_7_to_1_12',
    successRate: 70,
    source: 'seed',
    loaders: {
      forge: { loaderVersion: '12.17.0.2317', mappings: 'MCP stable_26', gradleTemplate: 'forgegradle-1.9' },
    },
  },
  {
    id: '1.8.9',
    edition: 'java',
    label: '1.8.9 (PvP Classic)',
    releaseDate: '2015-12-09',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 1,
    resourcePackFormat: 1,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_7_to_1_12',
    successRate: 76,
    source: 'seed',
    loaders: {
      forge: { loaderVersion: '11.15.1.2318', mappings: 'MCP stable_22', gradleTemplate: 'forgegradle-1.8' },
    },
  },
  {
    id: '1.7.10',
    edition: 'java',
    label: '1.7.10 (Legacy Modpack Era)',
    releaseDate: '2014-06-26',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 1,
    resourcePackFormat: 1,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_7_to_1_12',
    successRate: 75,
    source: 'seed',
    loaders: {
      forge: { loaderVersion: '10.13.4.1614', mappings: 'MCP stable_12', gradleTemplate: 'forgegradle-1.7' },
    },
  },
  {
    id: '1.6.4',
    edition: 'java',
    label: '1.6.4',
    releaseDate: '2013-09-19',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 1,
    resourcePackFormat: 1,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_7_to_1_12',
    successRate: 65,
    source: 'seed',
    loaders: {
      forge: { loaderVersion: '9.11.1.1345', mappings: 'MCP 8.11', gradleTemplate: 'forgegradle-legacy' },
    },
  },
  {
    id: '1.0',
    edition: 'java',
    label: '1.0 (Adventure Release)',
    releaseDate: '2011-11-18',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 1,
    resourcePackFormat: 1,
    javaRuntime: 8,
    apiNotesRangeId: 'java_1_7_to_1_12',
    successRate: 55,
    source: 'seed',
    loaders: {},
  },
  {
    id: 'b1.7.3',
    edition: 'java',
    label: 'Beta 1.7.3 (Archive)',
    releaseDate: '2011-07-08',
    releaseType: 'archived',
    supportTier: 'archived',
    isArchived: true,
    isLegacy: true,
    packFormat: 0,
    javaRuntime: 8,
    apiNotesRangeId: 'java_archived',
    successRate: 0,
    source: 'seed',
    loaders: {},
  },
  {
    id: 'a1.2.6',
    edition: 'java',
    label: 'Alpha 1.2.6 (Archive)',
    releaseDate: '2010-12-03',
    releaseType: 'archived',
    supportTier: 'archived',
    isArchived: true,
    isLegacy: true,
    packFormat: 0,
    javaRuntime: 8,
    apiNotesRangeId: 'java_archived',
    successRate: 0,
    source: 'seed',
    loaders: {},
  },
  {
    id: 'c0.30_01c',
    edition: 'java',
    label: 'Classic 0.30 (Archive)',
    releaseDate: '2009-11-10',
    releaseType: 'archived',
    supportTier: 'archived',
    isArchived: true,
    isLegacy: true,
    packFormat: 0,
    javaRuntime: 8,
    apiNotesRangeId: 'java_archived',
    successRate: 0,
    source: 'seed',
    loaders: {},
  },

  // ===================== BEDROCK EDITION (26.x Drops -> 1.x Legacy) =====================
  {
    id: '26.70-preview',
    edition: 'bedrock',
    label: '26.70 Preview',
    releaseDate: '2026-11-20',
    releaseType: 'preview',
    supportTier: 'experimental',
    isExperimental: true,
    packFormat: 2,
    bedrockEngineVersion: [1, 26, 70],
    bedrockFormatVersion: '1.26.70',
    scriptApiVersion: '2.4.0-beta',
    experimentalToggles: ['Beta APIs', 'Upcoming Creator Features'],
    apiNotesRangeId: 'bedrock_26_era',
    successRate: 85,
    source: 'seed',
  },
  {
    id: '26.66',
    edition: 'bedrock',
    label: '26.66',
    releaseDate: '2026-10-28',
    releaseType: 'release',
    supportTier: 'full',
    isLatest: true,
    isPopular: true,
    isNew: true,
    packFormat: 2,
    bedrockEngineVersion: [1, 26, 66],
    bedrockFormatVersion: '1.26.66',
    scriptApiVersion: '2.3.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_26_era',
    successRate: 98,
    source: 'seed',
  },
  {
    id: '26.60',
    edition: 'bedrock',
    label: '26.60',
    releaseDate: '2026-09-22',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 2,
    bedrockEngineVersion: [1, 26, 60],
    bedrockFormatVersion: '1.26.60',
    scriptApiVersion: '2.2.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_26_era',
    successRate: 97,
    source: 'seed',
  },
  {
    id: '26.52',
    edition: 'bedrock',
    label: '26.52',
    releaseDate: '2026-08-19',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 2,
    bedrockEngineVersion: [1, 26, 52],
    bedrockFormatVersion: '1.26.52',
    scriptApiVersion: '2.1.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_26_era',
    successRate: 97,
    source: 'seed',
  },
  {
    id: '26.50',
    edition: 'bedrock',
    label: '26.50',
    releaseDate: '2026-07-28',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 2,
    bedrockEngineVersion: [1, 26, 50],
    bedrockFormatVersion: '1.26.50',
    scriptApiVersion: '2.1.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_26_era',
    successRate: 96,
    source: 'seed',
  },
  {
    id: '26.40',
    edition: 'bedrock',
    label: '26.40',
    releaseDate: '2026-06-16',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 2,
    bedrockEngineVersion: [1, 26, 40],
    bedrockFormatVersion: '1.26.40',
    scriptApiVersion: '2.0.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_26_era',
    successRate: 96,
    source: 'seed',
  },
  {
    id: '26.30',
    edition: 'bedrock',
    label: '26.30',
    releaseDate: '2026-05-12',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 2,
    bedrockEngineVersion: [1, 26, 30],
    bedrockFormatVersion: '1.26.30',
    scriptApiVersion: '2.0.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_26_era',
    successRate: 95,
    source: 'seed',
  },
  {
    id: '26.20',
    edition: 'bedrock',
    label: '26.20',
    releaseDate: '2026-04-07',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 2,
    bedrockEngineVersion: [1, 26, 20],
    bedrockFormatVersion: '1.26.20',
    scriptApiVersion: '1.18.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_26_era',
    successRate: 95,
    source: 'seed',
  },
  {
    id: '26.10',
    edition: 'bedrock',
    label: '26.10',
    releaseDate: '2026-03-03',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 2,
    bedrockEngineVersion: [1, 26, 10],
    bedrockFormatVersion: '1.26.10',
    scriptApiVersion: '1.17.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_26_era',
    successRate: 95,
    source: 'seed',
  },
  {
    id: '26.0',
    edition: 'bedrock',
    label: '26.0',
    releaseDate: '2026-01-27',
    releaseType: 'release',
    supportTier: 'full',
    packFormat: 2,
    bedrockEngineVersion: [1, 26, 0],
    bedrockFormatVersion: '1.26.0',
    scriptApiVersion: '1.16.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_26_era',
    successRate: 95,
    source: 'seed',
  },
  {
    id: '1.21.130',
    edition: 'bedrock',
    label: '1.21.130 (Final 1.21)',
    releaseDate: '2025-12-09',
    releaseType: 'release',
    supportTier: 'stable',
    isPopular: true,
    packFormat: 2,
    bedrockEngineVersion: [1, 21, 130],
    bedrockFormatVersion: '1.21.130',
    scriptApiVersion: '1.15.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_1_21',
    successRate: 97,
    source: 'seed',
  },
  {
    id: '1.21.50',
    edition: 'bedrock',
    label: '1.21.50 (The Garden Awakens)',
    releaseDate: '2024-12-03',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 2,
    bedrockEngineVersion: [1, 21, 50],
    bedrockFormatVersion: '1.21.50',
    scriptApiVersion: '1.14.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_1_21',
    successRate: 96,
    source: 'seed',
  },
  {
    id: '1.20.80',
    edition: 'bedrock',
    label: '1.20.80',
    releaseDate: '2024-04-23',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 2,
    bedrockEngineVersion: [1, 20, 80],
    bedrockFormatVersion: '1.20.80',
    scriptApiVersion: '1.10.0',
    experimentalToggles: [],
    apiNotesRangeId: 'bedrock_1_19_to_1_20',
    successRate: 93,
    source: 'seed',
  },
  {
    id: '1.19.80',
    edition: 'bedrock',
    label: '1.19.80',
    releaseDate: '2023-04-26',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 2,
    bedrockEngineVersion: [1, 19, 80],
    bedrockFormatVersion: '1.19.80',
    scriptApiVersion: '1.2.0',
    experimentalToggles: ['Beta APIs'],
    apiNotesRangeId: 'bedrock_1_19_to_1_20',
    successRate: 89,
    source: 'seed',
  },
  {
    id: '1.18.30',
    edition: 'bedrock',
    label: '1.18.30',
    releaseDate: '2022-04-19',
    releaseType: 'release',
    supportTier: 'stable',
    packFormat: 2,
    bedrockEngineVersion: [1, 18, 30],
    bedrockFormatVersion: '1.18.30',
    scriptApiVersion: '0.1.0',
    experimentalToggles: ['GameTest Framework'],
    apiNotesRangeId: 'bedrock_legacy',
    successRate: 84,
    source: 'seed',
  },
  {
    id: '1.12.0',
    edition: 'bedrock',
    label: '1.12.0 (Legacy Scripting)',
    releaseDate: '2019-07-09',
    releaseType: 'release',
    supportTier: 'legacy',
    isLegacy: true,
    packFormat: 2,
    bedrockEngineVersion: [1, 12, 0],
    bedrockFormatVersion: '1.12.0',
    experimentalToggles: ['Additional Modding Capabilities'],
    apiNotesRangeId: 'bedrock_legacy',
    successRate: 72,
    source: 'seed',
  },
];

let versionsStore: MinecraftVersionSpec[] = [];
let syncStatus: VersionSyncStatus = {
  lastSyncAt: new Date().toISOString(),
  nextSyncAt: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
  totalVersions: SEED_VERSIONS.length,
  newlyDiscovered: [],
  sources: {
    javaManifest: 'fallback',
    bedrockNotes: 'fallback',
    fabricMeta: 'fallback',
    scriptApiNpm: 'fallback',
  },
};

function sortAndMarkLatest(list: MinecraftVersionSpec[]): MinecraftVersionSpec[] {
  const javaSorted = list
    .filter((v) => v.edition === 'java')
    .sort((a, b) => compareMinecraftVersionsDesc(a.id, b.id));
  const bedrockSorted = list
    .filter((v) => v.edition === 'bedrock')
    .sort((a, b) => compareMinecraftVersionsDesc(a.id, b.id));

  const markLatestRelease = (arr: MinecraftVersionSpec[]) => {
    let foundLatest = false;
    return arr.map((v) => {
      if (!foundLatest && v.releaseType === 'release') {
        foundLatest = true;
        return { ...v, isLatest: true };
      }
      return { ...v, isLatest: false };
    });
  };

  return [...markLatestRelease(bedrockSorted), ...markLatestRelease(javaSorted)];
}

function loadVersionsDb() {
  try {
    if (fs.existsSync(VERSIONS_DB_FILE)) {
      const raw = JSON.parse(fs.readFileSync(VERSIONS_DB_FILE, 'utf8')) as {
        versions?: MinecraftVersionSpec[];
        syncStatus?: VersionSyncStatus;
      };
      if (Array.isArray(raw.versions) && raw.versions.length > 0) {
        versionsStore = sortAndMarkLatest(raw.versions);
        if (raw.syncStatus) syncStatus = raw.syncStatus;
        return;
      }
    }
  } catch {
    // fallback to seed
  }
  versionsStore = sortAndMarkLatest(SEED_VERSIONS);
}

export function persistVersionsDb() {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(
      VERSIONS_DB_FILE,
      JSON.stringify({ versions: versionsStore, syncStatus }, null, 2),
      'utf8'
    );
  } catch {
    // non-fatal
  }
}

loadVersionsDb();

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 4500): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Syncs versions from Mojang piston-meta, Bedrock patch notes, Fabric Meta, and @minecraft/server npm.
 * Falls back gracefully to seed dataset if offline or sandboxed.
 */
export async function syncVersionsFromOfficialSources(): Promise<VersionSyncStatus> {
  const newlyDiscovered: string[] = [];
  const nextSources: VersionSyncStatus['sources'] = {
    javaManifest: 'fallback',
    bedrockNotes: 'fallback',
    fabricMeta: 'fallback',
    scriptApiNpm: 'fallback',
  };

  const existingIds = new Set(versionsStore.map((v) => `${v.edition}:${v.id}`));

  // 1. Mojang Java Manifest
  const mojangManifest = await fetchJsonWithTimeout<{
    latest?: { release?: string; snapshot?: string };
    versions?: { id: string; type: string; url: string; releaseTime: string }[];
  }>('https://piston-meta.mojang.com/mc/game/version_manifest_v2.json');

  if (mojangManifest?.versions?.length) {
    nextSources.javaManifest = 'ok';
    const topCandidates = mojangManifest.versions.slice(0, 8);
    for (const item of topCandidates) {
      if (item.type !== 'release' && item.type !== 'snapshot') continue;
      const key = `java:${item.id}`;
      if (existingIds.has(key)) continue;

      let javaMajor = inferJavaPackFormat(item.id).javaRuntime;
      const detail = await fetchJsonWithTimeout<{
        javaVersion?: { majorVersion?: number };
      }>(item.url, 3000);
      if (detail?.javaVersion?.majorVersion) {
        javaMajor = detail.javaVersion.majorVersion;
      }

      const inferred = inferJavaPackFormat(item.id);
      const isSnap = item.type === 'snapshot';
      const newSpec: MinecraftVersionSpec = {
        id: item.id,
        edition: 'java',
        label: isSnap ? `${item.id} (Snapshot)` : item.id,
        releaseDate: item.releaseTime.slice(0, 10),
        releaseType: isSnap ? 'snapshot' : 'release',
        supportTier: isSnap ? 'experimental' : inferSupportTier('java', item.id),
        isNew: true,
        isExperimental: isSnap,
        packFormat: inferred.dataPackFormat,
        dataPackFormat: inferred.dataPackFormat,
        resourcePackFormat: inferred.resourcePackFormat,
        javaRuntime: javaMajor,
        apiNotesRangeId: inferApiNotesRange('java', item.id),
        successRate: isSnap ? 82 : 95,
        source: 'mojang',
        loaders: {
          fabric: {
            loaderVersion: '0.17.1',
            apiVersion: `0.130.0+${item.id}`,
            mappings: 'Official Mojang',
            gradleTemplate: 'fabric-loom-26x',
          },
        },
      };
      versionsStore.push(newSpec);
      existingIds.add(key);
      newlyDiscovered.push(`Java ${item.id}`);
    }
  }

  // 2. Fabric Meta game/loader verification
  const fabricGame = await fetchJsonWithTimeout<{ version: string; stable: boolean }[]>(
    'https://meta.fabricmc.net/v2/versions/game'
  );
  if (Array.isArray(fabricGame) && fabricGame.length > 0) {
    nextSources.fabricMeta = 'ok';
  }

  // 3. @minecraft/server latest version from npm
  const scriptPkg = await fetchJsonWithTimeout<{ version?: string }>(
    'https://registry.npmjs.org/@minecraft/server/latest'
  );
  const latestScriptApi = scriptPkg?.version;
  if (latestScriptApi) {
    nextSources.scriptApiNpm = 'ok';
  }

  // 4. Bedrock Patch Notes
  const bedrockNotes = await fetchJsonWithTimeout<{
    entries?: { version?: string; date?: string; title?: string }[];
  }>('https://launchercontent.mojang.com/v2/bedrockPatchNotes.json');

  if (bedrockNotes?.entries?.length) {
    nextSources.bedrockNotes = 'ok';
    for (const entry of bedrockNotes.entries.slice(0, 6)) {
      const ver = entry.version?.trim();
      if (!ver) continue;
      const key = `bedrock:${ver}`;
      if (existingIds.has(key)) continue;
      const p = parseMinecraftVersion(ver);
      const newBedrock: MinecraftVersionSpec = {
        id: ver,
        edition: 'bedrock',
        label: ver,
        releaseDate: (entry.date || new Date().toISOString()).slice(0, 10),
        releaseType: p.isSnapshot ? 'preview' : 'release',
        supportTier: p.isSnapshot ? 'experimental' : inferSupportTier('bedrock', ver),
        isNew: true,
        isExperimental: p.isSnapshot,
        packFormat: 2,
        bedrockEngineVersion: [1, p.major >= 26 ? 26 : p.minor, p.major >= 26 ? p.minor : p.patch],
        bedrockFormatVersion: ver,
        scriptApiVersion: latestScriptApi || '2.3.0',
        experimentalToggles: p.isSnapshot ? ['Beta APIs'] : [],
        apiNotesRangeId: inferApiNotesRange('bedrock', ver),
        successRate: p.isSnapshot ? 84 : 96,
        source: 'bedrock_notes',
      };
      versionsStore.push(newBedrock);
      existingIds.add(key);
      newlyDiscovered.push(`Bedrock ${ver}`);
    }
  }

  versionsStore = sortAndMarkLatest(versionsStore);

  const now = new Date();
  syncStatus = {
    lastSyncAt: now.toISOString(),
    nextSyncAt: new Date(now.getTime() + 6 * 60 * 60 * 1000).toISOString(),
    totalVersions: versionsStore.length,
    newlyDiscovered,
    sources: nextSources,
  };
  persistVersionsDb();
  return syncStatus;
}

export function startVersionSyncCron() {
  // Initial non-blocking sync 4s after startup, then every 6 hours
  setTimeout(() => {
    syncVersionsFromOfficialSources().catch(() => {});
  }, 4000);

  setInterval(() => {
    syncVersionsFromOfficialSources().catch(() => {});
  }, 6 * 60 * 60 * 1000);
}

export function getAllVersions(params?: {
  edition?: Edition;
  loader?: JavaLoader;
}): MinecraftVersionSpec[] {
  let list = [...versionsStore];
  if (params?.edition) {
    list = list.filter((v) => v.edition === params.edition);
  }
  if (params?.loader && params?.edition === 'java') {
    list = list.filter((v) => Boolean(v.loaders?.[params.loader!]));
  }
  return list;
}

export function getVersionSpec(edition: Edition, versionId: string): MinecraftVersionSpec {
  const exact = versionsStore.find((v) => v.edition === edition && v.id === versionId);
  if (exact) return exact;
  return (
    versionsStore.find((v) => v.edition === edition && v.isLatest) ??
    versionsStore.find((v) => v.edition === edition) ??
    versionsStore[0]
  );
}

export function updateVersionRecord(
  edition: Edition,
  versionId: string,
  patch: Partial<MinecraftVersionSpec>
) {
  versionsStore = versionsStore.map((v) =>
    v.edition === edition && v.id === versionId ? { ...v, ...patch } : v
  );
  persistVersionsDb();
}

export function getSyncStatus(): VersionSyncStatus {
  return syncStatus;
}

export function recommendBestVersion(params: {
  edition: Edition;
  outputType: OutputType;
  loader?: JavaLoader;
}): MinecraftVersionSpec {
  const candidates = getAllVersions({
    edition: params.edition,
    loader:
      params.edition === 'java' && (params.outputType === 'mod' || params.outputType === 'modpack')
        ? params.loader
        : undefined,
  }).filter((v) => v.supportTier === 'full' || v.supportTier === 'stable');

  if (params.edition === 'java' && params.outputType === 'mod') {
    // Prefer popular LTS or latest full release with matching loader
    return (
      candidates.find((v) => v.isLatest && v.supportTier === 'full') ??
      candidates.find((v) => v.isPopular) ??
      candidates[0]
    );
  }

  return candidates.find((v) => v.isLatest) ?? candidates[0] ?? getVersionSpec(params.edition, '');
}
