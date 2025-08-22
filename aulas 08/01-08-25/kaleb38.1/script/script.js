document.addEventListener('DOMContentLoaded', () => {
    const elements = {
        html: document.getElementById('html-editor'),
        css: document.getElementById('css-editor'),
        preview: document.getElementById('preview-iframe'), // corrigido
    };

    const getPreviewTemplate = (css, html) => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Preview</title>
        <style>
            ${css}
        </style>
        <style> body { margin: 0; padding: 10px; box-sizing: border-box; } </style>
    </head>
    <body>
        ${html}
    </body>
    </html>
    `;

    let renderTimeout;
    const renderPreview = () => {
        clearTimeout(renderTimeout);
        renderTimeout = setTimeout(() => {
            const doc = elements.preview.contentWindow.document;
            doc.open();
            doc.write(getPreviewTemplate(elements.css.value, elements.html.value));
            doc.close();
        }, 300);
    };

    const saveCode = () => {
        localStorage.setItem('liveEditorHtml', elements.html.value);
        localStorage.setItem('liveEditorCss', elements.css.value); // corrigido
    };

    const loadCode = () => {
        const savedHtml = localStorage.getItem('liveEditorHtml');
        const savedCss = localStorage.getItem('liveEditorCss'); // corrigido

        if (savedHtml !== null) elements.html.value = savedHtml;
        if (savedCss !== null) elements.css.value = savedCss;

        renderPreview(); // corrigido
    };

    const init = () => {
        [elements.html, elements.css].forEach(editor => {
            editor.addEventListener('input', renderPreview); // corrigido
            editor.addEventListener('input', saveCode);
        });

        loadCode();
    };

    init();
});