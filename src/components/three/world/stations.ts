import * as THREE from 'three';

export interface StationMeta {
  index: number;
  code: string;
  label: string;
  position: [number, number, number];
  accentColor: string;
  iconShape: 'octahedron' | 'prism' | 'torus' | 'cubeMatrix' | 'rings';
}

export const STATIONS: StationMeta[] = [
  {
    index: 0,
    code: '01',
    label: 'ORIGIN',
    position: [0, 0, 0],
    accentColor: '#38bdf8',
    iconShape: 'octahedron',
  },
  {
    index: 1,
    code: '02',
    label: 'ABOUT',
    position: [16, 2.5, -24],
    accentColor: '#60a5fa',
    iconShape: 'prism',
  },
  {
    index: 2,
    code: '03',
    label: 'SKILLS',
    position: [-16, -2.0, -48],
    accentColor: '#a855f7',
    iconShape: 'torus',
  },
  {
    index: 3,
    code: '04',
    label: 'PROJECTS',
    position: [16, 2.0, -72],
    accentColor: '#22d3ee',
    iconShape: 'cubeMatrix',
  },
  {
    index: 4,
    code: '05',
    label: 'CONTACT',
    position: [0, 0, -96],
    accentColor: '#34d399',
    iconShape: 'rings',
  },
];

export const BASE_CAMERA_OFFSET: [number, number, number] = [0, 0.2, 11.2];
export const BASE_LOOKAT_OFFSET: [number, number, number] = [0, 0.1, 0];

export const CAMERA_CURVE = new THREE.CatmullRomCurve3(
  STATIONS.map(
    (station) =>
      new THREE.Vector3(
        station.position[0] + BASE_CAMERA_OFFSET[0],
        station.position[1] + BASE_CAMERA_OFFSET[1],
        station.position[2] + BASE_CAMERA_OFFSET[2]
      )
  ),
  false,
  'catmullrom',
  0.45
);

export const LOOKAT_CURVE = new THREE.CatmullRomCurve3(
  STATIONS.map(
    (station) =>
      new THREE.Vector3(
        station.position[0] + BASE_LOOKAT_OFFSET[0],
        station.position[1] + BASE_LOOKAT_OFFSET[1],
        station.position[2] + BASE_LOOKAT_OFFSET[2]
      )
  ),
  false,
  'catmullrom',
  0.45
);

export const CONDUIT_CURVE = new THREE.CatmullRomCurve3(
  STATIONS.map(
    (station) =>
      new THREE.Vector3(station.position[0], station.position[1] - 3.15, station.position[2])
  ),
  false,
  'catmullrom',
  0.5
);
