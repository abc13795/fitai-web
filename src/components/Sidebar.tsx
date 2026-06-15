import { Home, Dumbbell, Apple, Users, User, Activity, Target, Flame } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const menuItems = [
  { icon: Home, label: '首页', path: '/' },
  { icon: Dumbbell, label: '训练', path: '/training' },
  { icon: Apple, label: '营养', path: '/nutrition' },
  { icon: Users, label: '社交', path: '/social' },
  { icon: User, label: '个人中心', path: '/profile' },
];

const quickStats = [
  { icon: Activity, label: '今日步数', value: '8,432', color: 'text-primary-500', bg: 'bg-primary-50', hoverBg: 'hover:bg-primary-100', link: '/profile' },
  { icon: Target, label: '完成训练', value: '3/5', color: 'text-success-500', bg: 'bg-success-50', hoverBg: 'hover:bg-success-100', link: '/training' },
  { icon: Flame, label: '消耗热量', value: '456', color: 'text-danger-500', bg: 'bg-danger-50', hoverBg: 'hover:bg-danger-100', link: '/nutrition' },
];

interface SidebarProps {
  isCollapsed: boolean;
}

function Sidebar({ isCollapsed }: SidebarProps) {
  const location = useLocation();

  return (
    <aside className={`${isCollapsed ? 'w-16' : 'w-64'} bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out`}>
      <div className={`p-4 border-b border-gray-200 ${isCollapsed ? 'flex items-center justify-center' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
            <Dumbbell className="w-5 h-5 text-white" />
          </div>
          {!isCollapsed && (
            <div>
              <h2 className="font-bold text-gray-800">FitAI</h2>
              <p className="text-xs text-gray-500">智能健身助手</p>
            </div>
          )}
        </div>
      </div>
      
      {!isCollapsed && (
        <div className="p-4 border-b border-gray-200">
          <p className="text-xs font-medium text-gray-500 mb-3">今日概览</p>
          <div className="grid grid-cols-3 gap-3">
            {quickStats.map((stat) => {
              const StatIcon = stat.icon;
              return (
                <a
                  key={stat.label}
                  href={stat.link}
                  className={`flex flex-col items-center p-2 rounded-xl ${stat.bg} ${stat.hoverBg} cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-md`}
                  title={stat.label}
                >
                  <StatIcon className={`w-5 h-5 ${stat.color} mb-1`} />
                  <p className="text-sm font-bold text-gray-800">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </a>
              );
            })}
          </div>
        </div>
      )}
      
      <nav className="flex-1 p-2">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.label}>
                <a
                  href={item.path}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-50 text-primary-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!isCollapsed && <span>{item.label}</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {!isCollapsed && (
        <div className="p-4 border-t border-gray-200">
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl p-4 text-white">
            <p className="text-sm font-medium">AI训练建议</p>
            <p className="text-xs opacity-80 mt-1">根据您的表现，建议增加核心训练</p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
