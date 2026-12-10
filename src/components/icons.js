import { Globe, Smartphone, Layers, Cpu, Compass, Code2, Cloud, ShieldCheck, Database, Palette, Rocket, BarChart3 } from 'lucide-react'
export const ICONS = { Globe, Smartphone, Layers, Cpu, Compass, Code2, Cloud, ShieldCheck, Database, Palette, Rocket, BarChart3 }
export const ICON_NAMES = Object.keys(ICONS)
export const iconFor = (n) => ICONS[n] || Layers
