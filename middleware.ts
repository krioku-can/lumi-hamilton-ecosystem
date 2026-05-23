import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = request.headers.get('host') || '';

  if (pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname.startsWith('/favicon') || pathname.includes('.')) {
    return NextResponse.next();
  }

  let tenantSlug = request.nextUrl.searchParams.get('tenant');

  if (!tenantSlug) {
    const cleanHost = hostname.replace(/^www\./, '').split(':')[0];
    const domainConfig = await redis.get(`domain:${cleanHost}`);
    if (domainConfig) {
      tenantSlug = (domainConfig as any).slug;
    } else {
      const subdomain = cleanHost.split('.')[0];
      if (subdomain && subdomain !== 'www' && subdomain !== 'lumi-ham') {
        tenantSlug = subdomain;
      }
    }
  }

  if (tenantSlug) {
    const url = request.nextUrl.clone();
    url.pathname = `/tenant/${tenantSlug}${pathname === '/' ? '' : pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};