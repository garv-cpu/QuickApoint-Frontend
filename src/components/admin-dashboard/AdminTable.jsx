import React from 'react';


export default function AdminTable({ columns = [], data = [], rowKey = '_id' }) {
    return (
        <div className="overflow-auto">
            <table className="w-full min-w-[700px] border-collapse">
                <thead>
                    <tr className="bg-gray-100 text-left">
                        {columns.map((col) => (
                            <th key={col.key} className="p-3 border-b font-semibold text-sm">
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>


                <tbody>
                    {data.map((row) => (
                        <tr key={row[rowKey]} className="hover:bg-gray-50">
                            {columns.map((col) => (
                                <td key={col.key} className="p-3 border-b text-sm align-top">
                                    {col.render ? col.render(row) : row[col.key] ?? '-'}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}