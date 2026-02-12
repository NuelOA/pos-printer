// Renderer process script
let statusInterval;

async function updateStatus() {
  try {
    const status = await window.electronAPI.getStatus();
    
    document.getElementById('printer-status').textContent = 
      status.connected ? 'Connected ✓' : 'Disconnected ✗';
    document.getElementById('printer-status').className = 
      status.connected ? 'status-connected' : 'status-disconnected';
    
    document.getElementById('print-count').textContent = status.printCount;
    
    if (status.lastError) {
      document.getElementById('last-error').textContent = status.lastError;
      document.getElementById('error-container').style.display = 'block';
    } else {
      document.getElementById('error-container').style.display = 'none';
    }
  } catch (error) {
    console.error('Failed to update status:', error);
  }
}

async function testPrint() {
  const button = document.getElementById('test-print-btn');
  button.disabled = true;
  button.textContent = 'Printing...';
  
  try {
    const result = await window.electronAPI.testPrint();
    
    if (result.success) {
      showNotification('Test print successful!', 'success');
    } else {
      showNotification(`Test print failed: ${result.error}`, 'error');
    }
  } catch (error) {
    showNotification(`Error: ${error.message}`, 'error');
  } finally {
    button.disabled = false;
    button.textContent = 'Test Print';
    updateStatus();
  }
}

function showNotification(message, type) {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.className = `notification ${type}`;
  notification.style.display = 'block';
  
  setTimeout(() => {
    notification.style.display = 'none';
  }, 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  updateStatus();
  statusInterval = setInterval(updateStatus, 5000);
  
  document.getElementById('test-print-btn').addEventListener('click', testPrint);
  
  // Listen for status updates from main process
  window.electronAPI.onStatusUpdate((status) => {
    updateStatus();
  });
});

// Cleanup
window.addEventListener('beforeunload', () => {
  if (statusInterval) {
    clearInterval(statusInterval);
  }
});
