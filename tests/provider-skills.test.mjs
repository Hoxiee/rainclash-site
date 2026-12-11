import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { writeProviderSkills } from '../scripts/provider-skills.ts'
import { validateManifest } from '../shared/provider/builder/validate.ts'
import { parseYaml } from '../shared/provider/builder/yaml.ts'

const names = ['rainclash-provider-check', 'rainclash-provider-setup', 'rainclash-remnawave']
const source = new URL('../provider-skills/', import.meta.url)
const read = path => readFile(new URL(path, source), 'utf8')

test('provider skills ZIP, checksums and instructions agree and rebuild identically', async t => {
  const output = await mkdtemp(join(tmpdir(), 'rainclash-skills-test-'))
  t.after(() => rm(output, { recursive: true, force: true }))
  const dir = join(output, 'provider-skills')
  await writeProviderSkills(output)
  const files = await readdir(dir)
  const archive = files.find(name => name.startsWith('rainclash-provider-skills-'))
  assert.ok(archive)
  const zip = await readFile(join(dir, archive))
  const hash = createHash('sha256').update(zip).digest('hex')
  assert.equal(await readFile(join(dir, 'SHA256SUMS'), 'utf8'), `${hash}  ${archive}\n`)
  assert.deepEqual(await readFile(join(dir, 'latest.zip')), zip)
  const install = await readFile(join(dir, 'install.md'), 'utf8')
  assert.ok(install.includes(`https://rainclash.app/provider-skills/${archive}`))
  assert.ok(install.includes(hash))
  const entries = execFileSync('unzip', ['-Z1', join(dir, archive)], { encoding: 'utf8' }).trim().split('\n')
  assert.deepEqual(entries.filter(path => path.endsWith('/SKILL.md')), names.map(name => `${name}/SKILL.md`))
  assert.equal(new Set(entries).size, entries.length)
  for (const path of entries) assert.match(path, /^(?:README\.md|INSTALL\.md|LICENSE|rainclash-[a-z-]+\/(?:SKILL\.md|(?:assets|references)\/[a-z.-]+\.(?:txt|md|json|yaml)))$/)
  await writeProviderSkills(output)
  assert.deepEqual(await readFile(join(dir, archive)), zip)
})

test('provider skill examples validate and reproduce the listed symptoms', async () => {
  const cases = JSON.parse(await read('rainclash-provider-check/assets/response-cases.json'))
  const byId = Object.fromEntries(cases.map(value => [value.id, value]))
  assert.equal(Object.keys(byId).length, 8)
  assert.deepEqual(validateManifest(parseYaml(byId['valid-mihomo-with-manifest'].manifest).value), [])
  assert.deepEqual(validateManifest(parseYaml(await read('rainclash-remnawave/assets/tariff-manifest.yaml')).value), [])
  assert.notEqual(validateManifest(parseYaml(byId['invalid-manifest'].manifest).value).length, 0)
  assert.match(Buffer.from(byId['base64-fallback'].body, 'base64').toString(), /^ss:\/\/[^@]+@example\.org:443#/)
  assert.ok(!byId['missing-manifest-header'].headers.some(([name]) => name === 'rainclash-config'))
  assert.deepEqual(byId['duplicate-manifest-header'].headers.map(([name]) => name.toLowerCase()), ['rainclash-config', 'rainclash-config'])
  assert.deepEqual(byId['hwid-required'].headers, [['x-hwid-not-supported', 'true']])
  assert.deepEqual(byId['device-limit'].headers, [['x-hwid-max-devices-reached', 'true']])
  assert.equal(byId['device-limit'].status, 200)
  const unintended = byId['global-unintended-node']
  const groups = parseYaml(unintended.body).value['proxy-groups']
  assert.deepEqual(groups.find(group => group.name === 'GLOBAL').proxies, ['Tier'])
  assert.deepEqual(groups.find(group => group.name === 'Tier').proxies.filter(node => !unintended.expectedGlobal.includes(node)), ['Basic'])
})
