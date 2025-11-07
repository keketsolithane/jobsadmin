import React, { useEffect, useState } from 'react';
import { supabase } from '../api/supabaseClient';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';
import '../App.css';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ full_name: '', email: '', user_type: 'job_seeker', phone: '', location: '' });

  const fetchUsers = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('users').select('*').order('created_at', { ascending: false });
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    setUsers(data || []);
  };

  useEffect(() => { fetchUsers(); }, []);

  const openAdd = () => { 
    setEditing(null); 
    setForm({ full_name: '', email: '', user_type: 'job_seeker', phone: '', location: '' }); 
    setOpen(true); 
  };

  const save = async () => {
    if (!form.full_name || !form.email) { toast.error('Name and email required'); return; }
    if (editing) {
      const { error } = await supabase.from('users').update(form).eq('id', editing.id);
      if (error) toast.error(error.message); else toast.success('Updated');
    } else {
      const { error } = await supabase.from('users').insert([form]);
      if (error) toast.error(error.message); else toast.success('Created');
    }
    setOpen(false); 
    fetchUsers();
  };

  const edit = (u) => { 
    setEditing(u); 
    setForm({ full_name: u.full_name, email: u.email, user_type: u.user_type, phone: u.phone, location: u.location }); 
    setOpen(true); 
  };

  const remove = async (id) => { 
    if (window.confirm('Delete user?')) { 
      const { error } = await supabase.from('users').delete().eq('id', id); 
      if (error) toast.error(error.message); else toast.success('Deleted'); 
      fetchUsers(); 
    } 
  };

  const filtered = users.filter(u => [u.full_name, u.email, u.user_type, u.location].join(' ').toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="page-content">
      <div className="flex justify-between items-center mb-6">
        <h2 className="table-title">Manage Users</h2>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Search users..." 
            className="p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            value={q} 
            onChange={e => setQ(e.target.value)} 
          />
          <button onClick={openAdd} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Add User</button>
        </div>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading users...</div>
        ) : (
          <table className="custom-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Type</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id}>
                  <td>{user.full_name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`status-badge ${user.user_type === 'job_seeker' ? 'approved' : 'rejected'}`}>
                      {user.user_type === 'job_seeker' ? 'Job Seeker' : 'Employer'}
                    </span>
                  </td>
                  <td>{user.phone || '-'}</td>
                  <td>{user.location || '-'}</td>
                  <td className="flex gap-2">
                    <button onClick={() => edit(user)} className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">Edit</button>
                    <button onClick={() => remove(user.id)} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal open={open} title={editing ? 'Edit User' : 'Add User'} onClose={() => setOpen(false)}>
        <div className="space-y-3">
          <input className="w-full p-2 border rounded" placeholder="Full name" value={form.full_name} onChange={e => setForm({...form, full_name: e.target.value})} />
          <input className="w-full p-2 border rounded" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <input className="w-full p-2 border rounded" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
          <input className="w-full p-2 border rounded" placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
          <select className="w-full p-2 border rounded" value={form.user_type} onChange={e => setForm({...form, user_type: e.target.value})}>
            <option value="job_seeker">Job Seeker</option>
            <option value="employer">Employer</option>
          </select>
          <div className="flex justify-end gap-2 mt-2">
            <button onClick={() => setOpen(false)} className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500">Cancel</button>
            <button onClick={save} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
