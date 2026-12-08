// QC sheet seri "MENIPU TIMBANGAN": tokoh, lokasi, benda penting. Bukan video produksi; dipakai untuk mengecek tampilan sebelum part 1.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene, Ctx } from "../Main";
import { Rig, Person, Lights, V3 } from "../style/kit";
import { Floor } from "../style/props";
import { CHAR } from "../style/characters";
import { LAYOUT, TokoRahmat, KiosHusein, RumahRahmat, MasjidPasar, MasjidDalam, Timbangan, AnakTimbangan, BerasKemasan, CCTV, BukuTransaksi, PonselDeni, LayarRekaman, KarungBeras } from "../style/toko";
export const meta = { id: "SeriSheet", durationInFrames: 20 * 30 };
const cam = (p: V3, l: V3, t: number) => <Rig t={t} t0={0} t1={1} from={p} to={p} lookFrom={l} lookTo={l} hand={0} />;
const Chars: React.FC<Ctx> = ({ t, f }) => (<>{cam([0, 3.4, 19], [0, 2.4, 0], t)}<Lights /><Floor kind="plank" a="#8a4a28" b="#7a3f22" unit={2} />
  {(["rahmat", "deni", "siti", "husein", "aminah"] as const).map((k, i) => <Person key={k} p={[(i - 2) * 3.0, 0, 0]} h={3.4} look={CHAR[k]} f={f} pose={{ mood: "smile", arms: i === 2 ? "point" : "down", talk: 0 }} />)}</>);
const Toko: React.FC<Ctx> = ({ t, f }) => (<>{cam([0, 4.6, 15], [0, 3.2, -2], t)}<Lights /><TokoRahmat t={t} kg="5.00" />
  <Person p={[0.2, 0, 0.6]} h={3.4} look={CHAR.rahmat} f={f} pose={{ mood: "smile", arms: "chest" }} /><Person p={[-2, 0, 0.6]} h={3.3} look={CHAR.deniPegawai} f={f} pose={{ mood: "worry" }} />
  <Person p={[4.6, 0, 0.6]} h={3.3} look={CHAR.siti} f={f} pose={{ mood: "angry", armR: [0.55, 0.62], armL: [-0.55, 0.62] }} /></>);
const Kios: React.FC<Ctx> = ({ t, f }) => (<>{cam([7, 5.6, 33], [7, 3.0, -2], t)}<Lights /><TokoRahmat t={t} /><KiosHusein />
  <Person p={[11.4, 0, 0.6]} h={3.4} look={CHAR.husein} f={f} pose={{ mood: "deadpan", arms: "chest" }} /><Person p={[2, 0, 0.6]} h={3.4} look={CHAR.rahmat} f={f} pose={{ mood: "smile" }} /></>);
const Rumah: React.FC<Ctx> = ({ t, f }) => (<>{cam([0, 4.8, 16], [0, 3, -3], t)}<Lights /><RumahRahmat />
  <Person p={[1.2, 0, 0]} h={3.4} look={CHAR.aminah} f={f} pose={{ mood: "sad" }} /><Person p={[-1.4, 0, 0]} h={3.4} look={CHAR.rahmat} f={f} pose={{ mood: "smile" }} /></>);
const MLuar: React.FC<Ctx> = ({ t, f }) => (<>{cam([0, 5, 19], [0, 3.6, -3], t)}<Lights /><MasjidPasar />
  <Person p={[2.4, 0, 1]} h={3.4} look={CHAR.husein} f={f} pose={{ mood: "smile" }} /></>);
const MDalam: React.FC<Ctx> = ({ t, f }) => (<>{cam([0, 4.4, 14], [0, 2, -4], t)}<Lights /><MasjidDalam /></>);
const Benda: React.FC<Ctx> = ({ t }) => (<>{cam([0, 2.8, 13], [0, 1.4, 0], t)}<Lights /><Floor kind="tile" a="#d9d2c0" b="#cbc3ad" unit={2} />
  <Timbangan p={[-4.2, 0, 0]} s={1.5} kg="5.00" curang /><AnakTimbangan p={[-2.2, 0, 0]} s={1.5} /><BerasKemasan p={[-0.7, 0, 0]} s={1.5} /><KarungBeras p={[1.2, 0, 0]} s={1.1} />
  <BukuTransaksi p={[3.3, 1.8, 0]} s={0.75} /><PonselDeni p={[5.2, 1.3, 0]} s={1.1} t={t} /><CCTV p={[-4, 3.6, -1]} t={t} s={1.5} /></>);
const Rekaman: React.FC<Ctx> = ({ t }) => (<>{cam([0, 3, 12], [0, 2.6, 0], t)}<Lights /><Floor kind="tile" a="#2b3350" b="#232a44" unit={2} />
  <LayarRekaman p={[-2.8, 3.2, 0]} s={[4.6, 2.9]} asli t={t * 7} tamper={1} /><LayarRekaman p={[2.6, 3.2, 0]} s={[4.6, 2.9]} asli={false} t={t * 7} tamper={1} /></>);
const Belakang: React.FC<Ctx> = ({ t, f }) => (<>{cam([0, 3.4, 19], [0, 2.4, 0], t)}<Lights /><Floor kind="plank" a="#8a4a28" b="#7a3f22" unit={2} />
  {(["rahmat", "deni", "siti", "husein", "aminah"] as const).map((k, i) => <Person key={k} p={[(i - 2) * 3.0, 0, 0]} h={3.4} look={CHAR[k]} f={f} yaw={Math.PI} pose={{ mood: "smile", arms: i === 2 ? "up" : "down" }} />)}</>);
const Samping: React.FC<Ctx> = ({ t, f }) => (<>{cam([0, 3.4, 19], [0, 2.4, 0], t)}<Lights /><Floor kind="plank" a="#8a4a28" b="#7a3f22" unit={2} />
  {(["rahmat", "deni", "siti", "husein", "aminah"] as const).map((k, i) => <Person key={k} p={[(i - 2) * 3.0, 0, 0]} h={3.4} look={CHAR[k]} f={f} yaw={i % 2 ? -Math.PI / 2 : Math.PI / 2} pose={{ mood: "smile", walk: i * 1.3, speed: 0.6 }} />)}</>);
const Sc: React.FC<{ i: number; c: (x: Ctx) => React.ReactNode; first?: boolean; bg: string }> = ({ i, c, first, bg }) => <Scene first={first} start={i * 2} end={i * 2 + 2} bg={bg}>{c}</Scene>;
export default () => (<AbsoluteFill>
  <Sc i={0} first bg="#925b32" c={(c) => <Chars {...c} />} /><Sc i={1} bg="#d9cfae" c={(c) => <Toko {...c} />} /><Sc i={2} bg="#cfc7a8" c={(c) => <Kios {...c} />} /><Sc i={3} bg="#bcd2bc" c={(c) => <Rumah {...c} />} />
  <Sc i={4} bg="#8ed0ff" c={(c) => <MLuar {...c} />} /><Sc i={5} bg="#e8e0c4" c={(c) => <MDalam {...c} />} /><Sc i={6} bg="#d9d2c0" c={(c) => <Benda {...c} />} /><Sc i={7} bg="#1b2038" c={(c) => <Rekaman {...c} />} />
  <Sc i={8} bg="#925b32" c={(c) => <Belakang {...c} />} /><Sc i={9} bg="#925b32" c={(c) => <Samping {...c} />} />
</AbsoluteFill>);
void LAYOUT;
