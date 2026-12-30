// Known repos only (4 returned by search 30 Dec 2026); profile claims 10, issue claims 17 — proof-match, do not invent the rest.
const projectMap=[{id:'nexus-overlay-deployment',role:'Vault dashboard',issue:1},{id:'the-nexus-overlay-system-2500',role:'Project map / overlay system',issue:2},{id:'GONDA',role:'Vault intake',issue:1},{id:'automatic-fortnight',role:'Provenance history',issue:1}];
function renderMap(rows=projectMap){return rows.map(r=>`${r.id} — ${r.role} (issue #${r.issue})`).join('\n')}
if(require.main===module)console.log(renderMap());
module.exports={projectMap,renderMap};
