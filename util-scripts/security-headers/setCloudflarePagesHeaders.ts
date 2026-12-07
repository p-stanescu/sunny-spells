import type { Rolldown } from 'vite';

export function setCloudflarePagesHeaders(
  buildContext: Rolldown.PluginContext,
  headers: Record<string, string>,
): void {
  const headerLines = Object.entries(headers).map(
    ([name, value]) => `  ${name}: ${value}`,
  );
  const headersFile = `/*\n${headerLines.join('\n')}\n`;

  buildContext.emitFile({
    type: 'asset',
    fileName: '_headers',
    source: headersFile,
  });
}
