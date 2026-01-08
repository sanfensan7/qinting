/**
 * utils/storage.js
 * 本地存储工具类 - 模拟后端数据库
 */

const KEYS = {
  USER_INFO: 'qinting_user_info',
  MOOD_LOGS: 'qinting_mood_logs',
  POSTS: 'qinting_posts',
  COMMENTS: 'qinting_comments',
  TEST_RESULTS: 'qinting_test_results',
  APPOINTMENTS: 'qinting_appointments'
};

const normalizePost = (post) => {
  const normalized = { ...post };
  if (!normalized.type) normalized.type = 'help';
  if (!Array.isArray(normalized.likedBy)) normalized.likedBy = [];
  if (typeof normalized.likes !== 'number') normalized.likes = 0;
  if (typeof normalized.comments !== 'number') normalized.comments = 0;
  return normalized;
};

const updatePosts = (updater) => {
  const posts = (wx.getStorageSync(KEYS.POSTS) || []).map(normalizePost);
  const nextPosts = updater(posts);
  wx.setStorageSync(KEYS.POSTS, nextPosts);
  return nextPosts;
};

const Storage = {
  // 获取用户信息
  getUserInfo() {
    return wx.getStorageSync(KEYS.USER_INFO) || null;
  },

  // 保存用户信息
  setUserInfo(userInfo) {
    wx.setStorageSync(KEYS.USER_INFO, userInfo);
  },

  // 清除用户信息
  clearUserInfo() {
    wx.removeStorageSync(KEYS.USER_INFO);
  },

  // 获取心情日志
  getMoodLogs() {
    return wx.getStorageSync(KEYS.MOOD_LOGS) || [];
  },

  // 添加心情日志
  addMoodLog(log) {
    const logs = this.getMoodLogs();
    log.id = Date.now();
    log.createTime = new Date().toISOString();
    logs.unshift(log);
    wx.setStorageSync(KEYS.MOOD_LOGS, logs);
    return log;
  },

  // 获取帖子列表
  getPosts() {
    const posts = wx.getStorageSync(KEYS.POSTS) || [];
    return posts.map(normalizePost);
  },

  getPostById(postId) {
    const id = typeof postId === 'string' ? parseInt(postId, 10) : postId;
    const posts = this.getPosts();
    return posts.find(p => p.id === id) || null;
  },

  updatePostById(postId, patch) {
    const id = typeof postId === 'string' ? parseInt(postId, 10) : postId;
    let updated = null;
    updatePosts((posts) => {
      const next = posts.map((p) => {
        if (p.id !== id) return p;
        updated = normalizePost({ ...p, ...patch });
        return updated;
      });
      return next;
    });
    return updated;
  },

  togglePostLike(postId, userId) {
    const id = typeof postId === 'string' ? parseInt(postId, 10) : postId;
    const uid = userId || 'anonymous';
    let updated = null;
    updatePosts((posts) => {
      const next = posts.map((p) => {
        if (p.id !== id) return p;
        const post = normalizePost(p);
        const liked = post.likedBy.includes(uid);
        const likedBy = liked ? post.likedBy.filter(x => x !== uid) : post.likedBy.concat(uid);
        const likes = Math.max(0, (post.likes || 0) + (liked ? -1 : 1));
        updated = { ...post, likedBy, likes };
        return updated;
      });
      return next;
    });
    return updated;
  },

  // 发布帖子
  addPost(post) {
    const posts = this.getPosts();
    const nextPost = normalizePost({
      ...post,
      id: Date.now(),
      createTime: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedBy: []
    });

    posts.unshift(nextPost);
    wx.setStorageSync(KEYS.POSTS, posts);
    return nextPost;
  },

  getAllComments() {
    return wx.getStorageSync(KEYS.COMMENTS) || [];
  },

  getCommentsByPostId(postId) {
    const id = typeof postId === 'string' ? parseInt(postId, 10) : postId;
    const comments = this.getAllComments();
    return comments
      .filter(c => c.postId === id)
      .sort((a, b) => new Date(a.createTime) - new Date(b.createTime));
  },

  getCommentCountByPostId(postId) {
    return this.getCommentsByPostId(postId).length;
  },

  addComment(postId, comment) {
    const id = typeof postId === 'string' ? parseInt(postId, 10) : postId;
    const comments = this.getAllComments();
    const nextComment = {
      ...comment,
      id: Date.now(),
      postId: id,
      createTime: new Date().toISOString()
    };
    comments.push(nextComment);
    wx.setStorageSync(KEYS.COMMENTS, comments);

    const post = this.getPostById(id);
    if (post) {
      this.updatePostById(id, { comments: (post.comments || 0) + 1 });
    }

    return nextComment;
  },

  deleteComment(commentId, userId) {
    const id = typeof commentId === 'string' ? parseInt(commentId, 10) : commentId;
    const uid = userId || 'anonymous';

    const comments = this.getAllComments();
    const target = comments.find(c => c.id === id);
    if (!target) return false;
    if (target.authorId !== uid) return false;

    const next = comments.filter(c => c.id !== id);
    wx.setStorageSync(KEYS.COMMENTS, next);

    const post = this.getPostById(target.postId);
    if (post) {
      this.updatePostById(target.postId, { comments: Math.max(0, (post.comments || 0) - 1) });
    }

    return true;
  },

  deletePost(postId, userId) {
    const id = typeof postId === 'string' ? parseInt(postId, 10) : postId;
    const uid = userId || 'anonymous';
    const post = this.getPostById(id);
    if (!post) return false;
    if (post.authorId !== uid) return false;

    updatePosts((posts) => posts.filter(p => p.id !== id));

    const comments = this.getAllComments();
    const nextComments = comments.filter(c => c.postId !== id);
    wx.setStorageSync(KEYS.COMMENTS, nextComments);
    return true;
  },

  // 获取测试结果
  getTestResults() {
    return wx.getStorageSync(KEYS.TEST_RESULTS) || [];
  },

  // 保存测试结果
  addTestResult(result) {
    const results = this.getTestResults();
    result.id = Date.now();
    result.createTime = new Date().toISOString();
    results.unshift(result);
    wx.setStorageSync(KEYS.TEST_RESULTS, results);
  },

  // 获取预约记录
  getAppointments() {
    return wx.getStorageSync(KEYS.APPOINTMENTS) || [];
  },

  // 添加预约
  addAppointment(appointment) {
    const list = this.getAppointments();
    appointment.id = Date.now();
    appointment.createTime = new Date().toISOString();
    appointment.status = 'pending'; // pending, confirmed, completed
    list.unshift(appointment);
    wx.setStorageSync(KEYS.APPOINTMENTS, list);
  }
};

module.exports = {
  Storage,
  KEYS
};
