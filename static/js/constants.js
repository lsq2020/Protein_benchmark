// 常量定义
export const DIFFICULTIES = [
    { value: "L1", label: "L1 基础知识及推理问答", desc: "蛋白质及蛋白质设计领域基础概念" },
    { value: "L2", label: "L2 蛋白质单模块工具调用", desc: "蛋白质设计领域主流单功能工具/模型调用" },
    { value: "L3", label: "L3 蛋白质设计固定工作流协同", desc: "蛋白质设计领域标准化固定工作流的拆解" },
    { value: "L4", label: "L4 蛋白质设计自主研发全流程", desc: "蛋白质设计方案、多工具全流程搭建" },
];

export const DOMAINS = [
    "蛋白挖掘",
    "固定骨架理性重设计",
    "肽设计 / binder 设计",
    "抗体 / 纳米抗体设计",
    "酶设计 / 酶优化",
];

export const SOURCE_TYPES = ["原创", "文献改编", "教材改编", "数据库条目改编"];

export const STATUS_META = {
    pending: { label: "待审核", cls: "badge-pending", emoji: "⏳" },
    approved: { label: "已审核", cls: "badge-approved", emoji: "✅" },
    needs_revision: { label: "需修改", cls: "badge-needs_revision", emoji: "⚠️" },
};

export const PRESET_REVISION_REASONS = [
    "题目描述不清晰",
    "采分点设置违规",
    "参考答案错误/不完整",
    "溯源信息缺失",
    "领域不符",
    "其他",
];
