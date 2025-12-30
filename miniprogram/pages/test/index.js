// pages/test/index.js
Page({
  data: {
    tests: [
      {
        id: 1,
        title: '亲子关系亲密度测试',
        desc: '测测你和孩子的关系有多亲密？发现潜在的沟通障碍。',
        count: 1205,
        price: 0
      },
      {
        id: 2,
        title: '青少年焦虑水平自测',
        desc: '最近是否感到压力山大？通过科学量表了解你的焦虑程度。',
        count: 890,
        price: 9.9
      },
      {
        id: 3,
        title: '家长教育风格类型测试',
        desc: '你是虎妈猫爸还是民主型家长？了解你的教育风格。',
        count: 2300,
        price: 0
      },
      {
        id: 4,
        title: '孩子潜能挖掘测试',
        desc: '发现孩子的天赋所在，为未来发展提供参考。',
        count: 560,
        price: 19.9
      }
    ]
  },

  onStartTest(e) {
    const id = e.currentTarget.dataset.id;
    const test = this.data.tests.find(t => t.id === id);
    
    if (test.price > 0) {
      wx.showModal({
        title: '付费提示',
        content: `该测试需要支付 ¥${test.price}，是否继续？`,
        success: (res) => {
          if (res.confirm) {
            wx.showLoading({ title: '支付中...' });
            setTimeout(() => {
              wx.hideLoading();
              wx.navigateTo({
                url: `/pages/test/detail/detail?id=${test.id}&title=${test.title}`
              });
            }, 1500);
          }
        }
      });
    } else {
      wx.navigateTo({
        url: `/pages/test/detail/detail?id=${test.id}&title=${test.title}`
      });
    }
  }
})
