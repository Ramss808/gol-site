import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, unlinkSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { unseal } from './cpanel-package.mjs'

const read = file => readFileSync(file, 'utf8').trim()
const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trim()
const marker = '.gol-alternate'
const alternate = !existsSync(marker)
const slot = alternate ? 'alternate' : 'default'
const target = alternate ? '.next-alt' : '.next'
const current = alternate ? '.next' : '.next-alt'
const sha = git('rev-parse', 'HEAD')
const keyFile = join(homedir(), 'gol-deploy.pem')
const release = 'https://github.com/Ramss808/gol-site/releases/download/cpanel-' + sha
const lock = '.gol-build.lock'

function checkBuild(dir) {
  const id = read(join(dir, 'BUILD_ID'))
  if (!id || !existsSync(join(dir, 'static'))) throw Error('Incomplete build')
  for (const name of ['routes-manifest.json', 'server/app-paths-manifest.json', 'required-server-files.json']) {
    const manifest = JSON.parse(read(join(dir, name)))
    if (name === 'required-server-files.json' && manifest.config?.distDir !== target) {
      throw Error('Wrong build directory')
    }
  }
  return id
}

function install() {
  if (process.versions.node.split('.')[0] !== '24') throw Error('Activate Node 24 first')
  if (git('branch', '--show-current') !== 'codex/parspack-test') throw Error('Wrong deployment branch')
  if (git('status', '--porcelain', '--untracked-files=no', '--', 'src', 'package*.json', 'next.config.ts', 'app.js', 'scripts')) {
    throw Error('Check tracked changes with git status before deploying')
  }
  if (existsSync(join(current, '.gol-source')) && read(join(current, '.gol-source')) === sha) {
    console.log('Already installed:', sha)
    return
  }
  if (!existsSync(keyFile)) throw Error('Upload gol-deploy.pem to your home directory first')
  const privateKey = readFileSync(keyFile)
  const expected = JSON.parse(read('package-lock.json')).packages
  for (const name of Object.keys(JSON.parse(read('package.json')).dependencies)) {
    const pkg = 'node_modules/' + name
    if (JSON.parse(read(pkg + '/package.json')).version !== expected[pkg].version) {
      throw Error('Host dependency differs from lockfile: ' + name)
    }
  }

  writeFileSync(lock, String(process.pid), {flag:'wx'})
  let work
  try {
    work = mkdtempSync('.gol-stage-')
    const archive = join(work, 'build.tar.gz')
    const staged = join(work, 'ready')
    mkdirSync(staged)
    console.log('Downloading GitHub build:', sha, slot)
    execFileSync('curl', ['-q', '-fsSL', '--proto', '=https', '--connect-timeout', '20', '--max-time', '300',
      '-o', archive + '.enc', release + '/' + slot + '.tar.gz.enc'], {stdio:'inherit'})
    writeFileSync(archive, unseal(readFileSync(archive + '.enc'), sha + ':' + slot, privateKey), {mode:0o600})
    execFileSync('tar', ['-xzf', archive, '--no-same-owner', '-C', staged])
    const id = checkBuild(staged)
    writeFileSync(join(staged, '.gol-source'), sha)
    if (git('rev-parse', 'HEAD') !== sha || existsSync(marker) === alternate) throw Error('Deployment changed during download')
    mkdirSync('tmp', {recursive:true})
    if (existsSync(target)) renameSync(target, join(work, 'inactive'))
    renameSync(staged, target)
    const previous = alternate ? null : read(marker)
    if (alternate) writeFileSync(marker, id, {flag:'wx'})
    else unlinkSync(marker)
    try {
      writeFileSync('tmp/restart.txt', id)
    } catch (error) {
      if (alternate) unlinkSync(marker)
      else writeFileSync(marker, previous)
      throw error
    }
    console.log('GitHub build installed. Restart requested:', sha, target, id)
  } finally {
    try {
      if (work) rmSync(work, {recursive:true, force:true})
    } finally {
      unlinkSync(lock)
    }
  }
}

try {
  install()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
