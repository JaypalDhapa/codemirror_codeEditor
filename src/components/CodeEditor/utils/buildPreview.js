export const buildPreview = (docs) => {
    let src = docs.html || "";
  
    // Inject CSS: replace any <link rel="stylesheet" href="styles.css"> (case-insensitive, flexible spacing)
    src = src.replace(
      /<link\s[^>]*rel=["']stylesheet["'][^>]*href=["']styles\.css["'][^>]*\/?>/gi,
      `<style>\n${docs.css || ""}\n</style>`
    );
    // Also handle href-first variant
    src = src.replace(
      /<link\s[^>]*href=["']styles\.css["'][^>]*rel=["']stylesheet["'][^>]*\/?>/gi,
      `<style>\n${docs.css || ""}\n</style>`
    );
  
    // Inject JS: replace <script src="script.js"></script>
    src = src.replace(
      /<script\s[^>]*src=["']script\.js["'][^>]*><\/script>/gi,
      `<script>\n${docs.javascript || ""}\n<\/script>`
    );
  
    return src;
  };