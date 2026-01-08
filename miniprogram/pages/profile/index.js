// pages/profile/index.js
const app = getApp();
const { Storage } = require('../../utils/storage');

Page({
  data: {
    userInfo: null,
    moodCount: 0,
    postCount: 0,
    appointmentCount: 0
  },

  onShow() {
    const userInfo = Storage.getUserInfo();
    const moodLogs = Storage.getMoodLogs();
    const posts = Storage.getPosts();
    const appointments = Storage.getAppointments();
    
    const myPosts = userInfo
      ? posts.filter(p => (p.authorId && userInfo.id) ? (p.authorId === userInfo.id) : (p.authorName === userInfo.name))
      : [];

    this.setData({
      userInfo,
      moodCount: moodLogs.length,
      postCount: myPosts.length,
      appointmentCount: appointments.length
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
