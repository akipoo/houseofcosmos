// After the build, give every /media/*.webp image a phone-sized alternative
// (public/media/m/*.webp, 800px wide) so phones download about a quarter of the data.
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith('.html')) out.push(p);
  }
  return out;
}

export default function responsiveImages() {
  return {
    name: 'responsive-images',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const root = fileURLToPath(dir);
        let count = 0;
        for (const file of walk(root)) {
          let html = readFileSync(file, 'utf8');
          html = html.replace(/<img\b([^>]*?)\ssrc="\/media\/([^"\/]+\.webp)"([^>]*)>/g, (tag, pre, name, post) => {
            if (/srcset=/.test(tag) || !existsSync(join(root, 'media', 'm', name))) return tag;
            count++;
            const sizes = /\bsizes=/.test(tag) ? '' : ' sizes="(max-width: 700px) 100vw, 50vw"';
            return `<img${pre} src="/media/${name}" srcset="/media/m/${name} 800w, /media/${name} 1600w"${sizes}${post}>`;
          });
          writeFileSync(file, html);
        }
        console.log(`[responsive-images] added phone sizes to ${count} images`);
      },
    },
  };
}
