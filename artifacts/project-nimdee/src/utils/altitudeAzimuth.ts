export type DomePoint = [number, number];

const radians = (degrees: number) => (degrees * Math.PI) / 180;

/**
 * Orthographically project a star onto the supplied celestial dome.
 * North is at the back of the horizon ellipse; east is to the right.
 */
export function projectCoordinates(altitude: number, azimuth: number): DomePoint {
  if (altitude >= 90) return [300, 300 - Math.sqrt(210 ** 2 - 70 ** 2)];

  const h = radians(altitude);
  const b = radians(azimuth);
  return [
    300 + 210 * Math.cos(h) * Math.sin(b),
    300 - Math.sqrt(210 ** 2 - 70 ** 2) * Math.sin(h) - 70 * Math.cos(h) * Math.cos(b),
  ];
}

const directions = ["North", "Northeast", "East", "Southeast", "South", "Southwest", "West", "Northwest"];

export function directionForAzimuth(azimuth: number): string {
  return directions[Math.round(((azimuth % 360) + 360) % 360 / 45) % 8];
}
