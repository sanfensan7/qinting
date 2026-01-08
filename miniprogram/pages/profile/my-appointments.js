// pages/profile/my-appointments.js
const { Storage } = require('../../utils/storage');

Page({
  data: {
    appointments: []
  },

  onShow() {
    const appointments = Storage.getAppointments();
    const formattedAppts = appointments.map(appt => ({
      ...appt,
      timeDisplay: this.formatTime(appt.time),
      statusDisplay: this.formatStatus(appt.status),
      statusClass: this.formatStatusClass(appt.status)
    }));
    
    this.setData({ appointments: formattedAppts });
  },

  formatTime(isoString) {
    const date = new Date(isoString);
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  },

  formatStatus(status) {
    if (status === 'completed') return '已完成';
    if (status === 'confirmed') return '已确认';
    return '待咨询';
  },

  formatStatusClass(status) {
    if (status === 'completed') return 'status-gray';
    return 'status-blue';
  }
})