import {
  questions,
  dimensionWeights,
  dimensionShortLabels,
  painLabels,
  type Dimension,
  type AnchorAnswer,
} from "./questions"

// ===== Score Computation =====

export function computeDimensionScores(answers: Record<number, number>) {
  const dims: Dimension[] = ["core", "reason", "existing", "awareness", "downstream"]
  const scores: Record<Dimension, number> = {} as Record<Dimension, number>
  for (const dim of dims) {
    const dimQuestions = questions.filter((q) => q.dimension === dim)
    const total = dimQuestions.reduce((sum, q) => sum + (answers[q.id] || 3), 0)
    const maxPossible = dimQuestions.length * 5
    scores[dim] = Math.round((total / maxPossible) * 100)
  }
  return scores
}

export function computeTotalScore(scores: Record<Dimension, number>) {
  const dims: Dimension[] = ["core", "reason", "existing", "awareness", "downstream"]
  return Math.round(dims.reduce((sum, dim) => sum + scores[dim] * dimensionWeights[dim], 0))
}

// ===== Psychological Pattern Detection =====

export type PsychPattern =
  | "compensatory_obsession"
  | "trauma_bonding"
  | "withdrawal_blindness"
  | "savior_complex"
  | "healthy_consideration"
  | null

export function detectPattern(
  scores: Record<Dimension, number>,
  anchor: AnchorAnswer,
): PsychPattern {
  // Compensatory obsession: high awareness but low core
  if (scores.awareness >= 65 && scores.core < 45) {
    return "compensatory_obsession"
  }

  // Trauma bonding: reason involves betrayal/violence AND user still wants to reconcile
  const hasSeverePain =
    anchor.pain.includes("trust_collapse") || anchor.pain.includes("personality_suppression")
  if (hasSeverePain && scores.reason < 45 && anchor.habit === "irreplaceable") {
    return "trauma_bonding"
  }

  // Withdrawal blindness: existing is negative but habit shows strong dependence
  if (scores.existing < 40 && anchor.habit === "irreplaceable" && scores.awareness < 50) {
    return "withdrawal_blindness"
  }

  // Savior complex: future = try to fix them
  if (anchor.future === "try_to_fix_them") {
    return "savior_complex"
  }

  // Healthy: accept_and_stay signals mature acceptance, or generally good scores
  if (anchor.future === "accept_and_stay" && scores.awareness >= 55) {
    return "healthy_consideration"
  }

  if (scores.core >= 60 && scores.awareness >= 60) {
    return "healthy_consideration"
  }

  return null
}

// ===== Attachment Style Detection =====

export type AttachmentStyle = "guardian" | "pleaser" | "controller" | "secure"

export function detectAttachmentStyle(
  scores: Record<Dimension, number>,
  anchor: AnchorAnswer,
): AttachmentStyle {
  if (scores.core >= 70 && scores.awareness >= 65) return "secure"
  if (anchor.pain.includes("low_self_esteem")) return "pleaser"
  if (anchor.pain.includes("personality_suppression") || anchor.pain.includes("cold_violence"))
    return "controller"
  return "guardian"
}

// ===== Recommendation Grade =====

export type Grade = "S" | "A" | "B" | "D"

export function getGrade(totalScore: number): Grade {
  if (totalScore >= 80) return "S"
  if (totalScore >= 65) return "A"
  if (totalScore >= 45) return "B"
  return "D"
}

export const gradeLabels: Record<Grade, { label: string; color: string }> = {
  S: { label: "理性回归", color: "#588157" },
  A: { label: "谨慎观察", color: "#A3B18A" },
  B: { label: "习惯纠缠", color: "#DDA15E" },
  D: { label: "及时止损", color: "#BC6C56" },
}

// ===== Page 1: Psychological Portrait =====

const attachmentDescriptions: Record<
  AttachmentStyle,
  { title: string; description: string; deepReason: string }
> = {
  secure: {
    title: "安全型 -- 成熟的关系参与者",
    description:
      "你在关系中展现出较高的安全感和独立性。你能在亲密与自主之间保持平衡，不会因为对方的态度变化而过度焦虑。你的复合考量更多源于理性评估，而非情感依赖。",
    deepReason:
      "即使是安全型的人，在分手后也会经历强烈的失落。但你'钻牛角尖'的程度较低 -- 你更可能是在认真权衡利弊，而非被情绪绑架。你的痛苦更多是对一段有价值的关系的惋惜，而非对被抛弃的恐惧。",
  },
  pleaser: {
    title: "讨好型 -- 以他人为中心的付出者",
    description:
      "在关系中，你习惯性地把对方的需求放在自己之前。你害怕冲突，所以选择退让；你害怕被抛弃，所以选择讨好。这种模式让你在关系中积累了大量没有表达的委屈和愤怒。",
    deepReason:
      "你反复想要复合的深层原因可能是：你把'被需要'等同于'被爱'，把'为别人牺牲'等同于'自己有价值'。分手打破了这个等式，让你陷入了'我是不是不够好'的自我怀疑循环。事实上，你的价值从来不需要通过一段关系来证明。",
  },
  guardian: {
    title: "守护者型 -- 责任驱动的坚持者",
    description:
      "你是那种一旦进入关系就全力以赴的人。你有强烈的责任感，把'不放弃'视为一种美德。分手对你来说不仅是失去一个人，更像是'任务失败'带来的深深挫败。",
    deepReason:
      "你'放不下'的很大一部分原因是：你对自己有一个'好伴侣'的标准，放弃关系等于承认自己'做得不够'。但请思考一个问题：坚持修复一把已经碎了的杯子，和用同样的时间去滋养自己的生活，哪个对你更公平？",
  },
  controller: {
    title: "掌控型 -- 秩序与安全的追求者",
    description:
      "你习惯在关系中掌握主导权。这不一定是恶意的控制，更可能是因为'失控'带给你巨大的不安全感。分手意味着你失去了对这段关系的控制权，这种无力感比失去对方本身更令你焦虑。",
    deepReason:
      "你不停思考如何复合的本质是在寻找'重新掌控局面'的方案。你的大脑不断运转，不是因为你太爱 ta，而是因为你无法接受'有一件事不在你的掌控之内'。意识到这一点，可能是你自我突破的开始。",
  },
}

export function generatePage1(
  scores: Record<Dimension, number>,
  attachment: AttachmentStyle,
) {
  const desc = attachmentDescriptions[attachment]
  const rationalScore = scores.awareness
  const emotionalScore = 100 - Math.round((scores.awareness + scores.core) / 2)

  return {
    title: "真实镜像：你的底层心理画像",
    subtitle: "我们发现，你在亲密关系中的角色是 --",
    attachmentTitle: desc.title,
    attachmentDescription: desc.description,
    deepReason: desc.deepReason,
    rationalScore: Math.min(rationalScore, 95),
    emotionalScore: Math.min(emotionalScore, 95),
  }
}

// ===== Page 2: Memory Filter Stripping =====

export function generatePage2(anchor: AnchorAnswer, scores: Record<Dimension, number>) {
  const painItems = anchor.pain.map((p) => painLabels[p] || p)
  const hasSevere =
    anchor.pain.includes("trust_collapse") || anchor.pain.includes("personality_suppression")

  let confrontation: string
  if (hasSevere) {
    confrontation = `你曾在这段关系中经历过「${painItems.join("」和「")}」。这些不是小事，不是'吵完就过了'的那种摩擦。这是对你人格尊严和心理安全的系统性消耗。如果明天复合，这种痛苦将在蜜月期结束后原样回归。你准备好再次支付这些代价吗？`
  } else if (anchor.pain.length > 0) {
    confrontation = `你曾经历过「${painItems.join("」和「")}」带来的持续性痛苦。这些记忆可能已经被'美好的回忆'覆盖了一层滤镜，但它们真实地发生过，并且塑造了你现在的焦虑和不安。复合不是回到那个让你心动的起点，而是回到那个让你痛苦的终点。`
  } else {
    confrontation =
      "你的回忆中没有勾选明显的痛苦类型，但这也可能意味着你已经开始美化过去的经历。试着重新审视那些让你'隐隐不舒服'的时刻 -- 它们往往才是关系真实的底色。"
  }

  // Power balance analysis
  let powerBalance: string
  if (scores.core < 40) {
    powerBalance =
      "你们的权力天平严重倾斜。你在关系中更多时候是'迎合者'的角色，这是一种典型的不对等依恋模式。这种格局一旦形成，即使复合也很难重新平衡。"
  } else if (scores.core < 60) {
    powerBalance =
      "你们的关系中存在一定的权力不对等。你偶尔感到需要'小心翼翼'，这暗示对方在关系中拥有更多的话语权。复合后需要明确建立更平等的沟通机制。"
  } else {
    powerBalance =
      "你们的权力关系相对平衡。这是复合的积极信号之一，说明你在关系中不是完全被动的一方。"
  }

  return {
    title: "手术刀：剥离你的回忆滤镜",
    subtitle: "你的选择暗示了以下真相 --",
    painItems,
    confrontation,
    powerBalance,
    isTraumaBonding:
      hasSevere && anchor.habit === "irreplaceable",
  }
}

// ===== Page 3: Parallel Universe Projection =====

export function generatePage3(
  scores: Record<Dimension, number>,
  anchor: AnchorAnswer,
  totalScore: number,
) {
  // Path A: Reconcile
  let pathA: { title: string; description: string; trajectory: number[] }
  if (totalScore >= 70) {
    pathA = {
      title: "磨合重建 -- 可能的第二春",
      description:
        "基于你们的关系基础和双方状态，复合后大概率会经历一段短暂的甜蜜期（1-2周），随后进入关键的'矛盾复现期'。如果双方能用新的方式处理旧矛盾，关系有机会进入一个更深更稳固的阶段。预计需要3-6个月的持续努力。",
      trajectory: [40, 75, 65, 50, 55, 60, 65, 70, 72, 75, 78, 80],
    }
  } else if (totalScore >= 50) {
    pathA = {
      title: "艰难磨合 -- 高投入低确定性",
      description:
        "复合后的蜜月期会很短暂（约1周），之后旧矛盾大概率会快速回归。由于根本问题尚未解决，你们可能陷入'复合-争吵-冷战-和好'的循环。如果没有外部干预（如心理咨询），这个循环可能在3个月内耗尽双方残余的感情。",
      trajectory: [40, 70, 55, 40, 45, 35, 40, 30, 35, 25, 20, 15],
    }
  } else {
    pathA = {
      title: "再次崩盘 -- 高风险预警",
      description:
        "基于当前的各项指标，强行复合的结果大概率是二次伤害。蜜月期可能只有几天，随后就会因为触发旧伤口而迅速恶化。二次分手带来的心理创伤通常比第一次更深，恢复周期更长。",
      trajectory: [40, 65, 40, 25, 30, 20, 15, 10, 12, 8, 5, 5],
    }
  }

  // Path B: Let go
  let pathB: { title: string; description: string; trajectory: number[] }
  if (scores.awareness >= 60) {
    pathB = {
      title: "涅槃重生 -- 夺回生活主权",
      description:
        "你具备足够的自我觉察力来消化这次分离。前1-2个月会很难熬，但你的内在力量足以支撑你走出来。到第3-4个月，你会开始发现分手教会了你关于自己的重要功课。半年后，你可能会感谢这段经历让你成为了更好的自己。",
      trajectory: [30, 20, 25, 35, 40, 50, 58, 65, 72, 78, 83, 88],
    }
  } else {
    pathB = {
      title: "漫长恢复 -- 但终将好起来",
      description:
        "由于目前的觉察力和独立性还在建设中，走出来的过程会比较漫长。你可能会经历反复的思念潮和后悔感，这是正常的戒断反应。关键是不要在最痛苦的时候做决定。给自己6个月的时间，配合朋友支持和必要的专业帮助，你一定能走出来。",
      trajectory: [25, 15, 12, 18, 15, 22, 28, 35, 40, 50, 58, 65],
    }
  }

  return {
    title: "平行宇宙：两种结局的推演",
    subtitle: "根据你的评估数据，我们模拟了未来 12 个月的两条路径 --",
    pathA,
    pathB,
  }
}

// ===== Page 4: Healing Prescription =====

export type HealingType = "logic_breaker" | "energy_rebuilder" | "boundary_setter" | "self_nurturer"

export function detectHealingType(
  scores: Record<Dimension, number>,
  anchor: AnchorAnswer,
  pattern: PsychPattern,
): HealingType {
  if (pattern === "compensatory_obsession" || pattern === "savior_complex") return "logic_breaker"
  if (pattern === "withdrawal_blindness" || (anchor.habit === "irreplaceable" && anchor.future !== "accept_and_stay")) return "energy_rebuilder"
  if (anchor.future === "never_accept" && scores.reason < 50) return "boundary_setter"
  return "self_nurturer"
}

const healingPrescriptions: Record<
  HealingType,
  {
    typeName: string
    typeDescription: string
    plan: { week: string; task: string; detail: string }[]
    coreExercise: { name: string; steps: string[] }
  }
> = {
  logic_breaker: {
    typeName: "执念拆解型",
    typeDescription:
      "你的痛苦更多来自'思维反刍' -- 大脑不断重复分析同一个问题却得不到答案。你需要的不是更多的思考，而是打断思维循环的工具。",
    plan: [
      {
        week: "第 1-7 天",
        task: "思维记录",
        detail:
          "每次想到对方时，立刻在纸上写下：1) 我现在想到的是什么 2) 这个想法让我产生了什么情绪 3) 这个想法是事实还是我的推测。不做评判，只是记录。",
      },
      {
        week: "第 8-14 天",
        task: "反事实训练",
        detail:
          "每天花 10 分钟做'如果...那么...'练习：如果复合了，具体会遇到什么问题？把美好的想象强制拉回到现实层面。",
      },
      {
        week: "第 15-21 天",
        task: "注意力转移实验",
        detail:
          "列出 5 件分手前你一直想做但没做的事，每天至少完成其中一件的一个小步骤。记录完成后的感受。",
      },
    ],
    coreExercise: {
      name: "5-4-3-2-1 落地练习",
      steps: [
        "当思绪开始疯转时，立刻暂停",
        "说出你看到的 5 样东西",
        "触摸 4 个不同质感的物体",
        "听到 3 种声音",
        "闻到 2 种气味",
        "尝 1 种味道",
        "深呼吸三次，回到当下",
      ],
    },
  },
  energy_rebuilder: {
    typeName: "社交能量重建型",
    typeDescription:
      "你的核心问题是'情感真空' -- 对方离开后，你的社交能量系统出现了严重的供给中断。你需要重建多元化的情感支持网络。",
    plan: [
      {
        week: "第 1-7 天",
        task: "关系盘点",
        detail:
          "列出你生命中所有重要的人（朋友、家人、同事），给每个人打一个'亲密度'分数（1-10）。你会发现，你的情感需求不应该全部依赖一个人。",
      },
      {
        week: "第 8-14 天",
        task: "社交复健",
        detail:
          "每天至少和一个朋友进行超过 10 分钟的深度对话（不是闲聊，是真正的分享和倾听）。记录这些对话给你带来的感受。",
      },
      {
        week: "第 15-21 天",
        task: "新连接实验",
        detail:
          "尝试一个新的社交场景（兴趣小组、运动社群、读书会等），不是为了找新对象，���是为了证明你有能力建立新的有意义的人际连接。",
      },
    ],
    coreExercise: {
      name: "每日'充电站'练习",
      steps: [
        "早上：给一个朋友发一条真诚的问候消息",
        "中午：在社交场合中主动和一个人交谈",
        "晚上：写下今天谁让你感到被关心、被看见",
        "睡前：提醒��己 -- 你值得被很多人爱，而不只是一个人",
      ],
    },
  },
  boundary_setter: {
    typeName: "边界重建型",
    typeDescription:
      "你有足够的决断力知道什么是不可接受的，但可能缺乏执行边界的具体工具和心理准备。你需要把'绝不接受'从态度变成行动。",
    plan: [
      {
        week: "第 1-7 天",
        task: "底线清单",
        detail:
          "写下你在关系中绝不接受的 3-5 个行为，描述要具体（如'连续超过3天不回消息且不解释'），模糊的底线等于没有底线。",
      },
      {
        week: "第 8-14 天",
        task: "边界预演",
        detail:
          "想象对方再次出现这些行为时，你会具体说什么、做什么。把这些场景和台词写下来，反复演练，直到你能平静地表达而非愤怒地爆发。",
      },
      {
        week: "第 15-21 天",
        task: "自我承诺仪式",
        detail:
          "写一封给自己的信，承诺无论发生什么，你都会守护自己的底线。把这封信放在容易看到的地方。当动摇时，拿出来读一遍。",
      },
    ],
    coreExercise: {
      name: "'红线测试'思维框架",
      steps: [
        "当你想妥协时，问自己：这件事发生在我最好的朋友身上，我会怎么建议 ta？",
        "把对方的行为和你的底线逐条对照",
        "如果触碰了红线，给自己 24 小时冷静期",
        "冷静后仍然觉得不可接受 = 执行边界",
        "记住：守住边界不是不爱，是自爱",
      ],
    },
  },
  self_nurturer: {
    typeName: "自我滋养型",
    typeDescription:
      "你的情况相对平衡，不存在严重的心理危机。你需要的是持续的自我关怀和成长，让自己在做出最终决定之前变得更强大。",
    plan: [
      {
        week: "第 1-7 天",
        task: "情绪日记",
        detail:
          "每天睡前花 10 分钟写下：今天我为这段关系消耗了多少精力？这些精力如果用在自己身上，可以做什么？",
      },
      {
        week: "第 8-14 天",
        task: "自我投资",
        detail:
          "把原本花在思念对方上的时间（你会惊讶这有多长），至少拿出一半投入到一项能让你获得成就感的事情上 -- 学习、运动、创作、任何让你感到'活着'的事。",
      },
      {
        week: "第 15-21 天",
        task: "未来画像",
        detail:
          "写下一年后你想成为的样子（不涉及任何感情关系），然后倒推：为了成为那个人，你这个月需要做什么？让未来的自己成为你最大的动力。",
      },
    ],
    coreExercise: {
      name: "'未来自我'冥想",
      steps: [
        "找一个安静的地方，闭上眼睛",
        "想象一年后最好版本的自己站在你面前",
        "ta 看起来怎么样？脸上是什么表情？",
        "ta 会对现在的你说什么？",
        "深呼吸，感受那个自己正在向你走来",
        "睁开眼睛，带着这份力量开始今天",
      ],
    },
  },
}

export function generatePage4(healingType: HealingType) {
  return healingPrescriptions[healingType]
}

// ===== Overall Summary =====

export function generateFinalSummary(
  totalScore: number,
  scores: Record<Dimension, number>,
  pattern: PsychPattern,
  anchor: AnchorAnswer,
): string {
  const dims: Dimension[] = ["core", "reason", "existing", "awareness", "downstream"]
  const sorted = [...dims].sort((a, b) => scores[b] - scores[a])
  const strongest = dimensionShortLabels[sorted[0]]
  const weakest = dimensionShortLabels[sorted[sorted.length - 1]]

  const patternInsight = (() => {
    switch (pattern) {
      case "compensatory_obsession":
        return "我们注意到你展现出了'补偿性执念'的特征 -- 你是一个自律且有责任感的人，但你现在的坚持可能是在为对方的错误买单。"
      case "trauma_bonding":
        return "你的评估中出现了'创伤性联结'的信号 -- 你可能在试图通过复合来证明自己'值得被爱'，但这是一种危险的自我消耗循环。"
      case "withdrawal_blindness":
        return "你目前处于典型的'情感戒断期' -- 你的大脑正在产生类似于成瘾物质戒断的痛苦信号，让你错把'止痛的冲动'当成了'爱的证据'。"
      case "savior_complex":
        return "你的选择暗示了一种'拯救者幻觉' -- 你相信自己的爱可以改变对方，但心理学研究反复证明：一个人只有在自己想改变的时候才会改变。"
      case "healthy_consideration":
        return anchor.future === "accept_and_stay"
          ? "你展现了一种难得的成熟 -- 你愿意接受对方本来的样子，并意识到不是所有核心需求都必须由伴侣来满足。这种'带着清醒去选择'的姿态，恰恰是最健康的关系认知。"
          : "你的心理状态相对健康，对这段关系的评估比较客观理性。"
      default:
        return ""
    }
  })()

  if (totalScore >= 80) {
    return `${patternInsight}综合五维度评估，你在"${strongest}"方面表现最为突出，整体指标指向一个谨慎乐观的结论：这段关系具备重建的基础条件。但请记住，复合的成功率取决于双方是否愿意用全新的方式面对旧问题。建议以轻松的姿态重建联系，把复合视为一段全新关系的起点，而非回到过去。`
  }
  if (totalScore >= 65) {
    return `${patternInsight}在"${strongest}"维度你们仍有亮点，但"${weakest}"方面的短板需要引起重视。我们的建议是：给自己设定一个1-2个月的冷静观察期，在此期间不做任何承诺。如果这段时间过后你依然想复合，并且对方也展现出了实质性的改变，再认真考虑下一步。`
  }
  if (totalScore >= 45) {
    return `${patternInsight}虽然"${strongest}"维度仍有积极信号，但整体评估偏向"暂不建议行动"。你当前最需要的不是一个关于复合的答案，而是给自己足够的时间和空间去恢复判断力。当你能平静地回忆这段关系的全貌，而非只记得甜蜜或只记得痛苦时，再重新审视这个决定。`
  }
  return `${patternInsight}你的评估结果强烈建议你暂时远离复合的念头，全力照顾好自己。"${weakest}"维度的低分是一个重要的红色信号。现在的你可能还没有做出清醒判断的能力，这不是你的错，但请相信：未来某一天，当你真正站稳了脚跟，无论选择前进还是转身，都将是一个你不会后悔的决定。`
}
