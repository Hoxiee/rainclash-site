import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readdir, readFile, rm, utimes, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const source = fileURLToPath(new URL('../provider-skills/', import.meta.url))
const license = new URL('../LICENSE', import.meta.url)
const names = ['rainclash-provider-setup', 'rainclash-remnawave', 'rainclash-provider-check']
const fixedTime = new Date('2000-01-01T00:00:00Z')

async function skillFiles(dir: string): Promise<string[]> {
  const paths: string[] = []
  for (const entry of await readdir(join(source, dir), { withFileTypes: true })) {
    if (!/^[a-zA-Z0-9][a-zA-Z0-9.-]*$/.test(entry.name)) throw new Error(`Invalid skill entry: ${entry.name}`)
    const path = `${dir}/${entry.name}`
    if (entry.isDirectory() && dir.split('/').length === 1 && ['assets', 'references'].includes(entry.name)) {
      paths.push(...await skillFiles(path))
    } else if (entry.isFile() && /\.(md|txt|json|yaml)$/.test(entry.name)) {
      paths.push(path)
    } else {
      throw new Error(`Unexpected skill entry: ${path}`)
    }
  }
  return paths
}

export async function writeProviderSkills(output: string): Promise<void> {
  const { version } = JSON.parse(await readFile(join(source, 'version.json'), 'utf8')) as { version: string }
  if (!/^\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?$/.test(version)) throw new Error('Invalid provider skills version')
  const files = (await Promise.all(names.map(skillFiles))).flat().sort()
  for (const name of names) {
    const path = `${name}/SKILL.md`
    if (!files.includes(path)) throw new Error(`Missing ${path}`)
    const skill = await readFile(join(source, path), 'utf8')
    const meta = /^---\nname: ([^\n]+)\ndescription: ([^\n]+)\n/.exec(skill)
    const description = meta?.[2]?.trim()
    if (meta?.[1] !== name || !description || description.length > 1024 || skill.split('\n').length > 500) {
      throw new Error(`Invalid skill metadata or length: ${path}`)
    }
  }
  const staging = await mkdtemp(join(tmpdir(), 'rainclash-provider-skills-'))
  try {
    for (const path of [...files, 'README.md', 'INSTALL.md', 'LICENSE']) {
      const target = join(staging, path)
      await mkdir(dirname(target), { recursive: true })
      await writeFile(target, await readFile(path === 'LICENSE' ? license : join(source, path)), { mode: 0o644 })
      await utimes(target, fixedTime, fixedTime)
    }
    const { stdout: zip } = await run('zip', ['-q', '-X', '-', ...files, 'README.md', 'INSTALL.md', 'LICENSE'], {
      cwd: staging, encoding: 'buffer', env: { ...process.env, TZ: 'UTC', ZIPOPT: '' },
    })
    const digest = createHash('sha256').update(zip).digest('hex')
    const archive = `rainclash-provider-skills-${version}.zip`
    const path = join(output, 'provider-skills')
    const install = await readFile(join(source, 'INSTALL.md'), 'utf8')
    await mkdir(path, { recursive: true })
    await Promise.all([
      writeFile(join(path, archive), zip),
      writeFile(join(path, 'latest.zip'), zip),
      writeFile(join(path, 'SHA256SUMS'), `${digest}  ${archive}\n`),
      writeFile(join(path, 'install.md'), `${install}\n## Current release\n\nVersion: \`${version}\`\n\n- ZIP: https://rainclash.app/provider-skills/${archive}\n- SHA-256: \`${digest}\`\n`),
    ])
  } finally {
    await rm(staging, { recursive: true, force: true })
  }
}
