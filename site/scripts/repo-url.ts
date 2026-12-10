// The published site belongs to whichever GitHub repository builds it, so
// its URLs are derived from that repository rather than naming an owner in
// source: GITHUB_REPOSITORY in CI, else the origin remote of the checkout.
// SITE_URL overrides the published origin. RSS requires an absolute channel
// link and a github.com link from the Pages host is cross-host by definition,
// so absoluteness is produced here, at build time — not stored in source.
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SLUG = /^[\w.-]+\/[\w.-]+$/;

function slugFromConfig(config: string): string | null {
  const url = config.match(/\[remote "origin"\][\s\S]*?^\s*url\s*=\s*(\S+)/m)?.[1];
  const remote = url?.match(/github\.com[:/]([\w.-]+)\/([\w.-]+?)(?:\.git)?$/);
  return remote ? `${remote[1]}/${remote[2]}` : null;
}

// Astro bundles this module for prerendering, so its URL may point inside
// dist/; walk up from the module and the working directory to the checkout.
function slugFromRemote(): string | null {
  const starts = [resolve(fileURLToPath(new URL('.', import.meta.url))), process.cwd()];
  for (const start of starts) {
    let dir = start;
    for (let depth = 0; depth < 8; depth++) {
      try {
        return slugFromConfig(readFileSync(join(dir, '.git/config'), 'utf8'));
      } catch {
        try {
          const gitdir = readFileSync(join(dir, '.git'), 'utf8')
            .match(/^gitdir:\s*(.+)$/m)?.[1]
            .trim();
          if (gitdir) {
            return slugFromConfig(readFileSync(join(resolve(dir, gitdir), 'config'), 'utf8'));
          }
        } catch {
          // not a checkout root; keep walking up
        }
      }
      const parent = dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
    if (dir === start) return null;
  }
  return null;
}

export function repoSlug(): string {
  const slug = process.env.GITHUB_REPOSITORY ?? slugFromRemote();
  if (!slug || !SLUG.test(slug)) {
    throw new Error(
      'cannot determine the GitHub repository slug: set GITHUB_REPOSITORY or build from a checkout with a github.com origin remote',
    );
  }
  return slug;
}

export function repoUrl(): string {
  return `https://github.com/${repoSlug()}`;
}

export function siteUrl(): string {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, '');
  const [owner, repo] = repoSlug().split('/');
  const path = (process.env.BASE_PATH ?? `/${repo}`).replace(/\/+$/, '');
  return `https://${owner}.github.io${path}`;
}
