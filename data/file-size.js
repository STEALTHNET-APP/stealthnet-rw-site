export function fileSize(bytes) {
  const format = new Intl.NumberFormat('ru', { maximumFractionDigits: 1 })
  if (bytes < 1024) return format.format(bytes) + ' Б'
  if (bytes < 1024 * 1024) return format.format(bytes / 1024) + ' КБ'
  return format.format(bytes / (1024 * 1024)) + ' МБ'
}
