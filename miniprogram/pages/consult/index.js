// pages/consult/index.js
Page({
  data: {
    counselors: [
      {
        id: 1,
        name: '李医生',
        title: '资深心理咨询师',
        tags: ['亲子关系', '青少年心理', '情绪管理'],
        desc: '拥有10年临床经验，擅长解决家庭矛盾和青少年叛逆问题。',
        price: 300
      },
      {
        id: 2,
        name: '王老师',
        title: '家庭教育指导师',
        tags: ['学业压力', '沟通技巧', '行为矫正'],
        desc: '专注于家庭教育指导，帮助家长建立良好的亲子沟通模式。',
        price: 200
      },
      {
        id: 3,
        name: '张教授',
        title: '特邀专家',
        tags: ['心理危机干预', '抑郁焦虑', '家庭治疗'],
        price: 500
      }
    ]
  },

  onBook(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/consult/booking/booking?id=${id}`
    });
  }
})
