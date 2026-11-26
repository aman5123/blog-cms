import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
<<<<<<< HEAD
import AISidebar from '../../components/AISidebar';
=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../components/ToastContainer';
import { API } from '../../services/api';
import '../../styles/admin.css';

export default function Editor() {
  const { logout, currentUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');
  const autosaveRef = useRef(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [tags, setTags] = useState('');
<<<<<<< HEAD
  const [customTagInput, setCustomTagInput] = useState('');
=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
  const [coverImage, setCoverImage] = useState('');
  const [status, setStatus] = useState('published');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [autosaveTime, setAutosaveTime] = useState(null);
  const [wordCount, setWordCount] = useState(0);

<<<<<<< HEAD
  // Derived tag list
  const tagArray = tags
    ? tags.split(',').map((t) => t.trim().replace(/^#/, '')).filter(Boolean)
    : [];

  const addCustomTag = (newTag) => {
    const clean = (newTag || '').trim().replace(/^#/, '');
    if (!clean) return;
    if (!tagArray.includes(clean)) {
      setTags([...tagArray, clean].join(', '));
      showToast(`Added #${clean}`, 'info');
    }
    setCustomTagInput('');
  };

  const removeTag = (tagToRemove) => {
    setTags(tagArray.filter((t) => t !== tagToRemove).join(', '));
  };

  // AI Assistant State
  const [aiSidebarOpen, setAiSidebarOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiTask, setAiTask] = useState('generate_article');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState('');
  const [aiNote, setAiNote] = useState('');

  // Check for AI generated article in sessionStorage
  useEffect(() => {
    if (!editId) {
      const aiStored = sessionStorage.getItem('ai_generated_article');
      if (aiStored) {
        try {
          const { title: aiTitle, content: aiContent, keywords } = JSON.parse(aiStored);
          if (aiTitle) setTitle(aiTitle);
          if (aiContent) setContent(aiContent);
          if (keywords && keywords.length > 0) {
            setTags(keywords.join(', '));
          }
          sessionStorage.removeItem('ai_generated_article');
          showToast('AI-generated article loaded into editor!', 'success');
        } catch (e) {}
      }
    }
  }, [editId]);

=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
  useEffect(() => {
    API.getCategories().then(setCategories).catch(() => {});
    if (editId) loadPost(editId);
  }, [editId]);

  useEffect(() => {
    const words = content.replace(/<[^>]*>/g, '').split(/\s+/).filter(Boolean).length;
    setWordCount(words);
  }, [content]);

  // 30-second autosave
  useEffect(() => {
    if (!title && !content) return;
    if (autosaveRef.current) clearInterval(autosaveRef.current);
    autosaveRef.current = setInterval(() => {
      const draft = { title, content, categoryId, tags, coverImage, status };
      localStorage.setItem('cms_draft', JSON.stringify(draft));
      setAutosaveTime(new Date().toLocaleTimeString());
    }, 30000);
    return () => clearInterval(autosaveRef.current);
  }, [title, content, categoryId, tags, coverImage, status]);

  // Load saved draft on mount if no editId
  useEffect(() => {
    if (!editId) {
      const saved = localStorage.getItem('cms_draft');
      if (saved) {
        try {
          const draft = JSON.parse(saved);
          if (window.confirm('A draft was found. Restore it?')) {
            setTitle(draft.title || '');
            setContent(draft.content || '');
            setCategoryId(draft.categoryId || '');
            setTags(draft.tags || '');
            setCoverImage(draft.coverImage || '');
            setStatus(draft.status || 'published');
          } else {
            localStorage.removeItem('cms_draft');
          }
        } catch (e) {}
      }
    }
  }, []);

  const loadPost = async (id) => {
    setLoading(true);
    try {
      const post = await API.getPost(id);
      setTitle(post.title || '');
      setContent(post.content || '');
      setCategoryId(post.category || post.categoryId || '');
      setTags(Array.isArray(post.tags) ? post.tags.join(', ') : post.tags || '');
      setCoverImage(post.coverImage || '');
      setStatus(post.status || 'published');
    } catch (err) {
      showToast('Failed to load post', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Image Upload & Optimization Handler from Computer / Device
  const handleImageFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1200;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setCoverImage(dataUrl);
        showToast('Image uploaded and optimized from computer!', 'success');
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (publishStatus) => {
<<<<<<< HEAD
    let finalTitle = title.trim();

    // Auto-extract title if user hasn't typed in the headline field
    if (!finalTitle) {
      const h2Match = content.match(/<h2[^>]*>(.*?)<\/h2>/i);
      if (h2Match) {
        finalTitle = h2Match[1].replace(/<[^>]*>/g, '').trim();
        setTitle(finalTitle);
        showToast(`Auto-detected headline from content!`, 'info');
      } else {
        const plainText = content.replace(/<[^>]*>/g, '').trim();
        if (plainText.length > 3) {
          finalTitle = plainText.split('\n')[0].slice(0, 65);
          setTitle(finalTitle);
          showToast(`Set headline from first sentence`, 'info');
        } else {
          showToast('Please write a headline before publishing', 'warning');
          document.querySelector('.editor-title-input')?.focus();
          return;
        }
      }
    }

=======
    if (!title.trim()) {
      showToast('Title is required', 'warning');
      return;
    }
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    if (!content.trim()) {
      showToast('Article content cannot be empty', 'warning');
      return;
    }
    setSaving(true);
    const finalStatus = publishStatus || status;
    const payload = {
<<<<<<< HEAD
      title: finalTitle,
      content,
      categoryId: categoryId || (categories[0]?.id || categories[0]?._id || 'cat1'),
      tags,
      coverImage: coverImage || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
      status: finalStatus,
      authorName: currentUser?.name || 'Aman (Lead Developer)',
      authorAvatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
=======
      title,
      content,
      categoryId: categoryId || (categories[0]?.id || categories[0]?._id),
      tags,
      coverImage: coverImage || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
      status: finalStatus,
      authorName: currentUser?.name || 'Author',
      authorAvatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    };

    try {
      if (editId) {
        await API.updatePost(editId, payload);
        showToast('Post updated successfully!', 'success');
        navigate('/admin/posts');
      } else {
        await API.createPost(payload);
        localStorage.removeItem('cms_draft');
        showToast(`Post ${finalStatus === 'published' ? 'published' : 'saved as draft'} successfully!`, 'success');
        navigate('/admin/posts');
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save post', 'error');
    } finally {
      setSaving(false);
    }
  };

<<<<<<< HEAD
  // AI Assistant Agent Trigger
  const handleRunAiAgent = async () => {
    setAiLoading(true);
    setAiResult('');
    try {
      const res = await API.askAiAssistant({
        task: aiTask,
        prompt: aiPrompt,
        currentTitle: title,
        currentContent: content,
      });
      setAiResult(res.result);
      if (res.note) setAiNote(res.note);
      showToast('AI Agent completed request!', 'success');
    } catch (err) {
      showToast('AI Assistant error', 'error');
    } finally {
      setAiLoading(false);
    }
  };

  const handleApplyAiResult = () => {
    if (aiTask === 'generate_headlines') {
      const headlines = aiResult.split('\n').filter((l) => l.trim());
      if (headlines.length > 0) {
        setTitle(headlines[0].replace(/^[0-9]+\.\s*/, ''));
        showToast('Headline applied to title!', 'success');
      }
    } else {
      setContent((prev) => (prev ? prev + '\n\n' + aiResult : aiResult));
      showToast('AI output inserted into editor!', 'success');
    }
    setAiModalOpen(false);
  };

=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="admin-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left">
            <button className="sidebar-toggle" onClick={() => setSidebarOpen(true)}><i className="fas fa-bars"></i></button>
            <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{editId ? 'Edit Post' : 'Write New Post'}</span>
          </div>
          <div className="topbar-right">
            <button className="btn-icon" onClick={toggleTheme}><i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i></button>
<<<<<<< HEAD
            <button
              className="btn btn-primary"
              style={{ padding: '6px 14px', fontSize: '0.85rem', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none' }}
              onClick={() => setAiSidebarOpen(true)}
            >
              <i className="fas fa-wand-magic-sparkles" style={{ marginRight: '6px' }}></i> AI
            </button>
=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
            <Link to="/admin/posts" className="btn btn-secondary" style={{ fontSize: '0.85rem' }}>
              <i className="fas fa-arrow-left"></i> Back to Posts
            </Link>
          </div>
        </header>

        <div className="admin-content">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '80px' }}>
              <i className="fas fa-spinner fa-spin" style={{ fontSize: '2.5rem', color: 'var(--primary)' }}></i>
            </div>
          ) : (
            <div className="editor-grid">
              {/* Main Editor Panel */}
              <div className="editor-main-panel">
                <input
                  className="editor-title-input"
                  placeholder="Write a compelling headline..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />

<<<<<<< HEAD
                {/* Editor / Preview & AI Assistant Controls */}
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
=======
                {/* Editor / Preview Toggle */}
                <div style={{ display: 'flex', gap: '8px' }}>
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
                  <button
                    className={`category-tab ${!previewMode ? 'active' : ''}`}
                    onClick={() => setPreviewMode(false)}
                  >
                    <i className="fas fa-edit" style={{ marginRight: '6px' }}></i> Write
                  </button>
                  <button
                    className={`category-tab ${previewMode ? 'active' : ''}`}
                    onClick={() => setPreviewMode(true)}
                  >
                    <i className="fas fa-eye" style={{ marginRight: '6px' }}></i> Preview
                  </button>
<<<<<<< HEAD

                  {/* AI Writing Assistant Button */}
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ padding: '6px 14px', fontSize: '0.85rem', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none' }}
                    onClick={() => setAiSidebarOpen(true)}
                  >
                    <i className="fas fa-wand-magic-sparkles" style={{ marginRight: '6px' }}></i> AI Assistant
                  </button>

                  <span style={{ marginLeft: 'auto', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
=======
                  <span style={{ marginLeft: 'auto', fontSize: '0.85rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
                    {wordCount} words &bull; ~{readingTime} min read
                  </span>
                </div>

                {!previewMode ? (
                  <textarea
                    className="editor-rich-textarea"
                    placeholder="Start writing your article here... HTML is supported (e.g. <h2>, <p>, <strong>, <ul>)"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                ) : (
                  <div
                    className="editor-live-preview active preview-content"
                    dangerouslySetInnerHTML={{ __html: content || '<p style="color: var(--text-muted);">Nothing to preview yet...</p>' }}
                  />
                )}

                {autosaveTime && (
                  <div className="autosave-indicator">
                    <div className="autosave-dot"></div>
                    Draft autosaved at {autosaveTime}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="editor-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleSave('draft')}
                    disabled={saving}
                  >
                    <i className="fas fa-save"></i> Save Draft
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleSave('published')}
                    disabled={saving}
                  >
                    {saving ? <i className="fas fa-spinner fa-spin"></i> : <><i className="fas fa-paper-plane"></i> Publish Article</>}
                  </button>
                </div>
              </div>

              {/* Sidebar Options Panel */}
              <div className="editor-options-panel">
                {/* Cover Image with Local Computer Upload Option */}
                <div className="editor-option-group">
                  <label className="form-label">Cover Image</label>
                  
                  {/* Local Device Upload Button */}
                  <div style={{ marginBottom: '10px' }}>
                    <label
                      htmlFor="cover-file-upload"
                      className="btn btn-secondary"
                      style={{ width: '100%', justifyContent: 'center', cursor: 'pointer', fontSize: '0.88rem' }}
                    >
                      <i className="fas fa-upload" style={{ marginRight: '6px' }}></i> Upload from Computer
                    </label>
                    <input
                      id="cover-file-upload"
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleImageFileUpload}
                    />
                  </div>

                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px', textAlign: 'center' }}>
                    — OR Paste Image URL —
                  </span>

                  <input
                    type="text"
                    className="editor-input"
                    placeholder="https://..."
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                  />

                  {coverImage && (
                    <div style={{ marginTop: '10px', position: 'relative' }}>
                      <img
                        src={coverImage}
                        alt="Cover Preview"
                        style={{ width: '100%', height: '130px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                      <button
                        type="button"
                        onClick={() => setCoverImage('')}
                        style={{ position: 'absolute', top: '6px', right: '6px', background: 'rgba(0,0,0,0.7)', color: '#fff', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer' }}
                      >
                        &times;
                      </button>
                    </div>
                  )}
                </div>

                {/* Category */}
                <div className="editor-option-group">
                  <label className="form-label">Category</label>
                  <select
                    className="editor-select"
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                  >
                    <option value="">Select a category...</option>
                    {categories.map((cat) => (
                      <option key={cat.id || cat._id} value={cat.id || cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

<<<<<<< HEAD
                {/* Custom Tags Section */}
                <div className="editor-option-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <label className="form-label" style={{ margin: 0 }}>Tags & Topics</label>
                    <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>{tagArray.length} added</span>
                  </div>

                  {/* Active Tag Badges */}
                  {tagArray.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
                      {tagArray.map((t, idx) => (
                        <span
                          key={idx}
                          style={{
                            background: 'rgba(99, 102, 241, 0.1)',
                            color: '#6366f1',
                            border: '1px solid rgba(99, 102, 241, 0.25)',
                            borderRadius: '16px',
                            padding: '3px 10px',
                            fontSize: '0.8rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                          }}
                        >
                          #{t}
                          <button
                            type="button"
                            onClick={() => removeTag(t)}
                            style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', padding: 0, fontSize: '0.85rem' }}
                          >
                            &times;
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Custom Tag Input with + Add Button */}
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <input
                      type="text"
                      className="editor-input"
                      placeholder="Type custom tag & press Enter..."
                      value={customTagInput}
                      onChange={(e) => setCustomTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addCustomTag(customTagInput);
                        }
                      }}
                      style={{ flex: 1 }}
                    />
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => addCustomTag(customTagInput)}
                      style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                    >
                      + Add
                    </button>
                  </div>

                  {/* Quick Tag Suggestions */}
                  <div style={{ marginTop: '8px' }}>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                      Popular suggestions:
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {['Robotics', 'Space', 'Mars', 'Artificial Intelligence', 'Technology', 'Science', 'Python', 'WebDev'].map((sTag) => (
                        <button
                          key={sTag}
                          type="button"
                          onClick={() => addCustomTag(sTag)}
                          style={{
                            background: tagArray.includes(sTag) ? 'rgba(99,102,241,0.2)' : 'var(--background)',
                            color: tagArray.includes(sTag) ? '#6366f1' : 'var(--text-muted)',
                            border: '1px solid var(--border)',
                            borderRadius: '12px',
                            padding: '2px 8px',
                            fontSize: '0.72rem',
                            cursor: 'pointer',
                          }}
                        >
                          +{sTag}
                        </button>
                      ))}
                    </div>
                  </div>
=======
                {/* Tags */}
                <div className="editor-option-group">
                  <label className="form-label">Tags <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(comma-separated)</span></label>
                  <input
                    type="text"
                    className="editor-input"
                    placeholder="React, NodeJS, Technology..."
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                  />
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
                </div>

                {/* Status */}
                <div className="editor-option-group">
                  <label className="form-label">Publication Status</label>
                  <select
                    className="editor-select"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>

                {/* Quick Stats */}
                <div style={{ background: 'var(--background)', borderRadius: 'var(--radius-sm)', padding: '16px', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Word Count</span>
                    <strong>{wordCount}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Reading Time</span>
                    <strong>~{readingTime} min</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Characters</span>
                    <strong>{content.replace(/<[^>]*>/g, '').length}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
<<<<<<< HEAD

      {/* AI Writing Assistant Sidebar */}
      <AISidebar
        isOpen={aiSidebarOpen}
        onClose={() => setAiSidebarOpen(false)}
        editorTitle={title}
        editorContent={content}
        onApplyContent={(newContent) => {
          setContent(newContent);
          showToast('AI article loaded into editor!', 'success');
        }}
        onApplyTitle={(newTitle) => {
          setTitle(newTitle);
          showToast(`Headline applied: "${newTitle.slice(0, 35)}..."`, 'success');
        }}
        onApplyTags={(newTags) => {
          if (Array.isArray(newTags) && newTags.length > 0) {
            const combined = [...new Set([...tagArray, ...newTags])];
            setTags(combined.join(', '));
            showToast(`Added ${newTags.length} tags from AI!`, 'info');
          }
        }}
      />

      {/* Legacy AI Writing Assistant Agent Modal */}
      {aiModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div className="dashboard-card" style={{ width: '90%', maxWidth: '650px', maxHeight: '85vh', display: 'flex', flexDirection: 'column', padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                  <i className="fas fa-robot"></i>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem' }}>AI Creator Agent</h3>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Generate drafts, headlines, and polish articles</span>
                </div>
              </div>
              <button onClick={() => setAiModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer', color: 'var(--text-muted)' }}>&times;</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', flex: 1, paddingRight: '6px' }}>
              {/* Task Selector */}
              <div className="editor-option-group">
                <label className="form-label">Select AI Agent Task</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {[
                    { id: 'generate_article', label: '🚀 Draft Article', icon: 'fa-file-alt' },
                    { id: 'generate_headlines', label: '💡 Catchy Headlines', icon: 'fa-heading' },
                    { id: 'improve_text', label: '✨ Enhance Tone', icon: 'fa-magic' },
                    { id: 'summarize', label: '📝 SEO Summary', icon: 'fa-compress-alt' },
                    { id: 'fix_grammar', label: '🔍 Fix Grammar', icon: 'fa-check-double' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`category-tab ${aiTask === t.id ? 'active' : ''}`}
                      onClick={() => setAiTask(t.id)}
                      style={{ justifyContent: 'flex-start' }}
                    >
                      <i className={`fas ${t.icon}`} style={{ marginRight: '6px' }}></i> {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Prompt Input */}
              <div className="editor-option-group">
                <label className="form-label">Topic Prompt / Instructions</label>
                <textarea
                  className="editor-input"
                  style={{ height: '80px', resize: 'vertical' }}
                  placeholder="e.g. Write a comprehensive guide on building REST APIs with Node.js & MongoDB in 2026..."
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                />
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none', padding: '12px' }}
                onClick={handleRunAiAgent}
                disabled={aiLoading}
              >
                {aiLoading ? <i className="fas fa-spinner fa-spin"></i> : <><i className="fas fa-wand-magic-sparkles"></i> Generate with AI Agent</>}
              </button>

              {/* AI Output Result Box */}
              {aiResult && (
                <div style={{ marginTop: '12px', background: 'var(--background)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <strong style={{ fontSize: '0.88rem', color: 'var(--primary)' }}>AI Output Result:</strong>
                    <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '0.78rem' }} onClick={handleApplyAiResult}>
                      <i className="fas fa-check"></i> {aiTask === 'generate_headlines' ? 'Apply Title' : 'Insert into Editor'}
                    </button>
                  </div>
                  <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '0.88rem', color: 'var(--text)', maxHeight: '200px', overflowY: 'auto' }}>
                    {aiResult}
                  </pre>
                  {aiNote && (
                    <span style={{ display: 'block', marginTop: '8px', fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                      <i className="fas fa-info-circle"></i> {aiNote}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    </div>
  );
}
