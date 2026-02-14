import { AssessmentResult, AIAnalysisResponse, Dimension } from "../types";

// 维度对应的训练建议库
const TRAINING_RECOMMENDATIONS: Record<Dimension, string[]> = {
  [Dimension.AttentionalControl]: [
    "舒尔特方格训练：在一张印有1-25数字的表格中，按顺序快速找出数字，每日练习5组。",
    "番茄工作法：设定25分钟专注时间，期间拒绝任何打扰，5分钟休息，循环进行。",
    "正念冥想：每天进行10分钟的呼吸专注练习，当思维飘走时温和地拉回来。"
  ],
  [Dimension.WorkingMemory]: [
    "Dual N-Back 训练：使用专门的APP进行视觉和听觉的双重回溯记忆训练。",
    "心算练习：在日常生活中尝试不依赖计算器进行简单的数学运算。",
    "复述练习：听一段新闻或播客，尝试用自己的话准确复述核心内容。"
  ],
  [Dimension.CognitiveFlexibility]: [
    "尝试新事物：每天改变一条上班路线，或用非惯用手刷牙/写字。",
    "辩证思维练习：对同一个社会热点问题，强制自己列出支持和反对的各三条理由。",
    "学习新技能：学习一门新语言的基础，或一种新乐器，激活新的神经回路。"
  ],
  [Dimension.InhibitoryControl]: [
    "“停-想-做”法则：在产生冲动（如想吃甜食、想发火）时，强制自己暂停10秒。",
    "红绿灯游戏：在进行快速反应游戏时，练习在特定信号下突然停止动作。",
    "环境隔离：在工作时物理隔离手机等干扰源，减少对意志力的消耗。"
  ],
  [Dimension.EmotionalRegulation]: [
    "情绪命名：当情绪波动时，准确说出当前的情绪（如“我现在感到焦虑”），有助于降低杏仁核活性。",
    "认知重评：尝试从第三人称视角审视让自己生气的事件，寻找积极或中立的解释。",
    "4-7-8 呼吸法：吸气4秒，憋气7秒，呼气8秒，通过生理调节平复情绪。"
  ],
  [Dimension.DecisionMaking]: [
    "利弊分析法：面对选择时，列出所有选项的短期和长期利弊，进行加权打分。",
    "去偏见练习：在做决定前，问自己“如果我是旁观者，我会怎么建议？”，以克服过度自信。",
    "策略游戏：通过下棋（围棋、国际象棋）或策略类桌游锻炼多步推演能力。"
  ],
  [Dimension.PlanningOrganization]: [
    "SMART 目标法则：确保目标是具体的、可衡量的、可达成的、相关的、有通过限的。",
    "GTD (Getting Things Done)：清空大脑，将任务记录在外部系统，并按情境分类执行。",
    "逆向规划：从截止日期倒推，设定每个阶段的关键里程碑。"
  ],
  [Dimension.SocialCognition]: [
    "积极倾听：在对话中不急于回应，而是先总结对方刚才说的话（“你的意思是...”）。",
    "微表情观察：观看无声电影或观察路人，尝试推测他们的情绪状态和意图。",
    "换位思考阅读：阅读小说时，深入分析反派角色的动机和心理逻辑。"
  ]
};

// 总分评语库
const TOTAL_SCORE_FEEDBACK = [
  {
    min: 0,
    max: 60,
    level: "待激活",
    text: "您的前额叶功能目前处于**待激活阶段**。您可能在处理复杂任务、控制情绪或维持长期专注方面感到比较吃力。这并不意味着能力缺失，而是大脑的“执行中枢”尚未得到充分锻炼。建议从生活作息规律化开始，逐步引入基础的认知训练。"
  },
  {
    min: 60,
    max: 75,
    level: "基础稳固",
    text: "您的前额叶功能**基础稳固**，能够应对日常生活和工作中的大部分挑战。但在高压环境、多任务处理或极度疲劳时，可能会出现判断力下降或情绪波动。您已经具备了良好的底子，通过针对性的强化训练，完全有能力进阶到卓越水平。"
  },
  {
    min: 75,
    max: 85,
    level: "表现优异",
    text: "您的前额叶功能**表现优异**！您拥有强大的执行控制能力，能够理性地规划未来、调节情绪并在复杂信息中做出明智决策。您通常是团队中冷静的思考者。继续保持，可以尝试挑战更高难度的认知任务以达到巅峰状态。"
  },
  {
    min: 85,
    max: 101,
    level: "卓越巅峰",
    text: "您的前额叶功能处于**卓越巅峰**状态。您在注意力控制、深度决策和情绪韧性方面展现出极高的天赋和素养。您的大脑具备极高效的神经传导效率，是天生的领导者和复杂问题的解决高手。请继续保持这种高效的认知生活方式。"
  }
];

export const generateLocalAnalysis = (result: AssessmentResult): AIAnalysisResponse => {
  // 1. 生成总评 (Summary)
  // 将总分归一化到 0-100 (原始总分范围是 8*8=64 到 40*8=320, 但 result.dimensionResults 已经是 0-100 了)
  // 我们计算所有维度的平均分作为基准
  const scores = Object.values(result.dimensionResults);
  const averageScore = scores.reduce((a, b) => a + b, 0) / scores.length;
  
  const feedback = TOTAL_SCORE_FEEDBACK.find(f => averageScore >= f.min && averageScore < f.max) || TOTAL_SCORE_FEEDBACK[0];
  const summary = `综合得分为 ${Math.round(averageScore)}分（${feedback.level}）。${feedback.text}`;

  // 2. 排序维度以找出优势和劣势
  const sortedDimensions = Object.entries(result.dimensionResults)
    .sort(([, scoreA], [, scoreB]) => scoreB - scoreA) as [Dimension, number][];

  // Top 3 优势
  const strengths = sortedDimensions.slice(0, 3).map(([dim, score]) => 
    `${dim} (${Math.round(score)}分)`
  );

  // Bottom 3 劣势
  const weaknesses = sortedDimensions.slice(-3).reverse().map(([dim, score]) => 
    `${dim} (${Math.round(score)}分)`
  );

  // 3. 生成推荐 (针对最低的3个维度)
  const lowestDimensions = sortedDimensions.slice(-3).map(([dim]) => dim);
  const recommendations: string[] = [];

  lowestDimensions.forEach(dim => {
    const dimRecs = TRAINING_RECOMMENDATIONS[dim];
    // 随机选一条该维度的建议，或者固定选第一条
    // 这里为了丰富性，我们取该维度的第一条建议，并加上维度前缀
    recommendations.push(`【针对${dim}】${dimRecs[0]}`);
  });

  return {
    summary,
    strengths,
    weaknesses,
    recommendations
  };
};
