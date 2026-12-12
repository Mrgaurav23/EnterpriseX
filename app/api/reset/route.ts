import { NextResponse } from 'next/server';
import { initialData, getStore } from '../../../lib/store';
export async function POST() {
  const store = getStore();
  store.data = structuredClone(initialData);
  store.nextId = 100;
  return NextResponse.json({ success: true });
}
