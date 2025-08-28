(function() {
  'use strict';
  
  // WebChat Widget Configuration
  window.WebChatConfig = window.WebChatConfig || {
    position: 'bottom-right',
    theme: 'auto',
    companyName: 'Your Company',
    welcomeMessage: 'Hi! How can I help you today?',
    apiUrl: 'http://localhost:8000' // Change this to your backend URL
  };

  // Create widget container
  const widgetContainer = document.createElement('div');
  widgetContainer.id = 'webchat-widget-container';
  document.body.appendChild(widgetContainer);

  // Load React and dependencies
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  // Load CSS
  function loadCSS(href) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }

  // Initialize widget
  async function initWidget() {
    try {
      // Load Tailwind CSS
      loadCSS('https://cdn.tailwindcss.com');
      
      // Load Lucide React icons
      await loadScript('https://unpkg.com/lucide@latest/dist/umd/lucide.js');
      
      // Load React
      await loadScript('https://unpkg.com/react@18/umd/react.production.min.js');
      await loadScript('https://unpkg.com/react-dom@18/umd/react-dom.production.min.js');
      
      // Create widget element
      const widgetElement = document.createElement('div');
      widgetElement.id = 'webchat-widget';
      widgetContainer.appendChild(widgetElement);
      
      // Initialize widget (this would be replaced with actual React component)
      console.log('WebChat Widget loaded successfully!');
      console.log('Configuration:', window.WebChatConfig);
      
      // Add a simple chat button for now
      const chatButton = document.createElement('button');
      chatButton.innerHTML = `
        <div style="
          position: fixed;
          ${window.WebChatConfig.position.includes('right') ? 'right: 20px;' : 'left: 20px;'}
          ${window.WebChatConfig.position.includes('bottom') ? 'bottom: 20px;' : 'top: 20px;'}
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border-radius: 50%;
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        " onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
          💬
        </div>
      `;
      
      chatButton.onclick = function() {
        alert('WebChat Widget: This is a demo. In production, this would open the full chat interface.');
      };
      
      document.body.appendChild(chatButton);
      
    } catch (error) {
      console.error('Failed to load WebChat Widget:', error);
    }
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWidget);
  } else {
    initWidget();
  }
})();




