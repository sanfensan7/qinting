// pages/test/detail/detail.js
const { Storage } = require('../../../utils/storage');

const MOCK_QUESTIONS = [
  {
    title: "当孩子遇到困难时，你的第一反应通常是？",
    options: [
      { label: "立即介入帮忙解决", value: 1 },
      { label: "鼓励孩子自己尝试解决", value: 3 },
      { label: "责备孩子为什么这么笨", value: 0 },
      { label: "视而不见，让孩子自己处理", value: 2 }
    ]
  },
  {
    title: "你和孩子每天的有效沟通时间大概是多少？",
    options: [
      { label: "几乎没有", value: 0 },
      { label: "15分钟以内", value: 1 },
      { label: "15-30分钟", value: 2 },
      { label: "30分钟以上", value: 3 }
    ]
  },
  {
    title: "孩子是否愿意主动和你分享学校发生的事情？",
    options: [
      { label: "从来不分享", value: 0 },
      { label: "偶尔分享", value: 1 },
      { label: "经常分享", value: 3 },
      { label: "只分享好事，不分享坏事", value: 2 }
    ]
  },
  {
    title: "对于孩子的兴趣爱好，你的态度是？",
    options: [
      { label: "只要不影响学习就支持", value: 2 },
      { label: "全力支持并参与其中", value: 3 },
      { label: "认为是浪费时间", value: 0 },
      { label: "无所谓", value: 1 }
    ]
  },
  {
    title: "当你们发生争执时，通常是如何结束的？",
    options: [
      { label: "孩子妥协认错", value: 1 },
      { label: "双方冷静后沟通解决", value: 3 },
      { label: "冷战几天", value: 0 },
      { label: "不了了之", value: 2 }
    ]
  }
];

Page({
  data: {
    testId: null,
    testTitle: '',
    questions: MOCK_QUESTIONS,
    currentIndex: 0,
    answers: {} // index -> value
  },

  onLoad(options) {
    this.setData({
      testId: options.id,
      testTitle: options.title || '心理测评'
    });
  },

  selectOption(e) {
    const { value } = e.currentTarget.dataset;
    const { currentIndex } = this.data;
    
    this.setData({
      [`answers.${currentIndex}`]: value
    });
  },

  onNext() {
    const { currentIndex, questions, answers } = this.data;
    
    if (currentIndex < questions.length - 1) {
      this.setData({ currentIndex: currentIndex + 1 });
    } else {
      this.submitTest();
    }
  },

  onPrev() {
    const { currentIndex } = this.data;
    if (currentIndex > 0) {
      this.setData({ currentIndex: currentIndex - 1 });
    }
  },

  submitTest() {
    wx.showLoading({ title: '生成报告中...' });
    
    // Calculate score
    const totalScore = Object.values(this.data.answers).reduce((a, b) => a + b, 0);
    const maxScore = this.data.questions.length * 3;
    const scoreRatio = totalScore / maxScore;
    
    let result = '';
    if (scoreRatio >= 0.8) {
      result = '亲密无间：你们的亲子关系非常健康，沟通顺畅，彼此信任。';
    } else if (scoreRatio >= 0.6) {
      result = '良性互动：关系总体良好，但在某些方面还有提升空间。';
    } else {
      result = '需要关注：你们之间可能存在沟通障碍，建议多花时间陪伴和倾听。';
    }

    const report = {
      testId: this.data.testId,
      title: this.data.testTitle,
      score: Math.round(scoreRatio * 100),
      result: result
    };

    // Save to storage
    Storage.addTestResult(report);

    setTimeout(() => {
      wx.hideLoading();
      // Navigate to result page (reusing detail page or a new one? Let's use a simple result page or just show modal and back)
      // Better: Navigate to a result page.
      wx.redirectTo({
        url: `/pages/test/result/result?score=${report.score}&result=${encodeURIComponent(result)}&title=${encodeURIComponent(report.title)}`
      });
    }, 1500);
  }
})