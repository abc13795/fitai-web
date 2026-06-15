import { useState } from 'react';
import { Activity, Target, TrendingUp, Clock, ArrowRight, Play, Dumbbell, Heart, Footprints, Flame, ArrowUpRight, ArrowDownRight, ChevronRight, X, Lock, Star, Info } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar } from 'recharts';

// 本周数据
const mockWeeklyData = [
  { day: '周一', calories: 350, duration: 30, exercises: 8 },
  { day: '周二', calories: 420, duration: 45, exercises: 12 },
  { day: '周三', calories: 280, duration: 25, exercises: 6 },
  { day: '周四', calories: 510, duration: 55, exercises: 15 },
  { day: '周五', calories: 380, duration: 35, exercises: 10 },
  { day: '周六', calories: 620, duration: 70, exercises: 18 },
  { day: '周日', calories: 180, duration: 20, exercises: 5 },
];

// 本月数据
const mockMonthlyData = [
  { week: '第1周', calories: 2200, duration: 240, exercises: 52 },
  { week: '第2周', calories: 2800, duration: 310, exercises: 68 },
  { week: '第3周', calories: 2450, duration: 275, exercises: 58 },
  { week: '第4周', calories: 1840, duration: 205, exercises: 44 },
];

const upcomingSessions = [
  { id: 1, name: 'HIIT燃脂训练', type: '有氧', duration: 30, time: '今天 18:00', intensity: '高', icon: Flame },
  { id: 2, name: '力量训练-下肢', type: '力量', duration: 45, time: '明天 09:00', intensity: '中', icon: Dumbbell },
  { id: 3, name: '瑜伽放松', type: '柔韧', duration: 30, time: '周三 20:00', intensity: '低', icon: Heart },
];

// 成就等级配置
const achievementLevels = {
  bronze: { name: '青铜', color: 'text-amber-600', bg: 'bg-amber-100', border: 'border-amber-300', glow: 'shadow-amber-500/20' },
  silver: { name: '白银', color: 'text-gray-500', bg: 'bg-gray-100', border: 'border-gray-300', glow: 'shadow-gray-400/20' },
  gold: { name: '黄金', color: 'text-yellow-500', bg: 'bg-yellow-100', border: 'border-yellow-300', glow: 'shadow-yellow-500/20' },
};

// 成就数据（包含等级）
const achievements = [
  {
    id: 1,
    name: '初露锋芒',
    description: '完成第一次训练',
    icon: Target,
    levels: [
      { level: 'bronze', requirement: '完成1次训练', progress: 100, unlocked: true },
      { level: 'silver', requirement: '完成10次训练', progress: 100, unlocked: true },
      { level: 'gold', requirement: '完成50次训练', progress: 30, unlocked: false },
    ],
    currentLevel: 'silver',
    totalProgress: 30,
  },
  {
    id: 2,
    name: '坚持不懈',
    description: '连续训练挑战',
    icon: TrendingUp,
    levels: [
      { level: 'bronze', requirement: '连续训练7天', progress: 100, unlocked: true },
      { level: 'silver', requirement: '连续训练30天', progress: 70, unlocked: false },
      { level: 'gold', requirement: '连续训练100天', progress: 21, unlocked: false },
    ],
    currentLevel: 'bronze',
    totalProgress: 21,
  },
  {
    id: 3,
    name: '燃烧卡路里',
    description: '累计消耗热量',
    icon: Flame,
    levels: [
      { level: 'bronze', requirement: '累计消耗5000千卡', progress: 100, unlocked: true },
      { level: 'silver', requirement: '累计消耗10000千卡', progress: 74, unlocked: false },
      { level: 'gold', requirement: '累计消耗50000千卡', progress: 15, unlocked: false },
    ],
    currentLevel: 'bronze',
    totalProgress: 15,
  },
  {
    id: 4,
    name: '全能选手',
    description: '完成所有训练类型',
    icon: Activity,
    levels: [
      { level: 'bronze', requirement: '完成3种训练类型', progress: 100, unlocked: true },
      { level: 'silver', requirement: '完成6种训练类型', progress: 67, unlocked: false },
      { level: 'gold', requirement: '完成所有10种训练类型', progress: 50, unlocked: false },
    ],
    currentLevel: 'bronze',
    totalProgress: 50,
  },
];

// 统计卡片数据
const statsCards = [
  { 
    id: 'training', 
    title: '本周训练', 
    value: '5', 
    unit: '/7', 
    icon: Dumbbell, 
    bgColor: 'bg-primary-100', 
    iconColor: 'text-primary-500',
    trend: 12,
    description: '已完成5次训练',
    link: '/training'
  },
  { 
    id: 'calories', 
    title: '消耗热量', 
    value: '2,940', 
    unit: '千卡', 
    icon: Flame, 
    bgColor: 'bg-danger-100', 
    iconColor: 'text-danger-500',
    trend: 8,
    description: '较上周增加8%',
    link: '/nutrition'
  },
  { 
    id: 'duration', 
    title: '训练时长', 
    value: '5.5', 
    unit: '小时', 
    icon: Clock, 
    bgColor: 'bg-success-100', 
    iconColor: 'text-success-500',
    trend: -3,
    description: '较上周减少3%',
    link: '/training'
  },
  { 
    id: 'exercises', 
    title: '完成动作', 
    value: '74', 
    unit: '个', 
    icon: Footprints, 
    bgColor: 'bg-warning-100', 
    iconColor: 'text-warning-500',
    trend: 15,
    description: '较上周增加15%',
    link: '/training'
  },
];

function Home() {
  const [activeTab, setActiveTab] = useState('week');
  const [selectedAchievement, setSelectedAchievement] = useState<typeof achievements[0] | null>(null);

  const handleStartTraining = (session: typeof upcomingSessions[0]) => {
    const params = new URLSearchParams({
      name: session.name,
      type: session.type,
      duration: session.duration.toString(),
      intensity: session.intensity,
    });
    window.location.href = `/training/timer?${params.toString()}`;
  };

  // 获取等级样式
  const getLevelStyle = (level: string) => {
    return achievementLevels[level as keyof typeof achievementLevels];
  };

  // 获取当前等级索引
  const getCurrentLevelIndex = (levels: typeof achievements[0]['levels']) => {
    return levels.findIndex(l => l.unlocked);
  };

  return (
    <div className="space-y-6">
      {/* 统计卡片 */}
      <div className="grid grid-cols-4 gap-4">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          const isPositive = stat.trend >= 0;
          return (
            <div
              key={stat.id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-primary-200 transition-all duration-300 cursor-pointer group relative overflow-hidden"
              onClick={() => window.location.href = stat.link}
            >
              <div className={`absolute inset-0 ${stat.bgColor} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                  <div className={`flex items-center gap-1 text-xs font-medium ${isPositive ? 'text-success-500' : 'text-danger-500'}`}>
                    {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(stat.trend)}%
                  </div>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-bold text-gray-800">{stat.value}</span>
                  <span className="text-lg text-gray-500">{stat.unit}</span>
                </div>
                <p className="text-xs text-gray-500 mb-4">{stat.description}</p>
                <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                <div className="absolute bottom-4 right-4 flex items-center gap-1 text-sm text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>详情</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="grid grid-cols-3 gap-6">
        {/* 训练趋势图表 */}
        <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">训练趋势</h3>
              <p className="text-sm text-gray-500">{activeTab === 'week' ? '最近7天' : '本月'}的训练数据</p>
            </div>
            <div className="flex gap-2">
              <button 
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === 'week' ? 'bg-primary-500 text-white shadow-md shadow-primary-500/30' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setActiveTab('week')}
              >
                本周
              </button>
              <button 
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === 'month' ? 'bg-primary-500 text-white shadow-md shadow-primary-500/30' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setActiveTab('month')}
              >
                本月
              </button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              {activeTab === 'week' ? (
                <LineChart data={mockWeeklyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" tick={{ fill: '#64748b' }} />
                  <YAxis tick={{ fill: '#64748b' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="calories" 
                    name="消耗热量"
                    stroke="#0ea5e9" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#0ea5e9', strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: '#0ea5e9', stroke: '#fff', strokeWidth: 2 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="duration" 
                    name="训练时长"
                    stroke="#22c55e" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#22c55e', strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: '#22c55e', stroke: '#fff', strokeWidth: 2 }}
                  />
                </LineChart>
              ) : (
                <BarChart data={mockMonthlyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="week" tick={{ fill: '#64748b' }} />
                  <YAxis tick={{ fill: '#64748b' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Legend />
                  <Bar 
                    dataKey="calories" 
                    name="消耗热量"
                    fill="#0ea5e9" 
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar 
                    dataKey="duration" 
                    name="训练时长"
                    fill="#22c55e" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* 成就徽章 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">成就徽章</h3>
            <a href="/profile" className="text-primary-500 text-sm font-medium hover:text-primary-600 flex items-center gap-1">
              查看全部 <ChevronRight className="w-4 h-4" />
            </a>
          </div>
          <div className="space-y-4">
            {achievements.map((achievement) => {
              const Icon = achievement.icon;
              const currentLevelStyle = getLevelStyle(achievement.currentLevel);
              const currentLevelIndex = getCurrentLevelIndex(achievement.levels);
              
              return (
                <div 
                  key={achievement.id}
                  className={`relative p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                    achievement.levels[currentLevelIndex]?.unlocked 
                      ? `${currentLevelStyle.bg} border ${currentLevelStyle.border} hover:shadow-md` 
                      : 'bg-gray-50 border border-gray-100 opacity-60'
                  }`}
                  onClick={() => setSelectedAchievement(achievement)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center ${
                      achievement.levels[currentLevelIndex]?.unlocked 
                        ? `bg-gradient-to-br ${currentLevelStyle.color} bg-opacity-20` 
                        : 'bg-gray-200'
                    }`}>
                      <Icon className={`w-6 h-6 ${achievement.levels[currentLevelIndex]?.unlocked ? currentLevelStyle.color : 'text-gray-500'}`} />
                      {achievement.levels[currentLevelIndex]?.unlocked && (
                        <div className={`absolute -top-1 -right-1 w-4 h-4 ${currentLevelStyle.bg} ${currentLevelStyle.color} rounded-full flex items-center justify-center`}>
                          <Star className="w-3 h-3 fill-current" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className={`font-semibold ${achievement.levels[currentLevelIndex]?.unlocked ? 'text-gray-800' : 'text-gray-500'}`}>
                          {achievement.name}
                        </p>
                        {achievement.levels[currentLevelIndex]?.unlocked && (
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${currentLevelStyle.bg} ${currentLevelStyle.color}`}>
                            {currentLevelStyle.name}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">{achievement.description}</p>
                      
                      {/* 进度条 */}
                      <div className="mt-2">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-gray-500">进度</span>
                          <span className={`font-medium ${achievement.levels[currentLevelIndex]?.unlocked ? currentLevelStyle.color : 'text-primary-500'}`}>
                            {achievement.totalProgress}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${currentLevelStyle.bg.replace('100', '500')} rounded-full transition-all duration-500`}
                            style={{ width: `${achievement.totalProgress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <Info className="w-5 h-5 text-gray-400 hover:text-gray-600 transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* 即将到来的训练 */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-800">即将到来的训练</h3>
          <a href="/training" className="text-primary-500 text-sm font-medium hover:text-primary-600 flex items-center gap-1">
            查看全部 <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="grid grid-cols-3 gap-5">
          {upcomingSessions.map((session) => {
            const Icon = session.icon;
            const intensityColors = {
              '高': { bg: 'bg-danger-100', text: 'text-danger-500', badge: 'bg-danger-500', glow: 'shadow-danger-500/20' },
              '中': { bg: 'bg-warning-100', text: 'text-warning-500', badge: 'bg-warning-500', glow: 'shadow-warning-500/20' },
              '低': { bg: 'bg-success-100', text: 'text-success-500', badge: 'bg-success-500', glow: 'shadow-success-500/20' },
            };
            const colors = intensityColors[session.intensity as keyof typeof intensityColors];
            
            return (
              <div 
                key={session.id} 
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-5 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${colors.badge}`}>
                    {session.intensity}强度
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-primary-600 transition-colors">
                  {session.name}
                </h4>
                <p className="text-sm text-gray-500 mb-1">{session.time}</p>
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{session.duration}分钟</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{session.type}</span>
                  </div>
                </div>
                <button 
                  className={`mt-4 w-full py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${colors.badge} text-white hover:opacity-90 hover:shadow-lg hover:${colors.glow}`}
                  onClick={() => handleStartTraining(session)}
                >
                  <Play className="w-4 h-4" />
                  开始训练
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 成就详情弹窗 */}
      {selectedAchievement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getLevelStyle(selectedAchievement.currentLevel).bg}`}>
                  {(() => {
                    const Icon = selectedAchievement.icon;
                    return <Icon className={`w-6 h-6 ${getLevelStyle(selectedAchievement.currentLevel).color}`} />;
                  })()}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{selectedAchievement.name}</h3>
                  <p className="text-sm text-gray-500">{selectedAchievement.description}</p>
                </div>
              </div>
              <button 
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={() => setSelectedAchievement(null)}
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="p-6">
              <h4 className="font-semibold text-gray-800 mb-4">成就等级</h4>
              <div className="space-y-4">
                {selectedAchievement.levels.map((level, index) => {
                  const levelStyle = getLevelStyle(level.level);
                  const isUnlocked = level.unlocked;
                  const isCurrent = index === getCurrentLevelIndex(selectedAchievement.levels);
                  
                  return (
                    <div 
                      key={level.level}
                      className={`p-4 rounded-xl border transition-all duration-300 ${
                        isUnlocked 
                          ? `${levelStyle.bg} ${levelStyle.border}` 
                          : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isUnlocked ? levelStyle.bg : 'bg-gray-200'
                        }`}>
                          {isUnlocked ? (
                            <Star className={`w-5 h-5 ${levelStyle.color} fill-current`} />
                          ) : (
                            <Lock className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className={`font-medium ${isUnlocked ? levelStyle.color : 'text-gray-500'}`}>
                              {levelStyle.name}
                            </span>
                            {isCurrent && isUnlocked && (
                              <span className="px-2 py-0.5 bg-primary-100 text-primary-600 text-xs rounded-full">
                                当前等级
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 mt-1">{level.requirement}</p>
                          
                          {/* 进度条 */}
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="text-gray-500">进度</span>
                              <span className={`font-medium ${isUnlocked ? 'text-success-500' : levelStyle.color}`}>
                                {level.progress}%
                              </span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${levelStyle.bg.replace('100', '500')} rounded-full transition-all duration-500`}
                                style={{ width: `${level.progress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
