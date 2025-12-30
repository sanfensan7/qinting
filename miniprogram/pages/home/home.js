// pages/home/home.js
const app = getApp();
const { Storage } = require('../../utils/storage');

Page({
  data: {
    role: 'child', // 默认为孩子，onLoad会更新
    userInfo: null
  },

  onLoad(options) {
    const role = options.role || app.globalData.role || 'child';
    const userInfo = Storage.getUserInfo();
    
    this.setData({
      role,
      userInfo
    });

    // 设置不同的导航栏颜色或标题
    wx.setNavigationBarTitle({
      title: role === 'parent' ? '家长中心' : '我的世界'
    });
  },

  onRecordMood() {
    wx.navigateTo({
      url: '/pages/mood/record',
    });
  },

  onTalkToPanda() {
    wx.showToast({
      title: '小熊猫正在睡觉...',
      icon: 'none'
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
