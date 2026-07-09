import React from 'react';
import { useStore } from '../store/useStore';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Plus, Search, MapPin, Navigation } from 'lucide-react';
import { Input } from '../components/ui/Input';

export function Students() {
  const { students } = useStore();
  const [search, setSearch] = React.useState('');

  const filteredStudents = students.filter(s => 
    s.firstName.toLowerCase().includes(search.toLowerCase()) || 
    s.lastName.toLowerCase().includes(search.toLowerCase()) ||
    s.studentId.includes(search)
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Students</h1>
          <p className="text-text-muted mt-1">Manage class members</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Student
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-border flex items-center gap-2 bg-surface">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <Input 
              placeholder="Search by name or ID..." 
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-text">
            <thead className="text-xs text-text-muted uppercase bg-gray-50 dark:bg-gray-800/50">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Nickname</th>
                <th className="px-6 py-3">Location</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-border hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                    <td className="px-6 py-4 font-medium text-text">{student.studentId}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-text">{student.firstName} {student.lastName}</div>
                      <div className="text-xs text-text-muted">Grade: {student.grade}</div>
                    </td>
                    <td className="px-6 py-4 text-text-muted">{student.nickname}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-text-muted text-xs">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate max-w-[150px]">{student.address}</span>
                      </div>
                      <div className="flex items-center gap-1 text-primary-600 dark:text-primary-400 text-xs mt-1">
                        <Navigation className="w-3 h-3" />
                        <span>{student.distance}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={student.status === 'Active' ? 'success' : 'default'}>
                        {student.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm">Edit</Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-text-muted">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
