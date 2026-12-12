import { NextResponse } from 'next/server';
import { getStore } from '../../../../lib/store';

export const dynamic = 'force-dynamic';
const allowed = ['vendors','customers','products','purchase-orders','goods-receipt','inventory','sales-orders','invoices','payments','accounts','approvals','reports','audit-trail'];
type Context = { params: { module: string; id: string } };

export async function PUT(request: Request, { params }: Context) {
  if (!allowed.includes(params.module)) return NextResponse.json({ error: 'Module not found' }, { status: 404 });
  const store = getStore();
  const id = Number(params.id);
  const body = await request.json();
  const rows = store.data![params.module] ?? [];
  const index = rows.findIndex((row) => row.id === id);
  if (index < 0) return NextResponse.json({ error: 'Record not found' }, { status: 404 });
  const updated = { ...body, id };
  rows[index] = updated;
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: Context) {
  if (!allowed.includes(params.module)) return NextResponse.json({ error: 'Module not found' }, { status: 404 });
  const store = getStore();
  const id = Number(params.id);
  const rows = store.data![params.module] ?? [];
  const updated = rows.filter((row) => row.id !== id);
  if (updated.length === rows.length) return NextResponse.json({ error: 'Record not found' }, { status: 404 });
  store.data![params.module] = updated;
  return NextResponse.json({ success: true });
}
