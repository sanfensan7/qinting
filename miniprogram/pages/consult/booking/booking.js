// pages/consult/booking/booking.js
const { Storage } = require('../../../utils/storage');

// Mock data for counselors (should be shared or passed)
const COUNSELORS = [
  {
    id: 1,
    name: '李医生',
    title: '资深心理咨询师',
    price: 300
  },
  {
    id: 2,
    name: '王老师',
    title: '家庭教育指导师',
    price: 200
  },
  {
    id: 3,
    name: '张教授',
    title: '特邀专家',
    price: 500
  }
];

Page({
  data: {
    counselor: null,
    dates: [],
    selectedDateIndex: 0,
    timeSlots: [],
    selectedTime: null
  },

  onLoad(options) {
    const counselorId = parseInt(options.id);
    const counselor = COUNSELORS.find(c => c.id === counselorId);
    
    this.setData({ counselor });
    this.generateDates();
    this.generateTimeSlots(0); // Default to first date
  },

  generateDates() {
    const dates = [];
    const weeks = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i + 1); // Start from tomorrow
      dates.push({
        fullDate: date,
        week: weeks[date.getDay()],
        day: `${date.getMonth() + 1}.${date.getDate()}`
      });
    }
    this.setData({ dates });
  },

  generateTimeSlots(dateIndex) {
    // Mock logic: Randomly disable some slots
    const slots = [
      '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'
    ];
    
    const timeSlots = slots.map(time => ({
      time,
      available: Math.random() > 0.3 // 70% chance available
    }));

    this.setData({ 
      timeSlots,
      selectedTime: null // Reset selection when date changes
    });
  },

  selectDate(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ selectedDateIndex: index });
    this.generateTimeSlots(index);
  },

  selectTime(e) {
    const { time, available } = e.currentTarget.dataset;
    if (!available) return;
    this.setData({ selectedTime: time });
  },

  confirmBooking() {
    if (!this.data.selectedTime) return;

    const { counselor, dates, selectedDateIndex, selectedTime } = this.data;
    const selectedDate = dates[selectedDateIndex].fullDate;
    
    // Construct appointment time
    const [hours, minutes] = selectedTime.split(':');
    selectedDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    const appointment = {
      doctorName: counselor.name,
      type: '心理咨询',
      time: selectedDate.toISOString(),
      price: counselor.price
    };

    wx.showModal({
      title: '确认支付',
      content: `需支付 ¥${counselor.price}，确认预约？`,
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '处理中...' });
          
          setTimeout(() => {
            Storage.addAppointment(appointment);
            wx.hideLoading();
            wx.showToast({ title: '预约成功' });
            
            setTimeout(() => {
              wx.navigateBack();
            }, 1500);
          }, 1000);
        }
      }
    });
  }
})