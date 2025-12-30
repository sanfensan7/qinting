// pages/index/index.js
const app = getApp();
const { Storage } = require('../../utils/storage');

Page({
  data: {

  },

  onLoad() {
    // 检查是否已登录
    const userInfo = Storage.getUserInfo();
    if (userInfo) {
      this.navigateToHome(userInfo.role);
    }
  },

  onSelectParent() {
    this.handleLogin('parent');
  },

  onSelectChild() {
    this.handleLogin('child');
  },

  handleLogin(role) {
    // 模拟登录过程
    wx.showLoading({
      title: '登录中...',
    });

    setTimeout(() => {
      const userInfo = {
        id: 'user_' + Date.now(),
        role: role,
        name: role === 'parent' ? '家长用户' : '孩子用户',
        avatar: ''
      };

      // 保存用户信息到本地存储
      Storage.setUserInfo(userInfo);
      app.globalData.userInfo = userInfo;
      app.globalData.role = role;

      wx.hideLoading();
      
      this.navigateToHome(role);
    }, 1000);
  },

  navigateToHome(role) {
    wx.redirectTo({
      url: `/pages/home/home?role=${role}`,
    });
  }
})
