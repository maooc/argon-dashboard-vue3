import { useState } from 'react';
import { useAuthStore } from '../../auth/store';

const Profile = () => {
  const { user } = useAuthStore();
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
    about: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Profile updated:', formData);
  };

  return (
    <div className="w-full">
      <div
        className="h-500-px bg-cover bg-center rounded-lg mb-6"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1499336315816-097655dcfbda?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2710&q=80)',
        }}
      ></div>

      <div className="flex flex-wrap -mx-3">
        <div className="w-full lg:w-8/12 px-3 mb-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-6">Edit Profile</h3>
            <form onSubmit={handleSubmit}>
              <h6 className="text-gray-400 text-sm mt-3 mb-6 font-bold uppercase">User Information</h6>
              <div className="flex flex-wrap -mx-3">
                <div className="w-full lg:w-6/12 px-3 mb-4">
                  <label className="block uppercase text-gray-600 text-xs font-bold mb-2">Username</label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-md"
                    placeholder="Username"
                  />
                </div>
                <div className="w-full lg:w-6/12 px-3 mb-4">
                  <label className="block uppercase text-gray-600 text-xs font-bold mb-2">Email address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-md"
                    placeholder="Email"
                  />
                </div>
                <div className="w-full lg:w-6/12 px-3 mb-4">
                  <label className="block uppercase text-gray-600 text-xs font-bold mb-2">First Name</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-md"
                    placeholder="First Name"
                  />
                </div>
                <div className="w-full lg:w-6/12 px-3 mb-4">
                  <label className="block uppercase text-gray-600 text-xs font-bold mb-2">Last Name</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-md"
                    placeholder="Last Name"
                  />
                </div>
              </div>

              <h6 className="text-gray-400 text-sm mt-3 mb-6 font-bold uppercase">Contact Information</h6>
              <div className="flex flex-wrap -mx-3">
                <div className="w-full lg:w-12/12 px-3 mb-4">
                  <label className="block uppercase text-gray-600 text-xs font-bold mb-2">Address</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-md"
                    placeholder="Address"
                  />
                </div>
                <div className="w-full lg:w-4/12 px-3 mb-4">
                  <label className="block uppercase text-gray-600 text-xs font-bold mb-2">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-md"
                    placeholder="City"
                  />
                </div>
                <div className="w-full lg:w-4/12 px-3 mb-4">
                  <label className="block uppercase text-gray-600 text-xs font-bold mb-2">Country</label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-md"
                    placeholder="Country"
                  />
                </div>
                <div className="w-full lg:w-4/12 px-3 mb-4">
                  <label className="block uppercase text-gray-600 text-xs font-bold mb-2">Postal Code</label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-md"
                    placeholder="Postal Code"
                  />
                </div>
              </div>

              <h6 className="text-gray-400 text-sm mt-3 mb-6 font-bold uppercase">About Me</h6>
              <div className="flex flex-wrap -mx-3">
                <div className="w-full lg:w-12/12 px-3 mb-4">
                  <label className="block uppercase text-gray-600 text-xs font-bold mb-2">About me</label>
                  <textarea
                    rows={4}
                    value={formData.about}
                    onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-md"
                    placeholder="A few words about you..."
                  />
                </div>
              </div>

              <button
                type="submit"
                className="bg-indigo-410 text-white font-bold py-3 px-6 rounded hover:bg-indigo-500"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>

        <div className="w-full lg:w-4/12 px-3">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="mb-4">
              <img
                src="https://demos.creative-tim.com/argon-dashboard/assets/img/theme/team-4.jpg"
                alt="Profile"
                className="w-32 h-32 rounded-full mx-auto shadow-lg"
              />
            </div>
            <h3 className="text-xl font-bold">{user?.username || 'User'}</h3>
            <p className="text-gray-500 text-sm">{user?.email || 'user@example.com'}</p>
            <div className="mt-6">
              <p className="text-gray-600 text-sm">
                A passionate developer who loves building beautiful and functional web applications.
              </p>
            </div>
            <div className="mt-6 flex justify-center space-x-4">
              <button className="bg-blue-500 text-white p-2 rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </button>
              <button className="bg-blue-700 text-white p-2 rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </button>
              <button className="bg-pink-500 text-white p-2 rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
