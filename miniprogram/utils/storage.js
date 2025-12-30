/**
 * utils/storage.js
 * 本地存储工具类 - 模拟后端数据库
 */

const KEYS = {
  USER_INFO: 'qinting_user_info',
  MOOD_LOGS: 'qinting_mood_logs',
  POSTS: 'qinting_posts',
  COMMENTS: 'qinting_comments',
  TEST_RESULTS: 'qinting_test_results',
  APPOINTMENTS: 'qinting_appointments'
};

const Storage = {
  // 获取用户信息
  getUserInfo() {
    return wx.getStorageSync(KEYS.USER_INFO) || null;
  },

  // 保存用户信息
  setUserInfo(userInfo) {
    wx.setStorageSync(KEYS.USER_INFO, userInfo);
  },

  // 清除用户信息
  clearUserInfo() {
    wx.removeStorageSync(KEYS.USER_INFO);
  },

  // 获取心情日志
  getMoodLogs() {
    return wx.getStorageSync(KEYS.MOOD_LOGS) || [];
  },

  // 添加心情日志
  addMoodLog(log) {
    const logs = this.getMoodLogs();
    log.id = Date.now();
    log.createTime = new Date().toISOString();
    logs.unshift(log);
    wx.setStorageSync(KEYS.MOOD_LOGS, logs);
    return log;
  },

  // 获取帖子列表
  getPosts() {
    return wx.getStorageSync(KEYS.POSTS) || [];
  },

  // 发布帖子
  addPost(post) {
    const posts = this.getPosts();
    post.id = Date.now();
    post.createTime = new Date().toISOString();
    post.likes = 0;
    post.comments = 0;
    posts.unshift(post);
    wx.setStorageSync(KEYS.POSTS, posts);
    return post;
  },

  // 获取测试结果
  getTestResults() {
    return wx.getStorageSync(KEYS.TEST_RESULTS) || [];
  },

  // 保存测试结果
  addTestResult(result) {
    const results = this.getTestResults();
    result.id = Date.now();
    result.createTime = new Date().toISOString();
    results.unshift(result);
    wx.setStorageSync(KEYS.TEST_RESULTS, results);
  },

  // 获取预约记录
  getAppointments() {
    return wx.getStorageSync(KEYS.APPOINTMENTS) || [];
  },

  // 添加预约
  addAppointment(appointment) {
    const list = this.getAppointments();
    appointment.id = Date.now();
    appointment.createTime = new Date().toISOString();
    appointment.status = 'pending'; // pending, confirmed, completed
    list.unshift(appointment);
    wx.setStorageSync(KEYS.APPOINTMENTS, list);
  }
};

module.exports = {
  Storage,
  KEYS
};
