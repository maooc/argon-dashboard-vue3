const Maps = () => {
  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Google Maps</h3>
        </div>
        <div className="relative w-full" style={{ height: '600px' }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps"
          ></iframe>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Vector Map</h3>
        </div>
        <div className="p-6">
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-500">Vector map visualization would be implemented here using a library like react-simple-maps or similar.</p>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded shadow">
                <h4 className="font-bold text-2xl text-indigo-410">350</h4>
                <p className="text-sm text-gray-500">Visits</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h4 className="font-bold text-2xl text-green-500">120</h4>
                <p className="text-sm text-gray-500">New Users</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h4 className="font-bold text-2xl text-yellow-500">85</h4>
                <p className="text-sm text-gray-500">Sales</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h4 className="font-bold text-2xl text-red-500">45</h4>
                <p className="text-sm text-gray-500">Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Maps;
