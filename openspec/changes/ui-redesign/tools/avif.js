const sharp = require('/home/cymm/projects/sbmpp-claude/node_modules/sharp'), fs = require('fs');
const D = '/home/cymm/mocks/sbmpp-claude/ui-v2/assets/domy/', kb = f => Math.round(fs.statSync(D + f).size / 1024);
(async () => {
  const pl = fs.readdirSync(D).filter(f => f.endsWith('.webp') && !f.endsWith('-rys.webp')).map(f => f.slice(0, -5)); const s = [0, 0, 0, 0, 0];
  await Promise.all(pl.map(async k => {
    const a = await sharp(D + k + '-rys.webp').ensureAlpha().extractChannel(3).toColourspace('b-w').raw().toBuffer({ resolveWithObject: true });
    await sharp(a.data, { raw: { width: a.info.width, height: a.info.height, channels: 1 } }).avif({ quality: 38, effort: 5 }).toFile(D + k + '-rys.avif');
    await sharp(D + k + '.webp').avif({ quality: 52, effort: 5 }).toFile(D + k + '.avif');
    await sharp(D + k + '.webp').resize(720).avif({ quality: 50, effort: 5 }).toFile(D + k + '-m.avif');
    [k + '-rys.webp', k + '-rys.avif', k + '.webp', k + '.avif', k + '-m.avif'].forEach((f, i) => { s[i] += kb(f); });
  }));
  console.log('KB razem: rysunki webp', s[0], '-> avif', s[1], '| zdjęcia webp', s[2], '-> avif', s[3], '-> telefon', s[4]);
  const p = { left: 150, top: 300, width: 750, height: 560 };
  const kaw = async f => sharp(await sharp(D + f).toColourspace('b-w').toBuffer()).extract(p).png().toBuffer();
  const al = await sharp(D + 'solna-1-rys.webp').ensureAlpha().extractChannel(3).extract(p).png().toBuffer();
  await sharp({ create: { width: 1500, height: 560, channels: 3, background: '#000' } }).composite([{ input: al, left: 0, top: 0 }, { input: await kaw('solna-1-rys.avif'), left: 750, top: 0 }]).png().toFile('/tmp/claude-1000/s/797020997026/scratchpad/v2/z/av.png');
})();
