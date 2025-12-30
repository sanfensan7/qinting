// pages/community/index.js
const { Storage } = require('../../utils/storage');

Page({
  data: {
    currentTab: 'help', // 'help' or 'chat'
    posts: []
  },

  onShow() {
    this.loadPosts();
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      currentTab: tab
    });
    // In a real app, you might filter posts by type here
    // For now, we just reload the same mock posts
    this.loadPosts();
  },

  loadPosts() {
    const allPosts = Storage.getPosts();
    // Simple formatting for time
    const formattedPosts = allPosts.map(post => {
      return {
        ...post,
        timeDisplay: this.formatTime(post.createTime)
      };
    });

    this.setData({
      posts: formattedPosts
    });
  },

  formatTime(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前';
    if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前';
    return date.getMonth() + 1 + '月' + date.getDate() + '日';
  },

  onPost() {
    wx.showActionSheet({
      itemList: ['发布求助', '发布碎碎念'],
      success: (res) => {
        const type = res.tapIndex === 0 ? 'help' : 'chat';
        wx.navigateTo({
          url: `/pages/community/post?type=${type}`
        });
      }
    });
  },

  // createNewPost removed as it is now handled in post.js
})
