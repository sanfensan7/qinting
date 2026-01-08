# 亲听（QinTing）微信小程序

## 项目简介

“亲听”是一款面向家庭心理健康场景的微信小程序原型，核心目标是帮助家长与孩子更好地理解与表达情绪，提供情绪记录、社区互助、咨询预约、趣味测试等功能入口。

本仓库为小程序前端原型实现：当前阶段**不依赖后端服务**，主要通过 `wx.setStorageSync / wx.getStorageSync` 进行本地持久化，并提供 Mock 数据初始化。

## 功能模块（当前代码已实现/可体验）

- **身份选择/模拟登录**
  - 入口页选择“家长/孩子”身份并写入本地用户信息
  - 登录信息持久化，重复进入会自动跳过登录
- **首页（家长端/孩子端差异展示）**
  - 孩子端：情绪树占位展示、记录心情入口、小熊猫互动占位
  - 家长端：孩子状态概览占位展示
- **情绪记录**
  - 记录会写入本地存储（详见 `utils/storage.js`）
- **帮搭社区**
  - 帖子列表读取本地存储
  - 首次启动会自动注入 Mock 帖子数据（详见 `utils/mock.js`）
  - 发帖页（发布求助/碎碎念）
- **问听咨询**
  - 咨询师列表（前端内置数据）
  - 预约页面（前端流程 + 本地持久化）
- **趣味测试**
  - 测试列表/详情/结果（本地记录）
- **个人中心**
  - 个人信息编辑
  - 我的心情/我的测试/我的预约

## 技术栈与说明

- **框架**：原生微信小程序（WXML/WXSS/JavaScript）
- **数据层**：本地存储模拟“后端数据库”（`miniprogram/utils/storage.js`）
- **Mock 数据**：首次启动自动初始化社区帖子（`miniprogram/utils/mock.js`，在 `app.js` 的 `onLaunch` 中调用）

## 快速开始（本地运行）

### 1. 环境要求

- 微信开发者工具（建议使用稳定版）

### 2. 导入项目

1. 打开微信开发者工具
2. 选择 **导入项目**
3. 项目目录选择仓库根目录（包含 `project.config.json` 的目录）
4. 工具会自动识别：
   - `miniprogramRoot`: `miniprogram/`
   - `compileType`: `miniprogram`
5. `AppID`：本仓库当前为 `wxbd7609f0f20b27dd`（见 `project.config.json`）
   - 如果你没有该 AppID 权限，可在开发者工具中选择“测试号”或替换为你自己的 AppID

### 3. 编译与预览

- 点击微信开发者工具顶部 **编译** 即可运行
- 首页为身份选择页：
  - 选择“我是家长”或“我是孩子”进入不同体验

## 页面路由（app.json）

主要页面如下（部分页面为功能入口/原型展示）：

- 登录/选择身份：`pages/index/index`
- 首页：`pages/home/home`
- 心情记录：`pages/mood/record`
- 帮搭社区：
  - 列表：`pages/community/index`
  - 发帖：`pages/community/post`
- 问听咨询：
  - 列表：`pages/consult/index`
  - 预约：`pages/consult/booking/booking`
- 趣味测试：
  - 列表：`pages/test/index`
  - 详情：`pages/test/detail/detail`
  - 结果：`pages/test/result/result`
- 个人中心：
  - 主页：`pages/profile/index`
  - 编辑：`pages/profile/edit`
  - 我的心情：`pages/profile/my-moods`
  - 我的测试：`pages/profile/my-tests`
  - 我的预约：`pages/profile/my-appointments`

## 数据与本地存储说明

### Mock 数据

- 启动时会执行：`initMockData()`
- 若本地不存在 `qinting_posts`，会写入默认帖子列表

### Storage Keys

本地存储 Key 定义在 `miniprogram/utils/storage.js`：

- `qinting_user_info`：用户信息（含角色 `role`）
- `qinting_mood_logs`：心情记录
- `qinting_posts`：帖子列表
- `qinting_comments`：评论（当前可能未完整使用）
- `qinting_test_results`：测试结果
- `qinting_appointments`：预约记录

### 如何“重置”本地数据

- 在微信开发者工具：
  - 打开 **清缓存** / **清除数据缓存**
- 或在调试面板中手动删除上述 Storage Key

## 目录结构

```text
qinting/
  miniprogram/                 小程序源码（由 project.config.json 指定）
    app.js                     App 启动逻辑（含 Mock 初始化）
    app.json                   路由与全局配置
    app.wxss                   全局样式
    pages/                     页面
      index/                   登录/身份选择
      home/                    首页（家长/孩子差异）
      mood/                    心情记录
      community/               帮搭社区（列表/发帖）
      consult/                 问听咨询（列表/预约）
      test/                    趣味测试（列表/详情/结果）
      profile/                 个人中心
    utils/
      storage.js               本地存储工具（模拟数据库）
      mock.js                  Mock 数据初始化
  project.config.json          微信开发者工具项目配置
  需求文档.md                   产品需求文档
  项目实施计划.md               实施/技术选型计划
```

## 合规与隐私提示（建议）

如果后续要上线/提审，请重点关注：

- **内容安全**
  - 社区（UGC）建议接入微信内容安全能力，对文本/图片进行审核
- **隐私合规**
  - 需要提供《用户隐私保护指引》
  - 若涉及手机号/用户信息收集，需要用户明确授权并说明用途
- **类目与审核**
  - “心理咨询/医疗”类目审核较严格，避免使用“治疗/诊疗”等敏感表述，建议以“咨询/辅导/教育”表述为主
- **支付规范**
  - iOS 端对虚拟支付限制较多，需结合微信规范设计收费形态

## 相关文档

- `需求文档.md`
- `项目实施计划.md`

## 状态说明

- 当前仓库为**前端原型/演示版**：
  - 登录为模拟流程
  - 数据主要存储在本地 Storage
  - 咨询师与部分内容为前端内置/占位

