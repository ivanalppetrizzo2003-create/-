// 文章数据与分类系统
// 大类 -> 小类 -> 文章

export const CATEGORIES = {
  politics: {
    id: 'politics',
    name: '政治',
    icon: '🏛️',
    description: '国际关系、地缘政治、公共政策与社会治理的深度思考',
    subcategories: ['国际关系', '地缘政治', '公共政策', '社会治理'],
    strengths: [],
    weaknesses: []
  },
  economics: {
    id: 'economics',
    name: '经济',
    icon: '📊',
    description: '宏观经济、产业分析、商业模式与金融市场的独立判断',
    subcategories: ['宏观经济', '产业分析', '商业模式', '金融市场'],
    strengths: ['很会看一个公司怎么赚钱和铺场子', '对产品能不能真正在现实里用起来感觉很准'],
    weaknesses: ['太迷信大厂的办事效率了', '看不起刚起步的小公司，嫌人家不够成熟']
  },
  culture: {
    id: 'culture',
    name: '文化',
    icon: '🎭',
    description: '哲学思辨、文学艺术、社会现象与文明演进的观察',
    subcategories: ['哲学思辨', '社会观察', '文学艺术', '文明演进'],
    strengths: [],
    weaknesses: []
  },
  health: {
    id: 'health',
    name: '健康',
    icon: '🧬',
    description: '身体健康、心理健康、生活方式与生命科学的探索',
    subcategories: ['身体健康', '心理健康', '生活方式', '生命科学'],
    strengths: [],
    weaknesses: []
  },
  learning: {
    id: 'learning',
    name: '学习',
    icon: '📚',
    description: '学习方法、技术前沿、认知科学与个人成长的记录',
    subcategories: ['学习方法', '技术前沿', '认知科学', '个人成长'],
    strengths: [],
    weaknesses: []
  },
  other: {
    id: 'other',
    name: '其他',
    icon: '✨',
    description: '灵光一现的想法、跨领域的思维碰撞与随笔感悟',
    subcategories: ['随笔感悟', '跨领域思考', '灵感闪现'],
    strengths: [],
    weaknesses: []
  }
};

export const ARTICLES = [
  {
    id: 'ai-company-battle-2026',
    title: '2026年AI三巨头格局分析：为什么谷歌终将胜出',
    category: 'economics',
    subcategory: '产业分析',
    date: '2026-06-03',
    excerpt: '在Claude、OpenAI、谷歌这三家公司里面，我认为谷歌的发展前景最好。因为它的生态最为完整，以后便于落地，整个体系很完整高效。',
    originalContent: `在 Claude、OpenAI 和谷歌这三家公司里面，我觉得在2-3年前，OpenAI 的发展前景是最好的。因为当时它手握两大顶级生态——微软是它的最大股东，同时它又与苹果达成了深度合作。

但是就目前来看，我认为应该是谷歌的发展势头最好。因为谷歌的生态最为完整，以后的商业落地会非常顺畅，整个体系运转起来既完整又高效。相比之下，OpenAI 与苹果公司的合作似乎并没有起到预期的巨大效果，所以它的综合潜力会略次于谷歌。

发展前途最差的应该是 Claude。如果我们纯粹从商业的角度来看，这三家的顶级 AI 模型，对于 99.999% 的用户来说性能都是完全足够的，在日常使用中并没有什么非常显著的差距。而且未来 AI 模型肯定还会继续迭代发展。所以，尽管目前大家公认 Claude 的模型非常聪明，但是它能解决的问题，另外两家也同样能够解决。同时，Claude 缺乏完善的生态体系和真正的商业护城河，所以它的最终归宿，很可能就是被大厂收购。

总结一下，OpenAI 作为交互式 AI 的开山鼻祖，未来大概率会和生态最完整的谷歌公司，一起成为世界上最强大的两个 AI 竞争对手。`,
    optimizedContent: `## 逻辑重构：重新审视AI巨头的核心竞争壁垒

在最初的灵感中，主要论点建立在古典互联网的**“渠道为王”**逻辑上。经过深度打磨，我们需要修正这一逻辑漏洞：在AI范式转移的早期，**技术代差的降维打击能力远大于渠道的防守能力**。

以下是重构后的深度分析：

### 一、 谷歌的防御与隐患：生态闭环并非绝对护城河

原文认为谷歌拥有全栈闭环（从TPU到几十亿分发渠道）是绝对优势。
**【逻辑修正】**：分发渠道只有在“技术产品同质化”的平稳期才是护城河。在颠覆性技术早期，如果竞争对手实现了跨越式的AGI突破，用户会毫不犹豫地跨越渠道壁垒去寻找更先进的工具。谷歌的优势在于**抗风险能力极强**，而不是绝对不可战胜。其真正的隐患在于庞大组织架构带来的“创新者窘境”，即害怕新AI产品损害其核心搜索广告业务的利润。

### 二、 OpenAI的破局点：从“寄人篱下”到“算力与入口联盟”

原文认为OpenAI没有硬件和操作系统，极度缺乏安全感。
**【逻辑修正】**：OpenAI目前的策略并不是“寄人篱下”，而是在构建一个超级联盟。它不需要自己做重资产的硬件系统，而是通过其强大的模型势能，迫使苹果（需要AI能力补齐短板）和微软（需要云服务增长）与其绑定。只要OpenAI保持在“模型智商”上的领先半步，它就不缺分发入口。其真正的痛点在于高昂的算力成本能否通过B端变现形成正循环。

### 三、 Anthropic (Claude)的真正危局：数据与资本的枯竭

原文认为Claude模型很聪明但会被收购，原因是缺乏渠道。
**【逻辑修正】**：除了渠道，Claude更致命的问题在于“持续训练的筹码”。未来几年模型训练成本呈指数级上升，这不再是聪明人拼算法的游戏，而是几百亿美金拼算力、拼独家版权数据的军备竞赛。Claude如果无法在企业级应用（To B）中迅速建立极高的壁垒，它的资本输血将无法支撑下一代GPT-5级别的训练。收购确实是其最可能的归宿，但原因不仅是渠道，更是资本门槛。

### 结论
原结论“渠道为王，生态护城河决定生死”仅适用于存量博弈阶段。
**重构结论**：在当前阶段，**绝对的算力资本与模型代差**才是决定生死的关键变量，生态分发渠道只是一道能拖延时间、但无法阻挡降维打击的防线。`,
    reflection: {
      scores: {
        logic: 65,
        depth: 70,
        originality: 80,
        feasibility: 55
      },
      flaws: '太迷信“有靠山、有渠道就能赢”了。你忘了在AI这种掀桌子的时代，万一哪天谁突然搞出了真正的强人工智能，现在这些所谓的“地盘”和“靠山”可能一夜之间就成了摆设。拿以前互联网大厂收购小弟的那套逻辑去套现在的科技圈，有点太死板了。',
      corrections: '以后看问题的时候，得把“万一出了什么惊天大逆转（比如技术代差）”的情况考虑进去。别老是用以前BAT那种“谁有流量谁就是爹”的老黄历。多想想“如果这技术突然进化了会怎样”，而不是只算计他们靠现在的产品能赚多少钱。',
      analogy: '这就好比在汽车刚造出来的时候，你信誓旦旦地说：“那个拥有全国最多马车行的老板最后肯定赢！” 马车行确实多，渠道也确实牛，但如果人家直接造出了一架飞机，你地上的路修得再好、马车再多又有什么用呢？'
    }
  }
];

// 获取分类下的文章数量
export function getArticleCountByCategory(categoryId) {
  return ARTICLES.filter(a => a.category === categoryId).length;
}

// 获取分类下的所有小类
export function getSubcategoriesWithCount(categoryId) {
  const articles = ARTICLES.filter(a => a.category === categoryId);
  const subcategoryMap = {};
  articles.forEach(a => {
    subcategoryMap[a.subcategory] = (subcategoryMap[a.subcategory] || 0) + 1;
  });
  return subcategoryMap;
}

// 按分类和小类筛选文章
export function filterArticles(categoryId, subcategory = null) {
  let filtered = ARTICLES.filter(a => a.category === categoryId);
  if (subcategory) {
    filtered = filtered.filter(a => a.subcategory === subcategory);
  }
  return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
}

// 获取最新文章
export function getLatestArticles(count = 5) {
  return [...ARTICLES].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, count);
}

// 根据ID获取文章
export function getArticleById(id) {
  return ARTICLES.find(a => a.id === id);
}
