// pages/home/home.js
const app = getApp();
const { Storage } = require('../../utils/storage');

Page({
  data: {
    role: 'child', // 默认为孩子，onLoad会更新
    userInfo: null,
    treeEmoji: '🌳',
    treeStatus: '成长中 🌱',
    lastMood: null,
    moodCount: 0,
    trendTag: '平稳'
  },

  onLoad(options) {
    const userInfo = Storage.getUserInfo();
    const role = options.role || app.globalData.role || (userInfo && userInfo.role) || 'child';
    
    this.setData({
      role,
      userInfo
    });

    this.refreshChildDashboard();

    // 设置不同的导航栏颜色或标题
    wx.setNavigationBarTitle({
      title: role === 'parent' ? '家长中心' : '我的世界'
    });
  },

  onViewMoodStats() {
    wx.navigateTo({
      url: '/pages/mood/stats'
    });
  },

  onShow() {
    this.refreshChildDashboard();
  },

  refreshChildDashboard() {
    if (this.data.role !== 'child') return;

    const logs = Storage.getMoodLogs();
    const last = logs && logs.length > 0 ? logs[0] : null;
    const tree = this.calculateTreeState(logs);
    const trendTag = this.calculateTrendTag(logs, 7);

    this.setData({
      treeEmoji: tree.emoji,
      treeStatus: tree.status,
      lastMood: last,
      moodCount: Array.isArray(logs) ? logs.length : 0,
      trendTag
    });
  },

  calculateTreeState(logs) {
    const count = Array.isArray(logs) ? logs.length : 0;
    if (count === 0) {
      return { emoji: '🌱', status: '种子期' };
    }
    if (count < 3) {
      return { emoji: '🌿', status: '发芽期' };
    }
    if (count < 7) {
      return { emoji: '🌳', status: '成长中' };
    }
    return { emoji: '🌲', status: '茁壮期' };
  },

  calculateTrendTag(logs, days) {
    const list = Array.isArray(logs) ? logs : [];
    if (list.length === 0) return '暂无记录';

    const now = Date.now();
    const start = now - days * 24 * 60 * 60 * 1000;
    let happy = 0;
    let normal = 0;
    let unhappy = 0;

    list.forEach((l) => {
      const t = new Date(l.createTime || 0).getTime();
      if (!Number.isFinite(t) || t < start) return;
      if (l.mood === 'happy') happy += 1;
      else if (l.mood === 'unhappy') unhappy += 1;
      else normal += 1;
    });

    if (happy === 0 && normal === 0 && unhappy === 0) return '暂无记录';

    const score = happy - unhappy;
    if (score >= 2) return '偏积极';
    if (score <= -2) return '偏低落';
    return '平稳';
  },

  onRecordMood() {
    wx.navigateTo({
      url: '/pages/mood/record',
    });
  },

  onTalkToPanda() {
    const lastMood = this.data.lastMood;
    if (!lastMood) {
      wx.showModal({
        title: '小熊猫想对你说',
        content: '我们先记录一次心情吧～ 我会根据你的感受给你更贴心的建议。',
        showCancel: false
      });
      return;
    }

    let content = '';
    if (this.data.trendTag === '偏低落') {
      content = '我注意到你最近可能有点低落。先给自己一个拥抱：你不需要一个人扛着，可以向信任的人求助。';
    } else if (lastMood.mood === 'happy') {
      content = '看到你开心我也超开心！把今天的好事写下来，快乐会被放大～';
    } else if (lastMood.mood === 'unhappy') {
      content = '抱抱你。难过不是你的错，先深呼吸三次，我们一起慢慢把事情说清楚。';
    } else {
      content = '今天有点一般也没关系。你已经很棒了，要不要试试做一件小小的开心事？';
    }

    wx.showModal({
      title: '小熊猫想对你说',
      content,
      showCancel: false
    });
  },

  onTapCommunity() {
    wx.navigateTo({
      url: '/pages/community/index',
    });
  },

  onTapConsult() {
    wx.navigateTo({
      url: '/pages/consult/index',
    });
  },

  onTapTest() {
    wx.navigateTo({
      url: '/pages/test/index',
    });
  },

  onTapProfile() {
    wx.navigateTo({
      url: '/pages/profile/index',
    });
  },

  onLogout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          Storage.clearUserInfo();
          app.globalData.userInfo = null;
          app.globalData.role = null;
          wx.reLaunch({
            url: '/pages/index/index',
          });
        }
      }
    });
  }
})
