import { useState } from 'react';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'success', message: 'This is a success alert!', show: true },
    { id: 2, type: 'info', message: 'This is an info alert!', show: true },
    { id: 3, type: 'warning', message: 'This is a warning alert!', show: true },
    { id: 4, type: 'danger', message: 'This is a danger alert!', show: true },
  ]);

  const dismissNotification = (id: number) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, show: false } : n))
    );
  };

  const getAlertStyles = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-100 border-green-400 text-green-700';
      case 'info':
        return 'bg-blue-100 border-blue-400 text-blue-700';
      case 'warning':
        return 'bg-yellow-100 border-yellow-400 text-yellow-700';
      case 'danger':
        return 'bg-red-100 border-red-400 text-red-700';
      default:
        return 'bg-gray-100 border-gray-400 text-gray-700';
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-6">Notifications / Alerts</h3>
        
        <div className="space-y-4">
          {notifications.filter(n => n.show).map(notification => (
            <div
              key={notification.id}
              className={`border px-4 py-3 rounded relative ${getAlertStyles(notification.type)}`}
              role="alert"
            >
              <strong className="font-bold capitalize">{notification.type}! </strong>
              <span className="block sm:inline">{notification.message}</span>
              <button
                onClick={() => dismissNotification(notification.id)}
                className="absolute top-0 bottom-0 right-0 px-4 py-3"
              >
                <svg className="fill-current h-6 w-6" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <title>Close</title>
                  <path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z"/>
                </svg>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-medium text-gray-500 mb-3">Modals</h4>
          <button className="bg-indigo-410 text-white px-4 py-2 rounded hover:bg-indigo-500">
            Launch demo modal
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
