// Create and inject the toggle button
function createToggleButton() {
  const button = document.createElement('button')
  button.id = 'reddit-darkmode-toggle'
  button.className = 'reddit-darkmode-toggle-btn'

  // Set initial state
  updateButtonState(button)

  // Add click event
  button.addEventListener('click', toggleTheme)

  button.style = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: solid 1px #dddddd;
    color: white;
    font-size: 20px;
    cursor: pointer;
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
  `

  // Append to body
  document.body.appendChild(button)
}

// Update button appearance based on current theme
function updateButtonState(button) {
  const htmlElement = document.documentElement
  const isDarkMode = htmlElement.classList.contains('theme-dark')

  if (isDarkMode) {
    button.textContent = '☀️'
    button.title = 'Switch to light mode'
    button.style.border = 'solid 1px #dddddd'
  } else {
    button.textContent = '🌙'
    button.title = 'Switch to dark mode'
  }
}

// Toggle between light and dark themes
function toggleTheme() {
  const htmlElement = document.documentElement
  const isDarkMode = htmlElement.classList.contains('theme-dark')

  // set permanent cookie "theme" to 0 for dark mode, 1 for light mode
  document.cookie = `theme=${
    isDarkMode ? 1 : 0
  }; path=/; domain=.reddit.com; max-age=31536000`

  if (isDarkMode) {
    // Switch to light mode
    htmlElement.classList.remove('theme-dark')
    htmlElement.classList.add('theme-light')
  } else {
    // Switch to dark mode
    htmlElement.classList.remove('theme-light')
    htmlElement.classList.add('theme-dark')
  }

  // Update button state
  const button = document.getElementById('reddit-darkmode-toggle')
  if (button) {
    updateButtonState(button)
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createToggleButton)
} else {
  createToggleButton()
}

// Also handle dynamic content changes (for Reddit's SPA behavior)
const observer = new MutationObserver(mutations => {
  mutations.forEach(mutation => {
    if (
      mutation.type === 'childList' &&
      !document.getElementById('reddit-darkmode-toggle')
    ) {
      createToggleButton()
    }
  })
})

observer.observe(document.body, {
  childList: true,
  subtree: true
})
