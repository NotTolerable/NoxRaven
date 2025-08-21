// Simple markdown-to-HTML converter for blog content
export function parseMarkdown(content: string): string {
  if (!content) return '';
  
  return content
    // Convert **text** to <strong>text</strong>
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Convert *text* to <em>text</em>
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Convert line breaks to <br> tags for better formatting
    .replace(/\n/g, '<br />');
}

// For rendering HTML safely in React
export function createMarkup(content: string) {
  return { __html: parseMarkdown(content) };
}