import api from './api';

export interface TrainingPlan {
  id: string;
  name: string;
  duration: string;
  sessions: number;
  progress: number;
  difficulty: string;
  image: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  difficulty: string;
  calories: number;
  duration: number;
  image: string;
}

// 模拟数据
const mockTrainingPlans: TrainingPlan[] = [
  { id: '1', name: '增肌训练计划', duration: '4周', sessions: 12, progress: 75, difficulty: '中级', image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=muscle%20building%20training%20plan%20fitness&image_size=landscape_16_9' },
  { id: '2', name: '减脂燃脂计划', duration: '6周', sessions: 18, progress: 33, difficulty: '高级', image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=fat%20burning%20workout%20plan%20fitness&image_size=landscape_16_9' },
  { id: '3', name: '综合体能计划', duration: '8周', sessions: 24, progress: 0, difficulty: '初级', image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=general%20fitness%20training%20plan&image_size=landscape_16_9' },
];

const mockExercises: Exercise[] = [
  { id: '1', name: '深蹲', category: 'strength', difficulty: '中级', calories: 200, duration: 15, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=squat%20exercise%20illustration%20fitness%20training&image_size=square' },
  { id: '2', name: '俯卧撑', category: 'strength', difficulty: '初级', calories: 150, duration: 10, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=pushup%20exercise%20illustration%20fitness%20training&image_size=square' },
  { id: '3', name: 'HIIT燃脂', category: 'cardio', difficulty: '高级', calories: 350, duration: 20, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=HIIT%20workout%20exercise%20illustration&image_size=square' },
  { id: '4', name: '瑜伽放松', category: 'flexibility', difficulty: '初级', calories: 80, duration: 30, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=yoga%20relaxation%20exercise%20illustration&image_size=square' },
  { id: '5', name: '拳击空击', category: 'skill', difficulty: '中级', calories: 280, duration: 25, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=boxing%20shadow%20boxing%20exercise%20illustration&image_size=square' },
  { id: '6', name: '平板支撑', category: 'strength', difficulty: '初级', calories: 50, duration: 5, image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=plank%20exercise%20illustration%20core%20training&image_size=square' },
];

export const trainingApi = {
  // 获取训练计划列表
  getTrainingPlans: async (): Promise<TrainingPlan[]> => {
    try {
      const response = await api.get('/training/plans');
      return response.data;
    } catch (error) {
      return mockTrainingPlans;
    }
  },

  // 获取动作列表
  getExercises: async (category?: string): Promise<Exercise[]> => {
    try {
      const params = category && category !== 'all' ? { category } : {};
      const response = await api.get('/training/exercises', { params });
      return response.data;
    } catch (error) {
      if (category && category !== 'all') {
        return mockExercises.filter(e => e.category === category);
      }
      return mockExercises;
    }
  },

  // 创建训练计划
  createTrainingPlan: async (data: { name: string; duration: string; difficulty: string }): Promise<TrainingPlan> => {
    try {
      const response = await api.post('/training/plans', data);
      return response.data;
    } catch (error) {
      // 返回模拟创建的计划
      return {
        id: 'mock-' + Date.now(),
        name: data.name,
        duration: data.duration,
        sessions: Math.floor(Math.random() * 10) + 8,
        progress: 0,
        difficulty: data.difficulty,
        image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=training%20plan%20fitness&image_size=landscape_16_9',
      };
    }
  },

  // 更新训练进度
  updateProgress: async (planId: string, progress: number): Promise<TrainingPlan> => {
    try {
      const response = await api.patch(`/training/plans/${planId}/progress`, { progress });
      return response.data;
    } catch (error) {
      const plan = mockTrainingPlans.find(p => p.id === planId);
      if (plan) {
        return { ...plan, progress };
      }
      return {
        id: planId,
        name: '自定义计划',
        duration: '4周',
        sessions: 12,
        progress,
        difficulty: '中级',
        image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=training%20plan%20fitness&image_size=landscape_16_9',
      };
    }
  },

  // 开始训练
  startTraining: async (planId: string): Promise<void> => {
    try {
      await api.post(`/training/plans/${planId}/start`);
    } catch (error) {
      // 后端不可用时，静默失败（不抛出错误）
      console.log('Backend unavailable, using mock mode');
    }
  },

  // 完成训练
  completeTraining: async (planId: string): Promise<void> => {
    try {
      await api.post(`/training/plans/${planId}/complete`);
    } catch (error) {
      console.log('Backend unavailable, using mock mode');
    }
  },
};
