// ai-sidebar.js - AI Writing Assistant Sidebar
// Works both on the public blog (guest chat) and in the editor (full features)

const API_BASE = window.location.hostname === 'localhost'
  ? 'http://localhost:5000/api'
  : '/api';

class AISidebar {
  constructor() {
    this.isOpen = false;
    this.activeTab = 'chat';
    this.chatHistory = [];
    this.isLoading = false;
    this.currentUser = null;
    this.streamBuffer = '';

    this.init();
  }

  async init() {
    // Load user session if available
    try {
      const session = localStorage.getItem('cms_session');
      this.currentUser = session ? JSON.parse(session) : null;
    } catch {}

    this.injectStyles();
    this.renderSidebar();
    this.bindEvents();
    this.showWelcomeMessage();
  }

  injectStyles() {
    if (!document.getElementById('ai-sidebar-styles')) {
      const link = document.createElement('link');
      link.id = 'ai-sidebar-styles';
      link.rel = 'stylesheet';
      link.href = '/css/ai-sidebar.css';
      document.head.appendChild(link);
    }
  }

  renderSidebar() {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.id = 'ai-sidebar-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(overlay);

    // Create toggle button
    const toggle = document.createElement('button');
    toggle.id = 'ai-sidebar-toggle';
    toggle.setAttribute('aria-label', 'Open AI Writing Assistant');
    toggle.innerHTML = `<span class="ai-toggle-icon">✦</span>AI`;
    document.body.appendChild(toggle);

    // Create sidebar
    const sidebar = document.createElement('div');
    sidebar.id = 'ai-sidebar';
    sidebar.setAttribute('role', 'complementary');
    sidebar.setAttribute('aria-label', 'AI Writing Assistant');
    sidebar.innerHTML = this.getSidebarHTML();
    document.body.appendChild(sidebar);
  }

  getSidebarHTML() {
    return `
      <!-- Header -->
      <div class="ai-sidebar-header">
        <div class="ai-sidebar-title">
          <div class="ai-logo">✦</div>
          <div>
            <h3>AI Writing Assistant</h3>
            <p>Powered by LangChain + Groq</p>
          </div>
        </div>
        <button class="ai-sidebar-close" id="ai-close-btn" aria-label="Close">✕</button>
      </div>

      <!-- Tabs -->
      <div class="ai-sidebar-tabs" role="tablist">
        <button class="ai-tab-btn active" data-tab="chat" role="tab" aria-selected="true">
          <i class="fas fa-comments"></i> Chat
        </button>
        <button class="ai-tab-btn" data-tab="writer" role="tab" aria-selected="false">
          <i class="fas fa-pen-nib"></i> Writer
        </button>
        <button class="ai-tab-btn" data-tab="tools" role="tab" aria-selected="false">
          <i class="fas fa-tools"></i> Tools
        </button>
        <button class="ai-tab-btn" data-tab="headlines" role="tab" aria-selected="false">
          <i class="fas fa-heading"></i> Titles
        </button>
      </div>

      <!-- Content -->
      <div class="ai-sidebar-content">

        <!-- CHAT TAB -->
        <div class="ai-panel active" id="panel-chat" role="tabpanel">
          <div class="ai-suggestions" id="chat-suggestions">
            <button class="ai-suggestion-chip">💡 Article ideas</button>
            <button class="ai-suggestion-chip">✍️ Improve my writing</button>
            <button class="ai-suggestion-chip">🔍 SEO tips</button>
            <button class="ai-suggestion-chip">📝 Write an intro</button>
            <button class="ai-suggestion-chip">🏷️ Tag suggestions</button>
          </div>
          <div class="ai-chat-messages" id="chat-messages"></div>
          <div class="ai-chat-input-area">
            <textarea
              class="ai-chat-input"
              id="chat-input"
              placeholder="Ask me anything about writing, ideas, or your article..."
              rows="1"
              aria-label="Chat message"
            ></textarea>
            <button class="ai-chat-send" id="chat-send" aria-label="Send message">
              <i class="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>

        <!-- WRITER TAB -->
        <div class="ai-panel" id="panel-writer" role="tabpanel">
          <div class="ai-writer-content" id="writer-content">
            <div class="ai-form-group">
              <label class="ai-form-label">Article Topic / Title</label>
              <input
                type="text"
                class="ai-form-input"
                id="writer-topic"
                placeholder="e.g., How AI is changing web development in 2026"
              />
            </div>
            <div class="ai-form-group">
              <label class="ai-form-label">Writing Tone</label>
              <select class="ai-form-select" id="writer-tone">
                <option value="professional">Professional & Authoritative</option>
                <option value="conversational">Conversational & Friendly</option>
                <option value="technical">Technical & Detailed</option>
                <option value="educational">Educational & Beginner-Friendly</option>
                <option value="exciting">Exciting & Engaging</option>
              </select>
            </div>
            <div class="ai-form-group">
              <label class="ai-form-label">Additional Instructions (optional)</label>
              <textarea
                class="ai-form-textarea"
                id="writer-instructions"
                placeholder="e.g., Include code examples, focus on React, target beginners..."
                rows="2"
              ></textarea>
            </div>

            <!-- Progress Steps (shown during generation) -->
            <div class="ai-progress-steps" id="writer-progress" style="display:none;">
              <div class="ai-progress-step" id="step-outline">
                <div class="ai-step-icon"><i class="fas fa-sitemap"></i></div>
                <span>Creating article outline…</span>
              </div>
              <div class="ai-progress-step" id="step-draft">
                <div class="ai-step-icon"><i class="fas fa-pen"></i></div>
                <span>Writing full draft…</span>
              </div>
              <div class="ai-progress-step" id="step-refine">
                <div class="ai-step-icon"><i class="fas fa-magic"></i></div>
                <span>Polishing & refining…</span>
              </div>
            </div>

            <button class="ai-action-btn primary" id="btn-generate-article">
              <i class="fas fa-wand-magic-sparkles"></i> Generate Full Article
            </button>

            <div id="writer-output"></div>
          </div>
        </div>

        <!-- TOOLS TAB -->
        <div class="ai-panel" id="panel-tools" role="tabpanel">
          <div class="ai-writer-content">
            <p style="font-size:13px; color:var(--text-secondary,#64748b); margin-bottom:4px;">
              Quick AI tools to improve your existing content.
            </p>

            <div class="ai-quick-actions">
              <button class="ai-quick-btn" id="btn-improve">
                <i class="fas fa-sparkles" style="color:#f59e0b;"></i>
                Improve Text
              </button>
              <button class="ai-quick-btn" id="btn-grammar">
                <i class="fas fa-spell-check" style="color:#22c55e;"></i>
                Fix Grammar
              </button>
              <button class="ai-quick-btn" id="btn-summarize">
                <i class="fas fa-compress-alt" style="color:#0ea5e9;"></i>
                Summarize
              </button>
              <button class="ai-quick-btn" id="btn-expand">
                <i class="fas fa-expand-alt" style="color:#8b5cf6;"></i>
                Expand
              </button>
            </div>

            <div class="ai-form-group" style="margin-top:8px;">
              <label class="ai-form-label">Your Text / Instructions</label>
              <textarea
                class="ai-form-textarea"
                id="tools-input"
                placeholder="Paste your text here, or type instructions for the selected tool..."
                rows="4"
              ></textarea>
            </div>

            <div id="tools-output"></div>
          </div>
        </div>

        <!-- HEADLINES TAB -->
        <div class="ai-panel" id="panel-headlines" role="tabpanel">
          <div class="ai-writer-content">
            <div class="ai-form-group">
              <label class="ai-form-label">Topic or Niche</label>
              <input
                type="text"
                class="ai-form-input"
                id="headlines-topic"
                placeholder="e.g., React performance optimization, AI tools for writers..."
              />
            </div>
            <button class="ai-action-btn primary" id="btn-generate-headlines">
              <i class="fas fa-wand-magic-sparkles"></i> Generate 5 Headlines
            </button>
            <div id="headlines-output"></div>
          </div>
        </div>

      </div>
    `;
  }

  bindEvents() {
    // Toggle sidebar
    document.getElementById('ai-sidebar-toggle').addEventListener('click', () => this.toggle());
    document.getElementById('ai-close-btn').addEventListener('click', () => this.close());
    document.getElementById('ai-sidebar-overlay').addEventListener('click', () => this.close());

    // Tab switching
    document.querySelectorAll('.ai-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        this.switchTab(tab);
      });
    });

    // Chat: Send on button click
    document.getElementById('chat-send').addEventListener('click', () => this.sendChat());

    // Chat: Send on Enter (Shift+Enter for newline)
    document.getElementById('chat-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendChat();
      }
    });

    // Auto-resize textarea
    document.getElementById('chat-input').addEventListener('input', (e) => {
      e.target.style.height = 'auto';
      e.target.style.height = Math.min(e.target.scrollHeight, 100) + 'px';
    });

    // Quick suggestion chips
    document.querySelectorAll('.ai-suggestion-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const input = document.getElementById('chat-input');
        input.value = chip.textContent.trim().replace(/^[^\s]+\s/, '');
        // Map chip to actual message
        const messages = {
          '💡 Article ideas': 'Give me 5 blog article ideas for a tech blog',
          '✍️ Improve my writing': 'How can I make my blog writing more engaging?',
          '🔍 SEO tips': 'What are the best SEO tips for blog articles in 2026?',
          '📝 Write an intro': 'Write an engaging introduction for a blog about AI in web development',
          '🏷️ Tag suggestions': 'What are good tags for a blog about React and TypeScript?',
        };
        input.value = messages[chip.textContent.trim()] || chip.textContent;
        input.focus();
      });
    });

    // Writer: Generate Article
    document.getElementById('btn-generate-article').addEventListener('click', () => this.generateArticle());

    // Tools buttons
    document.getElementById('btn-improve').addEventListener('click', () => this.runTool('improve_text'));
    document.getElementById('btn-grammar').addEventListener('click', () => this.runTool('fix_grammar'));
    document.getElementById('btn-summarize').addEventListener('click', () => this.runTool('summarize'));
    document.getElementById('btn-expand').addEventListener('click', () => this.runTool('expand_section'));

    // Headlines
    document.getElementById('btn-generate-headlines').addEventListener('click', () => this.generateHeadlines());

    // Keyboard shortcut: Ctrl+Shift+A to toggle
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        this.toggle();
      }
    });
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    document.getElementById('ai-sidebar').classList.add('open');
    document.getElementById('ai-sidebar-overlay').classList.add('visible');
    document.getElementById('ai-sidebar-toggle').style.display = 'none';
  }

  close() {
    this.isOpen = false;
    document.getElementById('ai-sidebar').classList.remove('open');
    document.getElementById('ai-sidebar-overlay').classList.remove('visible');
    document.getElementById('ai-sidebar-toggle').style.display = 'flex';
  }

  switchTab(tab) {
    this.activeTab = tab;

    document.querySelectorAll('.ai-tab-btn').forEach(btn => {
      const isActive = btn.dataset.tab === tab;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive);
    });

    document.querySelectorAll('.ai-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === `panel-${tab}`);
    });
  }

  showWelcomeMessage() {
    setTimeout(() => {
      this.addChatMessage('ai', `👋 Hi! I'm your AI Writing Assistant powered by **LangChain** and **Groq**.\n\nI can help you:\n- 💡 Brainstorm article ideas\n- ✍️ Generate full articles (3-step pipeline!)\n- 🔧 Improve, fix grammar, or summarize text\n- 📰 Create compelling headlines\n- 💬 Answer any writing questions\n\nWhat would you like to work on today?`);
    }, 500);
  }

  addChatMessage(role, content) {
    const container = document.getElementById('chat-messages');
    const isAI = role === 'ai';

    const msgEl = document.createElement('div');
    msgEl.className = `chat-message ${isAI ? 'ai' : 'user'}`;

    const formattedContent = this.formatMarkdown(content);

    msgEl.innerHTML = `
      <div class="chat-avatar">${isAI ? '✦' : '👤'}</div>
      <div class="chat-bubble">${formattedContent}</div>
    `;

    container.appendChild(msgEl);
    container.scrollTop = container.scrollHeight;

    // Hide suggestions after first user message
    if (role === 'user') {
      const suggestions = document.getElementById('chat-suggestions');
      if (suggestions) suggestions.style.display = 'none';
    }

    return msgEl;
  }

  formatMarkdown(text) {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/^#{1,3}\s+(.+)$/gm, (_, h) => `<strong>${h}</strong>`)
      .replace(/^- (.+)$/gm, '• $1')
      .replace(/\n/g, '<br>');
  }

  showTypingIndicator() {
    const container = document.getElementById('chat-messages');
    const typingEl = document.createElement('div');
    typingEl.className = 'chat-message ai';
    typingEl.id = 'typing-indicator';
    typingEl.innerHTML = `
      <div class="chat-avatar">✦</div>
      <div class="chat-bubble">
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    `;
    container.appendChild(typingEl);
    container.scrollTop = container.scrollHeight;
  }

  hideTypingIndicator() {
    const el = document.getElementById('typing-indicator');
    if (el) el.remove();
  }

  async sendChat() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    if (!message || this.isLoading) return;

    // Add user message
    this.addChatMessage('user', message);
    this.chatHistory.push({ role: 'user', content: message });
    input.value = '';
    input.style.height = 'auto';

    // Disable send button
    document.getElementById('chat-send').disabled = true;
    this.isLoading = true;
    this.showTypingIndicator();

    try {
      const response = await fetch(`${API_BASE}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          task: 'chat',
          prompt: message,
          history: this.chatHistory.slice(-10),
        }),
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      
      const data = await response.json();
      this.hideTypingIndicator();

      const reply = typeof data.result === 'string' ? data.result : JSON.stringify(data.result);
      this.chatHistory.push({ role: 'assistant', content: reply });
      this.addChatMessage('ai', reply);

    } catch (error) {
      this.hideTypingIndicator();
      this.addChatMessage('ai', `⚠️ Connection error: ${error.message}. Make sure the server is running on port 5000.`);
    } finally {
      document.getElementById('chat-send').disabled = false;
      this.isLoading = false;
    }
  }

  async generateArticle() {
    const topic = document.getElementById('writer-topic').value.trim();
    const tone = document.getElementById('writer-tone').value;
    const instructions = document.getElementById('writer-instructions').value.trim();

    if (!topic) {
      this.showAlert('writer-content', 'Please enter a topic or title first.', 'warning');
      document.getElementById('writer-topic').focus();
      return;
    }

    const btn = document.getElementById('btn-generate-article');
    const outputEl = document.getElementById('writer-output');
    const progressEl = document.getElementById('writer-progress');
    
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating…';
    outputEl.innerHTML = '';
    progressEl.style.display = 'flex';

    // Animate progress steps
    const steps = ['step-outline', 'step-draft', 'step-refine'];
    let stepIndex = 0;
    const stepTimer = setInterval(() => {
      if (stepIndex > 0) {
        document.getElementById(steps[stepIndex - 1])?.classList.remove('active');
        document.getElementById(steps[stepIndex - 1])?.classList.add('done');
      }
      if (stepIndex < steps.length) {
        document.getElementById(steps[stepIndex])?.classList.add('active');
        stepIndex++;
      }
    }, 4000);

    try {
      const fullTopic = instructions ? `${topic}. Additional notes: ${instructions}` : topic;
      
      const headers = { 'Content-Type': 'application/json' };
      const token = this.getAuthToken();
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const response = await fetch(`${API_BASE}/ai/assistant`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          task: 'generate_article',
          prompt: fullTopic,
          tone,
        }),
      });

      clearInterval(stepTimer);

      // Mark all steps done
      steps.forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.classList.remove('active'); el.classList.add('done'); }
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Failed to generate article');
      }

      const data = await response.json();
      const result = data.result;

      let articleHTML = '';
      let keywords = [];

      if (typeof result === 'object' && result.article) {
        articleHTML = result.article;
        keywords = result.keywords || [];
      } else if (typeof result === 'string') {
        articleHTML = result;
      }

      progressEl.style.display = 'none';

      outputEl.innerHTML = `
        <div class="ai-output-container">
          <div class="ai-output-header">
            <div class="ai-output-title">
              <i class="fas fa-check-circle"></i> Article Generated
              ${data.engine === 'langchain-groq' ? '<span style="font-size:10px; background:rgba(99,102,241,0.1); padding:2px 8px; border-radius:10px; margin-left:6px;">LangGraph ✦</span>' : ''}
            </div>
            <div class="ai-output-actions">
              <button class="ai-output-action-btn" id="btn-copy-article">Copy HTML</button>
              <button class="ai-output-action-btn" id="btn-use-article" style="background:#6366f1; color:white;">Use in Editor</button>
            </div>
          </div>
          ${keywords.length > 0 ? `
            <div style="padding:10px 14px; border-bottom:1px solid var(--border,rgba(0,0,0,0.08));">
              <div style="font-size:11px; font-weight:700; color:#6366f1; margin-bottom:6px;">SUGGESTED KEYWORDS</div>
              <div class="ai-keywords">
                ${keywords.map(k => `<span class="ai-keyword-tag">${k}</span>`).join('')}
              </div>
            </div>
          ` : ''}
          <div class="ai-output-body" id="article-preview">${articleHTML}</div>
        </div>
      `;

      // Copy button
      document.getElementById('btn-copy-article')?.addEventListener('click', () => {
        navigator.clipboard.writeText(articleHTML).then(() => {
          const btn2 = document.getElementById('btn-copy-article');
          if (btn2) { btn2.textContent = '✓ Copied!'; setTimeout(() => { btn2.textContent = 'Copy HTML'; }, 2000); }
        });
      });

      // Use in Editor button
      document.getElementById('btn-use-article')?.addEventListener('click', () => {
        // Try to populate the blog editor if it's on the page
        const editorTextarea = document.getElementById('editor-content');
        const titleInput = document.getElementById('editor-title');
        
        if (editorTextarea) {
          editorTextarea.value = articleHTML;
          if (titleInput && !titleInput.value) titleInput.value = topic;
          this.close();
          editorTextarea.dispatchEvent(new Event('input'));
          this.showToast('Article loaded into editor!', 'success');
        } else {
          // Store for later use and redirect to editor
          sessionStorage.setItem('ai_generated_article', JSON.stringify({ title: topic, content: articleHTML, keywords }));
          window.location.href = '/editor.html';
        }
      });

    } catch (error) {
      clearInterval(stepTimer);
      progressEl.style.display = 'none';
      outputEl.innerHTML = `<div style="padding:14px; color:#ef4444; font-size:13px; background:rgba(239,68,68,0.08); border-radius:8px; border:1px solid rgba(239,68,68,0.2);">
        <strong>Error:</strong> ${error.message}
        ${!this.getAuthToken() ? '<br><br><em>Tip: Log in to use the full AI article generator.</em>' : ''}
      </div>`;
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> Generate Full Article';
    }
  }

  async runTool(task) {
    const inputEl = document.getElementById('tools-input');
    const text = inputEl.value.trim();

    if (!text && task !== 'summarize') {
      inputEl.focus();
      inputEl.placeholder = 'Please enter your text first...';
      return;
    }

    const outputEl = document.getElementById('tools-output');
    outputEl.innerHTML = `<div class="ai-loading"><div class="ai-spinner"></div><span>Processing with AI…</span></div>`;

    try {
      const headers = { 'Content-Type': 'application/json' };
      const token = this.getAuthToken();
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const editorContent = document.getElementById('editor-content')?.value || '';

      const response = await fetch(`${API_BASE}/ai/assistant`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          task,
          prompt: text,
          currentContent: text || editorContent,
          currentTitle: document.getElementById('editor-title')?.value || '',
          section: text,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'AI error');
      }

      const data = await response.json();
      const result = typeof data.result === 'string' ? data.result : JSON.stringify(data.result);

      const taskLabels = {
        improve_text: { label: 'Improved Text', icon: '✨' },
        fix_grammar: { label: 'Grammar Fixed', icon: '✅' },
        summarize: { label: 'Summary', icon: '📝' },
        expand_section: { label: 'Expanded Content', icon: '🔎' },
      };

      const { label, icon } = taskLabels[task] || { label: 'Result', icon: '✦' };

      outputEl.innerHTML = `
        <div class="ai-output-container">
          <div class="ai-output-header">
            <div class="ai-output-title">${icon} ${label}</div>
            <div class="ai-output-actions">
              <button class="ai-output-action-btn" onclick="navigator.clipboard.writeText(this.closest('.ai-output-container').querySelector('.ai-output-body').innerText); this.textContent='✓ Copied!'; setTimeout(() => this.textContent='Copy', 2000)">Copy</button>
              <button class="ai-output-action-btn" id="btn-apply-tool" style="background:#6366f1; color:white;">Apply</button>
            </div>
          </div>
          <div class="ai-output-body">${this.formatMarkdown(result)}</div>
        </div>
      `;

      document.getElementById('btn-apply-tool')?.addEventListener('click', () => {
        const editorTextarea = document.getElementById('editor-content');
        if (editorTextarea) {
          editorTextarea.value = result;
          editorTextarea.dispatchEvent(new Event('input'));
          this.showToast('Applied to editor!', 'success');
        } else {
          inputEl.value = result;
        }
      });

    } catch (error) {
      outputEl.innerHTML = `<div style="padding:12px; color:#ef4444; font-size:13px; background:rgba(239,68,68,0.08); border-radius:8px;">Error: ${error.message}</div>`;
    }
  }

  async generateHeadlines() {
    const topic = document.getElementById('headlines-topic').value.trim();
    if (!topic) {
      document.getElementById('headlines-topic').focus();
      return;
    }

    const btn = document.getElementById('btn-generate-headlines');
    const outputEl = document.getElementById('headlines-output');

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating…';
    outputEl.innerHTML = `<div class="ai-loading"><div class="ai-spinner"></div><span>Crafting compelling headlines…</span></div>`;

    try {
      const headers = { 'Content-Type': 'application/json' };
      const token = this.getAuthToken();
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const response = await fetch(`${API_BASE}/ai/chat`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          task: 'generate_headlines',
          prompt: topic,
          currentTitle: topic,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate headlines');
      
      const data = await response.json();
      const result = typeof data.result === 'string' ? data.result : '';

      // Parse numbered list
      const lines = result.split('\n')
        .map(l => l.trim())
        .filter(l => l && /^\d+\./.test(l))
        .map(l => l.replace(/^\d+\.\s*/, ''));

      if (lines.length === 0) {
        outputEl.innerHTML = `<div class="ai-output-container"><div class="ai-output-body">${this.formatMarkdown(result)}</div></div>`;
        return;
      }

      outputEl.innerHTML = `
        <div class="ai-headlines-list">
          ${lines.map((line, i) => `
            <div class="ai-headline-item" data-headline="${line.replace(/"/g, '&quot;')}">
              <div style="font-size:11px; font-weight:700; color:#6366f1; opacity:0.6; flex-shrink:0;">#${i + 1}</div>
              <div class="ai-headline-text">${line}</div>
              <i class="fas fa-copy ai-headline-copy"></i>
            </div>
          `).join('')}
        </div>
      `;

      // Bind headline click to copy & apply
      document.querySelectorAll('.ai-headline-item').forEach(item => {
        item.addEventListener('click', () => {
          const headline = item.dataset.headline;
          navigator.clipboard.writeText(headline);
          
          const titleInput = document.getElementById('editor-title');
          if (titleInput) {
            titleInput.value = headline;
            titleInput.dispatchEvent(new Event('input'));
            this.showToast('Title applied to editor!', 'success');
          } else {
            this.showToast('Headline copied to clipboard!', 'success');
          }

          document.querySelectorAll('.ai-headline-item').forEach(el => el.style.borderColor = '');
          item.style.borderColor = '#6366f1';
        });
      });

    } catch (error) {
      outputEl.innerHTML = `<div style="padding:12px; color:#ef4444; font-size:13px; background:rgba(239,68,68,0.08); border-radius:8px;">Error: ${error.message}</div>`;
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> Generate 5 Headlines';
    }
  }

  getAuthToken() {
    try {
      const session = localStorage.getItem('cms_session');
      if (!session) return null;
      const user = JSON.parse(session);
      return user?.token || null;
    } catch {
      return null;
    }
  }

  showToast(message, type = 'info') {
    // Use existing toast system if available
    if (window.showToast) {
      window.showToast(message, type);
      return;
    }

    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
      background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#6366f1'};
      color: white; padding: 10px 20px; border-radius: 8px;
      font-size: 14px; z-index: 9999; box-shadow: 0 4px 20px rgba(0,0,0,0.2);
      animation: slideUp 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  showAlert(containerId, message, type) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const existing = container.querySelector('.ai-alert');
    if (existing) existing.remove();

    const alert = document.createElement('div');
    alert.className = 'ai-alert';
    alert.style.cssText = `
      padding: 10px 14px; border-radius: 8px; font-size: 13px; margin-top: 8px;
      background: ${type === 'warning' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)'};
      color: ${type === 'warning' ? '#d97706' : '#dc2626'};
      border: 1px solid ${type === 'warning' ? 'rgba(245,158,11,0.3)' : 'rgba(239,68,68,0.3)'};
    `;
    alert.textContent = message;
    container.appendChild(alert);
    setTimeout(() => alert.remove(), 4000);
  }
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { window.AISidebar = new AISidebar(); });
} else {
  window.AISidebar = new AISidebar();
}

// Also check for editor's AI-generated article on load
document.addEventListener('DOMContentLoaded', () => {
  const stored = sessionStorage.getItem('ai_generated_article');
  if (stored) {
    try {
      const { title, content, keywords } = JSON.parse(stored);
      const titleEl = document.getElementById('editor-title');
      const contentEl = document.getElementById('editor-content');
      const tagsEl = document.getElementById('editor-tags');
      
      if (contentEl) {
        if (titleEl && !titleEl.value) titleEl.value = title;
        contentEl.value = content;
        if (tagsEl && keywords?.length) tagsEl.value = keywords.join(', ');
        contentEl.dispatchEvent(new Event('input'));
        sessionStorage.removeItem('ai_generated_article');
      }
    } catch {}
  }
});
