// "localhost" in a runtime-config value means the machine running the
// browser, not the dev machine. That's correct when testing on the same
// computer, but breaks the moment the page is loaded from another device
// on the LAN (e.g. a phone hitting http://192.168.x.x:3000) — "localhost"
// then resolves to the phone itself, which has nothing listening on that
// port. Swap it for the hostname the page was actually loaded from.
export function lanAware(value: string): string {
  if (!import.meta.client) return value
  const { hostname } = window.location
  if (hostname === 'localhost' || hostname === '127.0.0.1') return value
  return value.replaceAll('localhost', hostname)
}
