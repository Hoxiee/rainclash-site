// Pages answers every attached hostname; only the apex is canonical, so the legacy hostnames redirect there with the
// path and query intact. Preview deployments (<hash>.rainclash.pages.dev) stay reachable.
const canonicalOrigin = 'https://rainclash.app'
const legacyHosts: Record<string, true> = { 'rainclash.pages.dev': true, 'www.rainclash.app': true }

export function onRequest({ request, next }: { request: Request, next(): Promise<Response> }): Response | Promise<Response> {
  const url = new URL(request.url)
  if (!Object.hasOwn(legacyHosts, url.host)) return next()
  return Response.redirect(`${canonicalOrigin}${url.pathname}${url.search}`, 301)
}
