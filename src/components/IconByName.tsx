import { Armchair, Building2, Bath, Coffee, Snowflake, Cctv, Clock, Droplets, Lamp, Lock, Mic, Newspaper, ParkingCircle, Plug, Users, VolumeX, Wifi, Zap, type LucideIcon } from 'lucide-react';

const MAP: Record<string, LucideIcon> = {
  armchair: Armchair, 'volume-x': VolumeX, wifi: Wifi, lamp: Lamp, plug: Plug, droplets: Droplets, cctv: Cctv,
  newspaper: Newspaper, lock: Lock, clock: Clock, bath: Bath, parking: ParkingCircle, users: Users, building: Building2, snowflake: Snowflake, coffee: Coffee, mic: Mic, zap: Zap,
};

export default function IconByName({ name, size = 24, className = '' }: { name: string; size?: number; className?: string }) {
  const I = MAP[name] ?? Clock;
  return <I size={size} className={className} aria-hidden="true" />;
}
