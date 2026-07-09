import React from 'react';
import { Users, GraduationCap, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { useStore } from '../store/useStore';

export function Dashboard() {
  const { students } = useStore();
  
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold text-text">Dashboard</h1>
        <p className="text-text-muted mt-1">Overview of your class</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
              <Users className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-muted">Total Students</p>
              <h4 className="text-2xl font-bold text-text">{students.length}</h4>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-muted">Present Today</p>
              <h4 className="text-2xl font-bold text-text">--</h4>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <GraduationCap className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-muted">Avg Grade</p>
              <h4 className="text-2xl font-bold text-text">--</h4>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <Card className="min-h-[300px]">
          <div className="p-6 border-b border-border">
            <h3 className="font-semibold text-lg text-text">Recent Activities</h3>
          </div>
          <CardContent>
            <p className="text-text-muted text-sm italic">No recent activities.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
