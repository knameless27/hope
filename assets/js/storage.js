(function(){
 const KEY='dmo-ortho-demo-v1';
 const clone=o=>JSON.parse(JSON.stringify(o));
 function load(){try{const raw=localStorage.getItem(KEY);if(!raw){const fresh=clone(window.DMO_SEED);save(fresh);return fresh;}const parsed=JSON.parse(raw);if(parsed.version!==window.DMO_SEED.version)throw new Error('Versión de demo no compatible');return parsed;}catch(err){console.warn('No se pudo leer la demo local; se inicia con datos de ejemplo.',err);return clone(window.DMO_SEED);}}
 function save(state){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch(err){console.error('No se pudo guardar la demo.',err);return false;}}
 window.DMOStore={load,save,reset:()=>{const fresh=clone(window.DMO_SEED);save(fresh);return fresh;}};
})();
