import React, { useEffect, useState } from 'react';
import { supabase } from '../api/supabaseClient';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';
import '../App.css';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '', company: '', location: '', job_type: 'Full-time', category: '',
    salary_min: '', salary_max: '', description: '', requirements: '',
    company_website: '', is_active: true
  });

  const fetchJobs = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('jobs').select('*').order('created_at', { ascending: false });
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    setJobs(data || []);
  };

  useEffect(() => { fetchJobs(); }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({
      title: '', company: '', location: '', job_type: 'Full-time', category: '',
      salary_min: '', salary_max: '', description: '', requirements: '',
      company_website: '', is_active: true
    });
    setOpen(true);
  };

  const save = async () => {
    if (!form.title || !form.company) { toast.error('Title and company required'); return; }
    if (editing) {
      const { error } = await supabase.from('jobs').update(form).eq('id', editing.id);
      if (error) toast.error(error.message); else toast.success('Updated');
    } else {
      const { error } = await supabase.from('jobs').insert([form]);
      if (error) toast.error(error.message); else toast.success('Created');
    }
    setOpen(false);
    fetchJobs();
  };

  const edit = (job) => { setEditing(job); setForm({ ...job }); setOpen(true); };
  const remove = async (id) => {
    if (window.confirm('Delete job?')) {
      const { error } = await supabase.from('jobs').delete().eq('id', id);
      if (error) toast.error(error.message); else toast.success('Deleted');
      fetchJobs();
    }
  };
  const toggleActive = async (row) => {
    const { error } = await supabase.from('jobs').update({ is_active: !row.is_active }).eq('id', row.id);
    if (error) toast.error(error.message); else toast.success('Updated');
    fetchJobs();
  };

  const filtered = jobs.filter(j => [j.title, j.company, j.location, j.category].join(' ').toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="page-content">
      <div className="flex justify-between items-center mb-6">
        <h2 className="table-title">Manage Jobs</h2>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search jobs..."
            className="p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          <button onClick={openAdd} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Add Job</button>
        </div>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading jobs...</div>
        ) : (
          <table className="custom-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Type</th>
                <th>Category</th>
                <th>Salary</th>
                <th>Active</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(job => (
                <tr key={job.id}>
                  <td>{job.title}</td>
                  <td>{job.company}</td>
                  <td>{job.location}</td>
                  <td>{job.job_type}</td>
                  <td>{job.category}</td>
                  <td>{job.salary_min || '-'} - {job.salary_max || '-'}</td>
                  <td>
                    <span className={`status-badge ${job.is_active ? 'approved' : 'rejected'}`}>
                      {job.is_active ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="flex gap-2">
                    <button onClick={() => edit(job)} className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">Edit</button>
                    <button onClick={() => toggleActive(job)} className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                      {job.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                    <button onClick={() => remove(job.id)} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal open={open} title={editing ? 'Edit Job' : 'Add Job'} onClose={() => setOpen(false)}>
        <div className="space-y-3">
          <input className="w-full p-2 border rounded" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <input className="w-full p-2 border rounded" placeholder="Company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
          <input className="w-full p-2 border rounded" placeholder="Location" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
          <input className="w-full p-2 border rounded" placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
          <input className="w-full p-2 border rounded" placeholder="Salary min" value={form.salary_min || ''} onChange={e => setForm({ ...form, salary_min: e.target.value })} />
          <input className="w-full p-2 border rounded" placeholder="Salary max" value={form.salary_max || ''} onChange={e => setForm({ ...form, salary_max: e.target.value })} />
          <textarea className="w-full p-2 border rounded" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="flex justify-end gap-2 mt-2">
            <button onClick={() => setOpen(false)} className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500">Cancel</button>
            <button onClick={save} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
