(function() {
  // Prevent duplicate injection
  if (document.getElementById('ln-extension-root')) return;

  const root = document.createElement('div');
  root.id = 'ln-extension-root';
  // Ensure the root itself does not disrupt document flow but sits on top
  root.style.position = 'fixed';
  root.style.zIndex = '2147483647';
  root.style.bottom = '0';
  root.style.right = '0';
  root.style.width = '0';
  root.style.height = '0';
  root.style.overflow = 'visible';

  const shadow = root.attachShadow({ mode: 'open' });

  // Stylesheet holder
  const style = document.createElement('style');
  style.textContent = `
    .floating-avatar-frame {
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 80px;
      height: 80px;
      z-index: 99999;
    }
    #ln-avatar-trigger {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: #8b5cf6;
      border: 3px solid #0f172a;
      box-shadow: 4px 4px 0px 0px #000;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-family: sans-serif;
      font-weight: bold;
      font-size: 24px;
      transition: transform 0.2s ease;
    }
    #ln-avatar-trigger:hover {
      transform: scale(1.05);
    }
  `;
  shadow.appendChild(style);

  // Markup holder
  const container = document.createElement('div');
  container.id = 'ln-container';
  container.innerHTML = `
    <div class="floating-avatar-frame">
      <div id="ln-avatar-trigger">
        LN
      </div>
    </div>
  `;
  shadow.appendChild(container);

  // Click handler
  const trigger = shadow.getElementById('ln-avatar-trigger');
  trigger.addEventListener('click', () => {
    console.log('LazyNoter Mascot Trigger clicked');
    // Click toggle logic placeholder
  });

  document.body.appendChild(root);
})();
