// pages/community/index.js
const { Storage } = require('../../utils/storage');

Page({
  data: {
    currentTab: 'help', // 'help' or 'chat'
    posts: []
  },

  onShow() {
    this.loadPosts();
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      currentTab: tab
    });
    this.loadPosts();
  },

  loadPosts() {
    const userInfo = Storage.getUserInfo();
    const userId = (userInfo && userInfo.id) ? userInfo.id : 'anonymous';

    const allPosts = Storage.getPosts();
    const filtered = allPosts.filter(p => (p.type || 'help') === this.data.currentTab);
    const formattedPosts = filtered.map(post => ({
      ...post,
      isLiked: Array.isArray(post.likedBy) && post.likedBy.includes(userId),
      comments: Storage.getCommentCountByPostId(post.id),
      timeDisplay: this.formatTime(post.createTime)
    }));

    this.setData({ posts: formattedPosts });
  },

  formatTime(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前';
    if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前';
    return date.getMonth() + 1 + '月' + date.getDate() + '日';
  },

  onPost() {
    wx.showActionSheet({
      itemList: ['发布求助', '发布碎碎念'],
      success: (res) => {
        const type = res.tapIndex === 0 ? 'help' : 'chat';
        wx.navigateTo({
          url: `/pages/community/post?type=${type}`
        });
      }
    });
  },

  onOpenDetail(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;
    wx.navigateTo({
      url: `/pages/community/detail/detail?id=${id}`
    });
  },

  onToggleLike(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;

    const userInfo = Storage.getUserInfo();
    const userId = (userInfo && userInfo.id) ? userInfo.id : 'anonymous';
    Storage.togglePostLike(id, userId);
    this.loadPosts();
  }
})
