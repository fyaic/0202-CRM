# CRM 前端交互与视觉设计规范 (专业版)

## 1. 设计愿景 (Design Vision)
构建一个**数据驱动 (Data-Driven)**、**高效协同 (Collaborative)** 的企业级供应链管理平台。界面设计需体现国际物流行业的专业性与严谨性，同时兼顾用户体验的流畅度。

*   **视觉关键词**：沉稳 (Professional)、清晰 (Clear)、掌控感 (Control)、高效 (Efficient)。
*   **核心目标**：通过极致的交互设计，降低操作门槛，提升业务流转效率，自然引导用户完成标准化管理动作。

## 2. 交互设计原则 (Interaction Principles)

### 2.1 任务导向 (Task-Oriented Workflow)
系统界面不应仅仅是数据的静态展示，而应根据业务流转阶段（Prospect -> Interest -> Close -> Retention），动态呈现当前最关键的任务与数据。
*   **Before**: 静态的客户列表。
*   **After**: 智能优先级的**工作台 (Workbench)**，通过算法将需优先处理的事务（如：高意向客户浏览、紧急报价审批）置顶。

### 2.2 决策辅助 (Decision Support)
在关键业务节点提供数据支撑，辅助用户做出最优决策。
*   **示例**：在报价环节，右侧面板自动展示该航线的**历史成交价区间**与**当前市场参考价**，而非仅显示空白输入框。

## 3. 视口设计 (Viewports)

### A. 内部运营视口 (Internal Operations Portal)
*面向销售团队与管理层*

#### 核心模块设计

1.  **商机智能挖掘 (Prospect Intelligence) - *对应 Stage 1***
    *   **界面形态**：**高密度信息列表**与**快速预览**相结合。
    *   **交互逻辑**：支持键盘快捷键快速标记线索状态（有效/无效/需清洗），提升清洗效率。集成外部数据源（海关数据等），以**透视卡片**形式展示企业背景。
    *   **关键组件**：`LeadQualificationTable` (线索清洗台), `CompanyProfileCard` (企业画像卡)。

2.  **客户互动追踪 (Engagement Tracker) - *对应 Stage 2***
    *   **界面形态**：**时间轴 (Timeline)** 视图。
    *   **交互逻辑**：清晰展示我方发送的内容与客户的交互行为（点击、阅读时长、转发）。系统通过**Toast 通知**或**红点提示**实时反馈高价值行为。
    *   **关键组件**：`ActivityTimeline` (互动时间轴), `EngagementHeatmap` (阅读热力图)。

3.  **销售进程管理 (Pipeline Management) - *对应 Stage 3***
    *   **界面形态**：**看板视图 (Kanban)** 与 **甘特图 (Gantt)** 切换。
    *   **交互逻辑**：
        *   **决策链图谱**：采用专业的组织架构图 UI，支持拖拽定义角色（Decision Maker, Influencer），并通过颜色区分攻克状态。
        *   **报价分析**：内置**利润测算器**，实时计算 GP (Gross Profit) 率。
    *   **关键组件**：`StakeholderMap` (干系人地图), `ProfitabilityCalculator` (利润测算器)。

4.  **客户生命周期管理 (Lifecycle Management) - *对应 Stage 4***
    *   **界面形态**：**仪表盘 (Dashboard)**。
    *   **交互逻辑**：基于 RFM 模型展示客户健康度。通过算法推荐**交叉销售 (Cross-sell)** 机会，以“智能建议卡片”形式呈现。
    *   **关键组件**：`HealthScoreWidget` (健康度评分), `OpportunityRecommendation` (机会推荐)。

### B. 外部客户门户 (Client Portal - My Supply Chain)
*面向货主/委托方，打造卓越的供应链数字化体验*

1.  **供应商综合管理 (Vendor Benchmarking)**
    *   **功能定义**：提供专业的运价管理工具，帮助客户集中管理多渠道运价。
    *   **界面设计**：
        *   采用**Excel-like** 的交互体验，支持批量导入与快速检索。
        *   提供**多维度对比视图**，直观展示不同供应商在价格、航程、免箱期等方面的差异。
    *   **业务价值**：为客户提供数字化比价工具，提升其采购效率（底层逻辑：通过工具粘性沉淀市场数据）。

2.  **物流全链路指挥中心 (Logistics Command Center)**
    *   **功能定义**：端到端的物流可视化追踪。
    *   **界面设计**：
        *   **GIS 地图集成**：全球视图展示所有在途货物位置。
        *   **统一数据标准**：无论承运人是谁，均通过统一的 UI 规范展示节点状态（ETD, ATD, ETA, ATA），消除数据孤岛。
    *   **交互体验**：异常状态（如延误、查验）自动高亮报警。

## 4. UI 风格指南 (Style Guide)

*   **色彩体系**：
    *   主色调：**深海蓝 (Deep Ocean Blue)** - 传递稳重、专业的行业属性。
    *   辅助色：**科技蓝 (Tech Blue)** - 用于操作引导与高亮；**警示红 (Alert Red)** - 用于异常与紧急任务。
*   **字体与排版**：
    *   使用系统默认无衬线字体 (Inter, Roboto, PingFang SC)，确保跨平台清晰度。
    *   强调**数字**与**表格**的可读性，采用等宽字体展示关键财务数据。
*   **组件库风格**：
    *   采用 **Ant Design** 或 **MUI (Material UI)** 的企业级设计语言，减少圆角，增加线条感，体现商务精英风范。

## 5. 技术架构选型 (Technical Architecture)

*   **前端框架**：React 18+ (利用 Concurrent Mode 优化大数据量渲染)。
*   **组件库**：Ant Design Pro (成熟的中后台解决方案)。
*   **数据可视化**：ECharts / AntV (专业的图表绘制能力，支持复杂关系图与地图)。
*   **状态管理**：Redux Toolkit 或 Zustand (确保复杂业务状态的一致性)。
