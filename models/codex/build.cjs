const { execFileSync } = require('node:child_process'),
  fs = require('node:fs');
process.chdir(__dirname);
const binary = process.argv[2];
const js = binary ? execFileSync(
  binary,
  ['src/main.js', '--bundle', '--minify', '--legal-comments=inline', '--target=es2021'],
  { maxBuffer: 8e6, encoding: 'utf8' },
) : require('esbuild').buildSync({entryPoints:['src/main.js'],bundle:true,minify:true,legalComments:'inline',target:'es2021',write:false}).outputFiles[0].text;
const license=fs.readFileSync('node_modules/three/LICENSE','utf8');
const html = fs
  .readFileSync('src/page.html', 'utf8')
  .replace('/*CITY*/', () => js.replaceAll('</script', '<\\/script'));
fs.mkdirSync('../../docs', { recursive: true });
fs.writeFileSync('../../docs/index.html', html.replace('</head>', '<!--\n'+license+'\n-->\n</head>'));
