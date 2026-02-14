import { Dimension, Question } from './types';

export const DIMENSIONS = [
  Dimension.AttentionalControl,
  Dimension.WorkingMemory,
  Dimension.CognitiveFlexibility,
  Dimension.InhibitoryControl,
  Dimension.EmotionalRegulation,
  Dimension.DecisionMaking,
  Dimension.PlanningOrganization,
  Dimension.SocialCognition
];

export const QUESTIONS: Question[] = [
  // 1. Attentional Control
  { id: 1, dimension: Dimension.AttentionalControl, text: "即使周围有干扰，我也能保持专注于手头的任务。" },
  { id: 2, dimension: Dimension.AttentionalControl, text: "被打断后，我很容易将注意力重新集中到工作上。" },
  { id: 3, dimension: Dimension.AttentionalControl, text: "我能长时间专注于单一主题而不走神。" },
  { id: 4, dimension: Dimension.AttentionalControl, text: "我能注意到别人经常忽略的细节。" },
  { id: 5, dimension: Dimension.AttentionalControl, text: "当试图集中注意力时，我可以轻易忽略无关的噪音。" },
  { id: 6, dimension: Dimension.AttentionalControl, text: "尽管遇到挫折，我仍能专注于我的目标。" },
  { id: 7, dimension: Dimension.AttentionalControl, text: "我很少在任务中途忘记自己在做什么。" },
  { id: 8, dimension: Dimension.AttentionalControl, text: "即使话题很无聊，我也能仔细倾听别人说话。" },

  // 2. Working Memory
  { id: 9, dimension: Dimension.WorkingMemory, text: "我可以轻松地进行心算（例如计算小费或找零）。" },
  { id: 10, dimension: Dimension.WorkingMemory, text: "我能记住电话号码足够长的时间以便拨打，而不需要写下来。" },
  { id: 11, dimension: Dimension.WorkingMemory, text: "在解决问题时，我可以同时在脑海中处理多条信息。" },
  { id: 12, dimension: Dimension.WorkingMemory, text: "我很少忘记走进房间是要拿什么。" },
  { id: 13, dimension: Dimension.WorkingMemory, text: "我能遵循复杂的多步骤指令，而不需要请求重复。" },
  { id: 14, dimension: Dimension.WorkingMemory, text: "我能回忆起当天早些时候对话的要点。" },
  { id: 15, dimension: Dimension.WorkingMemory, text: "我擅长记住新认识的人的名字。" },
  { id: 16, dimension: Dimension.WorkingMemory, text: "我可以轻松复述刚才读过的句子，而不需要回头看原文。" },

  // 3. Cognitive Flexibility
  { id: 17, dimension: Dimension.CognitiveFlexibility, text: "我可以轻松地在不同任务之间切换，而不会感到混乱。" },
  { id: 18, dimension: Dimension.CognitiveFlexibility, text: "当计划意外改变时，我能迅速适应。" },
  { id: 19, dimension: Dimension.CognitiveFlexibility, text: "我能从多个不同的角度看待问题。" },
  { id: 20, dimension: Dimension.CognitiveFlexibility, text: "即使旧方法行之有效，我也乐于尝试新方法。" },
  { id: 21, dimension: Dimension.CognitiveFlexibility, text: "我觉得学习新软件或工具很容易。" },
  { id: 22, dimension: Dimension.CognitiveFlexibility, text: "我能根据交谈对象调整我的沟通方式。" },
  { id: 23, dimension: Dimension.CognitiveFlexibility, text: "当事情不按计划进行时，我能迅速恢复状态。" },
  { id: 24, dimension: Dimension.CognitiveFlexibility, text: "我喜欢需要随机应变的情况。" },

  // 4. Inhibitory Control
  { id: 25, dimension: Dimension.InhibitoryControl, text: "在情绪激动时，我能克制自己不说出不恰当的话。" },
  { id: 26, dimension: Dimension.InhibitoryControl, text: "工作时，我能抵制查看手机的诱惑。" },
  { id: 27, dimension: Dimension.InhibitoryControl, text: "我擅长排队等候，不会变得不耐烦。" },
  { id: 28, dimension: Dimension.InhibitoryControl, text: "我做事三思而后行，而不是冲动反应。" },
  { id: 29, dimension: Dimension.InhibitoryControl, text: "我能轻松坚持自己设定的饮食或预算计划。" },
  { id: 30, dimension: Dimension.InhibitoryControl, text: "别人说话时，我很少打断。" },
  { id: 31, dimension: Dimension.InhibitoryControl, text: "我能控制自己对坏消息的即时反应。" },
  { id: 32, dimension: Dimension.InhibitoryControl, text: "我避免在兴奋或生气时做出草率决定。" },

  // 5. Emotional Regulation
  { id: 33, dimension: Dimension.EmotionalRegulation, text: "当感到焦虑或压力时，我能迅速让自己冷静下来。" },
  { id: 34, dimension: Dimension.EmotionalRegulation, text: "我能以受控和建设性的方式表达愤怒。" },
  { id: 35, dimension: Dimension.EmotionalRegulation, text: "我很少让坏心情毁掉一整天。" },
  { id: 36, dimension: Dimension.EmotionalRegulation, text: "即使对某个话题有强烈感受，我也能保持客观。" },
  { id: 37, dimension: Dimension.EmotionalRegulation, text: "我了解引起自己情绪反应的触发因素。" },
  { id: 38, dimension: Dimension.EmotionalRegulation, text: "心情低落时，我能有效地自我安慰。" },
  { id: 39, dimension: Dimension.EmotionalRegulation, text: "我不让情绪左右我的职业决策。" },
  { id: 40, dimension: Dimension.EmotionalRegulation, text: "在高压情况下，我能保持镇定。" },

  // 6. Decision Making
  { id: 41, dimension: Dimension.DecisionMaking, text: "做重大决定前，我会仔细权衡利弊。" },
  { id: 42, dimension: Dimension.DecisionMaking, text: "在形成观点之前，我会寻找必要的信息。" },
  { id: 43, dimension: Dimension.DecisionMaking, text: "即使没有完美选项，我也能做出艰难的选择。" },
  { id: 44, dimension: Dimension.DecisionMaking, text: "我会考虑自己行为的长期后果。" },
  { id: 45, dimension: Dimension.DecisionMaking, text: "一旦分析了情况，我就能果断决策。" },
  { id: 46, dimension: Dimension.DecisionMaking, text: "做判断时，我能区分事实和假设。" },
  { id: 47, dimension: Dimension.DecisionMaking, text: "我从过去的错误决策中吸取教训，以改进未来的决策。" },
  { id: 48, dimension: Dimension.DecisionMaking, text: "我能向他人清晰地证明我选择背后的逻辑。" },

  // 7. Planning & Organization
  { id: 49, dimension: Dimension.PlanningOrganization, text: "我为自己设定清晰、可实现的目标。" },
  { id: 50, dimension: Dimension.PlanningOrganization, text: "我将大型项目分解为可管理的步骤。" },
  { id: 51, dimension: Dimension.PlanningOrganization, text: "我保持工作空间和数字文件的整洁有序。" },
  { id: 52, dimension: Dimension.PlanningOrganization, text: "我根据紧迫性和重要性有效地安排任务优先级。" },
  { id: 53, dimension: Dimension.PlanningOrganization, text: "我很少错过截止日期。" },
  { id: 54, dimension: Dimension.PlanningOrganization, text: "我对明年想要达成什么有清晰的计划。" },
  { id: 55, dimension: Dimension.PlanningOrganization, text: "我会预见潜在的障碍并为此制定计划。" },
  { id: 56, dimension: Dimension.PlanningOrganization, text: "我定期回顾进度并根据需要调整计划。" },

  // 8. Social Cognition
  { id: 57, dimension: Dimension.SocialCognition, text: "光看表情，我就能轻易看出某人的心情。" },
  { id: 58, dimension: Dimension.SocialCognition, text: "我经常能理解言外之意。" },
  { id: 59, dimension: Dimension.SocialCognition, text: "行动前，我会考虑我的行为将如何影响他人。" },
  { id: 60, dimension: Dimension.SocialCognition, text: "我擅长解读房间里的“气氛”。" },
  { id: 61, dimension: Dimension.SocialCognition, text: "我觉得设身处地为他人着想很容易。" },
  { id: 62, dimension: Dimension.SocialCognition, text: "我理解社会规范并相应地调整自己的行为。" },
  { id: 63, dimension: Dimension.SocialCognition, text: "我能预测人们会对某些消息做出何种反应。" },
  { id: 64, dimension: Dimension.SocialCognition, text: "我真诚地有兴趣了解他人的观点。" },
];

export const SCALE_OPTIONS = [
  { value: 1, label: "非常不同意" },
  { value: 2, label: "不同意" },
  { value: 3, label: "中立" },
  { value: 4, label: "同意" },
  { value: 5, label: "非常同意" },
];