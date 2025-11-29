import React, { useEffect, useState } from "react";

type User = {
    id: string;
    name: string;
    username: string;
};

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const HOST_URL = import.meta.env.VITE_APP_ORIGIN || "http://localhost:5173";

const UsersPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);

                const res = await fetch(`${API_BASE_URL}/user`);
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.message || "Failed to fetch users");
                }

                setUsers(data.users || []);
            } catch (err: any) {
                console.error(err);
                setError(err.message || "Failed to load users");
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="p-4 space-y-4">
            <h1 className="text-2xl font-semibold">All Users</h1>
            <p className="text-sm text-muted-foreground">
                Public list of users with their names and usernames.
            </p>

            {loading && <p className="text-sm text-muted-foreground">Loading...</p>}
            {error && <p className="text-sm text-red-500">{error}</p>}

            {!loading && !error && (
                <div className="overflow-x-auto rounded-xl border">
                    <table className="min-w-full text-sm">
                        <thead className="bg-muted">
                            <tr>
                                <th className="px-4 py-2 text-left font-medium">Name</th>
                                <th className="px-4 py-2 text-left font-medium">Username</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={2}
                                        className="px-4 py-4 text-center text-muted-foreground"
                                    >
                                        No users found.
                                    </td>
                                </tr>
                            )}
                            {users.map((user) => (
                                <tr key={user.id} className="border-t">
                                    <td className="px-4 py-2">{user.name}</td>
                                    <td className="px-4 py-2">
                                        <a
                                            href={`${HOST_URL}/${user.username}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-600 hover:underline"
                                        >
                                            {HOST_URL}/{user.username}
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default UsersPage;
