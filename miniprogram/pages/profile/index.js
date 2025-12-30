// pages/profile/index.js
const app = getApp();
const { Storage } = require('../../utils/storage');

Page({
  data: {
    userInfo: null,
    moodCount: 0,
    postCount: 0
  },

  onShow() {
    const userInfo = Storage.getUserInfo();
    const moodLogs = Storage.getMoodLogs();
    const posts = Storage.getPosts();
    
    // Filter posts by current user (mock logic)
    const myPosts = posts.filter(p => p.authorName === userInfo.name);

    this.setData({
      userInfo,
      moodCount: moodLogs.length,
      postCount: myPosts.length
    });
  },

  onBack() {
    wx.navigateBack();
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
