// Utility functions for the hashtag generator app

/**
 * Creates a page URL for navigation
 * @param {string} pageName - The name of the page
 * @returns {string} - The formatted URL
 */
export const createPageUrl = (pageName) => {
  if (pageName === 'Home') {
    return '/';
  }
  return `/${pageName.toLowerCase()}`;
};

/**
 * Copies text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} - Success status
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch (err) {
      document.body.removeChild(textArea);
      return false;
    }
  }
};

/**
 * Formats hashtags for display
 * @param {Array} hashtags - Array of hashtag strings
 * @returns {string} - Formatted hashtags string
 */
export const formatHashtags = (hashtags) => {
  return hashtags.map(tag => tag.startsWith('#') ? tag : `#${tag}`).join(' ');
};

/**
 * Validates if a string is a valid hashtag
 * @param {string} hashtag - Hashtag to validate
 * @returns {boolean} - Validation result
 */
export const isValidHashtag = (hashtag) => {
  const hashtagRegex = /^#[a-zA-Z0-9_]+$/;
  return hashtagRegex.test(hashtag);
};

/**
 * Removes duplicates from hashtag array
 * @param {Array} hashtags - Array of hashtags
 * @returns {Array} - Array without duplicates
 */
export const removeDuplicateHashtags = (hashtags) => {
  return [...new Set(hashtags.map(tag => tag.toLowerCase()))]
    .map(tag => hashtags.find(original => original.toLowerCase() === tag));
};
