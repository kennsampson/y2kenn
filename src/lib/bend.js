// Turns a list of points into an SVG path with softly rounded corners.
export function bend(points, radius = 12) {
  const toward = ([ax, ay], [bx, by]) => {
    const length = Math.hypot(bx - ax, by - ay);
    const t = Math.min(radius, length / 2) / length;
    return `${(ax + (bx - ax) * t).toFixed(1)} ${(ay + (by - ay) * t).toFixed(1)}`;
  };
  return points
    .map((p, i) => {
      if (i === 0) return `M${p.join(' ')}`;
      if (i === points.length - 1) return `L${p.join(' ')}`;
      return `L${toward(p, points[i - 1])}Q${p.join(' ')} ${toward(p, points[i + 1])}`;
    })
    .join('');
}
