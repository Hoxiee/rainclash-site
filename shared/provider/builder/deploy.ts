import { stringifyYaml } from './yaml.ts'

// Deployment snippets. The Remnawave rule, the GLOBAL group and the tun list follow the rollout and
// policy guides in content/docs/*/providers; only the manifest URL and the package list are filled in.
export const exampleManifestUrl = 'https://example.net/rainclash.yaml'

const quoted = (url: string) => url.replace(/["\\]/g, '\\$&')

export const headerLine = (url: string, update = '') => `rainclash-config: ${url}${update ? `\nrainclash-update: ${update}` : ''}`

export const nginxSnippet = (url: string, update = '') => `add_header rainclash-config "${quoted(url)}" always;${update ? `\nadd_header rainclash-update "${quoted(update)}" always;` : ''}`

export const caddySnippet = (url: string, update = '') => `header rainclash-config "${quoted(url)}"${update ? `\nheader rainclash-update "${quoted(update)}"` : ''}`

export const remnawaveRule = (url: string, update = '') => `{
  "name": "RainClash",
  "description": "Mihomo config and manifest for RainClash",
  "enabled": true,
  "operator": "AND",
  "conditions": [
    { "headerName": "user-agent", "operator": "STARTS_WITH", "value": "rainclash", "caseSensitive": false }
  ],
  "responseType": "MIHOMO",
  "responseModifications": {
    "applyHeadersToEnd": true,
    "headers": [
      { "key": "rainclash-config", "value": ${JSON.stringify(url)} }${update ? `,
      { "key": "rainclash-update", "value": ${JSON.stringify(update)} }` : ''}
    ]
  }
}`

export const defaultGlobalFilter = '\\bLTE\\b'

export function globalGroup(filter: string, remnawave: boolean): string {
  const lines = [
    'proxy-groups:',
    '  - name: GLOBAL',
    '    type: select',
    '    include-all-proxies: true',
    `    filter: '${(filter || defaultGlobalFilter).replace(/'/g, '\'\'')}'`,
  ]
  if (remnawave) lines.push('    remnawave: { include-proxies: false }')
  return `${lines.join('\n')}\n`
}

export const tunExclusions = (packages: string[]) => stringifyYaml({ tun: { 'exclude-package': packages } })

export function isHttpsUrl(value: string): boolean {
  try { return new URL(value).protocol === 'https:' } catch { return false }
}
