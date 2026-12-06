const weapons = [
  {
    "n": "Espada",
    "cat": "Melee",
    "img": "sword",
    "desc": "35 HP · 0.65 s · 85 px"
  },
  {
    "n": "Martillo",
    "cat": "Melee",
    "img": "hammer",
    "desc": "50 HP · 1.8 s · 75 px"
  },
  {
    "n": "Dagas",
    "cat": "Melee",
    "img": "daggers",
    "desc": "18 HP · 0.3 s · 55 px"
  },
  {
    "n": "Lanza",
    "cat": "Melee",
    "img": "spear",
    "desc": "30 HP · 0.75 s · 110 px"
  },
  {
    "n": "Guadaña",
    "cat": "Melee",
    "img": "scythe",
    "desc": "45 HP · 1.2 s · 95 px"
  },
  {
    "n": "Katana",
    "cat": "Melee",
    "img": "katana",
    "desc": "28 HP · 0.42 s · 90 px"
  },
  {
    "n": "Guanteletes",
    "cat": "Melee",
    "img": "gauntlets",
    "desc": "30 HP · 0.45 s · 58 px"
  },
  {
    "n": "Blood Blade",
    "cat": "Melee",
    "img": "bloodblade",
    "desc": "34 HP · 0.8 s · 80 px"
  },
  {
    "n": "Battle Axe",
    "cat": "Melee",
    "img": "battleaxe",
    "desc": "48 HP · 1.25 s · 90 px"
  },
  {
    "n": "Frost Fang",
    "cat": "Melee",
    "img": "frostfang",
    "desc": "26 HP · 0.8 s · 82 px"
  },
  {
    "n": "War Staff",
    "cat": "Melee",
    "img": "warstaff",
    "desc": "32 HP · 1.05 s · 82 px"
  },
  {
    "n": "Pistola",
    "cat": "Ranged",
    "img": "pistol",
    "desc": "20 HP · 0.35 s · 650 px"
  },
  {
    "n": "Escopeta",
    "cat": "Ranged",
    "img": "shotgun",
    "desc": "8 × 5 HP · 0.9 s · 320 px"
  },
  {
    "n": "Bola de fuego",
    "cat": "Ranged",
    "img": "fireball",
    "desc": "30 HP · 1.1 s · 500 px"
  },
  {
    "n": "Arco",
    "cat": "Ranged",
    "img": "bow",
    "desc": "26 HP · 0.8 s · 550 px"
  },
  {
    "n": "Sniper",
    "cat": "Ranged",
    "img": "sniper",
    "desc": "45 HP · 1.5 s · 850 px"
  },
  {
    "n": "Shuriken",
    "cat": "Ranged",
    "img": "shuriken",
    "desc": "14 HP · 0.28 s · 480 px"
  },
  {
    "n": "Ice Wand",
    "cat": "Ranged",
    "img": "icewand",
    "desc": "18 HP · 0.85 s · 520 px"
  },
  {
    "n": "Poison Staff",
    "cat": "Ranged",
    "img": "poisonstaff",
    "desc": "12 HP + veneno · 1.05 s · 460 px"
  },
  {
    "n": "Acid Flask",
    "cat": "Ranged",
    "img": "acidflask",
    "desc": "14 HP iniciales + zona · 1.8 s · 310 px"
  },
  {
    "n": "Rune Mine",
    "cat": "Ranged",
    "img": "runemine",
    "desc": "45 HP · 2.5 s · 220 px"
  },
  {
    "n": "Dual Pistols",
    "cat": "Ranged",
    "img": "dualpistols",
    "desc": "13 × 2 HP · 0.5 s · 500 px"
  },
  {
    "n": "Arc Wand",
    "cat": "Ranged",
    "img": "arcwand",
    "desc": "24 HP + descarga · 1 s · 540 px"
  },
  {
    "n": "Tri-Bow",
    "cat": "Ranged",
    "img": "tribow",
    "desc": "12 × 3 HP · 0.95 s · 500 px"
  },
  {
    "n": "Ember Launcher",
    "cat": "Ranged",
    "img": "emberlauncher",
    "desc": "38 HP · 1.6 s · 480 px"
  },
  {
    "n": "Blink",
    "cat": "Gear",
    "img": "blink",
    "desc": "Teletransporte corto"
  },
  {
    "n": "Overdrive",
    "cat": "Gear",
    "img": "overdrive",
    "desc": "Aumento de velocidad"
  },
  {
    "n": "Aegis",
    "cat": "Gear",
    "img": "aegis",
    "desc": "Escudo temporal"
  },
  {
    "n": "Dash",
    "cat": "Gear",
    "img": "dash",
    "desc": "Impulso rápido"
  },
  {
    "n": "Medkit",
    "cat": "Gear",
    "img": "medkit",
    "desc": "Recupera hasta 35 HP"
  },
  {
    "n": "Ghost",
    "cat": "Gear",
    "img": "ghost",
    "desc": "Invisibilidad temporal"
  },
  {
    "n": "Excalibur",
    "cat": "Unique",
    "img": "excalibur",
    "desc": "Ondas de energía · 3 usos"
  },
  {
    "n": "Obliterator",
    "cat": "Unique",
    "img": "obliterator",
    "desc": "Rayo penetrante · 2 usos"
  },
  {
    "n": "Black Hole",
    "cat": "Unique",
    "img": "blackhole",
    "desc": "Pulso gravitacional · 2 usos"
  },
  {
    "n": "Soul Reaper",
    "cat": "Unique",
    "img": "soulreaper",
    "desc": "Robo de vida · 3 usos"
  },
  {
    "n": "Thunderbreaker",
    "cat": "Unique",
    "img": "thunderbreaker",
    "desc": "Descarga circular · 2 usos"
  },
  {
    "n": "Phoenix",
    "cat": "Unique",
    "img": "phoenix",
    "desc": "Explosión de fuego · 2 usos"
  },
  {
    "n": "Chronos",
    "cat": "Unique",
    "img": "chronos",
    "desc": "Ralentización temporal · 2 usos"
  },
  {
    "n": "Phantom Blade",
    "cat": "Unique",
    "img": "phantomblade",
    "desc": "Desplazamiento y corte · 3 usos"
  },
  {
    "n": "Meteor",
    "cat": "Unique",
    "img": "meteor",
    "desc": "Impacto de meteorito · 2 usos"
  },
  {
    "n": "Stormcaller",
    "cat": "Unique",
    "img": "stormcaller",
    "desc": "Tormenta eléctrica · 2 usos"
  },
  {
    "n": "Frostbite",
    "cat": "Unique",
    "img": "frostbite",
    "desc": "Zona de hielo · 2 usos"
  },
  {
    "n": "Death's Domain",
    "cat": "Unique",
    "img": "deathdomain",
    "desc": "Dominio oscuro · 2 usos"
  },
  {
    "n": "Solar Flare",
    "cat": "Unique",
    "img": "solarflare",
    "desc": "Energía solar · 2 usos"
  },
  {
    "n": "Gravity Rift",
    "cat": "Unique",
    "img": "gravityrift",
    "desc": "Atracción gravitacional · 2 usos"
  },
  {
    "n": "Venom Bloom",
    "cat": "Unique",
    "img": "venombloom",
    "desc": "Zona venenosa · 2 usos"
  },
  {
    "n": "Seismic Crown",
    "cat": "Unique",
    "img": "seismiccrown",
    "desc": "Ondas sísmicas · 2 usos"
  }
];
const $ = s => document.querySelector(s);
const versions = [
 {tag:'v1.2.2', title:'Melee Combat Overhaul',desc:'Animaciones individuales y efectos de impacto.'},
 {tag:'v1.2.1', title:'Corrección de mapas',desc:'Corrección del selector de escenarios.'},
 {tag:'v1.2', title:'Worlds & Weapons',desc:'Infernal Forge, Frost Citadel y seis armas nuevas.'},
 {tag:'v1.1', title:'Arsenal & Balance',desc:'Balance de daño, zonas reforzadas y meteorito animado.'},
 {tag:'v1.0', title:'Lanzamiento inicial',desc:'Primera versión de la arena PvP.'}
];
const config = window.RA_CONFIG || {};
const gh = location.hostname.match(/^([\w-]+)\.github\.io$/i);
const repoPath = location.pathname.split('/').filter(Boolean)[0];
const inferred = gh ? `${gh[1]}/${repoPath && !repoPath.includes('.') ? repoPath : location.hostname}` : '';
const repo = /^[\w.-]+\/[\w.-]+$/.test(config.repository || inferred) ? (config.repository || inferred) : '';
function validURL(s){try{const u=new URL(s);return u.protocol==='https:'?u.href:null}catch{return null}}
function setDownload(a,url){const safe=validURL(url);if(safe){a.href=safe;a.removeAttribute('aria-disabled');a.textContent='↓ Descargar ZIP'}else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.textContent='Descarga pendiente'}}
const links = new Map();
for(const v of versions){const row=document.createElement('article');row.className='version-row';const tag=document.createElement('strong');tag.textContent=v.tag;const text=document.createElement('p');text.textContent=`${v.title} · ${v.desc}`;const a=document.createElement('a');a.className='btn secondary';setDownload(a,config.downloads?.[v.tag]);links.set(v.tag,a);row.append(tag,text,a);$('#versions').append(row)}
function updateLatest(){setDownload($('#latest-download'),links.get(versions[0].tag)?.getAttribute('href'));}
updateLatest();
async function loadReleases(){
 if(!repo){$('#release-status').textContent='Aún no hay enlaces configurados. Publica los ZIP en GitHub Releases o añade sus enlaces en config.js.';return}
 const releaseLink=$('#release-link');releaseLink.href=`https://github.com/${repo}/releases`;releaseLink.hidden=false;
 try{
  const res=await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`,{headers:{Accept:'application/vnd.github+json'}});
  if(!res.ok)throw Error('API '+res.status);
  const releases=await res.json();
  for(const v of versions){
   if(validURL(config.downloads?.[v.tag]))continue;
   const release=releases.find(r=>!r.draft&&r.tag_name===v.tag);
   // Solo el ZIP de Windows adjuntado por el desarrollador, no Source code.
   const asset=release?.assets?.find(a=>/^RandomArsenal[_-]v[\d._-]+(?:[_-]Windows(?:[_-]x64)?)?\.zip$/i.test(a.name));
   if(asset)setDownload(links.get(v.tag),asset.browser_download_url);
  }
  updateLatest();$('#release-status').textContent=links.get(versions[0].tag).hasAttribute('href')?'Descarga disponible. Comprueba que tus amigos usen la misma versión.':'La compilación v1.2.2 todavía no está disponible como ZIP publicado.';
 }catch(e){$('#release-status').textContent='No se pudieron consultar los lanzamientos. Revisa el enlace Ver lanzamientos o configura los enlaces directos.';}
}
loadReleases();
let cat='all';function renderWeapons(){const q=$('#weapon-search').value.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');const list=weapons.filter(w=>(cat==='all'||w.cat===cat)&&w.n.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').includes(q));const fragment=document.createDocumentFragment();for(const w of list){const card=document.createElement('article');card.className='weapon';card.dataset.cat=w.cat;const picture=document.createElement('div');picture.className='weapon-icon';const img=document.createElement('img');img.src=`assets/weapons/${w.img}.png`;img.alt='';img.loading='lazy';picture.append(img);const type=document.createElement('span');type.className='type';type.textContent=w.cat;const h=document.createElement('h3');h.textContent=w.n;const p=document.createElement('p');p.textContent=w.desc;card.append(picture,type,h,p);fragment.append(card)}$('#weapon-grid').replaceChildren(fragment);$('#weapon-count').textContent=`${list.length} de ${weapons.length} elementos`;$('#empty-weapons').hidden=list.length!==0;}
for(const b of document.querySelectorAll('.tab'))b.addEventListener('click',()=>{cat=b.dataset.cat;for(const t of document.querySelectorAll('.tab')){t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',String(t===b))}renderWeapons()});$('#weapon-search').addEventListener('input',renderWeapons);renderWeapons();
const toggle=$('.nav-toggle'),nav=$('#nav-links');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')});for(const a of nav.querySelectorAll('a'))a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menú')});
