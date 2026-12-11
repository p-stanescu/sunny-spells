import type { FullConfig, Reporter } from '@playwright/test/reporter';
import { rm } from 'node:fs/promises';

export default class PlaywrightCleanupReporter implements Reporter {
  private outputDirectories: string[] = [];

  onBegin(config: FullConfig): void {
    this.outputDirectories = [
      ...new Set(config.projects.map((project) => project.outputDir)),
    ];
  }

  async onExit(): Promise<void> {
    // onExit runs after Playwright writes its .last-run.json metadata.
    await Promise.all(
      this.outputDirectories.map((directory) =>
        rm(directory, { recursive: true, force: true }),
      ),
    );
  }

  printsToStdio(): boolean {
    return false;
  }
}
