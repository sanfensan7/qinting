// pages/profile/edit.js
const { Storage } = require('../../utils/storage');

Page({
  data: {
    name: '',
    role: ''
  },

  onLoad() {
    const userInfo = Storage.getUserInfo();
    if (userInfo) {
      this.setData({
        name: userInfo.name,
        role: userInfo.role
      });
    }
  },

  onInputName(e) {
    this.setData({ name: e.detail.value });
  },

  selectRole(e) {
    this.setData({ role: e.currentTarget.dataset.role });
  },

  saveProfile() {
    if (!this.data.name.trim()) {
      wx.showToast({ title: '请输入昵称', icon: 'none' });
      return;
    }

    const userInfo = Storage.getUserInfo() || {};
    const newUserInfo = {
      ...userInfo,
      name: this.data.name,
      role: this.data.role
    };

    Storage.setUserInfo(newUserInfo);
    
    wx.showToast({ title: '保存成功' });
    setTimeout(() => {
      wx.navigateBack();
    }, 1000);
  }
})