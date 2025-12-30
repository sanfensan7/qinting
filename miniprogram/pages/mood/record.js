// pages/mood/record.js
const { Storage } = require('../../utils/storage');

Page({
  data: {
    selectedMood: 'normal',
    content: ''
  },

  selectMood(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({
      selectedMood: type
    });
  },

  onInputContent(e) {
    this.setData({
      content: e.detail.value
    });
  },

  submitMood() {
    if (!this.data.content.trim()) {
      wx.showToast({
        title: '请写点什么吧',
        icon: 'none'
      });
      return;
    }

    const log = {
      mood: this.data.selectedMood,
      content: this.data.content
    };

    Storage.addMoodLog(log);

    wx.showToast({
      title: '记录成功',
      icon: 'success',
      duration: 1500
    });

    setTimeout(() => {
      wx.navigateBack();
    }, 1500);
  }
})
