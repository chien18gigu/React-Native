export function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Bán kính Trái Đất (m)
  const toRad = (deg) => (deg * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(meters) {
  if (!meters || meters < 1000) {
    return `${Math.round(meters || 0)} m`;
  }
  return `${(meters / 1000).toFixed(2)} km`;
}

export function formatDuration(startMs, endMs) {
  const sec = Math.max(0, Math.floor((endMs - startMs) / 1000));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

export function formatTripShareText(trip) {
  return [
    `NHẬT KÝ HÀNH TRÌNH GPS - ${trip.title}`,
    `Bắt đầu: ${trip.startTimeText}`,
    `Kết thúc: ${trip.endTimeText}`,
    `Thời lượng: ${trip.durationText}`,
    `Quãng đường: ${formatDistance(trip.distanceMeters)}`,
    `Số điểm ghi nhận: ${trip.pointsCount}`,
    trip.lastPoint
      ? `Tọa độ cuối: ${trip.lastPoint.latitude.toFixed(6)}, ${trip.lastPoint.longitude.toFixed(6)} (±${Math.round(trip.lastPoint.accuracy || 0)}m)`
      : '',
  ]
    .filter(Boolean)
    .join('\n');
}
