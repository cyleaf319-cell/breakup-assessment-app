export type Dimension = "core" | "reason" | "existing" | "awareness" | "downstream"

export interface Question {
  id: number
  dimension: Dimension
  text: string
  reversed?: boolean
}

export const dimensionLabels: Record<Dimension, string> = {
  core: "关系底色 (Core)",
  reason: "分手诱因 (Reason)",
  existing: "现状动态 (Existing)",
  awareness: "自我觉察 (Awareness)",
  downstream: "未来预期 (Downstream)",
}

export const dimensionShortLabels: Record<Dimension, string> = {
  core: "关系底色",
  reason: "分手诱因",
  existing: "现状动态",
  awareness: "自我觉察",
  downstream: "未来预期",
}

export const dimensionWeights: Record<Dimension, number> = {
  core: 0.25,
  reason: 0.20,
  existing: 0.20,
  awareness: 0.20,
  downstream: 0.15,
}

export const dimensionDescriptions: Record<Dimension, string> = {
  core: "衡量你们关系中信任基础与权力平衡的健康程度",
  reason: "分析分手的根本原因是能力不足还是人品问题",
  existing: "评估当前双方的情感能量残余与现实阻碍",
  awareness: "区分你对对方的依恋是习惯成瘾还是真实爱意",
  downstream: "预估未来共处的边界感与契约共识潜力",
}

export const questions: Question[] = [
  // ===== Core: 关系底色 (12题) =====
  { id: 1, dimension: "core", text: "在关系中，你觉得对方能真正理解你没说出口的情绪吗？" },
  { id: 2, dimension: "core", text: "当你们产生分歧时，你是否能自在地表达反对意见而不担心被惩罚？" },
  { id: 3, dimension: "core", text: "你是否相信对方在你不在场时也会维护你的尊严？" },
  { id: 4, dimension: "core", text: "在这段关系中，你觉得双方的付出和回报是大致平衡的吗？" },
  { id: 5, dimension: "core", text: "对方是否曾在你最脆弱的时刻给过你真正的支持，而非冷漠或指责？" },
  { id: 6, dimension: "core", text: "你是否能够在对方面前展现真实的自己，包括不完美的部分？" },
  { id: 7, dimension: "core", text: "当你们共同面对外部压力时，你感觉你们是'战友'而非'对手'吗？" },
  { id: 8, dimension: "core", text: "在亲密关系中，你是否感到安全而非时刻警惕？" },
  { id: 9, dimension: "core", text: "在日常相处中（而非特殊时刻），你是否依然能感受到对方对你的关注和在意？" },
  { id: 10, dimension: "core", text: "对方犯错后，你是否感受到过真诚的悔意而非敷衍？" },
  { id: 11, dimension: "core", text: "你是否觉得对方尊重你的个人边界（隐私、社交、独处时间）？" },
  { id: 12, dimension: "core", text: "回忆你们最好的时光，那些快乐是自然流露的，而非你费力讨好或刻意营造出来的？" },

  // ===== Reason: 分手诱因 (12题) =====
  { id: 13, dimension: "reason", text: "分手的主要原因是某种具体的'能力不足'（沟通、经济、情绪管理）而非'恶意伤害'吗？" },
  { id: 14, dimension: "reason", text: "导致分手的问题，你认为对方有主观改善的意愿吗？" },
  { id: 15, dimension: "reason", text: "分手过程中，对方是否保留了基本的人格尊重，而非进行人身攻击？" },
  { id: 16, dimension: "reason", text: "最终导致分手的那个导火索（无论是积累已久的失望还是某件具体事件），其性质是否属于'可修复的问题'而非'不可逆的伤害'？" },
  { id: 17, dimension: "reason", text: "对方造成的伤害，更多是'不会爱'而非'不想爱'导致的吗？" },
  { id: 18, dimension: "reason", text: "在矛盾升级时，对方是否从未使用过冷暴力、威胁或情感操控？" },
  { id: 19, dimension: "reason", text: "分手是否不涉及第三方（如出轨、暧昧对象）的介入？" },
  { id: 20, dimension: "reason", text: "你认为导致分手的核心矛盾是可以通过学习和成长来化解的吗？" },
  { id: 21, dimension: "reason", text: "分手后，对方是否有过实质性的改变行为（而不只是口头承诺）？" },
  { id: 22, dimension: "reason", text: "回顾整段关系，对方的'缺点'更多是一种'不成熟'而非'人品缺陷'吗？" },
  { id: 23, dimension: "reason", text: "分手时，对方的决策考虑过你的感受和体面，而非单方面'消失'或'拉黑'吗？" },
  { id: 24, dimension: "reason", text: "分手后，对方是否对自身在关系中的问题进行过主动的反省，而非将所有责任推给你或外部因素？" },

  // ===== Existing: 现状动态 (12题) =====
  { id: 25, dimension: "existing", text: "目前你们之间是否还保持着某种形式的联系（哪怕是偶尔的）？" },
  { id: 26, dimension: "existing", text: "对方是否通过明确的言语或行动（而非你的猜测和解读）表达过对分手的反思或不舍？" },
  { id: 27, dimension: "existing", text: "你们各自的生活圈（朋友、家人）是否对复合持开放态度？" },
  { id: 28, dimension: "existing", text: "目前阻碍你们复合的因素是否属于'可改变的现实问题'（如异地、经济）而非根本性格冲突？" },
  { id: 29, dimension: "existing", text: "分手后你是否经历了一段独处和自我反思的时期，而非立即寻求复合？" },
  { id: 30, dimension: "existing", text: "如果现在见面，你认为你们能像成年人一样平和地对话吗？" },
  { id: 31, dimension: "existing", text: "对方目前的生活状态（情感状态、个人成长）是否具备重新进入关系的条件？" },
  { id: 32, dimension: "existing", text: "你是否已经处理好了分手带来的愤怒和怨恨，能以平静的心态面对对方？" },
  { id: 33, dimension: "existing", text: "你目前想复合的动力中，'恐惧孤独'所占的比例低于'真心想要'吗？" },
  { id: 34, dimension: "existing", text: "你感觉对方在分手后有了某种程度的个人成长或反思吗？" },
  { id: 35, dimension: "existing", text: "你们之间是否没有涉及法律、债务或其他需要彻底切割的纠纷？" },
  { id: 36, dimension: "existing", text: "如果复合失败，你是否有足够的心理韧性承受二次伤害？" },

  // ===== Awareness: 自我觉察 (12题) =====
  { id: 37, dimension: "awareness", text: "你想复合的念头，在凌晨独处时和白天冷静时一样强烈吗？" },
  { id: 38, dimension: "awareness", text: "你是否能清楚地区分'我想念这个人'和'我想念有人陪的感觉'？" },
  { id: 39, dimension: "awareness", text: "当你想起对方时，浮现的第一个画面是真实的日常，而非被美化的'高光时刻'？" },
  { id: 40, dimension: "awareness", text: "你是否已经接受了一个事实：复合后的关系一定和从前不同，你愿意接受一段'新的关系'？" },
  { id: 41, dimension: "awareness", text: "如果你最好的朋友遇到和你一模一样的情况，你会建议ta复合吗？" },
  { id: 42, dimension: "awareness", text: "你对复合的期待，是建立在'两个人共同改变'而非仅仅期望'对方单方面改变'的基础上吗？" },
  { id: 43, dimension: "awareness", text: "你是否能诚实地承认自己在这段关系中的过失和需要改进之处？" },
  { id: 44, dimension: "awareness", text: "你对对方的想念是平静的牵挂，而非那种焦虑的、无法控制的反复回想？" },
  { id: 45, dimension: "awareness", text: "你的复合念头是否不受'看到对方有了新生活'这类外部刺激的影响？" },
  { id: 46, dimension: "awareness", text: "你是否已经停止在社交媒体上反复查看对方的动态？" },
  { id: 47, dimension: "awareness", text: "如果对方明确告诉你'不可能'，你能在难过之后真正放手吗？" },
  { id: 48, dimension: "awareness", text: "你对这段关系的回忆中，是否能同时想起好的和不好的部分，而非只记得甜蜜？" },

  // ===== Downstream: 未来预期 (12题) =====
  { id: 49, dimension: "downstream", text: "据你了解，你和对方是否都愿意坐下来复盘之前的问题？（而非只有一方想谈，另一方回避或敷衍）" },
  { id: 50, dimension: "downstream", text: "你们对未来重大人生决策（婚育、定居、事业）的方向是否基本一致？" },
  { id: 51, dimension: "downstream", text: "你是否愿意为这段关系设定明确的'试用期'和'退出机制'？" },
  { id: 52, dimension: "downstream", text: "你们是否都愿意接受专业的情感咨询或心理辅导来辅助修复？" },
  { id: 53, dimension: "downstream", text: "你是否能接受复合后对方保留合理的个人空间和社交自由？" },
  { id: 54, dimension: "downstream", text: "你们是否能就'什么行为构成不可容忍的底线'达成明确的共识？" },
  { id: 55, dimension: "downstream", text: "你认为你们在'金钱观'上的差异是否处于可协商的范围内？" },
  { id: 56, dimension: "downstream", text: "如果复合后再次遇到同类矛盾，你们是否有信心采用不同于从前的方式处理？" },
  { id: 57, dimension: "downstream", text: "你是否能在不失去自我的前提下，为这段关系做出必要的妥协？" },
  { id: 58, dimension: "downstream", text: "你们是否有共同的兴趣爱好或价值观，能作为关系的长期黏合剂？" },
  { id: 59, dimension: "downstream", text: "五年之后，你能清晰地想象你们在一起的生活场景吗？" },
  { id: 60, dimension: "downstream", text: "你是否做好了准备：即使复合，幸福也需要持续经营，而非一劳永逸？" },
]

export const optionLabels = [
  { value: 1, label: "极不符合" },
  { value: 2, label: "不太符合" },
  { value: 3, label: "一般" },
  { value: 4, label: "比较符合" },
  { value: 5, label: "非常符合" },
]

// ===== 3 Anchor Questions (high-weight psychological probes) =====

export interface AnchorAnswer {
  habit: "irreplaceable" | "would_fade" | "would_not_want"
  pain: string[] // multi-select from painOptions
  future: "keep_enduring" | "never_accept" | "try_to_fix_them" | "accept_and_stay"
}

export const anchorQuestions = {
  habit: {
    id: "Q-Habit",
    text: "如果你明天突然事业成功、生活丰富、身边也不缺关心你的人，你还想要 ta 吗？",
    options: [
      { value: "irreplaceable" as const, label: "非 ta 不可，和生活好不好没关系" },
      { value: "would_fade" as const, label: "说实话，那种执念会淡化很多" },
      { value: "would_not_want" as const, label: "可能就不想了" },
    ],
  },
  pain: {
    id: "Q-Pain",
    text: "在关系后期，以下哪些痛苦是你最常经历的？（可多选）",
    options: [
      { value: "low_self_esteem", label: "低自尊讨好：总觉得自己不够好，不断迎合对方" },
      { value: "cold_violence", label: "冷暴力：被忽视、被冷处理、得不到回应" },
      { value: "trust_collapse", label: "信任坍塌：反复的欺骗、隐瞒或出尔反尔" },
      { value: "personality_suppression", label: "人格打压：被否定、被贬低、被控制" },
    ],
  },
  future: {
    id: "Q-Future",
    text: "如果复合之后，ta 依然没有改变那些让你痛苦的行为，你会怎么做？",
    options: [
      { value: "keep_enduring" as const, label: "大概还是会忍下去" },
      { value: "accept_and_stay" as const, label: "接受 ta 本来的样子，有些需求我可以自己满足或从别处获得" },
      { value: "never_accept" as const, label: "绝不接受，会果断离开" },
      { value: "try_to_fix_them" as const, label: "想办法改造 ta" },
    ],
  },
} as const

// ===== Detailed per-dimension, per-score-range interpretations =====

export interface DimensionInterpretation {
  what: string // what this dimension measures
  levels: {
    range: string
    title: string
    detail: string
  }[]
}

export const dimensionInterpretations: Record<Dimension, DimensionInterpretation> = {
  core: {
    what: "关系底色衡量的是你们之间最根本的信任基础、情感安全感和权力是否平衡。它反映的是这段关系'地基'的质量 -- 不是你们有多甜蜜，而是在冲突、脆弱和日常消磨中，你是否感到被尊重和被看见。",
    levels: [
      {
        range: "80-100",
        title: "坚实的情感地基",
        detail: "你们的关系底色是健康的。即使经历分手，这段关系中存在过真实的信任和尊重。对方能在你脆弱时给予支持，你也能在对方面前做真实的自己。这意味着分手的原因大概率不是'关系本质有毒'，而是某些具体问题没有被妥善处理。这是复合最重要的前提之一。",
      },
      {
        range: "60-79",
        title: "有裂痕但未坍塌",
        detail: "你们之间有过真诚的连接，但也存在明显的不安全感或权力倾斜。你可能在某些时刻需要压抑自己的需求来维持和平，或者在表达不满时会担心对方的反应。这说明关系中有可修复的'裂痕'，但需要双方都愿意正视和改变，否则复合后同样的裂痕会再次扩大。",
      },
      {
        range: "40-59",
        title: "信任基础薄弱",
        detail: "你在这段关系中经历过较多的不安全感。你可能需要反复确认对方的态度，在冲突中选择退让而非表达真实感受，或者觉得对方并不真正理解你。这种底色意味着即使复合，你也很难在关系中放松下来，长期处于'警惕模式'会持续消耗你的心理能量。建议在考虑复合之前，先评估这种不安全感是否有被改变的可能。",
      },
      {
        range: "0-39",
        title: "关系地基严重受损",
        detail: "这段关系中的信任基础非常脆弱，甚至可能存在控制、打压或情感操控的痕迹。你在关系中更多感受到的是恐惧和讨好，而非安全和被爱。这种底色下的复合风险极高 -- 不是因为对方'不够好'，而是因为这种关系模式本身会持续伤害你的自我价值感。强烈建议先进行个人心理咨询，再做任何关于复合的决定。",
      },
    ],
  },
  reason: {
    what: "分手诱因分析的是'为什么分手'这个核心问题。它区分的是导致分手的原因属于'能力不足'（不会爱、不成熟、沟通缺失）还是'人品缺陷'（背叛、操控、恶意伤害）。前者有修复空间，后者几乎没有。",
    levels: [
      {
        range: "80-100",
        title: "原因可修复",
        detail: "你们分手的原因更多属于'能力问题'而非'人品问题'。可能是沟通方式的差异、生活压力的挤压、或者双方在情感表达上的不成熟。导火索的性质是可修复的，对方在分手过程中也保留了基本的尊重。这是复合最有利的信号之一：问题的本质是'不会'而非'不愿'。",
      },
      {
        range: "60-79",
        title: "原因较为复杂",
        detail: "分手的原因中既有能力不足的部分，也有一些让你受伤较深的行为。对方可能在某些方面展现过改善的意愿，但在另一些方面缺乏反省。这意味着复合是有条件的 -- 你需要明确哪些是你能接受的'不完美'，哪些是你的底线。如果底线问题没有被正视，复合后它们依然会是爆发点。",
      },
      {
        range: "40-59",
        title: "存在结构性隐患",
        detail: "分手原因中包含一些较为严重的问题，比如信任的反复破坏、冷暴力、或者对方在冲突中的攻���性表现。这些问题往往不是'学一学沟通技巧'就能解决的，它们涉及到一个人更深层的人格模式。复合前你需要诚实地问自己：如果这些行为永远不会改变，你是否还愿意在这段关系里？",
      },
      {
        range: "0-39",
        title: "原因涉及核心伤害",
        detail: "导致分手的原因中存在不可逆的伤害，可能涉及背叛、第三方介入、长期的情感操控或人格打压。这类问题的本质不是'不够好'，而是对方的行为直接损害了你的尊严和自我价值。即使对方口头承诺改变，这种深层模式改变的概率极低。复合在这种情况下更可能是创伤的重复而非修复。",
      },
    ],
  },
  existing: {
    what: "现状动态评估的是'此刻'你们各自的状态和外部条件是否具备重新开始的可能。它关注的不是过去的感情有多好，而是当下的现实是否允许、双方是否都在一个适合重新进入关系的状态。",
    levels: [
      {
        range: "80-100",
        title: "现实条件充分",
        detail: "你们目前的状态非常适合重新对话。双方都经历了一定的独处和反思期，情绪上已经从分手的急性创伤中走出来，能够以平和的态度面对彼此。外部条件（如社交圈态度、现实障碍）也没有构成重大阻碍。你已经具备了复合所需的'心理余量' -- 不是从匮乏中去抓取，而是从充盈中去选择。",
      },
      {
        range: "60-79",
        title: "条件基本具备但需注意",
        detail: "你们有一定的复合基础，但仍存在一些需要处理的现实因素。可能是你还没有完全处理好分手带来的情绪，或者对方的现状还不太明朗。建议不要急于行动，给自己再多一些时间确认：你想复合的动力中，'恐惧孤独'的成分有多大？'真正想要'的成分有多大？这个比例决定了复合的质量。",
      },
      {
        range: "40-59",
        title: "时机尚未成熟",
        detail: "当前的条件并不十分有利。可能是你仍然带着较强的情绪波动，或者对方并没有表现出足够的改变和反思信号。在这种状态下贸然复合，很可能只是'按下暂停键' -- 问题没有消失，只是暂时被重逢的兴奋感覆盖。建议继续专注自我恢复，等到你能冷静地评估这段关系时再做决定。",
      },
      {
        range: "0-39",
        title: "现实条件不支持",
        detail: "目前无论是你自己的心理状态还是外部环境，都不适合进入复合的尝试。你可能还深陷在分手的痛苦中，或者复合的动力主要来自'不想一个人'的恐惧。在这种状态下做出的决定往往不是基于理性评估，而是基于情绪驱动。请先照顾好自己，让自己回到一个'即使不复合也能好好生活'的状态，那时候你会更清楚自己真正想要的是什么。",
      },
    ],
  },
  awareness: {
    what: "自我觉察是整个评估中最关键的'元维度'。它衡量的不是'你们的关系怎样'，而是'你看待这段关系的方式是否清醒'。一个人可能在一段糟糕的关系里保持清醒，也可能在一段不错的关系里被执念蒙蔽。这个维度决定了你现在做出的判断是否值得信赖。",
    levels: [
      {
        range: "80-100",
        title: "高度清醒的自我认知",
        detail: "你对自己的情感状态有着出色的觉察力。你能区分'想念这个人'和'想念有人陪'，能同时看到关系中好的和不好的部分，不会被回忆滤镜美化过去。你的判断是在清醒状态下做出的，无论最终选择复合还是放手，这个决定都是经过深思熟虑的。你可以相信此刻自己的判断。",
      },
      {
        range: "60-79",
        title: "基本清醒但存在盲区",
        detail: "你在大多数时候能保持理性，但在某些特定时刻（比如深夜独处、看到对方动态时）会被情绪裹挟。你可能已经意识到自己有美化回忆的倾向，但还没有完全摆脱。建议你找一个信任的朋友或写日记，把你对这段关系的真实感受记录下来 -- 包括那些你不太愿意面对的部分。清醒不是没有感情，而是在有感情的同时还能看见全貌。",
      },
      {
        range: "40-59",
        title: "情绪干扰较强",
        detail: "你目前的判断力受到了较大的情绪影响。你可能更多记得的是关系中的'高光时刻'，而自动过滤掉了那些让你痛苦的日常。你想复合的念头可能在凌晨比白天强烈得多，或者在看到对方有新生活时突然变得迫切。这些都是信号，说明你的'想要复合'中有相当比例是恐惧和不舍在驱动，而非理性的选择。此刻不适合做重大决定。",
      },
      {
        range: "0-39",
        title: "需要先恢复判断力",
        detail: "你目前对这段关系的认知可能被强烈的情绪所主导。你可能觉得'没有 ta 就活不下去'，或者把关系中所有的问题都归咎于自己。这不是你的错 -- 分手后的急性期本来就会让人丧失部分判断力。但在这种状态下做出的任何决定，都不代表你真正想要的。请先寻求朋友、家人或专业咨询师的支持，让自己的情绪稳定下来。真正的答案会在迷雾散去之后浮现。",
      },
    ],
  },
  downstream: {
    what: "未来预期评估的是'如果复合，你们能走多远'。它关注的不是你们现在有多想在一起，而是你们是否具备共同经营一段长期关系的条件 -- 包括沟通方式、价值观契合度、边界感、以及面对未来矛盾的应对能力。",
    levels: [
      {
        range: "80-100",
        title: "长期共处基础良好",
        detail: "你们在未来规划、沟通意愿和底线共识方面有着较高的一致性。你们都愿意为关系设定规则、接受专业帮助、并且在保留个人空间的同时建立亲密连接。这意味着即使复合后遇到新的挑战，你们也有足够的'工具箱'来应对。你对未来的想象是清晰且务实的，而非模糊的'在一起就好了'。",
      },
      {
        range: "60-79",
        title: "有基础但需要磨合",
        detail: "你们在一些关键问题上有共识，但在另一些方面还存在分歧或不确定性。可能是关于未来方向（婚育、定居）的讨论还没有深入，或者你对'复合后如何处理旧矛盾'还没有一个清晰的方案。复合不是不可以，但需要一个明确的'试用期' -- 设定时间节点和退出机制，避免陷入'复合了但什么都没变'的循环。",
      },
      {
        range: "40-59",
        title: "分歧大于共识",
        detail: "你们在未来规划和关系规则方面存在较大的差距。可能只有你一方愿意复盘问题，或者你们对'什么是不可容忍的底线'无法达成一致。这意味着即使复合，你们在面对同类矛盾时仍然缺乏有效的解决方式 -- 结果很可能是'重复分手'。建议你先明确自己在关系中的核心需求和不可退让的底线，然后评估对方是否有能力也有意愿去回应这些需求。",
      },
      {
        range: "0-39",
        title: "缺乏共同经营的基础",
        detail: "从未来预期来看，你们目前不具备共同经营长期关系的条件。核心矛盾没有被讨论的渠道，价值观差异也超出了'可协商'的范围。你可能隐约感觉到'即使复合也会分手'，却不愿面对这个念头。这种直觉往往是准确的。与其把精力投入到一段前景不明的关系修复中，不如把这些能量用在自我成长上 -- 未来的你会遇到更匹配的人。",
      },
    ],
  },
}

export const painLabels: Record<string, string> = {
  low_self_esteem: "低自尊讨好",
  cold_violence: "冷暴力",
  trust_collapse: "信任坍塌",
  personality_suppression: "人格打压",
}
