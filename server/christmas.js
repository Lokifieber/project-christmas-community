export function christmasTime(serverTime, release) {
  const releaseTime = release === null ? null : Date.parse(release)
  return { serverTime, releaseTime, released: release === null || serverTime >= releaseTime }
}

export function countdownCopy(gift) {
  return {
    heading: 'Ein Weihnachtswunder wartet',
    subtitle: 'Der Brief bleibt bis zur Freigabe verschlossen.',
    note: 'Komm für die Überraschung zur angegebenen Zeit zurück.',
    signature: '',
    date: gift.release ? new Intl.DateTimeFormat('de-DE', {
      dateStyle: 'long', timeStyle: 'short', timeZone: 'UTC',
    }).format(new Date(gift.release)) : '',
    zone: 'UTC',
    releasedHeading: 'Zeit für Weihnachtszauber!',
    releasedSubtitle: 'Ein Brief und eine Überraschung warten auf dich.',
    start: 'Weihnachtsgeschichte öffnen',
  }
}
