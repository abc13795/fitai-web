import { useState } from 'react';
import { User, Settings, Bell, Shield, CreditCard, HelpCircle, LogOut, Target, TrendingUp, Flame, Dumbbell, ChevronRight, Edit2, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const userStats = [
  { icon: Flame, label: '累计消耗', value: '45,230', unit: '千卡' },
  { icon: Dumbbell, label: '训练次数', value: '128', unit: '次' },
  { icon: Target, label: '达成目标', value: '24', unit: '个' },
  { icon: TrendingUp, label: '连续打卡', value: '15', unit: '天' },
];

const menuItems = [
  { icon: User, label: '个人资料', description: '编辑您的个人信息' },
  { icon: Bell, label: '通知设置', description: '管理通知偏好' },
  { icon: Shield, label: '隐私安全', description: '账号安全设置' },
  { icon: CreditCard, label: '会员中心', description: '查看会员权益' },
  { icon: HelpCircle, label: '帮助中心', description: '获取帮助支持' },
];

function Profile() {
  const { user, logout } = useAuth();
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  const handleLogout = () => {
    if (window.confirm('确定要退出登录吗？')) {
      logout();
    }
  };

  const handleSaveProfile = () => {
    if (!editForm.name || !editForm.email) {
      alert('请填写完整信息');
      return;
    }
    alert('个人资料更新成功！');
    setShowEditModal(false);
  };

  const handleMenuItemClick = (item: typeof menuItems[0]) => {
    alert(`即将打开：${item.label}`);
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Camera className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-gray-800">{user?.name || '健身达人'}</h2>
              <span className="badge bg-primary-100 text-primary-600">高级会员</span>
            </div>
            <p className="text-gray-500 mt-1">{user?.email || 'fitness@example.com'}</p>
            <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
              <span>加入于 2024年1月15日</span>
            </div>
          </div>
          <button 
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            onClick={() => setShowEditModal(true)}
          >
            <Edit2 className="w-4 h-4" />
            编辑资料
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        {userStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon className="w-6 h-6 text-primary-500" />
              </div>
              <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>
      
      <div className="card">
        <h3 className="font-bold text-gray-800 mb-4">账户设置</h3>
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className="w-full flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                onClick={() => handleMenuItemClick(item)}
              >
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{item.label}</p>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            );
          })}
        </div>
      </div>
      
      <div className="card">
        <h3 className="font-bold text-gray-800 mb-4">数据与隐私</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-800">训练数据</p>
              <p className="text-sm text-gray-500">包括训练记录、心率数据、动作分析等</p>
            </div>
            <button className="text-primary-500 text-sm font-medium hover:text-primary-600">导出数据</button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-800">照片与视频</p>
              <p className="text-sm text-gray-500">包括训练视频、打卡照片等</p>
            </div>
            <button className="text-primary-500 text-sm font-medium hover:text-primary-600">管理媒体</button>
          </div>
        </div>
      </div>
      
      <div className="card">
        <button 
          className="w-full flex items-center justify-center gap-2 py-3 text-danger-500 hover:bg-danger-50 rounded-lg transition-colors"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" />
          退出登录
        </button>
      </div>

      {/* 编辑资料弹窗 */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-96">
            <h3 className="text-xl font-bold text-gray-800 mb-4">编辑个人资料</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">用户名</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="input-field w-full"
                  placeholder="输入用户名"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="input-field w-full"
                  placeholder="输入邮箱"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button 
                className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                onClick={() => setShowEditModal(false)}
              >
                取消
              </button>
              <button 
                className="flex-1 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                onClick={handleSaveProfile}
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
