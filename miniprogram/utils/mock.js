/**
 * utils/mock.js
 * 模拟数据生成
 */

const mockPosts = [
  {
    id: 1001,
    authorId: 'user_001',
    authorName: '匿名家长',
    role: 'parent',
    content: '孩子最近总是把自己关在房间里，不愿意和我沟通，我该怎么办？',
    tags: ['沟通', '青春期'],
    likes: 12,
    comments: 3,
    createTime: '2025-12-26T10:00:00.000Z'
  },
  {
    id: 1002,
    authorId: 'user_002',
    authorName: '匿名同学',
    role: 'child',
    content: '感觉压力好大，父母总是只关心成绩，从来不问我开不开心。',
    tags: ['压力', '学业'],
    likes: 45,
    comments: 8,
    createTime: '2025-12-26T12:30:00.000Z'
  }
];

const initMockData = () => {
  const posts = wx.getStorageSync('qinting_posts');
  if (!posts) {
    wx.setStorageSync('qinting_posts', mockPosts);
    console.log('Mock data initialized');
  }
};

module.exports = {
  initMockData
};
