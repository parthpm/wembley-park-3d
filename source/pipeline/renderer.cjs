/* The runtime and the addons all use the same Three classes. Build one classic
   script so a local game can start without a network connection or a module
   server. Only needed when changing Three or the set of exports.
   npm install --no-save --package-lock=false three@0.170.0 esbuild@0.28.2
   node source/pipeline/renderer.cjs */
const path = require('node:path');
const fs = require('node:fs');
const root = path.resolve(__dirname, '../..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const target = 'data/renderer.js';
const addons = {
    EffectComposer: 'postprocessing/EffectComposer',
    FullScreenQuad: 'postprocessing/Pass',
    GTAOPass: 'postprocessing/GTAOPass',
    RenderPass: 'postprocessing/RenderPass',
    ShaderPass: 'postprocessing/ShaderPass',
    RoundedBoxGeometry: 'geometries/RoundedBoxGeometry',
    mergeGeometries: 'utils/BufferGeometryUtils'
};
const names = new Set(['REVISION']);
for (const file of [...fs.readdirSync(path.join(root, 'source/src'))
    .filter(f => /^\d.*\.js$/.test(f)).map(f => 'source/src/' + f), 'data/statue.js']) {
    for (const m of read(file).matchAll(/\bTHREE\.(\w+)/g)) names.add(m[1]);
}
if (process.argv.includes('--check')) {
    const api = new Set(read(target).split('\n', 1)[0].split(' '));
    const missing = [...names, ...Object.keys(addons)].filter(n => !api.has(n));
    if (missing.length) throw Error('Run node source/pipeline/renderer.cjs to include ' + missing);
} else {
    const three = path.resolve(require.resolve('three'), '../..');
    const version = require(path.join(three, 'package.json')).version;
    const build = require('esbuild');
    if (version !== '0.170.0' || build.version !== '0.28.2') throw Error('Use the pinned renderer tools');
    const api = [...names].sort();
    const source = ["export {" + api + "} from 'three';",
        ...Object.entries(addons).map(([name, file]) =>
            "export {" + name + "} from 'three/addons/" + file + ".js';")].join('\n');
    const license = fs.readFileSync(path.join(three, 'LICENSE'), 'utf8').trim();
    build.buildSync({
        stdin: {contents: source, resolveDir: root},
        nodePaths: [path.dirname(three)],
        banner: {js: '// Three.js r170 ' + [...api, ...Object.keys(addons)].join(' ') + '\n/*!\n' + license + '\n*/'},
        platform: 'browser', format: 'iife', globalName: 'WPRenderer',
        target: 'es2020', bundle: true, minify: true, legalComments: 'inline',
        outfile: path.join(root, target)
    });
}
