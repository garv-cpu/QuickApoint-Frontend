import { useEffect, useState } from "react";
import api from "../../components/admin-dashboard/api";
import AdminTable from "../../components/admin-dashboard/AdminTable";
import AdminModal from "../../components/admin-dashboard/AdminModal";
import ConfirmModal from "../../components/admin-dashboard/ConfirmModal";
import AdminLayout from "../../layouts/AdminLayout";

export default function AdminRecords() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    const [modalOpen, setModalOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);

    const [form, setForm] = useState({
        userId: "",
        title: "",
        date: "",
        url: "",
    });

    const [editing, setEditing] = useState(null);
    const [toDelete, setToDelete] = useState(null);

    // ---------------------------------------------
    // LOAD DATA
    // ---------------------------------------------
    async function load() {
        setLoading(true);
        try {
            const res = await api.get("/admin/records");
            setData(res.data || []);
        } catch (err) {
            console.error("Load records error:", err);
        }
        setLoading(false);
    }

    useEffect(() => {
        load();
    }, []);

    // ---------------------------------------------
    // SAVE (CREATE / UPDATE)
    // ---------------------------------------------
    async function save() {
        try {
            if (editing) {
                await api.patch(`/admin/records/${editing._id}`, form);
            } else {
                await api.post("/admin/records", form);
            }

            setModalOpen(false);
            setEditing(null);
            setForm({ userId: "", title: "", date: "", url: "" });
            load();
        } catch (err) {
            console.error("Save error:", err);
        }
    }

    // ---------------------------------------------
    // DELETE
    // ---------------------------------------------
    async function remove() {
        try {
            await api.delete(`/admin/records/${toDelete._id}`);
            setConfirmOpen(false);
            setToDelete(null);
            load();
        } catch (err) {
            console.error("Delete error:", err);
        }
    }

    // ---------------------------------------------
    // TABLE COLUMNS
    // ---------------------------------------------
    const columns = [
        { key: "userId", label: "User ID" },
        { key: "title", label: "Title" },
        {
            key: "date",
            label: "Date",
            render: (r) => new Date(r.date).toLocaleDateString(),
        },
        {
            key: "url",
            label: "URL",
            render: (r) => (
                <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline"
                >
                    Open
                </a>
            ),
        },
        {
            key: "actions",
            label: "Actions",
            render: (row) => (
                <div className="flex gap-2">
                    <button
                        onClick={() => {
                            setEditing(row);
                            setForm({ ...row });
                            setModalOpen(true);
                        }}
                        className="px-3 py-1 bg-blue-600 text-white rounded"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => {
                            setToDelete(row);
                            setConfirmOpen(true);
                        }}
                        className="px-3 py-1 bg-red-600 text-white rounded"
                    >
                        Delete
                    </button>
                </div>
            ),
        },
    ];

    // ---------------------------------------------
    // RENDER
    // ---------------------------------------------
    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Records</h2>

                <button
                    onClick={() => {
                        setEditing(null);
                        setForm({ userId: "", title: "", date: "", url: "" });
                        setModalOpen(true);
                    }}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                >
                    + Add
                </button>
            </div>

            {loading ? (
                <div>Loading...</div>
            ) : (
                <AdminTable columns={columns} data={data} />
            )}

            {/* Modal */}
            <AdminModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={editing ? "Edit Record" : "Add Record"}
            >
                <div className="space-y-3">
                    <input
                        value={form.userId}
                        onChange={(e) => setForm({ ...form, userId: e.target.value })}
                        className="w-full border p-2 rounded"
                        placeholder="User ID"
                    />

                    <input
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        className="w-full border p-2 rounded"
                        placeholder="Title"
                    />

                    <input
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full border p-2 rounded"
                        placeholder="YYYY-MM-DD"
                    />

                    <input
                        value={form.url}
                        onChange={(e) => setForm({ ...form, url: e.target.value })}
                        className="w-full border p-2 rounded"
                        placeholder="File URL"
                    />

                    <div className="flex gap-2">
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

            {/* Confirm Delete */}
            <ConfirmModal
                open={confirmOpen}
                title="Delete Record"
                message={`Are you sure you want to delete "${toDelete?.title}"?`}
                onCancel={() => setConfirmOpen(false)}
                onConfirm={remove}
            />
        </div>
    );
}
