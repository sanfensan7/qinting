// pages/community/detail/detail.js
const { Storage } = require('../../../utils/storage');

Page({
  data: {
    postId: null,
    post: null,
    comments: [],
    commentContent: ''
  },

  onLoad(options) {
    const postId = options.id;
    this.setData({ postId });
    this.loadData();
  },

  onShow() {
    if (this.data.postId) {
      this.loadData();
    }
  },

  loadData() {
    const { postId } = this.data;
    const post = Storage.getPostById(postId);

    if (!post) {
      wx.showToast({ title: '帖子不存在', icon: 'none' });
      setTimeout(() => wx.navigateBack(), 800);
      return;
    }

    const userInfo = Storage.getUserInfo();
    const userId = (userInfo && userInfo.id) ? userInfo.id : 'anonymous';
    const comments = Storage.getCommentsByPostId(postId).map((c) => ({
      ...c,
      timeDisplay: this.formatTime(c.createTime)
    }));

    const commentCount = comments.length;

    this.setData({
      post: {
        ...post,
        isLiked: Array.isArray(post.likedBy) && post.likedBy.includes(userId),
        comments: commentCount,
        timeDisplay: this.formatTime(post.createTime)
      },
      comments
    });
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

  onToggleLike() {
    const { postId } = this.data;
    const userInfo = Storage.getUserInfo();
    const userId = (userInfo && userInfo.id) ? userInfo.id : 'anonymous';
    Storage.togglePostLike(postId, userId);
    this.loadData();
  },

  onInputComment(e) {
    this.setData({ commentContent: e.detail.value });
  },

  onSubmitComment() {
    const content = (this.data.commentContent || '').trim();
    if (!content) {
      wx.showToast({ title: '写点什么再发送吧', icon: 'none' });
      return;
    }

    const userInfo = Storage.getUserInfo() || { name: '匿名用户', role: 'child', id: 'anonymous' };
    Storage.addComment(this.data.postId, {
      authorId: userInfo.id,
      authorName: userInfo.name,
      role: userInfo.role,
      content
    });

    this.setData({ commentContent: '' });
    this.loadData();
  }

  ,
  onLongPressPost() {
    const userInfo = Storage.getUserInfo();
    const userId = (userInfo && userInfo.id) ? userInfo.id : 'anonymous';
    const post = this.data.post;
    if (!post) return;

    if (post.authorId !== userId) {
      wx.showToast({ title: '只能管理自己发布的内容', icon: 'none' });
      return;
    }

    wx.showActionSheet({
      itemList: ['删除帖子'],
      success: (res) => {
        if (res.tapIndex === 0) {
          wx.showModal({
            title: '确认删除',
            content: '删除后不可恢复，确定删除该帖子吗？',
            success: (r) => {
              if (!r.confirm) return;
              const ok = Storage.deletePost(this.data.postId, userId);
              if (ok) {
                wx.showToast({ title: '已删除' });
                setTimeout(() => wx.navigateBack(), 600);
              } else {
                wx.showToast({ title: '删除失败', icon: 'none' });
              }
            }
          });
        }
      }
    });
  },

  onLongPressComment(e) {
    const commentId = e.currentTarget.dataset.id;
    const authorId = e.currentTarget.dataset.authorid;
    if (!commentId) return;

    const userInfo = Storage.getUserInfo();
    const userId = (userInfo && userInfo.id) ? userInfo.id : 'anonymous';
    if (authorId !== userId) {
      wx.showToast({ title: '只能删除自己的评论', icon: 'none' });
      return;
    }

    wx.showActionSheet({
      itemList: ['删除评论'],
      success: (res) => {
        if (res.tapIndex === 0) {
          const ok = Storage.deleteComment(commentId, userId);
          if (ok) {
            wx.showToast({ title: '已删除' });
            this.loadData();
          } else {
            wx.showToast({ title: '删除失败', icon: 'none' });
          }
        }
      }
    });
  }
});
