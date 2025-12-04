import Layout from "../components/Layout";

export default function Notifications() {
  const notifications = [
    { msg: "Appointment confirmed with Dr. Sharma", time: "5 mins ago" },
    { msg: "Your queue number is updated", time: "20 mins ago" },
  ];

  return (
    <Layout>
      <h2 className="text-xl font-semibold mb-4">Notifications</h2>

      <div className="bg-white rounded-xl shadow divide-y">
        {notifications.map((n, i) => (
          <div key={i} className="p-4">
            <p>{n.msg}</p>
            <span className="text-gray-600 text-sm">{n.time}</span>
          </div>
        ))}
      </div>
    </Layout>
  );
}
