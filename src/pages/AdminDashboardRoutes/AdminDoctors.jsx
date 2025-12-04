import { useEffect, useState } from 'react';
import api from '../../components/admin-dashboard/api';
import AdminTable from '../../components/admin-dashboard/AdminTable';
import AdminModal from '../../components/admin-dashboard/AdminModal';
import ConfirmModal from '../../components/admin-dashboard/ConfirmModal';
import AdminLayout from '../../layouts/AdminLayout';

export default function AdminDoctors() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState({ name: '', specialization: '', avgMins: 15 });
    const [editing, setEditing] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [toDelete, setToDelete] = useState(null);

    async function load() {
        setLoading(true);
        try {
            const res = await api.get('/admin/doctors');
            setData(res.data || []);
        } catch (err) {
            console.error("Failed to load doctors", err);
        }
        setLoading(false);
    }

    useEffect(() => { load(); }, []);

    async function save() {
        try {
            if (editing) {
                await api.patch(`/admin/doctors/${editing._id}`, form);
            } else {
                await api.post('/admin/doctors', form);
            }

            setModalOpen(false);
            setEditing(null);
            setForm({ name: '', specialization: '', avgMins: 15 });
            load();
        } catch (err) {
            console.error("Failed to save doctor", err);
        }
    }

    function edit(row) {
        setEditing(row);
        setForm({
            name: row.name,
            specialization: row.specialization,
            avgMins: row.avgMins
        });
        setModalOpen(true);
    }

    function confirmDelete(row) {
        setToDelete(row);
        setConfirmOpen(true);
    }

    async function doDelete() {
        try {
            await api.delete(`/admin/doctors/${toDelete._id}`);
            setConfirmOpen(false);
            load();
        } catch (err) {
            console.error("Failed to delete doctor", err);
        }
    }

    const columns = [
        { key: 'name', label: 'Name' },
        { key: 'specialization', label: 'Specialization' },
        { key: 'avgMins', label: 'Avg Mins' },
        {
            key: 'actions',
            label: 'Actions',
            render: (row) => (
                <div className="flex gap-2">
                    <button
                        onClick={() => edit(row)}
                        className="px-3 py-1 bg-blue-600 text-white rounded"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => confirmDelete(row)}
                        className="px-3 py-1 bg-red-600 text-white rounded"
                    >
                        Delete
                    </button>
                </div>
            )
        }
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Doctors</h2>

                <button
                    onClick={() => {
                        setForm({ name: '', specialization: '', avgMins: 15 });
                        setEditing(null);
                        setModalOpen(true);
                    }}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                >
                    + Add Doctor
                </button>
            </div>

            {loading ? (
                <div>Loading...</div>
            ) : (
                <AdminTable columns={columns} data={data} />
            )}

            <AdminModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={editing ? "Edit Doctor" : "Add Doctor"}
            >
                <div className="space-y-3">
                    <input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border p-2 rounded"
                        placeholder="Doctor Name"
                    />

                    <input
                        value={form.specialization}
                        onChange={(e) =>
                            setForm({ ...form, specialization: e.target.value })
                        }
                        className="w-full border p-2 rounded"
                        placeholder="Specialization"
                    />

                    <input
                        value={form.avgMins}
                        onChange={(e) =>
                            setForm({ ...form, avgMins: Number(e.target.value) })
                        }
                        type="number"
                        className="w-full border p-2 rounded"
                        placeholder="Average Minutes per Patient"
                    />

                    <div className="flex gap-2 pt-3">
                        <button
                            onClick={save}
                            className="px-4 py-2 bg-blue-600 text-white rounded"
                        >
                            Save
                        </button>
                        <button
                            onClick={() => setModalOpen(false)}
                            className="px-4 py-2 bg-gray-100 rounded"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </AdminModal>

            <ConfirmModal
                open={confirmOpen}
                title="Delete Doctor"
                message={`Delete doctor "${toDelete?.name}"?`}
                onCancel={() => setConfirmOpen(false)}
                onConfirm={doDelete}
            />
        </div>
    );
}
