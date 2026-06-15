import api from './api';

export interface NutritionLog {
  id: string;
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  date: string;
}

export interface MealPlan {
  id: string;
  name: string;
  description: string;
  meals: {
    mealType: string;
    foods: { name: string; calories: number }[];
  }[];
}

export interface DailySummary {
  date: string;
  totalCalories: number;
  protein: number;
  carbs: number;
  fat: number;
  meals: number;
}

// 模拟食物数据库
const foodDatabase: Record<string, { calories: number; protein: number; carbs: number; fat: number }> = {
  '苹果': { calories: 52, protein: 0.3, carbs: 14, fat: 0.2 },
  '香蕉': { calories: 91, protein: 1.1, carbs: 23, fat: 0.3 },
  '鸡胸肉': { calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  '米饭': { calories: 130, protein: 2.7, carbs: 28, fat: 0.3 },
  '鸡蛋': { calories: 68, protein: 6.3, carbs: 0.6, fat: 4.8 },
  '牛奶': { calories: 42, protein: 3.4, carbs: 5, fat: 1.8 },
  '燕麦粥': { calories: 150, protein: 5, carbs: 25, fat: 3 },
  '三文鱼': { calories: 200, protein: 25, carbs: 0, fat: 15 },
  '西兰花': { calories: 34, protein: 2.8, carbs: 7, fat: 0.4 },
  '红薯': { calories: 86, protein: 1.6, carbs: 20, fat: 0.1 },
  '沙拉': { calories: 100, protein: 3, carbs: 8, fat: 6 },
  '坚果': { calories: 65, protein: 2, carbs: 3, fat: 6 },
  '希腊酸奶': { calories: 100, protein: 10, carbs: 6, fat: 3 },
};

export const nutritionApi = {
  // 获取饮食记录
  getNutritionLogs: async (date?: string): Promise<NutritionLog[]> => {
    try {
      const params = date ? { date } : {};
      const response = await api.get('/nutrition/logs', { params });
      return response.data;
    } catch (error) {
      return [
        { id: '1', foodName: '燕麦粥', calories: 150, protein: 5, carbs: 25, fat: 3, mealType: 'breakfast', date: new Date().toISOString().split('T')[0] },
        { id: '2', foodName: '鸡胸肉沙拉', calories: 320, protein: 30, carbs: 15, fat: 15, mealType: 'lunch', date: new Date().toISOString().split('T')[0] },
        { id: '3', foodName: '三文鱼配蔬菜', calories: 400, protein: 35, carbs: 10, fat: 25, mealType: 'dinner', date: new Date().toISOString().split('T')[0] },
      ];
    }
  },

  // 添加饮食记录
  addNutritionLog: async (data: {
    foodName: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  }): Promise<NutritionLog> => {
    try {
      const response = await api.post('/nutrition/logs', data);
      return response.data;
    } catch (error) {
      return {
        id: 'mock-' + Date.now(),
        foodName: data.foodName,
        calories: data.calories,
        protein: data.protein,
        carbs: data.carbs,
        fat: data.fat,
        mealType: data.mealType,
        date: new Date().toISOString().split('T')[0],
      };
    }
  },

  // 删除饮食记录
  deleteNutritionLog: async (logId: string): Promise<void> => {
    try {
      await api.delete(`/nutrition/logs/${logId}`);
    } catch (error) {
      console.log('Backend unavailable, using mock mode');
    }
  },

  // 获取每日摘要
  getDailySummary: async (date?: string): Promise<DailySummary> => {
    try {
      const params = date ? { date } : {};
      const response = await api.get('/nutrition/logs/daily-summary', { params });
      return response.data;
    } catch (error) {
      return {
        date: new Date().toISOString().split('T')[0],
        totalCalories: 870,
        protein: 70,
        carbs: 50,
        fat: 43,
        meals: 3,
      };
    }
  },

  // 获取膳食推荐
  getRecommendations: async (): Promise<MealPlan[]> => {
    try {
      const response = await api.get('/nutrition/recommendations');
      return response.data;
    } catch (error) {
      return [
        {
          id: '1',
          name: '增肌膳食计划',
          description: '高蛋白、适量碳水，帮助肌肉生长',
          meals: [
            { mealType: '早餐', foods: [{ name: '鸡蛋三明治', calories: 350 }, { name: '牛奶', calories: 150 }] },
            { mealType: '午餐', foods: [{ name: '鸡胸肉', calories: 250 }, { name: '糙米', calories: 200 }, { name: '西兰花', calories: 50 }] },
            { mealType: '晚餐', foods: [{ name: '三文鱼', calories: 300 }, { name: '红薯', calories: 150 }, { name: '菠菜', calories: 30 }] },
          ],
        },
        {
          id: '2',
          name: '减脂膳食计划',
          description: '低热量、高纤维，促进脂肪燃烧',
          meals: [
            { mealType: '早餐', foods: [{ name: '燕麦粥', calories: 150 }, { name: '水果', calories: 80 }] },
            { mealType: '午餐', foods: [{ name: '烤鸡胸', calories: 200 }, { name: '沙拉', calories: 100 }] },
            { mealType: '晚餐', foods: [{ name: '清蒸鱼', calories: 180 }, { name: '蔬菜', calories: 80 }] },
          ],
        },
      ];
    }
  },

  // 分析食物营养
  analyzeFood: async (foodName: string): Promise<{ calories: number; protein: number; carbs: number; fat: number }> => {
    try {
      const response = await api.post('/nutrition/recommendations/analyze-food', { foodName });
      return response.data;
    } catch (error) {
      return foodDatabase[foodName] || { calories: 100, protein: 5, carbs: 10, fat: 3 };
    }
  },
};
