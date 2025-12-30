// app.js
const { initMockData } = require('./utils/mock');

App({
  onLaunch() {
    // 初始化模拟数据
    initMockData();

    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
        console.log('Login code:', res.code);
      }
    })
  },
  globalData: {
    userInfo: null,
    role: null // 'parent' or 'child'
  }
})
