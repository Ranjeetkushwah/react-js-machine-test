import { useState } from 'react'

export default function USerForm() {

    const initial = {
        name: "",
        email: "",
        mobile: "",
        role: ""
    }

    const [form, setForm] = useState(initial)
    const [users, setUsers] = useState([])
    const handle = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const submit = () => {
        if (!form.name || !form.email || !form.mobile || !form.role) {
            return;
        }
        setUsers([
            ...users,
            form
        ])

        setForm(initial)
    }

    const remove = (index) => {
        setUsers(
            users.filter((_, i) => i !== index)
        )
    }

    return (
        <>
            <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-md space-y-4 mt-10">
                <h2 className="text-xl font-bold text-gray-800">Add New User</h2>
                <div className="space-y-3">
                    <input name="name"
                        placeholder="Name"
                        className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={handle}
                        value={form.name}
                    />
                    <input name="email"
                        placeholder="Email"
                        className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={handle}
                        value={form.email}
                    />
                    <input name="mobile"
                        placeholder="Mobile"
                        className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={handle}
                        value={form.mobile}
                    />
                    <input name="role"
                        placeholder="Role"
                        className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={handle}
                        value={form.role}
                    />

                    <button 
                        onClick={submit}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200"
                    >
                        Add User
                    </button>
                </div>

                <div className="mt-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-3">User List</h3>
                    {users.length === 0 ? (
                        <p className="text-gray-500 italic">No users added yet.</p>
                    ) : (
                        <div className="divide-y divide-gray-200">
                            {users.map((u, i) => (
                                <div key={i} className="py-3 flex justify-between items-center">
                                    <div>
                                        <p className="font-medium text-gray-900">{u.name}</p>
                                        <p className="text-sm text-gray-500">{u.email} | {u.mobile} | {u.role}</p>
                                    </div>
                                    <button
                                        onClick={() => remove(i)}
                                        className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded transition duration-200"
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div >
        </>
    )
}