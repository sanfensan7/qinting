// pages/mood/stats.js
const { Storage } = require('../../utils/storage');

const MOOD_META = {
  happy: { label: '开心', icon: '😄' },
  normal: { label: '一般', icon: '😐' },
  unhappy: { label: '不开心', icon: '😔' }
};

Page({
  data: {
    days: 7,
    counts: {
      happy: 0,
      normal: 0,
      unhappy: 0
    },
    trendText: '',
    logs: []
  },

  onShow() {
    this.load();
  },

  load() {
    const days = this.data.days;
    const allLogs = Storage.getMoodLogs();
    const logs = this.filterLastDays(allLogs, days);

    const counts = { happy: 0, normal: 0, unhappy: 0 };
    logs.forEach((l) => {
      if (l.mood === 'happy') counts.happy += 1;
      else if (l.mood === 'unhappy') counts.unhappy += 1;
      else counts.normal += 1;
    });

    const trendText = this.calcTrendText(counts);

    const formatted = logs.map((l) => ({
      ...l,
      moodIcon: (MOOD_META[l.mood] || MOOD_META.normal).icon,
      moodLabel: (MOOD_META[l.mood] || MOOD_META.normal).label,
      timeDisplay: this.formatTime(l.createTime)
    }));

    this.setData({
      counts,
      trendText,
      logs: formatted
    });
  },

  filterLastDays(logs, days) {
    const list = Array.isArray(logs) ? logs : [];
    const now = Date.now();
    const start = now - days * 24 * 60 * 60 * 1000;
    return list.filter((l) => {
      const t = new Date(l.createTime || 0).getTime();
      return Number.isFinite(t) && t >= start;
    });
  },

  calcTrendText(counts) {
    const score = counts.happy - counts.unhappy;
    if (counts.happy === 0 && counts.normal === 0 && counts.unhappy === 0) {
      return '近7天还没有心情记录，先从今天开始吧。';
    }
    if (score >= 2) return '近7天整体偏积极：你最近状态不错，继续保持～';
    if (score <= -2) return '近7天整体偏低落：给自己多一点温柔，需要时可以向身边人求助。';
    return '近7天整体较平稳：保持记录，慢慢就能看见变化。';
  },

  formatTime(isoString) {
    const date = new Date(isoString);
    return `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  }
});
