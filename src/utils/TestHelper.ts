import { EnvConfig, getCredentials } from '../config/env.config';
import type { ExecutionMode, TestContext } from '../types/framework.types';

// ─────────────────────────────────────────────
//  Test Helper Utilities
//  Common functions used across all test modes
// ─────────────────────────────────────────────

export class TestHelper {

  /**
   * Get current test context based on environment
   */
  static getTestContext(): TestContext {
    return {
      mode: EnvConfig.mode,
      market: EnvConfig.market,
      environment: EnvConfig.environment,
    };
  }

  /**
   * Get credentials for the current app (or a specific one by name)
   */
  static getCredentials(appName?: string) {
    return getCredentials(appName);
  }

  /**
   * Wait with custom message
   */
  static async waitFor(ms: number, reason?: string): Promise<void> {
    if (reason) {
      console.log(`⏳ Waiting ${ms}ms - ${reason}`);
    }
    await new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Retry a function with exponential backoff
   */
  static async retry<T>(
    fn: () => Promise<T>,
    maxAttempts: number = 3,
    delayMs: number = 1000
  ): Promise<T> {
    let lastError: Error;
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as Error;
        console.log(`Attempt ${attempt}/${maxAttempts} failed: ${lastError.message}`);
        
        if (attempt < maxAttempts) {
          const delay = delayMs * Math.pow(2, attempt - 1); // Exponential backoff
          await this.waitFor(delay, `retrying in ${delay}ms`);
        }
      }
    }
    
    throw lastError!;
  }

  /**
   * Generate timestamp for file names
   */
  static getTimestamp(): string {
    return new Date().toISOString().replace(/[:.]/g, '-');
  }

  /**
   * Log test step with context
   */
  static logStep(step: string): void {
    const context = this.getTestContext();
    console.log(`[${context.mode.toUpperCase()}] ${step}`);
  }

  /**
   * Check if running on real device vs simulator
   */
  static isRealDevice(): boolean {
    return !!EnvConfig.udid && EnvConfig.udid.length > 0;
  }

  /**
   * Get platform-specific selector
   */
  static getSelector(mode: ExecutionMode, selectors: {
    native?: string;
    web?: string;
    mobileWeb?: string;
  }): string {
    switch (mode) {
      case 'native':
        return selectors.native || '';
      case 'mobile-web':
        return selectors.mobileWeb || selectors.web || '';
      case 'web':
        return selectors.web || '';
      default:
        throw new Error(`Unknown execution mode: ${mode}`);
    }
  }
}
