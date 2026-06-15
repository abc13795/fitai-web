import { useState, useEffect } from 'react';
import { Dumbbell, Heart, Bike, Music, Clock, Target, Play, Filter, Search, Flame, Plus, Trash2, Edit2, Eye, X, ChevronDown, ChevronUp, BookOpen, Info, Volume2, VolumeX, Brain, CheckCircle, AlertCircle } from 'lucide-react';
import { trainingApi, TrainingPlan, Exercise } from '../services/training';

const exerciseCategories = [
  { id: 'all', name: '全部', icon: Dumbbell },
  { id: 'strength', name: '力量训练', icon: Dumbbell },
  { id: 'cardio', name: '有氧运动', icon: Bike },
  { id: 'flexibility', name: '柔韧性', icon: Heart },
  { id: 'skill', name: '专项技能', icon: Music },
];

// AI讲解内容
const aiExplanations: Record<string, {
  description: string;
  steps: string[];
  benefits: string[];
  tips: string[];
}> = {
  '深蹲': {
    description: '深蹲是一项复合动作，主要锻炼大腿、臀部和核心肌群。正确的深蹲动作能有效提升下肢力量和爆发力。',
    steps: [
      '双脚与肩同宽站立，脚尖微微向外打开',
      '收紧核心，保持背部挺直',
      '缓慢屈膝下蹲，想象自己坐在椅子上',
      '下蹲至大腿与地面平行或更低',
      '发力站起，回到起始位置'
    ],
    benefits: ['增强腿部力量', '提升核心稳定性', '改善身体平衡', '促进新陈代谢'],
    tips: ['下蹲时膝盖不要超过脚尖', '保持背部挺直，不要弓背', '可以借助镜子检查动作姿势']
  },
  '俯卧撑': {
    description: '俯卧撑是经典的上肢力量训练动作，主要锻炼胸肌、肩膀和三头肌。',
    steps: [
      '双手撑地，与肩同宽或略宽',
      '身体呈一条直线，核心收紧',
      '缓慢下降至胸部接近地面',
      '发力推起，回到起始位置'
    ],
    benefits: ['增强胸肌力量', '提升上肢爆发力', '强化核心稳定性', '改善体态'],
    tips: ['下降时吸气，推起时呼气', '初学者可以膝盖着地做跪姿俯卧撑']
  },
  '平板支撑': {
    description: '平板支撑是核心训练的黄金动作，能有效锻炼腹部、背部和肩部肌肉。',
    steps: [
      '肘部弯曲，前臂贴地',
      '身体呈一条直线，双脚并拢',
      '收紧核心，保持身体稳定',
      '保持呼吸均匀'
    ],
    benefits: ['强化核心肌群', '改善身体姿势', '提升平衡能力', '减少腰部疼痛'],
    tips: ['保持臀部不要过高或过低', '头部保持自然位置，不要抬头或低头']
  },
  '哑铃弯举': {
    description: '哑铃弯举是锻炼肱二头肌的经典动作，能有效增加手臂维度。',
    steps: [
      '双手各握一个哑铃，自然下垂',
      '掌心向前，肘部紧贴身体',
      '缓慢弯曲手臂，将哑铃举至胸前',
      '缓慢下放，回到起始位置'
    ],
    benefits: ['增加手臂力量', '塑造手臂线条', '提升握力', '改善关节灵活性'],
    tips: ['避免用背部发力', '下放时控制速度，不要自由落体']
  },
  '仰卧起坐': {
    description: '仰卧起坐是针对腹部肌肉的训练动作，能有效强化核心力量。',
    steps: [
      '仰卧在地面，膝盖弯曲',
      '双手交叉放在胸前或耳侧',
      '发力抬起上半身，使肘部触碰膝盖',
      '缓慢下放，回到起始位置'
    ],
    benefits: ['强化腹肌', '改善核心力量', '提升身体协调性', '促进消化'],
    tips: ['不要用颈部发力', '保持下巴微收']
  },
  'HIIT训练': {
    description: 'HIIT（高强度间歇训练）是一种高效的有氧运动方式，能在短时间内消耗大量卡路里。',
    steps: [
      '进行30秒高强度运动（如冲刺、开合跳等）',
      '休息60秒',
      '重复8-10次',
      '完成后进行5分钟放松拉伸'
    ],
    benefits: ['高效燃脂', '节省时间', '提升心肺功能', '增加后燃效应'],
    tips: ['初学者从较低强度开始', '确保动作标准，避免受伤']
  },
  '跳绳': {
    description: '跳绳是一项简单而有效的有氧运动，能同时锻炼心肺功能和协调性。',
    steps: [
      '双脚并拢站立，手持跳绳手柄',
      '手腕发力，使跳绳绕过身体',
      '跳绳到达脚下时，双脚跳起',
      '保持节奏均匀'
    ],
    benefits: ['提升心肺功能', '增强协调性', '快速燃脂', '改善骨密度'],
    tips: ['保持背部挺直', '用前脚掌起跳']
  },
  '跑步': {
    description: '跑步是最基础的有氧运动之一，能有效提升心肺功能和耐力。',
    steps: [
      '选择合适的跑鞋',
      '保持正确姿势：头部正直，肩膀放松',
      '步幅适中，用脚跟或全脚掌落地',
      '保持呼吸均匀'
    ],
    benefits: ['提升心肺功能', '增强腿部力量', '释放压力', '改善睡眠'],
    tips: ['循序渐进，避免过度训练', '跑前热身，跑后拉伸']
  },
  '瑜伽拉伸': {
    description: '瑜伽拉伸能有效放松身体，改善柔韧性和身体平衡。',
    steps: [
      '选择舒适的瑜伽垫',
      '从简单的姿势开始，如山式、猫牛式',
      '保持每个姿势30秒到1分钟',
      '配合深呼吸'
    ],
    benefits: ['改善柔韧性', '减轻压力', '提升身体意识', '缓解肌肉紧张'],
    tips: ['不要强迫自己达到极限', '呼吸是瑜伽的核心']
  },
  '普拉提': {
    description: '普拉提是一种注重核心力量、柔韧性和肌肉控制的训练方式。',
    steps: [
      '准备普拉提垫和必要的器械',
      '从核心激活开始',
      '进行一系列流畅的动作',
      '注重呼吸和动作控制'
    ],
    benefits: ['强化核心', '改善体态', '提升柔韧性', '增强肌肉控制'],
    tips: ['动作要缓慢、控制', '保持腹部收紧']
  },
  '拳击训练': {
    description: '拳击训练是一项全身性的高强度运动，能同时提升力量、速度和协调性。',
    steps: [
      '佩戴拳击手套和护具',
      '学习基本站姿和步法',
      '练习直拳、勾拳、摆拳',
      '进行组合训练'
    ],
    benefits: ['提升心肺功能', '增强爆发力', '改善反应速度', '释放压力'],
    tips: ['保持正确的握拳方式', '出拳时配合转身发力']
  },
  '篮球运球': {
    description: '篮球运球是篮球运动的基础技能，需要良好的手眼协调能力。',
    steps: [
      '五指自然分开，掌心空出',
      '用手指和手腕发力',
      '保持运球高度在腰部以下',
      '练习左右手交替运球'
    ],
    benefits: ['提升手眼协调', '增强控球能力', '提高反应速度', '锻炼手臂力量'],
    tips: ['眼睛不要盯着球', '保持身体平衡']
  },
};

// 预设的训练动作库（包含视频链接）
interface ExerciseWithVideo extends Exercise {
  videoUrl: string;
}

const availableExercises: ExerciseWithVideo[] = [
  { id: '1', name: '深蹲', category: 'strength', difficulty: '初级', duration: 30, calories: 150, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=squat%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/KpMqFwZ6G8E' },
  { id: '2', name: '俯卧撑', category: 'strength', difficulty: '初级', duration: 20, calories: 100, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=push%20up%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/0p6IuV0bV9U' },
  { id: '3', name: '平板支撑', category: 'strength', difficulty: '初级', duration: 15, calories: 80, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=plank%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/PjPbB-qeK7I' },
  { id: '4', name: '哑铃弯举', category: 'strength', difficulty: '中级', duration: 25, calories: 120, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=dumbbell%20curl%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/GKXfVZJgQ7I' },
  { id: '5', name: '仰卧起坐', category: 'strength', difficulty: '初级', duration: 25, calories: 110, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=sit%20up%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/fqI6qG4v1mE' },
  { id: '6', name: 'HIIT训练', category: 'cardio', difficulty: '中级', duration: 25, calories: 250, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=HIIT%20workout%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
  { id: '7', name: '跳绳', category: 'cardio', difficulty: '初级', duration: 20, calories: 180, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=jump%20rope%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/HF1T3N4V4kI' },
  { id: '8', name: '跑步', category: 'cardio', difficulty: '初级', duration: 30, calories: 280, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=running%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/fzwM0Nqg4lE' },
  { id: '9', name: '瑜伽拉伸', category: 'flexibility', difficulty: '初级', duration: 30, calories: 100, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=yoga%20stretching%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/v7AYKMP6rOE' },
  { id: '10', name: '普拉提', category: 'flexibility', difficulty: '中级', duration: 30, calories: 150, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=pilates%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/q4Qe44aY5Q4' },
  { id: '11', name: '拳击训练', category: 'skill', difficulty: '高级', duration: 30, calories: 300, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=boxing%20training%20exercise%20fitness%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/Xqg0Z1qP2aA' },
  { id: '12', name: '篮球运球', category: 'skill', difficulty: '中级', duration: 25, calories: 180, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=basketball%20dribbling%20exercise%20fitness%20training%20illustration&image_size=square', videoUrl: 'https://www.youtube.com/embed/JjR6Ov1a8rQ' },
];

function Training() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [trainingPlans, setTrainingPlans] = useState<(TrainingPlan & { exercises?: (ExerciseWithVideo & { sets?: number; reps?: number })[] })[]>([]);
  const [exercises, setExercises] = useState<ExerciseWithVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPlanDetailModal, setShowPlanDetailModal] = useState(false);
  const [showAddExerciseModal, setShowAddExerciseModal] = useState(false);
  const [showEditExerciseModal, setShowEditExerciseModal] = useState(false);
  const [showExerciseDetailModal, setShowExerciseDetailModal] = useState(false);
  const [newPlan, setNewPlan] = useState({ name: '', duration: '4周', difficulty: '初级' });
  const [selectedPlan, setSelectedPlan] = useState<(TrainingPlan & { exercises?: (ExerciseWithVideo & { sets?: number; reps?: number })[] }) | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<(ExerciseWithVideo & { sets?: number; reps?: number }) | null>(null);
  const [expandedPlanId, setExpandedPlanId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeAiTab, setActiveAiTab] = useState<'description' | 'steps' | 'benefits' | 'tips'>('description');

  // 加载训练计划
  useEffect(() => {
    const loadTrainingPlans = async () => {
      setLoading(true);
      const plans = await trainingApi.getTrainingPlans();
      const plansWithExercises = plans.map(plan => ({
        ...plan,
        exercises: availableExercises.slice(0, 3).map(e => ({ ...e, sets: 3, reps: 10 }))
      }));
      setTrainingPlans(plansWithExercises);
      setLoading(false);
    };
    loadTrainingPlans();
  }, []);

  // 加载动作列表
  useEffect(() => {
    setExercises(availableExercises);
  }, [activeCategory]);

  const filteredExercises = exercises.filter(exercise =>
    exercise.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 处理继续训练
  const handleContinueTraining = async (planId: string) => {
    await trainingApi.startTraining(planId);
    const plan = trainingPlans.find(p => p.id === planId);
    if (plan) {
      const params = new URLSearchParams({
        name: plan.name,
        type: '综合训练',
        duration: '30',
        intensity: plan.difficulty === '初级' ? '低' : plan.difficulty === '中级' ? '中' : '高',
      });
      window.location.href = `/training/timer?${params.toString()}`;
    }
  };

  // 处理开始练习
  const handleStartExercise = (exercise: ExerciseWithVideo) => {
    const params = new URLSearchParams({
      name: exercise.name,
      type: exercise.category === 'strength' ? '力量训练' : 
            exercise.category === 'cardio' ? '有氧运动' :
            exercise.category === 'flexibility' ? '柔韧性训练' : '专项技能',
      duration: exercise.duration.toString(),
      intensity: exercise.difficulty === '初级' ? '低' : exercise.difficulty === '中级' ? '中' : '高',
    });
    window.location.href = `/training/timer?${params.toString()}`;
  };

  // 处理创建计划
  const handleCreatePlan = async () => {
    if (!newPlan.name) {
      window.alert('请输入计划名称');
      return;
    }
    const plan = await trainingApi.createTrainingPlan(newPlan);
    const newPlanWithExercises = {
      ...plan,
      exercises: availableExercises.slice(0, 3).map(e => ({ ...e, sets: 3, reps: 10 }))
    };
    setTrainingPlans([...trainingPlans, newPlanWithExercises]);
    setShowCreateModal(false);
    setNewPlan({ name: '', duration: '4周', difficulty: '初级' });
    window.alert('训练计划创建成功！');
  };

  // 打开计划详情
  const openPlanDetail = (plan: typeof trainingPlans[0]) => {
    setSelectedPlan(plan);
    setShowPlanDetailModal(true);
  };

  // 删除计划中的动作
  const removeExerciseFromPlan = (exerciseId: string) => {
    if (!selectedPlan) return;
    const updatedExercises = (selectedPlan.exercises || []).filter(e => e.id !== exerciseId);
    const updatedPlan = { ...selectedPlan, exercises: updatedExercises };
    setSelectedPlan(updatedPlan);
    setTrainingPlans(trainingPlans.map(p => p.id === selectedPlan.id ? updatedPlan : p));
  };

  // 添加动作到计划
  const addExerciseToPlan = (exercise: ExerciseWithVideo) => {
    if (!selectedPlan) return;
    const existingExercise = selectedPlan.exercises?.find(e => e.id === exercise.id);
    if (existingExercise) {
      window.alert('该动作已在计划中');
      return;
    }
    const updatedExercises = [...(selectedPlan.exercises || []), { ...exercise, sets: 3, reps: 10 }];
    const updatedPlan = { ...selectedPlan, exercises: updatedExercises };
    setSelectedPlan(updatedPlan);
    setTrainingPlans(trainingPlans.map(p => p.id === selectedPlan.id ? updatedPlan : p));
    setShowAddExerciseModal(false);
    window.alert('动作添加成功！');
  };

  // 编辑计划中的动作
  const openEditExerciseModal = (exercise: any) => {
    setSelectedExercise(exercise);
    setShowEditExerciseModal(true);
  };

  // 保存编辑的动作
  const saveEditedExercise = () => {
    if (!selectedPlan || !selectedExercise) return;
    const updatedExercises = (selectedPlan.exercises || []).map(e => 
      e.id === selectedExercise.id ? selectedExercise : e
    );
    const updatedPlan = { ...selectedPlan, exercises: updatedExercises };
    setSelectedPlan(updatedPlan);
    setTrainingPlans(trainingPlans.map(p => p.id === selectedPlan.id ? updatedPlan : p));
    setShowEditExerciseModal(false);
    setSelectedExercise(null);
    window.alert('动作更新成功！');
  };

  // 打开动作详情（视频教学+AI讲解）
  const openExerciseDetail = (exercise: ExerciseWithVideo) => {
    setSelectedExercise(exercise);
    setActiveAiTab('description');
    setShowExerciseDetailModal(true);
  };

  // AI语音讲解
  const speakText = (text: string) => {
    const win = window as unknown as { speechSynthesis?: SpeechSynthesis };
    if (win.speechSynthesis) {
      // 停止之前的语音
      win.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      utterance.rate = 0.9;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      
      win.speechSynthesis.speak(utterance);
    } else {
      alert('您的浏览器不支持语音合成功能');
    }
  };

  // 停止语音
  const stopSpeaking = () => {
    const win = window as unknown as { speechSynthesis?: SpeechSynthesis };
    if (win.speechSynthesis) {
      win.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const aiTabs = [
    { id: 'description', name: '动作介绍', icon: Info },
    { id: 'steps', name: '标准做法', icon: CheckCircle },
    { id: 'benefits', name: '训练益处', icon: Target },
    { id: 'tips', name: '注意事项', icon: AlertCircle },
  ] as const;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">训练中心</h1>
          <p className="text-gray-500 mt-1">选择训练计划或浏览动作库</p>
        </div>
        <button 
          className="btn-primary flex items-center gap-2"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="w-4 h-4" />
          创建计划
        </button>
      </div>
      
      <div className="card">
        <h3 className="font-bold text-gray-800 mb-4">我的训练计划</h3>
        {loading ? (
          <div className="flex justify-center items-center py-10">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {trainingPlans.map((plan) => (
              <div key={plan.id} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-all">
                <div className="h-32 bg-gradient-to-br from-primary-400 to-primary-600 relative">
                  <img src={plan.image} alt={plan.name} className="w-full h-full object-cover opacity-80" />
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button 
                      className="p-1.5 bg-white/90 rounded-lg hover:bg-white transition-colors"
                      onClick={() => openPlanDetail(plan)}
                      title="查看详情"
                    >
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-medium text-gray-800">{plan.name}</h4>
                  <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{plan.duration}</span>
                    <span className="mx-1">|</span>
                    <Target className="w-4 h-4" />
                    <span>{plan.sessions}节课</span>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-500">完成进度</span>
                      <span className="font-medium text-primary-500">{plan.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${plan.progress}%` }} />
                    </div>
                  </div>
                  
                  {/* 动作列表预览 */}
                  <div className="mt-3">
                    <button 
                      className="w-full flex items-center justify-between text-sm text-gray-500 hover:text-gray-700"
                      onClick={() => setExpandedPlanId(expandedPlanId === plan.id ? null : plan.id)}
                    >
                      <span>包含 {plan.exercises?.length || 0} 个动作</span>
                      {expandedPlanId === plan.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    {expandedPlanId === plan.id && plan.exercises && (
                      <div className="mt-2 space-y-2">
                        {plan.exercises.slice(0, 3).map((exercise: any) => (
                          <div key={exercise.id} className="flex items-center justify-between bg-white p-2 rounded-lg">
                            <div className="flex items-center gap-2">
                              <img src={exercise.image} alt={exercise.name} className="w-8 h-8 rounded-lg object-cover" />
                              <span className="text-sm text-gray-700">{exercise.name}</span>
                            </div>
                            <span className="text-xs text-gray-500">{exercise.sets}x{exercise.reps}</span>
                          </div>
                        ))}
                        {plan.exercises.length > 3 && (
                          <button 
                            className="w-full text-sm text-primary-500 hover:text-primary-600"
                            onClick={() => openPlanDetail(plan)}
                          >
                            查看全部...
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <button 
                    className="mt-4 w-full py-2 border border-primary-500 text-primary-500 rounded-lg hover:bg-primary-50 transition-colors"
                    onClick={() => handleContinueTraining(plan.id)}
                  >
                    继续训练
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">动作库</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索动作..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-10 w-64"
              />
            </div>
            <button className="btn-secondary flex items-center gap-2">
              <Filter className="w-4 h-4" />
              筛选
            </button>
          </div>
        </div>
        
        <div className="flex gap-2 mb-6">
          {exerciseCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>
        
        <div className="grid grid-cols-4 gap-4">
          {filteredExercises.map((exercise) => (
            <div key={exercise.id} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-all cursor-pointer group">
              <div className="h-32 relative">
                <img src={exercise.image} alt={exercise.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button 
                    className="p-3 bg-white rounded-full text-primary-500 hover:bg-primary-50 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      openExerciseDetail(exercise);
                    }}
                    title="视频教学"
                  >
                    <Play className="w-5 h-5" />
                  </button>
                  <button 
                    className="p-3 bg-white rounded-full text-primary-500 hover:bg-primary-50 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStartExercise(exercise);
                    }}
                    title="开始练习"
                  >
                    <BookOpen className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <button 
                    className="font-medium text-gray-800 hover:text-primary-600 transition-colors text-left"
                    onClick={() => openExerciseDetail(exercise)}
                  >
                    {exercise.name}
                    <span className="text-xs text-primary-500 ml-1">(教学)</span>
                  </button>
                  <span className={`badge ${
                    exercise.difficulty === '初级' ? 'bg-success-100 text-success-600' :
                    exercise.difficulty === '中级' ? 'bg-warning-100 text-warning-600' :
                    'bg-danger-100 text-danger-600'
                  }`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{exercise.duration}分钟</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame className="w-4 h-4" />
                    <span>{exercise.calories}千卡</span>
                  </div>
                </div>
                <button 
                  className="mt-3 w-full flex items-center justify-center gap-2 py-2 bg-primary-50 text-primary-500 rounded-lg hover:bg-primary-100 transition-colors"
                  onClick={() => handleStartExercise(exercise)}
                >
                  <Play className="w-4 h-4" />
                  开始练习
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 创建计划弹窗 */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-96">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">创建训练计划</h3>
              <button 
                className="p-1 hover:bg-gray-100 rounded-lg"
                onClick={() => setShowCreateModal(false)}
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">计划名称</label>
                <input
                  type="text"
                  value={newPlan.name}
                  onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
                  className="input-field w-full"
                  placeholder="输入计划名称"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">训练时长</label>
                <select
                  value={newPlan.duration}
                  onChange={(e) => setNewPlan({ ...newPlan, duration: e.target.value })}
                  className="input-field w-full"
                >
                  <option value="2周">2周</option>
                  <option value="4周">4周</option>
                  <option value="6周">6周</option>
                  <option value="8周">8周</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">难度等级</label>
                <select
                  value={newPlan.difficulty}
                  onChange={(e) => setNewPlan({ ...newPlan, difficulty: e.target.value })}
                  className="input-field w-full"
                >
                  <option value="初级">初级</option>
                  <option value="中级">中级</option>
                  <option value="高级">高级</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button 
                className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                onClick={() => setShowCreateModal(false)}
              >
                取消
              </button>
              <button 
                className="flex-1 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                onClick={handleCreatePlan}
              >
                创建
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 计划详情弹窗 */}
      {showPlanDetailModal && selectedPlan && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
            <div className="bg-gradient-to-br from-primary-400 to-primary-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">{selectedPlan.name}</h3>
                  <p className="text-white/80 mt-1">
                    {selectedPlan.duration} | {selectedPlan.sessions}节课 | {selectedPlan.difficulty}
                  </p>
                </div>
                <button 
                  className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                  onClick={() => setShowPlanDetailModal(false)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>完成进度</span>
                  <span className="font-medium">{selectedPlan.progress}%</span>
                </div>
                <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full" style={{ width: `${selectedPlan.progress}%` }} />
                </div>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-800">训练动作 ({selectedPlan.exercises?.length || 0})</h4>
                <button 
                  className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  onClick={() => setShowAddExerciseModal(true)}
                >
                  <Plus className="w-4 h-4" />
                  添加动作
                </button>
              </div>
              
              {selectedPlan.exercises && selectedPlan.exercises.length > 0 ? (
                <div className="space-y-3">
                  {selectedPlan.exercises.map((exercise: any) => (
                    <div key={exercise.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                      <img src={exercise.image} alt={exercise.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <button 
                            className="font-medium text-gray-800 hover:text-primary-600 transition-colors"
                            onClick={() => openExerciseDetail(exercise)}
                          >
                            {exercise.name}
                          </button>
                          <span className={`badge ${
                            exercise.difficulty === '初级' ? 'bg-success-100 text-success-600' :
                            exercise.difficulty === '中级' ? 'bg-warning-100 text-warning-600' :
                            'bg-danger-100 text-danger-600'
                          }`}>
                            {exercise.difficulty}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                          <span>{exercise.duration}分钟</span>
                          <span>{exercise.calories}千卡</span>
                          <span className="font-medium text-primary-500">{exercise.sets}组 x {exercise.reps}次</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          className="p-2 text-gray-500 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-colors"
                          onClick={() => openEditExerciseModal(exercise)}
                          title="编辑"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button 
                          className="p-2 text-gray-500 hover:text-danger-500 hover:bg-danger-50 rounded-lg transition-colors"
                          onClick={() => {
                            if (window.confirm('确定要从计划中移除这个动作吗？')) {
                              removeExerciseFromPlan(exercise.id);
                            }
                          }}
                          title="删除"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                        <button 
                          className="flex items-center gap-1 px-3 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                          onClick={() => handleStartExercise(exercise)}
                        >
                          <Play className="w-4 h-4" />
                          练习
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <Dumbbell className="w-16 h-16 text-gray-300 mx-auto" />
                  <p className="text-gray-500 mt-4">计划中还没有添加动作</p>
                  <button 
                    className="mt-4 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                    onClick={() => setShowAddExerciseModal(true)}
                  >
                    添加动作
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 添加动作弹窗 */}
      {showAddExerciseModal && selectedPlan && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-3xl max-h-[80vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-800">添加训练动作</h3>
                <button 
                  className="p-2 hover:bg-gray-100 rounded-lg"
                  onClick={() => setShowAddExerciseModal(false)}
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-4 gap-4">
                {availableExercises.filter(e => !selectedPlan.exercises?.find(ex => ex.id === e.id)).map((exercise) => (
                  <div 
                    key={exercise.id} 
                    className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="h-32 relative">
                      <img src={exercise.image} alt={exercise.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          className="p-3 bg-white rounded-full text-primary-500 hover:bg-primary-50 transition-colors"
                          onClick={() => addExerciseToPlan(exercise)}
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    <div className="p-3">
                      <h4 className="font-medium text-gray-800">{exercise.name}</h4>
                      <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{exercise.duration}分钟</span>
                        <Flame className="w-3 h-3" />
                        <span>{exercise.calories}千卡</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 编辑动作弹窗 */}
      {showEditExerciseModal && selectedExercise && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-96">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">编辑动作</h3>
              <button 
                className="p-1 hover:bg-gray-100 rounded-lg"
                onClick={() => setShowEditExerciseModal(false)}
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <img src={selectedExercise.image} alt={selectedExercise.name} className="w-16 h-16 rounded-lg object-cover" />
                <div>
                  <h4 className="font-medium text-gray-800">{selectedExercise.name}</h4>
                  <p className="text-sm text-gray-500">{selectedExercise.duration}分钟 | {selectedExercise.calories}千卡</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">训练组数</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={selectedExercise.sets}
                  onChange={(e) => setSelectedExercise({ ...selectedExercise, sets: parseInt(e.target.value) || 1 })}
                  className="input-field w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">每组次数</label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={selectedExercise.reps}
                  onChange={(e) => setSelectedExercise({ ...selectedExercise, reps: parseInt(e.target.value) || 1 })}
                  className="input-field w-full"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button 
                className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                onClick={() => setShowEditExerciseModal(false)}
              >
                取消
              </button>
              <button 
                className="flex-1 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                onClick={saveEditedExercise}
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 动作详情弹窗（视频教学+AI讲解） */}
      {showExerciseDetailModal && selectedExercise && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="relative h-64 bg-gray-900">
              <iframe
                width="100%"
                height="100%"
                src={selectedExercise.videoUrl}
                title={selectedExercise.name}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
              <button 
                className="absolute top-4 right-4 p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-colors"
                onClick={() => setShowExerciseDetailModal(false)}
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {/* AI讲解标签 */}
              <div className="flex border-b border-gray-100">
                {aiTabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 text-sm font-medium transition-colors ${
                        activeAiTab === tab.id 
                          ? 'text-primary-600 border-b-2 border-primary-500 bg-primary-50/50' 
                          : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                      }`}
                      onClick={() => setActiveAiTab(tab.id)}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.name}
                    </button>
                  );
                })}
              </div>
              
              {/* AI讲解内容 */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{selectedExercise.name}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span>难度：{selectedExercise.difficulty}</span>
                      <span>时长：{selectedExercise.duration}分钟</span>
                      <span>消耗：{selectedExercise.calories}千卡</span>
                    </div>
                  </div>
                  <button 
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      isSpeaking 
                        ? 'bg-red-500 text-white hover:bg-red-600' 
                        : 'bg-primary-500 text-white hover:bg-primary-600'
                    }`}
                    onClick={isSpeaking ? stopSpeaking : () => speakText(aiExplanations[selectedExercise.name]?.description || '')}
                  >
                    {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    {isSpeaking ? '停止讲解' : 'AI讲解'}
                  </button>
                </div>
                
                <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-6 border border-primary-100">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Brain className="w-5 h-5 text-primary-500" />
                    </div>
                    <div className="flex-1">
                      {activeAiTab === 'description' && (
                        <p className="text-gray-700 leading-relaxed">
                          {aiExplanations[selectedExercise.name]?.description || '暂无详细介绍'}
                        </p>
                      )}
                      
                      {activeAiTab === 'steps' && (
                        <ul className="space-y-3">
                          {aiExplanations[selectedExercise.name]?.steps.map((step, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <span className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm flex-shrink-0">
                                {index + 1}
                              </span>
                              <span className="text-gray-700">{step}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      
                      {activeAiTab === 'benefits' && (
                        <div className="grid grid-cols-2 gap-3">
                          {aiExplanations[selectedExercise.name]?.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center gap-2 bg-white rounded-lg px-4 py-3">
                              <CheckCircle className="w-5 h-5 text-success-500" />
                              <span className="text-gray-700">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {activeAiTab === 'tips' && (
                        <ul className="space-y-3">
                          {aiExplanations[selectedExercise.name]?.tips.map((tip, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <AlertCircle className="w-5 h-5 text-warning-500 flex-shrink-0" />
                              <span className="text-gray-700">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex gap-3">
                  <button 
                    className="flex-1 py-3 border border-primary-500 text-primary-500 rounded-xl hover:bg-primary-50 transition-colors"
                    onClick={() => setShowExerciseDetailModal(false)}
                  >
                    关闭
                  </button>
                  <button 
                    className="flex-1 py-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors flex items-center justify-center gap-2"
                    onClick={() => handleStartExercise(selectedExercise)}
                  >
                    <Play className="w-5 h-5" />
                    开始练习
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Training;
