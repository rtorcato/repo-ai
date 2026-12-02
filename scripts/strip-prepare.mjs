#!/usr/bin/env node
// Keeps the dev-only `prepare` hook (husky) out of the published manifest, so
// `npm i @rtorcato/repo-ai` does not warn about an install script.
// `prepack` strips it, `postpack` restores the original package.json.
import { copyFileSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const manifest = new URL('../package.json', import.meta.url)
const backup = new URL('../package.json.prepack-backup', import.meta.url)
const mode = process.argv[2]

if (mode === 'strip') {
	copyFileSync(manifest, backup)
	const pkg = JSON.parse(readFileSync(manifest, 'utf8'))
	delete pkg.scripts?.prepare
	writeFileSync(manifest, `${JSON.stringify(pkg, null, '\t')}\n`)
} else if (mode === 'restore') {
	if (existsSync(backup)) {
		copyFileSync(backup, manifest)
		rmSync(backup)
	}
} else {
	console.error('usage: strip-prepare.mjs strip|restore')
	process.exit(1)
}
