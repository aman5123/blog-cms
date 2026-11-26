import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { User } from './models/User.js';
import { Category } from './models/Category.js';
import { Post } from './models/Post.js';
import { Comment } from './models/Comment.js';
import { mockPosts } from './config/mockStore.js';

dotenv.config();

export const initialCategoriesData = [
  { name: 'Technology', slug: 'technology', description: 'Core software engineering, algorithms, and web tools.' },
  { name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'LLMs, machine learning models, LangGraph, and automation.' },
  { name: 'Web Design', slug: 'web-design', description: 'UI/UX layout strategies, glassmorphism, and responsive CSS.' },
  { name: 'SaaS Strategy', slug: 'saas-strategy', description: 'Growth metrics, platform architecture, and product management.' },
];

export const initialUsersData = [
  {
    username: 'aman',
    name: 'Aman (Lead Developer)',
    email: 'amanvrma089@gmail.com',
    password: 'admin123',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    bio: 'Full Stack MERN Developer & System Architect.',
    website: 'https://github.com/aman5123',
  },
  {
    username: 'AyushSrivastav',
    name: 'Ayush Srivastav',
    email: 'isomeone5123@gmail.com',
    password: 'author123',
    role: 'author',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    bio: 'Lead technical writer focusing on modern JS frameworks and AI integrations.',
  },
  {
    username: 'john_doe',
    name: 'John Doe',
    email: 'user@cms.com',
    password: 'user123',
    role: 'subscriber',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    bio: 'Avid reader and tech enthusiast.',
  },
];

export const initialPostsData = (adminId, authorId, categoryMap) => {
  return mockPosts.map((p, idx) => {
    let catId = categoryMap[p.categoryName] || categoryMap['Technology'];
    let author = idx % 2 === 0 ? adminId : authorId;
    let authorName = idx % 2 === 0 ? 'Aman' : 'Ayush Srivastav';
    let authorAvatar = idx % 2 === 0
      ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
      : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150';

    return {
      title: p.title,
      slug: p.slug,
      content: p.content,
      summary: p.summary,
      category: catId,
      categoryName: p.categoryName,
      tags: p.tags,
      coverImage: p.coverImage,
      status: p.status || 'published',
      views: p.views || 1000 + idx * 75,
      likes: p.likes || 25 + idx * 3,
      readingTime: p.readingTime || '5 min read',
      author,
      authorName,
      authorAvatar,
      publishDate: p.publishDate || new Date(),
    };
  });
};

export const seedDatabase = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cms_blog';
    await mongoose.connect(connStr, { serverSelectionTimeoutMS: 3000 });
    console.log('Seed: Connected to MongoDB.');

    await User.deleteMany({});
    await Category.deleteMany({});
    await Post.deleteMany({});
    await Comment.deleteMany({});

    // Seed Categories
    const categories = await Category.insertMany(initialCategoriesData);
    console.log(`Seed: Created ${categories.length} categories.`);

    // Seed Users
    const users = [];
    for (const u of initialUsersData) {
      const user = await User.create(u);
      users.push(user);
    }
    console.log(`Seed: Created ${users.length} users.`);

    const admin = users.find((u) => u.role === 'admin');
    const author = users.find((u) => u.role === 'author');
    const categoryMap = {};
    categories.forEach(c => { categoryMap[c.name] = c._id; });

    // Seed Posts (20 rich posts from mockStore)
    const postsData = initialPostsData(
      admin._id,
      author._id,
      categoryMap
    );
    const posts = await Post.insertMany(postsData);
    console.log(`Seed: Created ${posts.length} articles.`);

    // Seed Comments
    await Comment.create({
      post: posts[0]._id,
      author: 'John Doe',
      email: 'user@cms.com',
      content: 'Fantastic article! Clean architecture makes long-term maintenance so much easier.',
      status: 'approved',
    });

    console.log('Seed: Database populated successfully!');
    if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
      process.exit(0);
    }
  } catch (error) {
    console.error('Seed Error:', error.message);
    if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
      process.exit(1);
    }
  }
};

export const autoSeedIfEmpty = async () => {
  try {
    const postCount = await Post.countDocuments();
    if (postCount === 0) {
      console.log('🌱 Database is empty. Auto-seeding initial categories, users, and 20 articles...');

      let categories = await Category.find();
      if (categories.length === 0) {
        categories = await Category.insertMany(initialCategoriesData);
        console.log(`Auto-seed: Created ${categories.length} categories.`);
      }

      let users = await User.find();
      if (users.length === 0) {
        for (const u of initialUsersData) {
          const user = await User.create(u);
          users.push(user);
        }
        console.log(`Auto-seed: Created ${users.length} users.`);
      }

      const admin = users.find((u) => u.role === 'admin') || users[0];
      const author = users.find((u) => u.role === 'author') || users[0];
      const categoryMap = {};
      categories.forEach(c => { categoryMap[c.name] = c._id; });

      const postsData = initialPostsData(
        admin._id,
        author._id,
        categoryMap
      );
      const posts = await Post.insertMany(postsData);
      console.log(`Auto-seed: Created ${posts.length} articles in database.`);

      // Seed first comment
      const commentCount = await Comment.countDocuments();
      if (commentCount === 0 && posts.length > 0) {
        await Comment.create({
          post: posts[0]._id,
          author: 'John Doe',
          email: 'user@cms.com',
          content: 'Fantastic article! Clean architecture makes long-term maintenance so much easier.',
          status: 'approved',
        });
      }
    }
  } catch (error) {
    console.warn('⚠️ Auto-seed check failed or skipped:', error.message);
  }
};

if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  seedDatabase();
}
