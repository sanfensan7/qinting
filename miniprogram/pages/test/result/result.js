// pages/test/result/result.js
Page({
  data: {
    score: 0,
    result: '',
    title: ''
  },

  onLoad(options) {
    this.setData({
      score: options.score,
      result: decodeURIComponent(options.result),
      title: decodeURIComponent(options.title)
    });
  },

  onBackToHome() {
    wx.reLaunch({
      url: '/pages/home/home'
    });
  },

  onBackToList() {
    wx.navigateBack({
      delta: 1
    });
  }
})