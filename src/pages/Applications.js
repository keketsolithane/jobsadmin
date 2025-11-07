import React, { useEffect, useState } from 'react';
import { supabase } from '../api/supabaseClient';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';
import '../App.css';

export default function Applications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState('');
  const [viewing, setViewing] = useState(null);

  const fetchApps = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('job_applications')
      .select('*')
      .order('applied_at', { ascending: false });
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    setApps(data || []);
  };

  useEffect(() => { fetchApps(); }, []);

  const approve = async (row) => {
    const { error } = await supabase.from('job_applications')
      .update({ status: 'approved' })
      .eq('id', row.id);
    if (error) toast.error(error.message); 
    else toast.success('Approved');
    fetchApps();
  };

  const reject = async (row) => {
    const { error } = await supabase.from('job_applications')
      .update({ status: 'rejected' })
      .eq('id', row.id);
    if (error) toast.error(error.message); 
    else toast.success('Rejected');
    fetchApps();
  };

  const remove = async (id) => {
    if (window.confirm('Delete application?')) {
      const { error } = await supabase.from('job_applications')
        .delete()
        .eq('id', id);
      if (error) toast.error(error.message); 
      else toast.success('Deleted');
      fetchApps();
    }
  };

  const filtered = apps.filter(a =>
    [a.job_title, a.company_name, a.job_location, a.cover_letter, a.status]
      .join(' ').toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="page-content">
      <div className="flex justify-between items-center mb-6">
        <h2 className="table-title">Job Applications</h2>
        <input
          type="text"
          placeholder="Search applications..."
          className="p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
      </div>

      <div className="table-container">
        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading applications...</div>
        ) : (
          <table className="custom-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Applicant</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(row => (
                <tr key={row.id}>
                  <td>{row.job_title}</td>
                  <td>{row.company_name}</td>
                  <td>{row.job_location}</td>
                  <td>{row.job_seeker_id}</td>
                  <td>
                    <span className={`status-badge ${row.status.toLowerCase()}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="flex gap-2">
                    <button
                      onClick={() => setViewing(row)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      View
                    </button>
                    <button
                      onClick={() => approve(row)}
                      className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => reject(row)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => remove(row.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal open={Boolean(viewing)} title="Application Details" onClose={() => setViewing(null)}>
        {viewing && (
          <div className="space-y-3">
            <p><strong>Job:</strong> {viewing.job_title}</p>
            <p><strong>Company:</strong> {viewing.company_name}</p>
            <p><strong>Location:</strong> {viewing.job_location}</p>
            <p><strong>Cover Letter:</strong></p>
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded border">
              {viewing.cover_letter}
            </div>
            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={() => setViewing(null)}
                className="px-3 py-1 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
