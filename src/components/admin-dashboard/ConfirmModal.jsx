export default function ConfirmModal({ open, title, message, onCancel, onConfirm }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm text-gray-600 mt-2">{message}</p>
                <div className="mt-4 flex gap-2 justify-end">
                    <button onClick={onCancel} className="px-3 py-2 rounded bg-gray-100">Cancel</button>
                    <button onClick={onConfirm} className="px-3 py-2 rounded bg-red-600 text-white">Delete</button>
                </div>
            </div>
        </div>
    );
}