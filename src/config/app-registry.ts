import * as fs from 'fs';
import * as path from 'path';
import type { AppConfig } from '../types/framework.types';

// ─────────────────────────────────────────────
//  App Registry
//  Loads apps/<name>/app.config.json so the framework core can drive
//  any onboarded app without hardcoding it anywhere in src/.
// ─────────────────────────────────────────────

const APPS_DIR = path.join(__dirname, '..', '..', 'apps');

/** Every app slug currently registered under apps/ */
export function listApps(): string[] {
  if (!fs.existsSync(APPS_DIR)) return [];
  return fs.readdirSync(APPS_DIR).filter((name) =>
    fs.existsSync(path.join(APPS_DIR, name, 'app.config.json'))
  );
}

/** Load and parse apps/<name>/app.config.json */
export function getAppConfig(appName: string): AppConfig {
  const configPath = path.join(APPS_DIR, appName, 'app.config.json');

  if (!fs.existsSync(configPath)) {
    const available = listApps();
    throw new Error(
      `[AppRegistry] No app found named "${appName}" (expected apps/${appName}/app.config.json).\n` +
      `Available apps: ${available.length ? available.join(', ') : '(none yet)'}\n` +
      `Run "npm run onboard" to register a new app.`
    );
  }

  const raw = fs.readFileSync(configPath, 'utf8');
  let parsed: AppConfig;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`[AppRegistry] apps/${appName}/app.config.json is not valid JSON: ${(err as Error).message}`);
  }

  return { ...parsed, name: appName };
}

/** Absolute path to an app's directory (apps/<name>) */
export function appDir(appName: string): string {
  return path.join(APPS_DIR, appName);
}
