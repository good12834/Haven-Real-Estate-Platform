import { useEffect, useState } from 'react';
import { Users, Shield, UserCheck, UserX, RefreshCw, Search, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getAllUsers, updateUserRole, deactivateUser } from '../api/endpoints';
import { timeAgo } from '../utils/format';

export default function AdminPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [actionLoading, setActionLoading] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await getAllUsers();
      setUsers(res.data.data.users);
    } catch (error) {
      console.error('Failed to load users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    setActionLoading(userId);
    try {
      const res = await updateUserRole(userId, newRole);
      setUsers((prev) => prev.map((u) => (u._id === userId ? res.data.data.user : u)));
    } catch (error) {
      console.error('Failed to update role:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeactivate = async (userId) => {
    if (!confirm('Deactivate this user? They will lose access to their account.')) return;
    setActionLoading(userId);
    try {
      const res = await deactivateUser(userId);
      setUsers((prev) => prev.map((u) => (u._id === userId ? res.data.data.user : u)));
    } catch (error) {
      console.error('Failed to deactivate user:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const stats = {
    total: users.length,
    agents: users.filter((u) => u.role === 'agent').length,
    admins: users.filter((u) => u.role === 'admin').length,
    users: users.filter((u) => u.role === 'user').length,
    active: users.filter((u) => u.isActive).length,
    inactive: users.filter((u) => !u.isActive).length,
  };

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl text-ink-700">Admin Panel</h1>
          <p className="text-sm text-ink-400">Welcome back, {user.name.split(' ')[0]}</p>
        </div>
        <button
          onClick={loadUsers}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-ink-700 hover:bg-ink-800 text-stone-50 font-medium text-sm disabled:opacity-60"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Users', value: stats.total, icon: Users, color: 'text-brass-500' },
          { label: 'Agents', value: stats.agents, icon: UserCheck, color: 'text-sage-500' },
          { label: 'Admins', value: stats.admins, icon: Shield, color: 'text-ink-700' },
          { label: 'Active', value: stats.active, icon: UserCheck, color: 'text-sage-500' },
        ].map((s) => (
          <div key={s.label} className="p-4 rounded-xl border border-stone-200 bg-stone-50">
            <div className="flex items-center gap-2 mb-2">
              <s.icon size={16} className={s.color} />
              <p className="font-display text-2xl text-ink-700">{s.value}</p>
            </div>
            <p className="text-xs text-ink-400 font-mono uppercase tracking-wide">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-stone-300 text-sm outline-none focus:border-brass-400"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-ink-400" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2.5 rounded-lg border border-stone-300 text-sm outline-none focus:border-brass-400"
          >
            <option value="all">All Roles</option>
            <option value="user">Users</option>
            <option value="agent">Agents</option>
            <option value="admin">Admins</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 rounded-xl bg-stone-200 animate-pulse" />
          ))}
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-ink-400">No users found matching your criteria.</p>
        </div>
      ) : (
        <div className="border border-stone-200 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-stone-100 border-b border-stone-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-mono uppercase tracking-wider text-ink-500">User</th>
                <th className="text-left px-4 py-3 text-xs font-mono uppercase tracking-wider text-ink-500">Role</th>
                <th className="text-left px-4 py-3 text-xs font-mono uppercase tracking-wider text-ink-500">Status</th>
                <th className="text-left px-4 py-3 text-xs font-mono uppercase tracking-wider text-ink-500">Joined</th>
                <th className="text-right px-4 py-3 text-xs font-mono uppercase tracking-wider text-ink-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u._id} className="border-b border-stone-200 last:border-0 hover:bg-stone-50">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-ink-700">{u.name}</p>
                      <p className="text-xs text-ink-400">{u.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-mono capitalize ${
                      u.role === 'admin' ? 'bg-ink-700 text-stone-50' :
                      u.role === 'agent' ? 'bg-sage-500/10 text-sage-600' :
                      'bg-stone-200 text-ink-600'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-mono ${
                      u.isActive ? 'bg-sage-500/10 text-sage-600' : 'bg-clay-500/10 text-clay-600'
                    }`}>
                      {u.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-ink-400 font-mono">
                    {timeAgo(u.createdAt)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                        disabled={actionLoading === u._id}
                        className="text-xs px-2 py-1.5 rounded-lg border border-stone-300 font-mono"
                      >
                        <option value="user">User</option>
                        <option value="agent">Agent</option>
                        <option value="admin">Admin</option>
                      </select>
                      {u.isActive && (
                        <button
                          onClick={() => handleDeactivate(u._id)}
                          disabled={actionLoading === u._id}
                          className="p-1.5 text-ink-400 hover:text-clay-600 disabled:opacity-60"
                          title="Deactivate user"
                        >
                          <UserX size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}