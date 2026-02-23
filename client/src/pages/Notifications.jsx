export default function Notifications() {
  const notifications = [
    { id: 1, text: "New job posted matching your skills." },
    { id: 2, text: "Employer viewed your profile." },
  ];

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Notifications</h1>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className="bg-white rounded-lg shadow-sm border p-4 text-sm"
          >
            {n.text}
          </div>
        ))}
      </div>
    </div>
  );
}