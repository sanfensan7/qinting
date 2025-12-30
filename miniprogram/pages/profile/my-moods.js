// pages/profile/my-moods.js
const { Storage } = require('../../utils/storage');

const MOOD_ICONS = {
  happy: '😄',
  normal: '😐',
  unhappy: '😔'
};

Page({
  data: {
    moods: []
  },

  onShow() {
    const logs = Storage.getMoodLogs();
    const formattedLogs = logs.map(log => ({
      ...log,
      moodIcon: MOOD_ICONS[log.mood] || '😐',
      timeDisplay: this.formatTime(log.createTime)
    }));
    
    this.setData({ moods: formattedLogs });
  },

  formatTime(isoString) {
    const date = new Date(isoString);
    return `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  }
})