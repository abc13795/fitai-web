import { useState, useEffect } from 'react';
import { Apple, Plus, Flame, Heart, Leaf, Utensils, Coffee, Sun, Moon, Trash2, Search, X, Info, AlertCircle, CheckCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, ResponsiveContainer } from 'recharts';
import { nutritionApi, NutritionLog, DailySummary } from '../services/nutrition';

const weeklyData = [
  { day: '周一', calories: 1800, protein: 75, carbs: 220 },
  { day: '周二', calories: 2100, protein: 90, carbs: 250 },
  { day: '周三', calories: 1950, protein: 82, carbs: 235 },
  { day: '周四', calories: 2200, protein: 95, carbs: 260 },
  { day: '周五', calories: 2050, protein: 88, carbs: 245 },
  { day: '周六', calories: 2300, protein: 100, carbs: 270 },
  { day: '周日', calories: 1700, protein: 70, carbs: 210 },
];

// 营养物质详细信息
const nutrientInfo: Record<string, {
  name: string;
  description: string;
  functions: string[];
  sources: string[];
  minIntake: string;
  maxIntake: string;
  recommended: string;
  icon: typeof Flame;
  bgColor: string;
  textColor: string;
}> = {
  calories: {
    name: '热量',
    description: '热量是身体能量的来源，为人体各项生理活动提供动力。合理的热量摄入对于维持健康体重至关重要。',
    functions: [
      '为身体提供能量',
      '维持基础代谢',
      '支持身体活动',
      '促进生长发育'
    ],
    sources: ['碳水化合物', '蛋白质', '脂肪', '酒精'],
    minIntake: '1500千卡',
    maxIntake: '3000千卡',
    recommended: '2000-2500千卡',
    icon: Flame,
    bgColor: 'bg-danger-100',
    textColor: 'text-danger-500'
  },
  protein: {
    name: '蛋白质',
    description: '蛋白质是构成人体细胞、组织的基本单位，是生命的物质基础。它参与身体的生长、修复和各种生理功能。',
    functions: [
      '构建和修复肌肉组织',
      '调节新陈代谢和激素水平',
      '增强免疫力',
      '提供能量（每克4千卡）'
    ],
    sources: ['鸡胸肉', '鸡蛋', '牛奶', '豆腐', '鱼肉', '坚果'],
    minIntake: '50g',
    maxIntake: '200g',
    recommended: '70-100g',
    icon: Heart,
    bgColor: 'bg-primary-100',
    textColor: 'text-primary-500'
  },
  carbs: {
    name: '碳水化合物',
    description: '碳水化合物是人体最主要的能量来源，为大脑和神经系统提供动力，是身体首选的能量燃料。',
    functions: [
      '提供快速能量',
      '维持血糖稳定',
      '保护肝脏功能',
      '促进肠道健康（膳食纤维）'
    ],
    sources: ['米饭', '面条', '土豆', '红薯', '水果', '全谷物'],
    minIntake: '130g',
    maxIntake: '400g',
    recommended: '200-300g',
    icon: Leaf,
    bgColor: 'bg-success-100',
    textColor: 'text-success-500'
  },
  fat: {
    name: '脂肪',
    description: '脂肪是重要的营养素，不仅提供能量，还帮助脂溶性维生素的吸收，保护内脏器官，维持体温。',
    functions: [
      '提供持久能量（每克9千卡）',
      '保护内脏器官',
      '帮助吸收维生素A/D/E/K',
      '维持细胞膜结构'
    ],
    sources: ['橄榄油', '牛油果', '坚果', '鱼类', '黄油', '椰子油'],
    minIntake: '40g',
    maxIntake: '100g',
    recommended: '50-80g',
    icon: Apple,
    bgColor: 'bg-warning-100',
    textColor: 'text-warning-500'
  },
};

function Nutrition() {
  const [activeTab, setActiveTab] = useState('calories');
  const [logs, setLogs] = useState<NutritionLog[]>([]);
  const [dailySummary, setDailySummary] = useState<DailySummary | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showNutrientModal, setShowNutrientModal] = useState(false);
  const [selectedNutrient, setSelectedNutrient] = useState<string | null>(null);
  const [newFood, setNewFood] = useState({
    foodName: '',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    mealType: 'breakfast' as 'breakfast' | 'lunch' | 'dinner' | 'snack',
  });
  const [searchFood, setSearchFood] = useState('');

  // 加载饮食记录
  useEffect(() => {
    const loadLogs = async () => {
      const nutritionLogs = await nutritionApi.getNutritionLogs();
      setLogs(nutritionLogs);
    };
    loadLogs();
  }, []);

  // 加载每日摘要
  useEffect(() => {
    const loadSummary = async () => {
      const summary = await nutritionApi.getDailySummary();
      setDailySummary(summary);
    };
    loadSummary();
  }, [logs]);

  // 分析食物营养
  const handleAnalyzeFood = async () => {
    if (!searchFood.trim()) return;
    const result = await nutritionApi.analyzeFood(searchFood);
    setNewFood({
      ...newFood,
      foodName: searchFood,
      calories: result.calories,
      protein: result.protein,
      carbs: result.carbs,
      fat: result.fat,
    });
  };

  // 添加饮食记录
  const handleAddLog = async () => {
    if (!newFood.foodName || newFood.calories <= 0) {
      alert('请输入食物名称和热量');
      return;
    }
    const log = await nutritionApi.addNutritionLog(newFood);
    setLogs([...logs, log]);
    setShowAddModal(false);
    setNewFood({
      foodName: '',
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      mealType: 'breakfast',
    });
    setSearchFood('');
    alert('饮食记录添加成功！');
  };

  // 删除饮食记录
  const handleDeleteLog = async (logId: string) => {
    if (!window.confirm('确定要删除这条记录吗？')) return;
    await nutritionApi.deleteNutritionLog(logId);
    setLogs(logs.filter(log => log.id !== logId));
    window.alert('删除成功！');
  };

  // 打开营养详情弹窗
  const openNutrientDetail = (nutrientId: string) => {
    setSelectedNutrient(nutrientId);
    setShowNutrientModal(true);
  };

  const mealTypeInfo = {
    breakfast: { icon: Sun, color: 'yellow', label: '早餐' },
    lunch: { icon: Utensils, color: 'blue', label: '午餐' },
    snack: { icon: Coffee, color: 'green', label: '下午茶' },
    dinner: { icon: Moon, color: 'purple', label: '晚餐' },
  };

  const nutrients = [
    { 
      id: 'calories', 
      current: dailySummary?.totalCalories || 870, 
      target: 2500, 
      unit: '',
      info: nutrientInfo.calories 
    },
    { 
      id: 'protein', 
      current: dailySummary?.protein || 70, 
      target: 100, 
      unit: 'g',
      info: nutrientInfo.protein 
    },
    { 
      id: 'carbs', 
      current: dailySummary?.carbs || 50, 
      target: 280, 
      unit: 'g',
      info: nutrientInfo.carbs 
    },
    { 
      id: 'fat', 
      current: dailySummary?.fat || 43, 
      target: 83, 
      unit: 'g',
      info: nutrientInfo.fat 
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">营养管理</h1>
          <p className="text-gray-500 mt-1">记录饮食，追踪营养摄入</p>
        </div>
        <button className="btn-primary flex items-center gap-2" onClick={() => setShowAddModal(true)}>
          <Plus className="w-4 h-4" />
          记录饮食
        </button>
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        {nutrients.map((nutrient) => {
          const Icon = nutrient.info.icon;
          return (
            <div 
              key={nutrient.id}
              className="card cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1"
              onClick={() => openNutrientDetail(nutrient.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${nutrient.info.bgColor} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${nutrient.info.textColor}`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{nutrient.info.name}</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {nutrient.current} <span className="text-sm text-gray-500">/ {nutrient.target}{nutrient.unit}</span>
                    </p>
                  </div>
                </div>
                <div className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Info className="w-5 h-5 text-gray-400" />
                </div>
              </div>
              {nutrient.id === 'calories' && (
                <div className="mt-3">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${Math.min((nutrient.current / nutrient.target) * 100, 100)}%` }} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">营养摄入目标</h3>
          </div>
          <div className="space-y-4">
            {[
              { name: '蛋白质', value: dailySummary?.protein || 70, target: 100, unit: 'g', color: '#0ea5e9' },
              { name: '碳水', value: dailySummary?.carbs || 50, target: 280, unit: 'g', color: '#22c55e' },
              { name: '脂肪', value: dailySummary?.fat || 43, target: 83, unit: 'g', color: '#f59e0b' },
              { name: '膳食纤维', value: 22, target: 30, unit: 'g', color: '#10b981' },
            ].map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{item.name}</span>
                  <span className="text-sm text-gray-500">{item.value}{item.unit} / {item.target}{item.unit}</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${Math.min((item.value / item.target) * 100, 100)}%`,
                      backgroundColor: item.color 
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card">
          <h3 className="font-bold text-gray-800 mb-4">今日餐食</h3>
          <div className="space-y-3">
            {logs.map((log) => {
              const info = mealTypeInfo[log.mealType];
              const Icon = info.icon;
              return (
                <div key={log.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${info.color}-100`}>
                    <Icon className={`w-5 h-5 text-${info.color}-600`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{log.foodName}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Flame className="w-3 h-3" />
                      <span>{log.calories}千卡</span>
                    </div>
                  </div>
                  <button 
                    className="text-gray-400 hover:text-danger-500 transition-colors"
                    onClick={() => handleDeleteLog(log.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">每周营养趋势</h3>
          <div className="flex gap-2">
            <button 
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'calories' ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setActiveTab('calories')}
            >
              热量
            </button>
            <button 
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'macros' ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setActiveTab('macros')}
            >
              营养素
            </button>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            {activeTab === 'calories' ? (
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="calories" fill="#0ea5e9" />
              </BarChart>
            ) : (
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="protein" stroke="#0ea5e9" strokeWidth={2} />
                <Line type="monotone" dataKey="carbs" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* 营养详情弹窗 */}
      {showNutrientModal && selectedNutrient && nutrientInfo[selectedNutrient] && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* 头部 */}
            <div className={`${nutrientInfo[selectedNutrient].bgColor} p-6`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg`}>
                    {(() => {
                      const Icon = nutrientInfo[selectedNutrient].icon;
                      return <Icon className={`w-7 h-7 ${nutrientInfo[selectedNutrient].textColor}`} />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">{nutrientInfo[selectedNutrient].name}</h3>
                    <p className="text-gray-600 mt-1">了解营养知识，科学摄入</p>
                  </div>
                </div>
                <button 
                  className="p-2 hover:bg-white/50 rounded-lg transition-colors"
                  onClick={() => setShowNutrientModal(false)}
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>
            </div>
            
            {/* 内容 */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* 今日摄入 */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">今日摄入</span>
                  <span className="text-lg font-bold text-gray-800">
                    {nutrients.find(n => n.id === selectedNutrient)?.current}
                    {nutrients.find(n => n.id === selectedNutrient)?.unit}
                    <span className="text-sm font-normal text-gray-500 ml-1">
                      / {nutrients.find(n => n.id === selectedNutrient)?.target}
                      {nutrients.find(n => n.id === selectedNutrient)?.unit}
                    </span>
                  </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      selectedNutrient === 'calories' ? 'bg-danger-500' :
                      selectedNutrient === 'protein' ? 'bg-primary-500' :
                      selectedNutrient === 'carbs' ? 'bg-success-500' : 'bg-warning-500'
                    }`}
                    style={{ 
                      width: `${Math.min(
                        ((nutrients.find(n => n.id === selectedNutrient)?.current || 0) / 
                        (nutrients.find(n => n.id === selectedNutrient)?.target || 1)) * 100, 
                        100
                      )}%` 
                    }} 
                  />
                </div>
              </div>

              {/* 作用介绍 */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Info className="w-5 h-5 text-primary-500" />
                  营养作用
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {nutrientInfo[selectedNutrient].description}
                </p>
              </div>

              {/* 主要功能 */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success-500" />
                  主要功能
                </h4>
                <ul className="grid grid-cols-2 gap-3">
                  {nutrientInfo[selectedNutrient].functions.map((func, index) => (
                    <li key={index} className="flex items-center gap-2 bg-gray-50 rounded-lg p-3">
                      <CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{func}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 常见来源 */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-success-500" />
                  常见食物来源
                </h4>
                <div className="flex flex-wrap gap-2">
                  {nutrientInfo[selectedNutrient].sources.map((source, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {source}
                    </span>
                  ))}
                </div>
              </div>

              {/* 摄入量建议 */}
              <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-5 border border-primary-100">
                <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-warning-500" />
                  每日摄入量建议
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-500 mb-1">最低摄入量</p>
                    <p className="text-xl font-bold text-primary-600">{nutrientInfo[selectedNutrient].minIntake}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500 mb-1">推荐摄入量</p>
                    <p className="text-xl font-bold text-success-600">{nutrientInfo[selectedNutrient].recommended}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500 mb-1">最高摄入量</p>
                    <p className="text-xl font-bold text-warning-600">{nutrientInfo[selectedNutrient].maxIntake}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 底部按钮 */}
            <div className="p-6 border-t border-gray-100">
              <button 
                className="w-full py-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
                onClick={() => setShowNutrientModal(false)}
              >
                知道了
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 添加饮食记录弹窗 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[480px] max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-800 mb-4">记录饮食</h3>
            
            {/* 食物搜索 */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">搜索食物（自动分析营养）</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchFood}
                    onChange={(e) => setSearchFood(e.target.value)}
                    className="input-field pl-10 w-full"
                    placeholder="输入食物名称..."
                    onKeyPress={(e) => e.key === 'Enter' && handleAnalyzeFood()}
                  />
                </div>
                <button className="btn-secondary" onClick={handleAnalyzeFood}>
                  分析
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">食物名称</label>
                <input
                  type="text"
                  value={newFood.foodName}
                  onChange={(e) => setNewFood({ ...newFood, foodName: e.target.value })}
                  className="input-field w-full"
                  placeholder="输入食物名称"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">热量 (千卡)</label>
                  <input
                    type="number"
                    value={newFood.calories || ''}
                    onChange={(e) => setNewFood({ ...newFood, calories: parseInt(e.target.value) || 0 })}
                    className="input-field w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">蛋白质 (g)</label>
                  <input
                    type="number"
                    value={newFood.protein || ''}
                    onChange={(e) => setNewFood({ ...newFood, protein: parseInt(e.target.value) || 0 })}
                    className="input-field w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">碳水化合物 (g)</label>
                  <input
                    type="number"
                    value={newFood.carbs || ''}
                    onChange={(e) => setNewFood({ ...newFood, carbs: parseInt(e.target.value) || 0 })}
                    className="input-field w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">脂肪 (g)</label>
                  <input
                    type="number"
                    value={newFood.fat || ''}
                    onChange={(e) => setNewFood({ ...newFood, fat: parseInt(e.target.value) || 0 })}
                    className="input-field w-full"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">餐次</label>
                <select
                  value={newFood.mealType}
                  onChange={(e) => setNewFood({ ...newFood, mealType: e.target.value as 'breakfast' | 'lunch' | 'dinner' | 'snack' })}
                  className="input-field w-full"
                >
                  <option value="breakfast">早餐</option>
                  <option value="lunch">午餐</option>
                  <option value="snack">下午茶</option>
                  <option value="dinner">晚餐</option>
                </select>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button 
                className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                onClick={() => setShowAddModal(false)}
              >
                取消
              </button>
              <button 
                className="flex-1 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                onClick={handleAddLog}
              >
                添加记录
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Nutrition;
