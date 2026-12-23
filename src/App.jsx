import { useEffect, useState } from 'react'

function App() {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [editId, setEditId] = useState(null);
  const [userData, setUserData] = useState([
    { id: 1, name: 'Satya', email: 'satya@example.com' },
    { id: 2, name: 'John', email: 'john@example.com' },
    { id: 3, name: 'Jane', email: 'jane@example.com' },
    { id: 4, name: 'Alice', email: 'alice@example.com' },
    { id: 5, name: 'Bob', email: 'bob@example.com' }
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 3; // Number of rows to display per page

  const handlechange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.name || !formData.email) {
      alert('Please fill in all fields');
      return;
    }
    if (editId) {
      const updatedData = userData.map((user) =>
        user.id === editId ? { ...user, ...formData } : user
      );
      setUserData(updatedData);
      setEditId(null);
    } else {
    setUserData([...userData, { id: userData.length + 1, ...formData }]);
    setFormData({ name: '', email: '' });
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', email: '' });
    setEditId(null);
  };

  const handleEdit = (user) => {
    setFormData({ name: user.name, email: user.email });
    setEditId(user.id);
  };

  const handleDelete = (user) => {
    const updatedData = userData.filter((u) => u.id !== user.id);
    setUserData(updatedData);
  };

  const filteredData = userData.filter((user) =>
    user.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300); // Adjust the debounce delay as needed

    return () => {
      clearTimeout(timer);
    };
  },[searchTerm]);


  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:py-14">
      <section className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-400">User management</p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">CRUD Operations</h1>
          <p className="mt-2 text-slate-400">Create, search, update, and remove users.</p>
        </header>

        <form onSubmit={handleSubmit} className="mb-8 grid gap-5 rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-lg shadow-black/20 sm:grid-cols-2 sm:p-6">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handlechange}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handlechange}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20"
            />
          </div>
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/30">
              {editId ? 'Save changes' : 'Add user'}
            </button>
            <button type="button" onClick={handleCancel} className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-700">
              Cancel
            </button>
          </div>
        </form>

        <section className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-lg shadow-black/20">
          <div className="flex flex-col gap-4 border-b border-slate-800 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Users</h2>
              <p className="mt-1 text-sm text-slate-400">{filteredData.length} users</p>
            </div>
            <input
              type="search"
              placeholder="Search by name or email..."
              name="search"
              aria-label="Search users"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20 sm:max-w-sm"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-[36rem] w-full divide-y divide-slate-800 text-left text-sm">
              <thead className="bg-slate-950/60 text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-semibold">ID</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Name</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Email</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {paginatedData?.map((user) => (
                  <tr key={user?.id} className="transition hover:bg-slate-800/50">
                    <td className="whitespace-nowrap px-5 py-4 text-slate-400">{user?.id}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-100">{user?.name}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-300">{user?.email}</td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex gap-2">
                        <button type="button" onClick={() => handleEdit(user)} className="rounded-md px-2.5 py-1.5 font-medium text-blue-400 transition hover:bg-blue-400/10 hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400">
                          Edit
                        </button>
                        <button type="button" onClick={() => handleDelete(user)} className="rounded-md px-2.5 py-1.5 font-medium text-red-400 transition hover:bg-red-400/10 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-400">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="rounded-md bg-slate-800 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  currentPage === page
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-300 hover:bg-slate-600'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="rounded-md bg-slate-800 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
