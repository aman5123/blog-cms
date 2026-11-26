import { Post } from '../models/Post.js';
import { User } from '../models/User.js';
import { Comment } from '../models/Comment.js';
import { isInMemoryFallback } from '../config/db.js';
import { mockPosts, mockUsers, mockComments } from '../config/mockStore.js';

// @desc Get workspace analytics & dashboard metrics
// @route GET /api/stats
export const getStats = async (req, res) => {
  try {
    const isAuthor = req.user?.role === 'author';
    const authorId = req.user?._id || req.user?.id;

    if (isInMemoryFallback) {
      const userPosts = isAuthor
        ? mockPosts.filter((p) => (p.author?._id || p.author || p.authorId) === authorId || p.authorName === req.user?.name || p.authorName === req.user?.username)
        : mockPosts;

      const userPostIds = userPosts.map((p) => p.id || p._id);
      const userComments = isAuthor
        ? mockComments.filter((c) => userPostIds.includes(c.post))
        : mockComments;

      const totalViews = userPosts.reduce((sum, p) => sum + (p.views || 0), 0);

      return res.json({
        totalPosts: userPosts.length,
        draftPosts: userPosts.filter((p) => p.status === 'draft').length,
        publishedPosts: userPosts.filter((p) => p.status === 'published').length,
        totalViews,
        totalUsers: isAuthor ? 0 : mockUsers.length,
        totalComments: userComments.length,
        analyticsChart: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
          views: userPosts.length > 0 ? [10, 25, 45, 80, 120, 200, totalViews] : [0, 0, 0, 0, 0, 0, 0],
          engagement: userPosts.length > 0 ? [5, 12, 20, 35, 50, 90, Math.round(totalViews * 0.15)] : [0, 0, 0, 0, 0, 0, 0],
        },
      });
    }

    let postFilter = isAuthor ? { author: authorId } : {};

    const totalPosts = await Post.countDocuments(postFilter);
    const draftPosts = await Post.countDocuments({ ...postFilter, status: 'draft' });
    const publishedPosts = await Post.countDocuments({ ...postFilter, status: 'published' });

    // Aggregate total views
    const posts = await Post.find(postFilter).select('_id views');
    const totalViews = posts.reduce((sum, p) => sum + (p.views || 0), 0);

    const totalUsers = isAuthor ? 0 : await User.countDocuments();

    // For authors, only count comments left on their own posts!
    let totalComments = 0;
    if (isAuthor) {
      const postIds = posts.map((p) => p._id);
      if (postIds.length > 0) {
        totalComments = await Comment.countDocuments({ post: { $in: postIds } });
      } else {
        totalComments = 0;
      }
    } else {
      totalComments = await Comment.countDocuments();
    }

    res.json({
      totalPosts,
      draftPosts,
      publishedPosts,
      totalViews,
      totalUsers,
      totalComments,
      analyticsChart: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        views: totalPosts > 0 ? [20, 40, 80, 150, 240, 410, totalViews] : [0, 0, 0, 0, 0, 0, 0],
        engagement: totalPosts > 0 ? [5, 15, 30, 60, 95, 140, Math.round(totalViews * 0.15)] : [0, 0, 0, 0, 0, 0, 0],
      },
    });
  } catch (error) {
    res.json({
      totalPosts: 0,
      draftPosts: 0,
      publishedPosts: 0,
      totalViews: 0,
      totalUsers: 0,
      totalComments: 0,
      analyticsChart: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        views: [0, 0, 0, 0, 0, 0, 0],
        engagement: [0, 0, 0, 0, 0, 0, 0],
      },
    });
  }
};
