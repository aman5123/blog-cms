// AISidebar.jsx - Full-featured AI Writing Assistant Sidebar for React
import React, { useState, useEffect, useRef, useCallback } from 'react';
import api from '../services/api';

// ─── Markdown-to-HTML simple formatter ───────────────────────────────────────
function formatMarkdown(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^#{1,3}\s+(.+)$/gm, (_, h) => `<strong>${h}</strong>`)
    .replace(/^- (.+)$/gm, '• $1')
    .replace(/\n/g, '<br>');
}

// ─── Article Parser ──────────────────────────────────────────────────────────
function parseArticlePayload(text) {
  if (!text) return { title: '', content: '', tags: [] };

  // 1. Extract Title
  let title = '';
  const h2Match = text.match(/<h2[^>]*>(.*?)<\/h2>/i);
  const hashMatch = text.match(/^#+\s*(?:Title:?\s*)?(.*)$/m);
  if (h2Match) {
    title = h2Match[1].replace(/<[^>]*>/g, '').trim();
  } else if (hashMatch) {
    title = hashMatch[1].trim();
  }

  // 2. Extract Tags
  let tags = [];
  const tagMatch = text.match(/Tags?:?\s*([^\n<]+)/i);
  if (tagMatch) {
    tags = tagMatch[1]
      .split(',')
      .map(t => t.trim().replace(/^[-*•#\s]+/, '').replace(/<\/?[^>]+(>|$)/g, ''))
      .filter(Boolean);
  }

  return { title, content: text, tags };
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="ais-typing">
      <span />
      <span />
      <span />
    </div>
  );
}

// ─── Chat Message ─────────────────────────────────────────────────────────────
function ChatMessage({ role, content, onApplyArticle }) {
  const isAI = role === 'ai';
  const hasArticle = isAI && (content.includes('<h2>') || content.includes('<p>') || content.includes('Tags:'));
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`ais-msg ais-msg-${role}`}>
      <div className="ais-avatar">{isAI ? '✦' : '👤'}</div>
      <div style={{ maxWidth: '85%', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          className="ais-bubble"
          dangerouslySetInnerHTML={{ __html: formatMarkdown(content) }}
        />
        {hasArticle && (
          <div style={{ display: 'flex', gap: 8, paddingLeft: 4, flexWrap: 'wrap' }}>
            <button
              onClick={() => onApplyArticle(content)}
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: 'white', border: 'none', borderRadius: 6,
                padding: '5px 12px', fontSize: '11.5px', fontWeight: 600,
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5,
                boxShadow: '0 2px 8px rgba(99,102,241,0.3)',
              }}
            >
              <i className="fas fa-file-import" /> Apply to Editor
            </button>
            <button
              onClick={handleCopy}
              style={{
                background: 'var(--surface)', color: 'var(--text)',
                border: '1px solid var(--border)', borderRadius: 6,
                padding: '5px 10px', fontSize: '11px', cursor: 'pointer',
              }}
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main AISidebar Component ─────────────────────────────────────────────────
export default function AISidebar({
  isOpen,
  onClose,
  editorTitle = '',
  editorContent = '',
  onApplyContent,
  onApplyTitle,
  onApplyTags,
}) {
  const [activeTab, setActiveTab] = useState('chat');
  const [chatMessages, setChatMessages] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Settings & Provider state
  const [showSettings, setShowSettings] = useState(false);
  const [customKey, setCustomKey] = useState(() => localStorage.getItem('cms_custom_ai_key') || '');
  const [selectedProvider, setSelectedProvider] = useState(() => localStorage.getItem('cms_ai_provider') || 'auto');

  // Writer tab state
  const [writerTopic, setWriterTopic] = useState('');
  const [writerTone, setWriterTone] = useState('professional');
  const [writerInstructions, setWriterInstructions] = useState('');
  const [writerLoading, setWriterLoading] = useState(false);
  const [writerResult, setWriterResult] = useState(null);
  const [writerStep, setWriterStep] = useState(0); // 0=idle, 1=outline, 2=draft, 3=refine, 4=done

  // Tools tab state
  const [toolsInput, setToolsInput] = useState('');
  const [toolsLoading, setToolsLoading] = useState(false);
  const [toolsResult, setToolsResult] = useState('');

  // Headlines tab state
  const [headlinesTopic, setHeadlinesTopic] = useState('');
  const [headlinesLoading, setHeadlinesLoading] = useState(false);
  const [headlines, setHeadlines] = useState([]);

  const chatEndRef = useRef(null);
  const chatInputRef = useRef(null);

  const saveCustomKey = (key) => {
    setCustomKey(key);
    if (key) localStorage.setItem('cms_custom_ai_key', key);
    else localStorage.removeItem('cms_custom_ai_key');
  };

  const saveProvider = (p) => {
    setSelectedProvider(p);
    localStorage.setItem('cms_ai_provider', p);
  };

  const handleApplyArticle = (rawContent, explicitKeywords = null, explicitTitle = null) => {
    const parsed = parseArticlePayload(rawContent);
    const finalTitle = explicitTitle || parsed.title || writerTopic || '';
    const finalContent = parsed.content;
    const finalTags = (explicitKeywords && explicitKeywords.length > 0) ? explicitKeywords : parsed.tags;

    if (onApplyTitle && finalTitle) onApplyTitle(finalTitle);
    if (onApplyContent && finalContent) onApplyContent(finalContent);
    if (onApplyTags && finalTags && finalTags.length > 0) onApplyTags(finalTags);

    // Save backup to sessionStorage for editor
    sessionStorage.setItem(
      'ai_generated_article',
      JSON.stringify({ title: finalTitle, content: finalContent, keywords: finalTags })
    );

    onClose();

    // If onApplyContent was not provided (e.g. user is on home/public page), navigate to editor
    if (!onApplyContent) {
      window.location.href = '/admin/editor';
    }
  };

  // Show welcome message on first open
  useEffect(() => {
    if (isOpen && chatMessages.length === 0) {
      setChatMessages([{
        role: 'ai',
        content: `👋 Hi! I'm your **AI Writing Assistant** powered by **Google Gemini & Groq** with **LangChain & LangGraph**.\n\nI can help you:\n- 💡 Brainstorm article ideas & research\n- ✍️ Generate full comprehensive articles (LangGraph 3-step pipeline)\n- 🔧 Polish drafts, fix grammar, or summarize for SEO\n- 📰 Craft high-converting headlines\n\nWhat article or topic would you like to write about?`
      }]);
    }
  }, [isOpen]);

  // Scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  // Pre-fill tools input with editor content
  useEffect(() => {
    if (activeTab === 'tools' && editorContent && !toolsInput) {
      const plainText = editorContent.replace(/<[^>]*>/g, '').substring(0, 500);
      setToolsInput(plainText);
    }
  }, [activeTab, editorContent]);

  // Pre-fill writer with editor title
  useEffect(() => {
    if (activeTab === 'writer' && editorTitle && !writerTopic) {
      setWriterTopic(editorTitle);
    }
  }, [activeTab, editorTitle]);

  const sendChat = useCallback(async () => {
    const msg = chatInput.trim();
    if (!msg || isTyping) return;

    const userMsg = { role: 'user', content: msg };
    setChatMessages(prev => [...prev, userMsg]);
    const newHistory = [...chatHistory, { role: 'user', content: msg }];
    setChatHistory(newHistory);
    setChatInput('');
    setIsTyping(true);

    try {
      const res = await api.post('/ai/chat', {
        task: 'chat',
        prompt: msg,
        history: newHistory.slice(-10),
        apiKey: customKey || undefined,
        provider: selectedProvider !== 'auto' ? selectedProvider : undefined,
      });

      const reply = typeof res.data.result === 'string'
        ? res.data.result
        : JSON.stringify(res.data.result);

      const aiMsg = { role: 'ai', content: reply };
      setChatMessages(prev => [...prev, aiMsg]);
      setChatHistory(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      setChatMessages(prev => [...prev, {
        role: 'ai',
        content: `⚠️ Error: ${err.response?.data?.message || err.message}. Make sure the backend server is running.`
      }]);
    } finally {
      setIsTyping(false);
    }
  }, [chatInput, chatHistory, isTyping]);

  const handleChatKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChat();
    }
  };

  const useSuggestion = (suggestion) => {
    setChatInput(suggestion);
    chatInputRef.current?.focus();
  };

  const generateArticle = async () => {
    if (!writerTopic.trim()) return;
    setWriterLoading(true);
    setWriterResult(null);
    setWriterStep(1);

    // Simulate LangGraph steps
    const stepTimer = setInterval(() => {
      setWriterStep(prev => prev < 3 ? prev + 1 : prev);
    }, 4500);

    try {
      const fullTopic = writerInstructions
        ? `${writerTopic}. Additional notes: ${writerInstructions}`
        : writerTopic;

      const res = await api.post('/ai/assistant', {
        task: 'generate_article',
        prompt: fullTopic,
        tone: writerTone,
        apiKey: customKey || undefined,
        provider: selectedProvider !== 'auto' ? selectedProvider : undefined,
      });

      clearInterval(stepTimer);
      setWriterStep(4);

      const data = res.data;
      const result = data.result;

      if (typeof result === 'object' && result.article) {
        setWriterResult(result);
      } else {
        setWriterResult({ article: typeof result === 'string' ? result : JSON.stringify(result), keywords: [] });
      }
    } catch (err) {
      clearInterval(stepTimer);
      setWriterStep(0);
      setWriterResult({ error: err.response?.data?.message || err.message });
    } finally {
      setWriterLoading(false);
    }
  };

  const runTool = async (task) => {
    if (!toolsInput.trim() && task !== 'summarize') return;
    setToolsLoading(true);
    setToolsResult('');

    try {
      const res = await api.post('/ai/assistant', {
        task,
        prompt: toolsInput,
        currentContent: toolsInput || editorContent,
        currentTitle: editorTitle,
        section: toolsInput,
        apiKey: customKey || undefined,
        provider: selectedProvider !== 'auto' ? selectedProvider : undefined,
      });

      const result = res.data.result;
      setToolsResult(typeof result === 'string' ? result : JSON.stringify(result));
    } catch (err) {
      setToolsResult(`Error: ${err.response?.data?.message || err.message}`);
    } finally {
      setToolsLoading(false);
    }
  };

  const generateHeadlines = async () => {
    if (!headlinesTopic.trim()) return;
    setHeadlinesLoading(true);
    setHeadlines([]);

    try {
      const res = await api.post('/ai/chat', {
        task: 'generate_headlines',
        prompt: headlinesTopic,
        currentTitle: headlinesTopic,
        apiKey: customKey || undefined,
        provider: selectedProvider !== 'auto' ? selectedProvider : undefined,
      });

      const result = typeof res.data.result === 'string' ? res.data.result : '';
      const lines = result.split('\n')
        .map(l => l.trim())
        .filter(l => l && /^\d+\./.test(l))
        .map(l => l.replace(/^\d+\.\s*/, ''));

      setHeadlines(lines);
    } catch (err) {
      setHeadlines([`Error: ${err.response?.data?.message || err.message}`]);
    } finally {
      setHeadlinesLoading(false);
    }
  };

  const stepLabels = [
    { label: 'Creating article outline…', icon: 'fa-sitemap' },
    { label: 'Writing full draft…', icon: 'fa-pen' },
    { label: 'Polishing & refining…', icon: 'fa-magic' },
  ];

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.3)',
          zIndex: 1098,
          backdropFilter: 'blur(2px)',
        }}
        onClick={onClose}
      />

      {/* Sidebar Panel */}
      <div style={{
        position: 'fixed',
        top: 0, right: 0,
        width: '420px',
        height: '100vh',
        background: 'var(--surface)',
        borderLeft: '1px solid var(--border)',
        boxShadow: '-8px 0 40px rgba(0,0,0,0.18)',
        zIndex: 1099,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'inherit',
        animation: 'slideInRight 0.3s cubic-bezier(0.4,0,0.2,1)',
      }}>

        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          color: 'white',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: 38, height: 38,
              background: 'rgba(255,255,255,0.2)',
              borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
            }}>✦</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px' }}>AI Writing Assistant</div>
              <div style={{ fontSize: '11px', opacity: 0.9 }}>LangChain · LangGraph · Gemini / Groq</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              onClick={() => setShowSettings(prev => !prev)}
              title="AI Settings & API Key"
              style={{
                background: showSettings ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.2)',
                border: 'none', color: 'white',
                width: 32, height: 32,
                borderRadius: 8, cursor: 'pointer',
                fontSize: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.2s',
              }}
            >
              <i className="fas fa-gear" />
            </button>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none', color: 'white',
                width: 32, height: 32,
                borderRadius: 8, cursor: 'pointer',
                fontSize: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >✕</button>
          </div>
        </div>

        {/* Collapsible AI Engine Settings */}
        {showSettings && (
          <div style={{
            background: 'var(--background)',
            borderBottom: '1px solid var(--border)',
            padding: '14px 18px',
            fontSize: '12px',
            display: 'flex', flexDirection: 'column', gap: '10px',
            animation: 'fadeInUp 0.2s ease',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, color: 'var(--text)' }}>AI Engine & API Key</span>
              <span style={{ fontSize: '11px', color: '#6366f1' }}>Efficient Token Caching Active</span>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 4 }}>
                Custom API Key (Gemini: AIza... / Groq: gsk_...)
              </label>
              <input
                type="password"
                placeholder="Leave blank to use server .env key..."
                value={customKey}
                onChange={e => saveCustomKey(e.target.value)}
                style={{
                  width: '100%', boxSizing: 'border-box',
                  padding: '7px 10px', borderRadius: 6,
                  border: '1px solid var(--border)',
                  background: 'var(--surface)', color: 'var(--text)',
                  fontSize: '12px', outline: 'none',
                }}
              />
              <span style={{ display: 'block', fontSize: '10.5px', color: 'var(--text-muted)', marginTop: 3 }}>
                Keys starting with <code>AIza</code> route to Google Gemini 1.5 Flash.
              </span>
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Provider:</span>
              {[
                { id: 'auto', label: 'Auto (Best)' },
                { id: 'gemini', label: 'Gemini' },
                { id: 'groq', label: 'Groq' },
              ].map(p => (
                <button
                  key={p.id}
                  onClick={() => saveProvider(p.id)}
                  style={{
                    padding: '3px 8px', borderRadius: 4,
                    border: '1px solid var(--border)',
                    background: selectedProvider === p.id ? '#6366f1' : 'var(--surface)',
                    color: selectedProvider === p.id ? 'white' : 'var(--text)',
                    fontSize: '11px', cursor: 'pointer',
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tabs */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border)',
          background: 'var(--surface)',
          flexShrink: 0,
        }}>
          {[
            { id: 'chat', icon: 'fa-comments', label: 'Chat' },
            { id: 'writer', icon: 'fa-pen-nib', label: 'Writer' },
            { id: 'tools', icon: 'fa-tools', label: 'Tools' },
            { id: 'headlines', icon: 'fa-heading', label: 'Titles' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1, padding: '11px 4px',
                border: 'none', background: 'transparent',
                color: activeTab === tab.id ? '#6366f1' : 'var(--text-muted)',
                fontSize: '11px', fontWeight: 600, cursor: 'pointer',
                borderBottom: `2px solid ${activeTab === tab.id ? '#6366f1' : 'transparent'}`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                transition: 'all 0.2s',
              }}
            >
              <i className={`fas ${tab.icon}`} style={{ fontSize: 14 }} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

          {/* ── CHAT TAB ───────────────────────────────── */}
          {activeTab === 'chat' && (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              {/* Suggestion chips */}
              {chatMessages.length <= 1 && (
                <div style={{ padding: '12px 16px 0', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {[
                    '💡 Give me 5 blog article ideas for a tech blog',
                    '✍️ How can I improve my writing style?',
                    '🔍 What are the best SEO tips for 2026?',
                    '📝 Write an intro about AI in web development',
                  ].map((s, i) => (
                    <button
                      key={i}
                      onClick={() => useSuggestion(s)}
                      style={{
                        background: 'rgba(99,102,241,0.08)',
                        color: '#6366f1',
                        border: '1px solid rgba(99,102,241,0.2)',
                        borderRadius: 20, padding: '5px 12px',
                        fontSize: 12, cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >{s}</button>
                  ))}
                </div>
              )}

              {/* Messages */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {chatMessages.map((msg, i) => (
                  <ChatMessage
                    key={i}
                    role={msg.role}
                    content={msg.content}
                    onApplyArticle={(content) => handleApplyArticle(content)}
                  />
                ))}
                {isTyping && (
                  <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 14, flexShrink: 0 }}>✦</div>
                    <div style={{ background: 'var(--background)', padding: '12px 14px', borderRadius: '4px 12px 12px 12px' }}>
                      <TypingIndicator />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Input */}
              <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                <textarea
                  ref={chatInputRef}
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  onKeyDown={handleChatKeyDown}
                  placeholder="Ask me anything about writing..."
                  rows={1}
                  style={{
                    flex: 1, border: '1px solid var(--border)', borderRadius: 10,
                    padding: '10px 14px', fontSize: 13.5, resize: 'none',
                    maxHeight: 100, lineHeight: 1.5,
                    background: 'var(--background)', color: 'var(--text)',
                    outline: 'none', fontFamily: 'inherit',
                  }}
                />
                <button
                  onClick={sendChat}
                  disabled={isTyping || !chatInput.trim()}
                  style={{
                    width: 40, height: 40,
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    color: 'white', border: 'none', borderRadius: 10,
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 15, flexShrink: 0,
                    opacity: isTyping || !chatInput.trim() ? 0.5 : 1,
                  }}
                >
                  <i className="fas fa-paper-plane" />
                </button>
              </div>
            </div>
          )}

          {/* ── WRITER TAB ─────────────────────────────── */}
          {activeTab === 'writer' && (
            <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <AiField label="Article Topic / Title">
                <input
                  type="text"
                  value={writerTopic}
                  onChange={e => setWriterTopic(e.target.value)}
                  placeholder="e.g., How AI is changing web development in 2026"
                  style={inputStyle}
                />
              </AiField>

              <AiField label="Writing Tone">
                <select value={writerTone} onChange={e => setWriterTone(e.target.value)} style={inputStyle}>
                  <option value="professional">Professional & Authoritative</option>
                  <option value="conversational">Conversational & Friendly</option>
                  <option value="technical">Technical & Detailed</option>
                  <option value="educational">Educational & Beginner-Friendly</option>
                  <option value="exciting">Exciting & Engaging</option>
                </select>
              </AiField>

              <AiField label="Additional Instructions (optional)">
                <textarea
                  value={writerInstructions}
                  onChange={e => setWriterInstructions(e.target.value)}
                  placeholder="e.g., Include code examples, focus on React, target beginners..."
                  rows={2}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </AiField>

              {/* LangGraph Progress Steps */}
              {writerLoading && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {stepLabels.map((step, i) => {
                    const stepNum = i + 1;
                    const isDone = writerStep > stepNum;
                    const isActive = writerStep === stepNum;
                    return (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        fontSize: 12.5,
                        color: isDone ? '#22c55e' : isActive ? '#6366f1' : 'var(--text-muted)',
                        opacity: isDone || isActive ? 1 : 0.4,
                        transition: 'all 0.3s',
                      }}>
                        <div style={{
                          width: 24, height: 24, borderRadius: '50%',
                          background: isDone ? 'rgba(34,197,94,0.15)' : isActive ? 'rgba(99,102,241,0.15)' : 'rgba(100,116,139,0.1)',
                          color: isDone ? '#22c55e' : isActive ? '#6366f1' : '#64748b',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 11, flexShrink: 0,
                        }}>
                          {isDone ? '✓' : <i className={`fas ${step.icon}`} />}
                        </div>
                        {step.label}
                        {isActive && <i className="fas fa-spinner fa-spin" style={{ marginLeft: 'auto', fontSize: 12 }} />}
                      </div>
                    );
                  })}
                </div>
              )}

              <button
                onClick={generateArticle}
                disabled={writerLoading || !writerTopic.trim()}
                style={{
                  ...primaryBtnStyle,
                  opacity: writerLoading || !writerTopic.trim() ? 0.6 : 1,
                }}
              >
                {writerLoading
                  ? <><i className="fas fa-spinner fa-spin" /> Generating…</>
                  : <><i className="fas fa-wand-magic-sparkles" /> Generate Full Article</>}
              </button>

              {/* Writer Output */}
              {writerResult && !writerResult.error && (
                <div style={outputContainerStyle}>
                  <div style={outputHeaderStyle}>
                    <div style={{ color: '#6366f1', fontWeight: 700, fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <i className="fas fa-check-circle" /> Article Generated
                      <span style={{ fontSize: 10, background: 'rgba(99,102,241,0.1)', padding: '1px 8px', borderRadius: 10 }}>LangGraph ✦</span>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <OutlineBtn onClick={() => navigator.clipboard.writeText(writerResult.article || '')} label="Copy HTML" />
                      <OutlineBtn
                        onClick={() => handleApplyArticle(writerResult.article || '', writerResult.keywords, writerTopic)}
                        label="Use in Editor"
                        filled
                      />
                    </div>
                  </div>
                  {writerResult.keywords?.length > 0 && (
                    <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)' }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#6366f1', marginBottom: 6 }}>KEYWORDS</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {writerResult.keywords.map((k, i) => (
                          <span key={i} style={{ background: 'rgba(99,102,241,0.1)', color: '#6366f1', border: '1px solid rgba(99,102,241,0.25)', borderRadius: 20, padding: '2px 10px', fontSize: 12 }}>{k}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div
                    style={{ padding: 14, fontSize: 13, lineHeight: 1.7, maxHeight: 280, overflowY: 'auto', color: 'var(--text)' }}
                    dangerouslySetInnerHTML={{ __html: writerResult.article || '' }}
                  />
                </div>
              )}

              {writerResult?.error && (
                <div style={{ padding: 12, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, color: '#dc2626', fontSize: 13 }}>
                  <strong>Error:</strong> {writerResult.error}
                </div>
              )}
            </div>
          )}

          {/* ── TOOLS TAB ──────────────────────────────── */}
          {activeTab === 'tools' && (
            <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>Quick AI tools to improve your existing content.</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[
                  { task: 'improve_text', icon: 'fa-sparkles', label: 'Improve Text', color: '#f59e0b' },
                  { task: 'fix_grammar', icon: 'fa-spell-check', label: 'Fix Grammar', color: '#22c55e' },
                  { task: 'summarize', icon: 'fa-compress-alt', label: 'Summarize', color: '#0ea5e9' },
                  { task: 'expand_section', icon: 'fa-expand-alt', label: 'Expand', color: '#8b5cf6' },
                ].map(tool => (
                  <button
                    key={tool.task}
                    onClick={() => runTool(tool.task)}
                    disabled={toolsLoading}
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                      padding: '12px 8px', borderRadius: 10,
                      border: '1px solid var(--border)', background: 'var(--surface)',
                      cursor: 'pointer', fontSize: 12, fontWeight: 600,
                      color: 'var(--text-secondary)', transition: 'all 0.2s',
                    }}
                  >
                    <i className={`fas ${tool.icon}`} style={{ fontSize: 18, color: tool.color }} />
                    {tool.label}
                  </button>
                ))}
              </div>

              <AiField label="Your Text / Instructions">
                <textarea
                  value={toolsInput}
                  onChange={e => setToolsInput(e.target.value)}
                  placeholder="Paste your text here, or type instructions..."
                  rows={4}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </AiField>

              {toolsLoading && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-muted)', fontSize: 13 }}>
                  <i className="fas fa-spinner fa-spin" style={{ color: '#6366f1' }} /> Processing with AI…
                </div>
              )}

              {toolsResult && (
                <div style={outputContainerStyle}>
                  <div style={outputHeaderStyle}>
                    <div style={{ color: '#6366f1', fontWeight: 700, fontSize: 12 }}>✦ AI Result</div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <OutlineBtn onClick={() => navigator.clipboard.writeText(toolsResult)} label="Copy" />
                      <OutlineBtn
                        onClick={() => { onApplyContent && onApplyContent(toolsResult); }}
                        label="Apply to Editor"
                        filled
                      />
                    </div>
                  </div>
                  <div
                    style={{ padding: 14, fontSize: 13, lineHeight: 1.7, maxHeight: 250, overflowY: 'auto', color: 'var(--text)', whiteSpace: 'pre-wrap' }}
                    dangerouslySetInnerHTML={{ __html: formatMarkdown(toolsResult) }}
                  />
                </div>
              )}
            </div>
          )}

          {/* ── HEADLINES TAB ──────────────────────────── */}
          {activeTab === 'headlines' && (
            <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <AiField label="Topic or Niche">
                <input
                  type="text"
                  value={headlinesTopic}
                  onChange={e => setHeadlinesTopic(e.target.value)}
                  placeholder="e.g., React performance optimization, AI tools for writers…"
                  style={inputStyle}
                  onKeyDown={e => e.key === 'Enter' && generateHeadlines()}
                />
              </AiField>

              <button
                onClick={generateHeadlines}
                disabled={headlinesLoading || !headlinesTopic.trim()}
                style={{ ...primaryBtnStyle, opacity: headlinesLoading || !headlinesTopic.trim() ? 0.6 : 1 }}
              >
                {headlinesLoading
                  ? <><i className="fas fa-spinner fa-spin" /> Generating…</>
                  : <><i className="fas fa-wand-magic-sparkles" /> Generate 5 Headlines</>}
              </button>

              {headlines.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {headlines.map((line, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        navigator.clipboard.writeText(line);
                        onApplyTitle && onApplyTitle(line);
                      }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '10px 12px', border: '1px solid var(--border)',
                        borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s',
                        background: 'var(--surface)',
                      }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = '#6366f1'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    >
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#6366f1', opacity: 0.6, flexShrink: 0 }}>#{i + 1}</span>
                      <span style={{ fontSize: 13, lineHeight: 1.4, flex: 1, color: 'var(--text)' }}>{line}</span>
                      <i className="fas fa-copy" style={{ color: '#6366f1', fontSize: 13, opacity: 0.5 }} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .ais-msg { display: flex; gap: 10px; animation: fadeInUp 0.3s ease; }
        .ais-msg-user { flex-direction: row-reverse; }
        .ais-avatar {
          width: 32px; height: 32px; border-radius: 50%; display: flex;
          align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0;
        }
        .ais-msg-ai .ais-avatar { background: linear-gradient(135deg,#6366f1,#8b5cf6); color: white; }
        .ais-msg-user .ais-avatar { background: linear-gradient(135deg,#0ea5e9,#0284c7); color: white; }
        .ais-bubble {
          max-width: 82%; padding: 10px 14px; border-radius: 12px;
          font-size: 13.5px; line-height: 1.65;
        }
        .ais-msg-ai .ais-bubble { background: var(--background); color: var(--text); border-radius: 4px 12px 12px 12px; }
        .ais-msg-user .ais-bubble { background: linear-gradient(135deg,#6366f1,#8b5cf6); color: white; border-radius: 12px 4px 12px 12px; }
        .ais-bubble code { background: rgba(0,0,0,0.1); padding: 1px 4px; border-radius: 3px; font-family: monospace; font-size: 12px; }
        .ais-typing { display: flex; gap: 4px; padding: 4px 0; }
        .ais-typing span {
          width: 7px; height: 7px; background: #6366f1; border-radius: 50%;
          animation: typingBounce 1.4s infinite;
        }
        .ais-typing span:nth-child(2) { animation-delay: 0.2s; }
        .ais-typing span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes typingBounce {
          0%,60%,100% { transform: translateY(0); opacity: 0.5; }
          30% { transform: translateY(-6px); opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}

// ─── Helper Sub-components ───────────────────────────────────────────────────
function AiField({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        {label}
      </label>
      {children}
    </div>
  );
}

function OutlineBtn({ onClick, label, filled }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
        border: '1px solid rgba(99,102,241,0.3)',
        background: filled ? '#6366f1' : 'var(--surface)',
        color: filled ? 'white' : '#6366f1',
      }}
    >
      {label}
    </button>
  );
}

// Shared styles
const inputStyle = {
  border: '1px solid var(--border)', borderRadius: 8,
  padding: '10px 12px', fontSize: 13.5,
  background: 'var(--background)', color: 'var(--text)',
  outline: 'none', width: '100%', boxSizing: 'border-box',
  fontFamily: 'inherit', transition: 'border-color 0.2s',
};

const primaryBtnStyle = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
  padding: '12px 16px', borderRadius: 10, border: 'none',
  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  color: 'white', fontSize: 14, fontWeight: 600, cursor: 'pointer',
  boxShadow: '0 4px 15px rgba(99,102,241,0.3)', transition: 'all 0.2s',
  width: '100%',
};

const outputContainerStyle = {
  border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden',
};

const outputHeaderStyle = {
  background: 'rgba(99,102,241,0.06)', padding: '10px 14px',
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  borderBottom: '1px solid var(--border)',
};
