const base = require('./cases_stream.js');
const pick = base.filter(c => /^mode\/(free|pro|studio)\/(anthJunk|orLen|or402ok|anthMax|anth500)\/(gen|regen|legacy)$/.test(c.name) || /^pro\/(gen|edit|legacy)$/.test(c.name));
const out = [];
for (const c of pick) for (const n of [1, 2, 3, 5]) out.push({ ...c, name: c.name + '/close' + n, world: { ...c.world, closeAfter: n } });
module.exports = out;
