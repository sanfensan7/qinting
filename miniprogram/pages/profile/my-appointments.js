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
      timeDisplay: this.formatTime(appt.time)
    }));
    
    this.setData({ appointments: formattedAppts });
  },

  formatTime(isoString) {
    const date = new Date(isoString);
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  }
})