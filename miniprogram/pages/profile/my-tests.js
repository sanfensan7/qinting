// pages/profile/my-tests.js
const { Storage } = require('../../utils/storage');

Page({
  data: {
    reports: []
  },

  onShow() {
    const reports = Storage.getTestResults();
    const formattedReports = reports.map(report => ({
      ...report,
      timeDisplay: this.formatTime(report.createTime)
    }));
    
    this.setData({ reports: formattedReports });
  },

  formatTime(isoString) {
    const date = new Date(isoString);
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  }
})