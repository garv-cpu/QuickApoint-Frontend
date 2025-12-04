import { useEffect, useState } from 'react';
import api from '../../components/admin-dashboard/api';
import AdminTable from '../../components/admin-dashboard/AdminTable';
import AdminLayout from '../../layouts/AdminLayout';


export default function AdminAppointments() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);


    async function load() {
        setLoading(true);
        try {
            const res = await api.get('/admin/appointments');
            setData(res.data || []);
        } catch (err) { console.error(err); }
        setLoading(false);
    }


    useEffect(() => { load(); }, []);


    async function updateStatus(id, status) {
        try {
            await api.patch(`/admin/appointments/${id}/status`, { status });
            load();
        } catch (err) { console.error(err); }
    }


    const columns = [
        { key: 'doctorName', label: 'Doctor' },
        { key: 'userId', label: 'User ID' },
        { key: 'token', label: 'Token' },
        { key: 'status', label: 'Status' },
        { key: 'createdAt', label: 'Created', render: (r) => new Date(r.createdAt).toLocaleString() },
        {
            key: 'actions', label: 'Actions', render: (row) => (
                <div className="flex gap-2">
                    <button onClick={() => updateStatus(row._id, 'completed')} className="px-2 py-1 bg-green-600 text-white rounded">Complete</button>
                    <button onClick={() => updateStatus(row._id, 'cancelled')} className="px-2 py-1 bg-red-600 text-white rounded">Cancel</button>
                </div>
            )
        }
    ];


    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Appointments</h2>
            </div>


            {loading ? <div>Loading...</div> : <AdminTable columns={columns} data={data} />}
        </div>
    );
}