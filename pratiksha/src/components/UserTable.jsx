import { useEffect, useMemo, useState } from 'react';
import { fetchUsers } from '../api/users';
import { daysSinceUtc, formatDisplayDate } from '../utils/date';

export default function UserTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    fetchUsers()
      .then((data) => {
        if (isMounted) {
          setUsers(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch((e) => {
        if (isMounted) {
          setError('Failed to load users');
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Recompute dynamic day counts each render using current UTC date.
  const rows = useMemo(() => {
    return users.map((u) => ({
      ...u,
      daysSincePasswordChange: daysSinceUtc(u.passwordChangedDate),
      daysSinceLastAccess: daysSinceUtc(u.lastAccessDate),
    }));
  }, [users]);

  if (loading) return <div>Loading…</div>;
  if (error) return <div role="alert">{error}</div>;

  return (
    <div className="table-container">
      <table className="user-table">
        <thead>
          <tr>
            <th>Human User</th>
            <th>Create Date</th>
            <th>Password Changed Date</th>
            <th>Days since last password change</th>
            <th>Last Access Date</th>
            <th>Days since Last Access</th>
            <th>MFA Enabled</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((u) => (
            <tr key={u.id}>
              <td>{u.humanUser}</td>
              <td>{formatDisplayDate(u.createDate)}</td>
              <td>{formatDisplayDate(u.passwordChangedDate)}</td>
              <td>{u.daysSincePasswordChange}</td>
              <td>{formatDisplayDate(u.lastAccessDate)}</td>
              <td>{u.daysSinceLastAccess}</td>
              <td>{u.mfaEnabled ? 'Yes' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 