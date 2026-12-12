import { NextResponse } from 'next/server';
import { getStore } from '../../../lib/store';

export const dynamic = 'force-dynamic';
const allowed = ['vendors','customers','products','purchase-orders','goods-receipt','inventory','sales-orders','invoices','payments','accounts','approvals','reports','audit-trail'];

type Context = { params: { module: string } };

export async function GET(_request: Request, { params }: Context) {
  if (!allowed.includes(params.module)) return NextResponse.json({ error: 'Module not found' }, { status: 404 });
  const store = getStore();
  return NextResponse.json(store.data![params.module] ?? []);
}

export async function POST(request: Request, { params }: Context) {
  if (!allowed.includes(params.module)) return NextResponse.json({ error: 'Module not found' }, { status: 404 });
  const body = await request.json();
  const store = getStore();
  const record = { ...body, id: store.nextId++ };
  store.data![params.module] = [record, ...(store.data![params.module] ?? [])];
  return NextResponse.json(record, { status: 201 });
}
