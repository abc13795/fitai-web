import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, X, Clock, Flame, Target, Zap } from 'lucide-react';

interface TrainingSession {
  name: string;
  type: string;
  duration: number;
  intensity: string;
}

function TrainingTimer() {
  const [session, setSession] = useState<TrainingSession>({
    name: '',
    type: '',
    duration: 30,
    intensity: '中',
  });
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [totalCalories, setTotalCalories] = useState(0);
  const [completedExercises, setCompletedExercises] = useState(0);

  // 从URL参数获取训练信息
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name') || '未知训练';
    const type = params.get('type') || '综合训练';
    const duration = parseInt(params.get('duration') || '30');
    const intensity = params.get('intensity') || '中';
    
    setSession({ name, type, duration, intensity });
    setTimeLeft(duration * 60);
  }, []);

  // 计时器逻辑
  useEffect(() => {
    let interval: number | undefined;
    if (isRunning && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
        // 模拟消耗卡路里
        setTotalCalories((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft]);

  // 格式化时间
  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  // 切换开始/暂停
  const toggleTimer = () => {
    setIsRunning(!isRunning);
    if (!isRunning) {
      // 开始训练时记录完成的动作数
      setCompletedExercises((prev) => prev + 1);
    }
  };

  // 重置计时器
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(session.duration * 60);
    setTotalCalories(0);
    setCompletedExercises(0);
  };

  // 返回上一页
  const goBack = () => {
    window.history.back();
  };

  const intensityColors = {
    '低': 'bg-success-500',
    '中': 'bg-warning-500',
    '高': 'bg-danger-500',
  };

  const intensityLabels = {
    '低': '低强度',
    '中': '中强度',
    '高': '高强度',
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* 顶部导航 */}
      <div className="bg-white shadow-sm p-4 flex items-center justify-between">
        <button 
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          onClick={goBack}
        >
          <X className="w-5 h-5" />
          <span>返回</span>
        </button>
        <h1 className="text-lg font-bold text-gray-800">训练计时器</h1>
        <div className="w-20"></div>
      </div>

      {/* 主要内容 */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* 训练信息卡片 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md mb-8">
          <h2 className="text-xl font-bold text-gray-800 text-center mb-4">{session.name}</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-gray-500 text-sm mb-1">
                <Target className="w-4 h-4" />
                <span>训练类型</span>
              </div>
              <p className="font-medium text-gray-800">{session.type}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-gray-500 text-sm mb-1">
                <Zap className="w-4 h-4" />
                <span>强度等级</span>
              </div>
              <span className={`inline-block px-3 py-1 rounded-full text-white text-sm font-medium ${intensityColors[session.intensity as keyof typeof intensityColors]}`}>
                {intensityLabels[session.intensity as keyof typeof intensityLabels]}
              </span>
            </div>
          </div>
        </div>

        {/* 计时器显示 */}
        <div className="relative w-64 h-64 mb-8">
          {/* 圆形进度条背景 */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="110"
              stroke="#e5e7eb"
              strokeWidth="12"
              fill="none"
            />
            {/* 进度条 */}
            <circle
              cx="128"
              cy="128"
              r="110"
              stroke="#0ea5e9"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${(timeLeft / (session.duration * 60)) * 691} 691`}
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
          {/* 时间显示 */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold text-gray-800 font-mono">
              {formatTime(timeLeft)}
            </span>
            <span className="text-sm text-gray-500 mt-2">
              {isRunning ? '训练中...' : '准备开始'}
            </span>
          </div>
        </div>

        {/* 控制按钮 */}
        <div className="flex items-center gap-6 mb-8">
          <button
            className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
            onClick={resetTimer}
          >
            <RotateCcw className="w-6 h-6 text-gray-600" />
          </button>
          <button
            className="w-24 h-24 rounded-full bg-primary-500 flex items-center justify-center hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30"
            onClick={toggleTimer}
          >
            {isRunning ? (
              <Pause className="w-10 h-10 text-white" />
            ) : (
              <Play className="w-10 h-10 text-white ml-1" />
            )}
          </button>
          <div className="w-16"></div>
        </div>

        {/* 训练统计 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md">
          <h3 className="font-bold text-gray-800 mb-4 text-center">训练统计</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-danger-100 rounded-xl flex items-center justify-center">
                <Flame className="w-6 h-6 text-danger-500" />
              </div>
              <div>
                <p className="text-sm text-gray-500">消耗热量</p>
                <p className="text-xl font-bold text-gray-800">{totalCalories} <span className="text-sm font-normal text-gray-500">千卡</span></p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-success-500" />
              </div>
              <div>
                <p className="text-sm text-gray-500">完成动作</p>
                <p className="text-xl font-bold text-gray-800">{completedExercises} <span className="text-sm font-normal text-gray-500">个</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrainingTimer;
