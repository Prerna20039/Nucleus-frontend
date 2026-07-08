'use client';

import { useState } from 'react';

interface Activity {
  id: number;
  member: string;
  avatar: string;
  workspace: string;
  action: string;
  time: string;
}

const ACTIVITIES: Activity[] = [
  {
    id: 1,
    member: 'Jordan Smith',
    avatar: 'J',
    workspace: 'Design Team',
    action: 'Updated Hero Section.fig',
    time: '2m ago',
  },
  {
    id: 2,
    member: 'Lydia Vance',
    avatar: 'L',
    workspace: 'Engineering',
    action: 'Merged PR #452: API Integration',
    time: '45m ago',
  },
  {
    id: 3,
    member: 'Marcus Kane',
    avatar: 'M',
    workspace: 'Marketing',
    action: 'Published Q3 Ad Campaign',
    time: '3h ago',
  },
];

export default function RecentActivity() {
  const [activities] = useState(ACTIVITIES);
  const [expandedActivities, setExpandedActivities] = useState(3);

  const handleViewAll = () => {
    setExpandedActivities((prev) => prev + 3);
  };

  const getAvatarColor = (initial: string) => {
    const colors = {
      J: 'from-blue-400 to-blue-600',
      L: 'from-pink-400 to-pink-600',
      M: 'from-orange-400 to-orange-600',
    };
    return colors[initial as keyof typeof colors] || 'from-gray-400 to-gray-600';
  };

  return (
    <section className="mt-12 sm:mt-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white">Recent Activity</h2>
        <button className="text-indigo-500 hover:text-indigo-400 transition-colors text-sm font-medium">
          View all updates →
        </button>
      </div>

      {/* Table - Responsive wrapper */}
      <div className="bg-slate-800 rounded-lg overflow-x-auto border border-gray-700">
        <table className="w-full text-sm sm:text-base">
          <thead>
            <tr className="border-b border-gray-700 bg-slate-900/50">
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">
                Member
              </th>
              <th className="hidden sm:table-cell px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Workspace
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider min-w-[150px] sm:min-w-auto">
                Action
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">
                Time
              </th>
            </tr>
          </thead>
          <tbody>
            {activities.slice(0, expandedActivities).map((activity, idx) => (
              <tr
                key={activity.id}
                className="border-b border-gray-700 hover:bg-slate-700/50 transition-colors animate-fade-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className={`w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm flex-shrink-0 bg-gradient-to-br ${getAvatarColor(activity.avatar)}`}>
                      {activity.avatar}
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-white hidden sm:inline truncate">{activity.member}</span>
                    <span className="text-xs sm:hidden font-medium text-white truncate">{activity.member.split(' ')[0]}</span>
                  </div>
                </td>
                <td className="hidden sm:table-cell px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-400">
                  {activity.workspace}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-300 line-clamp-1">{activity.action}</td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-500">
                  {activity.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View All Button */}
      {expandedActivities < activities.length && (
        <button
          onClick={handleViewAll}
          className="mt-4 w-full py-3 text-center text-gray-400 hover:text-white transition-colors text-sm font-medium border-t border-gray-700"
        >
          View all activities →
        </button>
      )}
    </section>
  );
}
