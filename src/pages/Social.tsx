import { useState } from 'react';
import { Users, Trophy, MessageCircle, Plus, Search, Bell, Star, Target, Zap } from 'lucide-react';

const groups = [
  { id: 1, name: '早起晨练团', members: 42, type: '有氧', activity: '活跃', image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=morning%20exercise%20group%20fitness&image_size=square' },
  { id: 2, name: '力量训练小组', members: 28, type: '力量', activity: '活跃', image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=strength%20training%20group%20gym&image_size=square' },
  { id: 3, name: '瑜伽爱好者', members: 56, type: '柔韧', activity: '活跃', image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=yoga%20group%20fitness&image_size=square' },
  { id: 4, name: '减脂打卡群', members: 128, type: '综合', activity: '非常活跃', image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=weight%20loss%20group%20fitness&image_size=square' },
];

const challenges = [
  { id: 1, name: '30天减脂挑战', participants: 256, progress: 68, reward: '减脂达人徽章', days: 30, icon: Target },
  { id: 2, name: '每日步数挑战', participants: 512, progress: 45, reward: '步数王徽章', days: 7, icon: Zap },
  { id: 3, name: '力量提升挑战', participants: 89, progress: 32, reward: '力量王者徽章', days: 21, icon: Users },
];

const feed = [
  { id: 1, userId: 'user1', userName: '健身小白', avatar: 'user1', content: '完成了今日HIIT训练，感觉浑身充满力量！💪', likes: 12, comments: 3, time: '2小时前', image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=HIIT%20workout%20completion&image_size=landscape_16_9' },
  { id: 2, userId: 'user2', userName: '运动达人', avatar: 'user2', content: '今天尝试了新的深蹲姿势，AI教练说我的动作标准了很多！', likes: 28, comments: 8, time: '5小时前', image: null },
  { id: 3, userId: 'user3', userName: '瑜伽爱好者', avatar: 'user3', content: '早起瑜伽打卡第21天，柔韧性明显提升了！🧘', likes: 15, comments: 5, time: '8小时前', image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=yoga%20morning%20practice&image_size=landscape_16_9' },
];

function Social() {
  const [activeTab, setActiveTab] = useState('feed');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">社交中心</h1>
          <p className="text-gray-500 mt-1">与好友一起，让健身更有趣</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          发布动态
        </button>
      </div>
      
      <div className="flex gap-3 mb-6">
        <button
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
            activeTab === 'feed' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
          }`}
          onClick={() => setActiveTab('feed')}
        >
          <MessageCircle className="w-5 h-5" />
          动态
        </button>
        <button
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
            activeTab === 'groups' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
          }`}
          onClick={() => setActiveTab('groups')}
        >
          <Users className="w-5 h-5" />
          群组
        </button>
        <button
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
            activeTab === 'challenges' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
          }`}
          onClick={() => setActiveTab('challenges')}
        >
          <Trophy className="w-5 h-5" />
          挑战
        </button>
      </div>
      
      {activeTab === 'feed' && (
        <div className="space-y-4">
          {feed.map((post) => (
            <div key={post.id} className="card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{post.userName}</p>
                  <p className="text-xs text-gray-500">{post.time}</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">{post.content}</p>
              {post.image && (
                <img src={post.image} alt="动态图片" className="w-full h-48 object-cover rounded-lg mb-3" />
              )}
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-2 text-gray-500 hover:text-primary-500 transition-colors">
                  <Star className="w-5 h-5" />
                  <span>{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-500 hover:text-primary-500 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span>{post.comments}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {activeTab === 'groups' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">热门群组</h3>
            <button className="text-primary-500 text-sm font-medium">查看全部</button>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {groups.map((group) => (
              <div key={group.id} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                <div className="h-32">
                  <img src={group.image} alt={group.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <h4 className="font-medium text-gray-800">{group.name}</h4>
                  <div className="flex items-center gap-2 mt-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500">{group.members}成员</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="badge bg-primary-100 text-primary-600">{group.type}</span>
                    <span className="badge bg-success-100 text-success-600">{group.activity}</span>
                  </div>
                  <button className="mt-4 w-full py-2 border border-primary-500 text-primary-500 rounded-lg hover:bg-primary-50 transition-colors">
                    加入群组
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {activeTab === 'challenges' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">进行中的挑战</h3>
            <button className="text-primary-500 text-sm font-medium">创建挑战</button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {challenges.map((challenge) => {
              const Icon = challenge.icon;
              return (
                <div key={challenge.id} className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="badge bg-warning-100 text-warning-600">{challenge.days}天</span>
                  </div>
                  <h4 className="font-bold text-gray-800">{challenge.name}</h4>
                  <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                    <Users className="w-4 h-4" />
                    <span>{challenge.participants}人参与</span>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-500">完成进度</span>
                      <span className="font-medium text-primary-500">{challenge.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${challenge.progress}%` }} />
                    </div>
                  </div>
                  <div className="mt-3 p-2 bg-yellow-50 rounded-lg">
                    <p className="text-xs text-yellow-700 flex items-center gap-1">
                      <Trophy className="w-4 h-4" />
                      奖励: {challenge.reward}
                    </p>
                  </div>
                  <button className="mt-4 w-full py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                    参与挑战
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Social;