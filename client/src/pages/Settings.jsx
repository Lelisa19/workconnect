export default function Settings() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Settings</h1>

      <div className="space-y-4">

        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <h2 className="font-medium mb-2">Account</h2>
          <button className="text-sm text-blue-600 hover:underline">
            Change Password
          </button>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <h2 className="font-medium mb-2">Preferences</h2>
          <button className="text-sm text-blue-600 hover:underline">
            Notification Settings
          </button>
        </div>

      </div>
    </div>
  );
}