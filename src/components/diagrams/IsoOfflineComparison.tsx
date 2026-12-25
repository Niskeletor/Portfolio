// Before vs after the Secure Boot package regression.
// Left panel: an installer step that tries to reach the internet during
// install — on an endpoint with no outbound internet it hangs.
// Right panel: the fixed build runs fully offline from bundled packages.
// Static HTML/CSS; no runtime data, no interactivity.

import './diagram.css';

type Variant = 'en' | 'es';

type Copy = {
  leftHead: string;
  leftAria: string;
  leftCaption: string;
  leftLines: string[];
  rightHead: string;
  rightAria: string;
  rightCaption: string;
  rightLines: string[];
  narration: [string, string, string];
};

const EN: Copy = {
  leftHead: 'Before — internet-touching build',
  leftAria: 'Simulated installer terminal that pauses on an outbound network step',
  leftCaption: 'A package added for a small Secure Boot case pulled in a step that tried to reach the internet. On endpoints with no outbound internet, that step hangs.',
  leftLines: [
    '[ OK ] partitioning complete',
    '[ OK ] base system unpacked',
    '      fetching extra package …',
    '      resolving archive.ubuntu.com …',
    '      ⏳ waiting for network',
  ],
  rightHead: 'After — fully offline build',
  rightAria: 'Simulated installer terminal that completes without any outbound network step',
  rightCaption: 'The fixed build ships every package in the ISO. The installer never leaves the box during install, which matches how these endpoints are deployed in the field.',
  rightLines: [
    '[ OK ] partitioning complete',
    '[ OK ] base system unpacked',
    '[ OK ] extra packages from ISO',
    '[ OK ] cloud-init late-commands',
    '[ OK ] ready · reboot',
  ],
  narration: [
    'Endpoints in the field have no outbound internet during install. The offline guarantee is a hard constraint, not a preference.',
    'The post-mortem for this regression lives in the fleet case.',
    'Static snapshot · 2026-12 — reconstructed from the owner\u2019s post-mortem, not captured live.',
  ],
};

const ES: Copy = {
  leftHead: 'Antes — build que tocaba internet',
  leftAria: 'Terminal simulada de un instalador que se queda parado en un paso de red saliente',
  leftCaption: 'Un paquete añadido para un caso puntual de Secure Boot arrastraba un paso que intentaba alcanzar internet. En endpoints sin salida a internet, ese paso se cuelga.',
  leftLines: [
    '[ OK ] particionado completo',
    '[ OK ] sistema base desempaquetado',
    '      obteniendo paquete extra …',
    '      resolviendo archive.ubuntu.com …',
    '      ⏳ esperando red',
  ],
  rightHead: 'Después — build totalmente offline',
  rightAria: 'Terminal simulada de un instalador que termina sin ningún paso de red saliente',
  rightCaption: 'El build arreglado lleva todos los paquetes en la ISO. El instalador no sale de la máquina durante la instalación, como exige el despliegue en campo.',
  rightLines: [
    '[ OK ] particionado completo',
    '[ OK ] sistema base desempaquetado',
    '[ OK ] paquetes extra desde la ISO',
    '[ OK ] late-commands de cloud-init',
    '[ OK ] listo · reinicio',
  ],
  narration: [
    'Los endpoints en campo no tienen salida a internet durante la instalación. La garantía offline es un requisito duro, no una preferencia.',
    'El post-mortem de esta regresión vive en el caso de la flota.',
    'Instantánea estática · 2026-12 — reconstruida del post-mortem del owner, no capturada en vivo.',
  ],
};

function Panel({
  head,
  aria,
  caption,
  lines,
}: {
  head: string;
  aria: string;
  caption: string;
  lines: string[];
}) {
  return (
    <figure className="idc-col">
      <div className="idc-head">{head}</div>
      <div className="idc-screen idc-screen--standard" role="img" aria-label={aria}>
        <pre className="idc-term" aria-hidden="true">
          {lines.map((line, i) => {
            const m = line.match(/^(\[ OK \])(\s*)(.*)$/);
            if (!m) {
              return (
                <div key={i} className="idc-term-line">
                  {line}
                </div>
              );
            }
            return (
              <div key={i} className="idc-term-line">
                <span className="idc-ok">{m[1]}</span>
                {m[2]}
                {m[3]}
              </div>
            );
          })}
        </pre>
      </div>
      <figcaption className="idc-caption">{caption}</figcaption>
    </figure>
  );
}

export default function IsoOfflineComparison({ lang = 'en' }: { lang?: Variant }) {
  const c = lang === 'es' ? ES : EN;
  return (
    <div className="idc-wrap">
      <div className="idc-panels">
        <Panel head={c.leftHead} aria={c.leftAria} caption={c.leftCaption} lines={c.leftLines} />
        <Panel head={c.rightHead} aria={c.rightAria} caption={c.rightCaption} lines={c.rightLines} />
      </div>
      <div className="idc-narration">
        <p>{c.narration[0]}</p>
        <p>{c.narration[1]}</p>
        <p className="idc-narration-note">{c.narration[2]}</p>
      </div>
    </div>
  );
}
