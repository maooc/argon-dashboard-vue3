import { useState } from 'react';

const Notification = () => {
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
        
        <div className="space-y-6">
          {/* Alerts */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Alerts</h4>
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
          </div>

          {/* Notifications */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Notifications</h4>
            <div className="space-y-3">
              <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-medium text-gray-900">Success notification</p>
                  <p className="text-sm text-gray-500">Your changes have been saved successfully.</p>
                </div>
              </div>

              <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-medium text-gray-900">Info notification</p>
                  <p className="text-sm text-gray-500">Please review the updated terms and conditions.</p>
                </div>
              </div>

              <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-medium text-gray-900">Warning notification</p>
                  <p className="text-sm text-gray-500">Your subscription will expire in 3 days.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Modals */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Modals</h4>
            <div className="flex flex-wrap gap-2">
              <button className="bg-indigo-410 text-white px-4 py-2 rounded hover:bg-indigo-500 transition-colors">
                Default Modal
              </button>
              <button className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
                Notification Modal
              </button>
              <button className="bg-warning text-white px-4 py-2 rounded hover:bg-yellow-600 transition-colors">
                Warning Modal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
