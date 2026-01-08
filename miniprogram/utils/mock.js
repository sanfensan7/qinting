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
    type: 'help',
    content: '孩子最近总是把自己关在房间里，不愿意和我沟通，我该怎么办？',
    tags: ['沟通', '青春期'],
    likes: 12,
    comments: 2,
    createTime: '2025-12-26T10:00:00.000Z'
  },
  {
    id: 1002,
    authorId: 'user_002',
    authorName: '匿名同学',
    role: 'child',
    type: 'chat',
    content: '感觉压力好大，父母总是只关心成绩，从来不问我开不开心。',
    tags: ['压力', '学业'],
    likes: 45,
    comments: 2,
    createTime: '2025-12-26T12:30:00.000Z'
  }
];

const mockComments = [
  {
    id: 2001,
    postId: 1001,
    authorId: 'user_003',
    authorName: '匿名网友',
    role: 'parent',
    content: '可以先从“倾听”开始，别急着讲道理，试试每天固定10分钟只听不评判。',
    createTime: '2025-12-26T11:00:00.000Z'
  },
  {
    id: 2002,
    postId: 1001,
    authorId: 'user_004',
    authorName: '匿名同学',
    role: 'child',
    content: '有时候不是不想沟通，是怕被否定。你可以先问问“你希望我怎么做”。',
    createTime: '2025-12-26T11:20:00.000Z'
  },
  {
    id: 2003,
    postId: 1002,
    authorId: 'user_005',
    authorName: '匿名家长',
    role: 'parent',
    content: '抱抱你，压力大的时候可以先把感受写下来，再找一个信任的人聊聊。',
    createTime: '2025-12-26T13:00:00.000Z'
  },
  {
    id: 2004,
    postId: 1002,
    authorId: 'user_006',
    authorName: '匿名同学',
    role: 'child',
    content: '我也有同感… 试试和父母说“我需要你们关心我，不只是成绩”。',
    createTime: '2025-12-26T13:20:00.000Z'
  }
];

const initMockData = () => {
  const posts = wx.getStorageSync('qinting_posts');
  if (!posts) {
    wx.setStorageSync('qinting_posts', mockPosts);
    console.log('Mock data initialized');
  }

  const comments = wx.getStorageSync('qinting_comments');
  if (!comments) {
    wx.setStorageSync('qinting_comments', mockComments);
  }
};

module.exports = {
  initMockData
};
