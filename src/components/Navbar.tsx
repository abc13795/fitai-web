import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, User, Settings, LogOut, Settings2, Volume2, Moon, Shield, ChevronRight, Zap, Target, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onMenuClick: () => void;
}

// 模拟通知数据
const mockNotifications = [
  { id: 1, type: 'training', title: '训练提醒', message: '您的HIIT燃脂训练还有30分钟开始', time: '5分钟前', read: false },
  { id: 2, type: 'achievement', title: '成就解锁', message: '恭喜！您完成了"坚持不懈"成就', time: '1小时前', read: false },
  { id: 3, type: 'nutrition', title: '饮食建议', message: '根据您的目标，建议增加蛋白质摄入', time: '3小时前', read: true },
];

// 设置选项
const settingsOptions = [
  { icon: Volume2, label: '通知设置', description: '管理推送通知' },
  { icon: Moon, label: '主题设置', description: '深色/浅色模式' },
  { icon: Shield, label: '隐私设置', description: '管理数据隐私' },
  { icon: Settings2, label: '系统设置', description: '高级配置' },
];

function Navbar({ onMenuClick }: NavbarProps) {
  const [notifications] = useState(mockNotifications);
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [showSettingsPanel, setShowSettingsPanel] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  // 获取通知图标
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'training': return <Clock className="w-4 h-4 text-primary-500" />;
      case 'achievement': return <Zap className="w-4 h-4 text-warning-500" />;
      case 'nutrition': return <Target className="w-4 h-4 text-success-500" />;
      default: return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between relative">
        <div className="flex items-center gap-4">
          <button 
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={onMenuClick}
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-800">FitAI</h1>
        </div>
        
        <div className="flex items-center gap-2">
          {/* 通知按钮 */}
          <div className="relative">
            <button 
              className={`p-2 rounded-lg transition-colors ${showNotificationPanel ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
              onClick={() => {
                setShowNotificationPanel(!showNotificationPanel);
                setShowSettingsPanel(false);
                setShowUserMenu(false);
              }}
            >
              <Bell className="w-5 h-5 text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            
            {/* 通知面板 */}
            {showNotificationPanel && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800">通知中心</h3>
                  <button 
                    className="text-sm text-primary-600 hover:text-primary-700"
                    onClick={() => setShowNotificationPanel(false)}
                  >
                    全部已读
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div 
                      key={notification.id}
                      className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${!notification.read ? 'bg-primary-50/50' : ''}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${!notification.read ? 'bg-primary-100' : 'bg-gray-100'}`}>
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-800 text-sm">{notification.title}</p>
                          <p className="text-xs text-gray-500 mt-1 truncate">{notification.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary-500 rounded-full mt-2" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-gray-100">
                  <button className="w-full text-center text-sm text-gray-500 hover:text-gray-700 py-2">
                    查看全部通知
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* 设置按钮 */}
          <div className="relative">
            <button 
              className={`p-2 rounded-lg transition-colors ${showSettingsPanel ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
              onClick={() => {
                setShowSettingsPanel(!showSettingsPanel);
                setShowNotificationPanel(false);
                setShowUserMenu(false);
              }}
            >
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
            
            {/* 设置面板 */}
            {showSettingsPanel && (
              <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <div className="p-4 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-800">设置</h3>
                </div>
                <div className="p-2">
                  {settingsOptions.map((option, index) => (
                    <button 
                      key={index}
                      className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                      onClick={() => setShowSettingsPanel(false)}
                    >
                      <option.icon className="w-5 h-5 text-gray-500" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{option.label}</p>
                        <p className="text-xs text-gray-500">{option.description}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* 用户区域 */}
          <div className="relative ml-2 pl-4 border-l border-gray-200">
            <button 
              className={`flex items-center gap-3 p-1 rounded-lg transition-colors ${showUserMenu ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotificationPanel(false);
                setShowSettingsPanel(false);
              }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-800">{user?.name || '用户'}</p>
                <p className="text-xs text-gray-500">{user?.email || '会员'}</p>
              </div>
            </button>
            
            {/* 用户菜单 */}
            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{user?.name || '用户'}</p>
                      <p className="text-sm text-gray-500">{user?.email || '会员'}</p>
                    </div>
                  </div>
                </div>
                <div className="p-2">
                  <button 
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                    onClick={() => {
                      navigate('/profile');
                      setShowUserMenu(false);
                    }}
                  >
                    <User className="w-5 h-5 text-gray-500" />
                    <span className="text-sm text-gray-700">个人资料</span>
                  </button>
                  <button 
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                    onClick={() => {
                      navigate('/profile');
                      setShowUserMenu(false);
                    }}
                  >
                    <Settings className="w-5 h-5 text-gray-500" />
                    <span className="text-sm text-gray-700">账户设置</span>
                  </button>
                  <button 
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                    onClick={() => {
                      setShowUserMenu(false);
                    }}
                  >
                    <Shield className="w-5 h-5 text-gray-500" />
                    <span className="text-sm text-gray-700">安全中心</span>
                  </button>
                </div>
                <div className="p-2 border-t border-gray-100">
                  <button 
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 transition-colors text-left text-red-500"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="text-sm">退出登录</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 点击外部关闭面板 */}
        {(showNotificationPanel || showSettingsPanel || showUserMenu) && (
          <div 
            className="absolute inset-0 -z-10"
            onClick={() => {
              setShowNotificationPanel(false);
              setShowSettingsPanel(false);
              setShowUserMenu(false);
            }}
          />
        )}
      </div>
    </nav>
  );
}

export default Navbar;
