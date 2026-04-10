export const shareWhatsApp = (message: string) => {
  const url = `https://wa.me/8801787715005?text=${encodeURIComponent(message)}`
  window.open(url, '_blank')
}
