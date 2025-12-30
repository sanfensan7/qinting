// pages/community/post.js
const { Storage } = require('../../utils/storage');

Page({
  data: {
    type: 'help',
    content: ''
  },

  onLoad(options) {
    if (options.type) {
      this.setData({ type: options.type });
    }
  },

  selectType(e) {
    this.setData({
      type: e.currentTarget.dataset.type
    });
  },

  onInputContent(e) {
    this.setData({
      content: e.detail.value
    });
  },

  submitPost() {
    if (!this.data.content.trim()) {
      return;
    }

    wx.showLoading({ title: '发布中...' });

    const userInfo = Storage.getUserInfo() || { name: '匿名用户', role: 'child' };
    const newPost = {
      authorId: userInfo.id || 'temp_id',
      authorName: userInfo.name,
      role: userInfo.role,
      content: this.data.content,
      tags: this.data.type === 'help' ? ['求助'] : ['日常'],
      type: this.data.type
    };

    // Simulate network delay
    setTimeout(() => {
      Storage.addPost(newPost);
      wx.hideLoading();
      wx.showToast({ title: '发布成功' });
      
      // Go back to community page
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }, 500);
  }
})