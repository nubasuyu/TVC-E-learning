'use client';

import { useState, useEffect } from 'react';
import Header from '@/app/components/Header';
import { useRouter } from 'next/navigation';

export default function UsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Access Control State
  const [allExams, setAllExams] = useState<any[]>([]);
  const [allSubjects, setAllSubjects] = useState<any[]>([]);
  const [accessModalUser, setAccessModalUser] = useState<any>(null);
  const [userGrants, setUserGrants] = useState<{ examIds: number[], subjectIds: number[] }>({ examIds: [], subjectIds: [] });
  const [isSavingAccess, setIsSavingAccess] = useState(false);

  // Form state for adding new staff
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'TEACHER' });
  const [message, setMessage] = useState('');

  // Fetch users and catalog on load
  const fetchData = async () => {
    try {
      // Fetch Users
      const usersRes = await fetch('/api/users');
      const usersData = await usersRes.json();
      setUsers(usersData.users || []);

      // Fetch Catalog (for Access Control dropdowns)
      const catalogRes = await fetch('/api/catalog');
      const catalogData = await catalogRes.json();
      setAllExams(catalogData.examBodies || []);
      setAllSubjects(catalogData.subjects || []);
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle Approve/Reject
  const handleStatusChange = async (id: number, isApproved: boolean) => {
    try {
      await fetch('/api/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isApproved }),
      });
      fetchData();
    } catch (error) {
      alert('Failed to update user');
    }
  };

  // Handle Delete
  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await fetch(`/api/users?id=${id}`, { method: 'DELETE' });
      fetchData();
    } catch (error) {
      alert('Failed to delete user');
    }
  };

  // Handle Add New Staff
  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Creating account...');
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      });
      const data = await res.json();
      if (data.success) {
        setShowAddModal(false);
        setNewUser({ name: '', email: '', password: '', role: 'TEACHER' });
        fetchData();
        setMessage('');
      } else {
        setMessage(data.error || 'Failed to create user');
      }
    } catch (error) {
      setMessage('Network error');
    }
  };

  // --- ACCESS CONTROL LOGIC ---
  const openAccessModal = async (user: any) => {
    setAccessModalUser(user);
    setIsSavingAccess(true);
    try {
      // Fetch specific user details including their grants
      const res = await fetch(`/api/users?userId=${user.id}`);
      const data = await res.json();
      const u = data.user;
      
      // Extract IDs of granted exams and subjects
      const grantedExamIds = (u.examAccess || []).map((a: any) => a.examBodyId);
      const grantedSubjectIds = (u.subjectAccess || []).map((a: any) => a.subjectId);
      
      setUserGrants({ examIds: grantedExamIds, subjectIds: grantedSubjectIds });
    } catch (error) {
      console.error('Failed to fetch user grants', error);
    } finally {
      setIsSavingAccess(false);
    }
  };

  const toggleExamAccess = async (examId: number, isCurrentlyGranted: boolean) => {
    if (!accessModalUser) return;
    setIsSavingAccess(true);
    try {
      if (isCurrentlyGranted) {
        // Revoke
        await fetch(`/api/users?access=exam&userId=${accessModalUser.id}&examBodyId=${examId}`, { method: 'DELETE' });
        setUserGrants(prev => ({ ...prev, examIds: prev.examIds.filter(id => id !== examId) }));
      } else {
        // Grant
        await fetch('/api/users?access=exam', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: accessModalUser.id, examBodyId: examId }),
        });
        setUserGrants(prev => ({ ...prev, examIds: [...prev.examIds, examId] }));
      }
    } catch (error) {
      alert('Failed to update access');
    } finally {
      setIsSavingAccess(false);
    }
  };

  const toggleSubjectAccess = async (subjectId: number, isCurrentlyGranted: boolean) => {
    if (!accessModalUser) return;
    setIsSavingAccess(true);
    try {
      if (isCurrentlyGranted) {
        // Revoke
        await fetch(`/api/users?access=subject&userId=${accessModalUser.id}&subjectId=${subjectId}`, { method: 'DELETE' });
        setUserGrants(prev => ({ ...prev, subjectIds: prev.subjectIds.filter(id => id !== subjectId) }));
      } else {
        // Grant
        await fetch('/api/users?access=subject', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: accessModalUser.id, subjectId: subjectId }),
        });
        setUserGrants(prev => ({ ...prev, subjectIds: [...prev.subjectIds, subjectId] }));
      }
    } catch (error) {
      alert('Failed to update access');
    } finally {
      setIsSavingAccess(false);
    }
  };

  const pendingUsers = users.filter(u => !u.isApproved);
  const activeUsers = users.filter(u => u.isApproved);

  return (
    <div className="min-h-screen bg-virtue-cream">
      <Header />
      <main className="max-w-6xl mx-auto py-10 px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-virtue-brown">User Management</h1>
          <div className="flex gap-4">
            <button onClick={() => router.push('/admin')} className="px-4 py-2 bg-white text-virtue-brown border border-virtue-orange/20 rounded-lg hover:bg-virtue-cream">← Back</button>
            <button onClick={() => setShowAddModal(true)} className="px-4 py-2 bg-virtue-brown text-virtue-cream rounded-lg font-semibold hover:bg-virtue-brown-light">+ Add New Staff</button>
          </div>
        </div>

        {message && <div className="mb-4 p-3 bg-yellow-100 text-yellow-800 rounded-lg border border-yellow-200">{message}</div>}

        {/* Pending Approvals Section */}
        <div className="bg-white rounded-xl shadow-sm border border-virtue-orange/10 p-6 mb-8">
          <h2 className="text-xl font-bold text-virtue-brown mb-4 flex items-center gap-2">
            <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm">{pendingUsers.length}</span> 
            Pending Approvals
          </h2>
          
          {pendingUsers.length === 0 ? (
            <p className="text-gray-500 italic">No pending users right now. 🎉</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-virtue-cream border-b border-virtue-orange/20">
                  <tr>
                    <th className="p-3 text-sm font-semibold text-virtue-brown">Name</th>
                    <th className="p-3 text-sm font-semibold text-virtue-brown">Email</th>
                    <th className="p-3 text-sm font-semibold text-virtue-brown">Requested Role</th>
                    <th className="p-3 text-sm font-semibold text-virtue-brown">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-virtue-cream-dark">
                  {pendingUsers.map(user => (
                    <tr key={user.id} className="hover:bg-virtue-cream/50">
                      <td className="p-3 text-virtue-brown">{user.name}</td>
                      <td className="p-3 text-virtue-brown/80">{user.email}</td>
                      <td className="p-3"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">{user.role}</span></td>
                      <td className="p-3 flex gap-2">
                        <button onClick={() => handleStatusChange(user.id, true)} className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700">Approve</button>
                        <button onClick={() => handleDelete(user.id)} className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700">Reject</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Active Users Section */}
        <div className="bg-white rounded-xl shadow-sm border border-virtue-orange/10 p-6">
          <h2 className="text-xl font-bold text-virtue-brown mb-4 flex items-center gap-2">
            <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">{activeUsers.length}</span> 
            Active Users
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-virtue-cream border-b border-virtue-orange/20">
                <tr>
                  <th className="p-3 text-sm font-semibold text-virtue-brown">Name</th>
                  <th className="p-3 text-sm font-semibold text-virtue-brown">Email</th>
                  <th className="p-3 text-sm font-semibold text-virtue-brown">Role</th>
                  <th className="p-3 text-sm font-semibold text-virtue-brown">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-virtue-cream-dark">
                {activeUsers.map(user => (
                  <tr key={user.id} className="hover:bg-virtue-cream/50">
                    <td className="p-3 text-virtue-brown font-medium">{user.name}</td>
                    <td className="p-3 text-virtue-brown/80">{user.email}</td>
                    <td className="p-3"><span className={`px-2 py-1 rounded text-xs font-bold ${user.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>{user.role}</span></td>
                    <td className="p-3 flex gap-2">
                      {user.role === 'STUDENT' && (
                        <button 
                          onClick={() => openAccessModal(user)} 
                          className="px-3 py-1 bg-virtue-orange text-white rounded text-sm hover:bg-virtue-orange-light font-semibold"
                        >
                          Manage Access
                        </button>
                      )}
                      <button onClick={() => handleDelete(user.id)} className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Staff Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-8 w-full max-w-md shadow-2xl">
              <h2 className="text-2xl font-bold mb-4 text-virtue-brown">Create New Staff Account</h2>
              <p className="text-sm text-gray-500 mb-6">This account will be automatically approved.</p>
              
              <form onSubmit={handleAddStaff} className="space-y-4">
                <input type="text" placeholder="Full Name" required value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-virtue-orange outline-none" />
                <input type="email" placeholder="Email Address" required value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-virtue-orange outline-none" />
                <input type="password" placeholder="Temporary Password" required value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-virtue-orange outline-none" />
                <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})} className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-virtue-orange outline-none">
                  <option value="TEACHER">Teacher</option>
                  <option value="ADMIN">Admin</option>
                </select>
                
                <div className="flex justify-end gap-3 pt-4">
                  <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 text-gray-700">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-virtue-brown text-white rounded-lg hover:bg-virtue-brown-light">Create Account</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Manage Access Modal */}
        {accessModalUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-8 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6 border-b pb-4">
                <div>
                  <h2 className="text-2xl font-bold text-virtue-brown">Manage Access</h2>
                  <p className="text-sm text-gray-500">Grant or revoke access for <span className="font-semibold text-virtue-orange">{accessModalUser.name}</span></p>
                </div>
                <button onClick={() => setAccessModalUser(null)} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
              </div>

              {isSavingAccess && (
                <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded-lg text-sm">Updating permissions...</div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Exams Column */}
                <div>
                  <h3 className="font-bold text-virtue-brown mb-3 flex items-center gap-2">
                    📚 Exams
                  </h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto border p-3 rounded-lg bg-virtue-cream/30">
                    {allExams.length === 0 ? <p className="text-sm text-gray-500">No exams found.</p> : null}
                    {allExams.map(exam => {
                      const isGranted = userGrants.examIds.includes(exam.id);
                      return (
                        <label key={exam.id} className="flex items-center gap-3 p-2 hover:bg-white rounded cursor-pointer transition-colors">
                          <input 
                            type="checkbox" 
                            checked={isGranted} 
                            onChange={() => toggleExamAccess(exam.id, isGranted)}
                            className="w-4 h-4 accent-virtue-orange"
                          />
                          <span className={`text-sm ${isGranted ? 'font-semibold text-virtue-brown' : 'text-gray-600'}`}>{exam.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Subjects Column */}
                <div>
                  <h3 className="font-bold text-virtue-brown mb-3 flex items-center gap-2">
                    📖 Subjects
                  </h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto border p-3 rounded-lg bg-virtue-cream/30">
                    {allSubjects.length === 0 ? <p className="text-sm text-gray-500">No subjects found.</p> : null}
                    {allSubjects.map(subject => {
                      const isGranted = userGrants.subjectIds.includes(subject.id);
                      return (
                        <label key={subject.id} className="flex items-center gap-3 p-2 hover:bg-white rounded cursor-pointer transition-colors">
                          <input 
                            type="checkbox" 
                            checked={isGranted} 
                            onChange={() => toggleSubjectAccess(subject.id, isGranted)}
                            className="w-4 h-4 accent-virtue-orange"
                          />
                          <span className={`text-sm ${isGranted ? 'font-semibold text-virtue-brown' : 'text-gray-600'}`}>{subject.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t flex justify-end">
                <button onClick={() => setAccessModalUser(null)} className="px-6 py-2 bg-virtue-brown text-white rounded-lg hover:bg-virtue-brown-light font-semibold">Done</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}