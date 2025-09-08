import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Popular() {
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState({ name: '', category: '', slug: '' });

  const load = () => {
    const token = localStorage.getItem('token');
    axios.get(import.meta.env.VITE_API_URL + '/admin/popular', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => setList(r.data.people));
  };

  useEffect(load, []);

  const submit = async () => {
    const token = localStorage.getItem('token');
    await axios.post(import.meta.env.VITE_API_URL + '/admin/popular', form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setForm({ name: '', category: '', slug: '' });
    load();
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Popular People</h2>
      <div className="grid gap-2 mb-4">
        <input className="border p-2 rounded" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input className="border p-2 rounded" placeholder="Category" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} />
        <input className="border p-2 rounded" placeholder="Slug" value={form.slug} onChange={e=>setForm({...form, slug:e.target.value})} />
        <button className="px-4 py-2 rounded-xl shadow border w-fit" onClick={submit}>Add</button>
      </div>
      <ul className="space-y-2">
        {list.map(p => (
          <li key={p.id} className="border rounded-xl p-3">
            <div className="font-semibold">{p.name}</div>
            <div className="text-sm text-gray-600">{p.category}</div>
            <div className="text-xs text-gray-500">{p.slug}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
