const { chromium } = require(process.argv[2]); const fs = require('fs');
const S = '/tmp/claude-1000/s/797020997026/scratchpad/v2/';
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
  const svg = fs.readFileSync(S + 'ryc/historia-background.svg', 'utf8').replace(/<\?xml[^>]*\?>/, '');
  const rob = async (nazwa, vb, w) => {
    const [x, y, sw, sh] = vb, h = Math.round(w * sh / sw);
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.setContent(`<style>body{margin:0}svg{display:block;width:${w}px;height:${h}px}</style>` + svg.replace(/viewBox="[^"]*"/, `viewBox="${x} ${y} ${sw} ${sh}" preserveAspectRatio="none"`));
    await p.screenshot({ path: S + `ryc/${nazwa}.png`, omitBackground: true }); await p.close(); console.log(nazwa, w, h);
  };
  await Promise.all([rob('ryc-cala', [0, 100, 600, 234], 2400), rob('ryc-lewa', [0, 136, 142, 198], 640), rob('ryc-prawa', [441, 115, 159, 219], 640), rob('kompas', [286.5, 304, 27, 30], 162)]);
  await b.close();
})();
