const sharp = require('/home/cymm/projects/sbmpp-claude/node_modules/sharp'), fs = require('fs'); const D = '/home/cymm/mocks/sbmpp-claude/ui-v2/assets/domy/';
(async () => { let s = 0; const pl = fs.readdirSync(D).filter(f => f.endsWith('-rys.avif'));
  await Promise.all(pl.map(async f => { const o = D + f.replace('-rys.avif', '-rys-m.avif'); const a = await sharp(D + f.replace('.avif', '.webp')).ensureAlpha().extractChannel(3).toColourspace('b-w').raw().toBuffer({ resolveWithObject: true });
    await sharp(a.data, { raw: { width: a.info.width, height: a.info.height, channels: 1 } }).resize(680, null, { kernel: 'lanczos3' }).avif({ quality: 40, effort: 3 }).toFile(o); s += fs.statSync(o).size; })); console.log('rysunki na telefon', Math.round(s / 1024), 'KB razem', pl.length); })();
