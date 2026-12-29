'use client';
import { useState } from 'react';
import { api } from '@/lib/api/client';
import { formatRegNumber } from '@/lib/format-reg';

const inputCls = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white';

/** Inline "create vehicle" form for a given customer. Calls onCreated with the new vehicle record. */
export function NewVehicleForm({ customerId, onCreated, onCancel }: {
  customerId: string;
  onCreated: (vehicle: any) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({ vehicleType: 'BIKE', registrationNumber: '', brand: '', model: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const create = async () => {
    if (!form.registrationNumber || !form.brand || !form.model) { setError('Registration, brand and model are required'); return; }
    setError(''); setSaving(true);
    const res = await api.post<any>('/admin/vehicles', { ...form, customerId });
    setSaving(false);
    if (res.success && res.data) onCreated(res.data);
    else setError(res.error?.message || 'Failed to create vehicle');
  };

  return (
    <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-900/20 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-blue-700 dark:text-blue-300">New Vehicle</span>
        <button type="button" onClick={onCancel} className="text-xs text-gray-500 hover:underline">Cancel</button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <select className={inputCls} value={form.vehicleType} onChange={(e) => setForm({ ...form, vehicleType: e.target.value })}>
          <option value="BIKE">Motorcycle</option><option value="OTHER">Scooter / Other</option>
        </select>
        <input className={inputCls} placeholder="WB-26-AB-1234" value={form.registrationNumber} onChange={(e) => setForm({ ...form, registrationNumber: formatRegNumber(e.target.value) })} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input className={inputCls} placeholder="Brand *" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
        <input className={inputCls} placeholder="Model *" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} />
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <button type="button" onClick={create} disabled={saving} className="w-full rounded-lg bg-green-600 py-1.5 text-xs font-semibold text-white hover:bg-green-700 disabled:opacity-50">
        {saving ? 'Creating...' : 'Create Vehicle'}
      </button>
    </div>
  );
}
