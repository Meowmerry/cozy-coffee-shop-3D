export type Vec3 = [number, number, number]

export type ZoneId = 'counter' | 'nook' | 'communal' | 'booths'

export interface Zone {
  id: ZoneId
  name: string
  type: string
  position: Vec3
  scale: number
}

export interface LayoutSettings {
  spaceWidth: number
  brickIntensity: number
  floorWarmth: number
}

export interface Environment {
  walls: string
  floor: string
}

export interface SceneConfig {
  shopId: string
  layout: LayoutSettings
  environment: Environment
  zones: Zone[]
}

export interface SceneTreeNode {
  id: string
  label: string
  children?: SceneTreeNode[]
}

export interface LibraryElement {
  id: ZoneId
  name: string
  glyph: string
}

export const initialConfig: SceneConfig = {
  shopId: 'CRZY-CUP-01',
  layout: {
    spaceWidth: 12,
    brickIntensity: 0.65,
    floorWarmth: 0.55,
  },
  environment: {
    walls: 'Exposed_Brick',
    floor: 'Dark_Wood',
  },
  zones: [
    {
      id: 'counter',
      name: 'Counter_Area',
      type: 'Espresso Machine',
      position: [-3.2, 0, -3.5],
      scale: 1,
    },
    {
      id: 'nook',
      name: 'Cozy_Nook',
      type: 'Cozy Booth',
      position: [3.4, 0, -4.2],
      scale: 1,
    },
    {
      id: 'communal',
      name: 'Communal_Table',
      type: 'Communal Table',
      position: [0.6, 0, 0.4],
      scale: 1,
    },
    {
      id: 'booths',
      name: 'Cozy_Booth',
      type: 'Cozy Booth',
      position: [4.6, 0, 2.2],
      scale: 1,
    },
  ],
}

export const sceneTree: SceneTreeNode[] = [
  {
    id: 'cafe_floor',
    label: 'Cafe_Floor',
    children: [
      {
        id: 'counter',
        label: 'Counter_Area',
        children: [{ id: 'barista_model', label: 'Barista_Model' }],
      },
      { id: 'communal', label: 'Communal_Table' },
      { id: 'booths', label: 'Cozy_Booth' },
      { id: 'nook', label: 'Fireplace_Nook' },
    ],
  },
]

export const elementLibrary: LibraryElement[] = [
  { id: 'counter', name: 'Espresso Machine', glyph: '☕' },
  { id: 'booths', name: 'Cozy Booth', glyph: '🛋️' },
  { id: 'communal', name: 'Communal Table', glyph: '🪵' },
  { id: 'nook', name: 'Fireplace Nook', glyph: '🔥' },
]
