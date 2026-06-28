# 达人 For Kate's Style 选品模块需求

## 调研结论

参考 Shopbop 首页的模块化内容流：

- 首屏用大主题视觉承接一个明确的 style story。
- 主视觉下方关联同主题商品横向 carousel，商品信息简洁：名称、价格、可售卖利益点。
- 内容流中插入灵感入口，如 “GET SOME INSPIRATION / What Are You Looking For?”，用多个风格 collection 做快速分流。
- 穿搭类模块使用更强 editorial 排版，类似 Shopbop “Courtside Cool” 这类主题场景：图片更大，商品以搭配组合出现。
- 底部再接个性化商品榜单，作为持续下滑后的转化区。

## 模块结构

1. 顶部达人状态
   - 左上角品牌展示为 MUSE SELECT。
   - 顶部 MUSE SELECT 下不展示 For Kate's Style 文案。
   - 不展示 GMV、commission、post 三个统计模块。

2. 两个主推 collection
   - 每个 collection 包含一个大主图。
   - 每个 collection 至少 2 张图，自动 3 秒切换。
   - 主图下方直接透出关联商品横向右滑。
   - 商品字段：商品名称、价格、佣金率。
   - 不展示中间 collection 标题条和 View 按钮。
   - 更多入口放在商品横滑最后一个可点击占位卡，文案为 SEE MORE。
   - SEE MORE 占位卡不展示收藏爱心，也不展示下方商品文字。
   - Web 端一屏只推荐一个 collection，不做双列并排。

3. 灵感插入模块
   - 标题：Get Some Inspired。
   - 副标题：猜你在找...
   - 展示 5 个风格 collection。
   - 风格建议：Minimal Reset、Soft Prep、Vacation Mood、Office Cool、Night-Out Edge。

4. 两个穿搭类 collection
   - 排版和普通 collection 保持一致：主图 + 商品横滑。
   - 风格参考 Shopbop 场景化模块，例如 courtside / weekend / city walk。

5. 个性化商品榜单
   - 原 “For your taste the hype list” 改为更北美达人语感。
   - 模块名称：Made for Your Audience。
   - 副标题：Daily picks with strong sell-through potential。
   - 标题区域使用上下结构，不使用左右结构。
   - 每日推荐 20 个商品。
   - 使用达人更习惯的商品卡展示：商品主图、名称、售价、佣金、销量、推荐理由短标签。
   - Web 默认露出 8 个商品卡，移动端使用横滑商品卡。
   - SEE MORE 不放入商品流，作为商品卡片下方的明显渐变下划线按钮。

6. 底部转化区
   - 页面最下方展示 slogan：Your taste has value. ❤️ Promote Now.
   - Promote Now 作为明确行动入口。

7. Collection 详情页
   - 首页所有 SEE MORE 入口进入对应 collection 详情页。
   - 详情页展示 collection 标题、说明、商品网格。
   - 支持按类目筛选：All、Clothing、Shoes、Bags、Accessories。
   - 支持排序：Recommended、Best sellers、Highest commission、Price low to high、Price high to low。
   - Web 参考 Shopbop PLP：左侧 Filter By 侧栏，右侧商品区域顶部展示商品数和 Sort By。
   - 移动端参考 Shopbop：商品区域顶部保留 Filter / Sort，Filter 点击后展开。
   - Filter 支持：类目、价格区间、佣金门槛、Hot sellers only。
   - 支持 Reset filters。

## 端适配

- 移动端：单列 feed，横滑商品卡，底部固定 action bar。
- Web 端：内容区居中，主推 collection 可双列，榜单使用更密的信息网格。
- 两端共用同一数据结构，避免运营维护两套内容。

## 核心验收

- 移动端和 Web 端都能完整浏览全部模块。
- 商品卡必须展示名称、价格、佣金率。
- 所有商品图右下角展示爱心收藏入口。
- collection 商品支持横向右滑。
- 页面顺序符合：2 个 collection -> 灵感模块 -> 2 个穿搭 collection -> 个性化榜单。
- 视觉保持模块化、时尚电商语气，避免营销落地页样式。
