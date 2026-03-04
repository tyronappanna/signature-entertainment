/**
 * SIGNATURE ENTERTAINMENT - Development Tracker
 * Optimized JavaScript - All interactive features
 */

const APP = {
    version: '1.0.0',
    tabs: ['home', 'explore', 'stats', 'pacer', 'shop', 'pricing'],
    statusInfo: {
        completed: '✅ Fully implemented and tested',
        'in-progress': '⏳ Currently being developed',
        planned: '📋 Scheduled for future development'
    }
};

// Tab switching with analytics
function switchTab(tabName) {
    document.querySelectorAll('.tab-content, .tab-btn').forEach(el => el.classList.remove('active'));
    const tab = document.getElementById(tabName);
    if (tab) {
        tab.classList.add('active');
        event.target?.classList.add('active');
        logActivity(`Viewed tab: ${tabName}`);
    }
}

// Show notification toast
function showNotification(msg, duration = 3000) {
    const notif = document.createElement('div');
    notif.textContent = msg;
    notif.style.cssText = `position:fixed;top:20px;right:20px;background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:15px 25px;border-radius:8px;z-index:9999;animation:slideIn 0.3s;font-weight:600;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.2)`;
    document.body.appendChild(notif);
    notif.onclick = () => notif.remove();
    setTimeout(() => {
        notif.style.animation = 'slideOut 0.3s';
        setTimeout(() => notif.remove(), 300);
    }, duration);
}

// Activity logging
function logActivity(action) {
    console.log(`[${new Date().toISOString()}] ${action}`);
}

// Feature card interactions
function initCards() {
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h4').textContent;
            showNotification(`📌 Selected: ${title}`);
            logActivity(`Clicked: ${title}`);
        });
    });
}

// Status badge tooltips
function initBadges() {
    document.querySelectorAll('.status-badge').forEach(badge => {
        const status = [...badge.classList].find(cls => Object.keys(APP.statusInfo).includes(cls));
        if (status) {
            badge.title = APP.statusInfo[status];
            badge.onclick = (e) => {
                e.stopPropagation();
                showNotification(APP.statusInfo[status]);
            };
        }
    });
}

// Keyboard shortcuts
function initShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
        const key = e.key.toLowerCase();
        
        if (key >= '1' && key <= '6' && APP.tabs[parseInt(key) - 1]) {
            switchTab(APP.tabs[parseInt(key) - 1]);
            showNotification(`⌨️ ${APP.tabs[parseInt(key) - 1].toUpperCase()}`);
        } else if (key === 'u') {
            checkUpdates();
        } else if (key === 'h') {
            showNotification('📖 Shortcuts: 1-6=tabs, U=update, H=help, L=logo');
        } else if (key === 'l') {
            const logo = document.querySelector('.logo');
            if (logo) {
                logo.style.animation = 'none';
                setTimeout(() => logo.style.animation = 'spin 2s linear', 10);
            }
        }
    });
}

// Scroll to top button
function initScrollTop() {
    const btn = document.createElement('button');
    btn.textContent = '⬆️ TOP';
    btn.style.cssText = `position:fixed;bottom:30px;right:30px;background:linear-gradient(135deg,#667eea,#764ba2);color:white;border:none;padding:12px 20px;border-radius:25px;font-weight:600;cursor:pointer;display:none;z-index:99;box-shadow:0 4px 12px rgba(0,0,0,0.2);transition:all 0.3s`;
    document.body.appendChild(btn);
    
    window.addEventListener('scroll', () => {
        btn.style.display = window.scrollY > 300 ? 'block' : 'none';
    });
    
    btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Check for updates
function checkUpdates() {
    const badges = document.querySelectorAll('.status-badge.in-progress');
    badges.forEach(b => b.style.opacity = b.style.opacity === '0.8' ? '1' : '0.8');
    showNotification('🔄 Checking for updates...');
}

// Search content
function searchContent(query) {
    const sections = document.querySelectorAll('section');
    let count = 0;
    const term = query.toLowerCase();
    
    sections.forEach(s => {
        if (s.textContent.toLowerCase().includes(term)) {
            s.style.borderLeft = '5px solid #f39c12';
            count++;
        } else s.style.borderLeft = '';
    });
    
    showNotification(count > 0 ? `🔍 Found ${count} matches` : '❌ No results');
}

// Dark mode toggle
function toggleDarkMode() {
    const isDark = document.body.style.filter === 'invert(1)';
    document.body.style.filter = isDark ? 'none' : 'invert(1)';
    localStorage.setItem('darkMode', !isDark);
}

// Add animations stylesheet
const animations = `
    @keyframes slideIn { from { transform: translateX(400px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(400px); opacity: 0; } }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes slideDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; } }
`;
const style = document.createElement('style');
style.textContent = animations;
document.head.appendChild(style);

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('darkMode') === 'true') document.body.style.filter = 'invert(1)';
    initCards();
    initBadges();
    initShortcuts();
    initScrollTop();
    logActivity('Tracker loaded');
    showNotification('Welcome to Signature Entertainment! 🎉');
    
    // Auto-update check every 10 seconds
    setInterval(checkUpdates, 10000);
});

// Expose globally
window.switchTab = switchTab;
window.showNotification = showNotification;
window.searchContent = searchContent;
window.toggleDarkMode = toggleDarkMode;
window.checkUpdates = checkUpdates;
