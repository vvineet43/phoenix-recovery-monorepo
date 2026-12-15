export const TOOLS_METADATA = {
  'compress-pdf': {
    title: 'Compress PDF Offline: Shrink File Size Free | TheNexTools',
    description: 'Shrink heavy PDF files in your browser. Adjust quality with a slider, preview estimated file size before saving, and keep documents private.',
    h1: 'Compress PDF files locally without uploading',
    p: 'You have a 40MB scan that needs to be under 10MB for an email attachment. Instead of uploading it to some random compression site, NexPDF handles it locally, you set the quality, see the estimated size, and download the result.',
    features: [
      'Quality slider with real-time file size estimate',
      'Works on scans, reports, and image-heavy documents',
      'No file size limits or daily quotas',
      'Runs offline after the first page load'
    ],
    howToTitle: 'How to compress a PDF file',
    steps: [
      { title: 'Upload File', desc: 'Select or drop your PDF document in the workspace above.' },
      { title: 'Optimize Size', desc: 'Use the quality slider to find your preferred size and resolution balance.' },
      { title: 'Save Document', desc: 'Generate and download the optimized PDF instantly to your device.' }
    ],
    toolParam: 'compress'
  },
  'merge-pdf': {
    title: 'Merge PDF Offline: Combine PDF Files Free | TheNexTools',
    description: 'Combine multiple PDF files into a single document. Drag to reorder pages, add images, and download, all processed in your browser.',
    h1: 'Merge multiple PDF files into one document',
    p: 'Load up all the files, drag pages into the right order, and merge. The whole thing happens on your machine, no upload queue, no file size cap, no account required.',
    features: [
      'Combine as many PDFs as you need in one pass',
      'Drag-and-drop page reordering before merging',
      'Insert images directly into the final document',
      'No file count or size restrictions'
    ],
    howToTitle: 'How to combine PDF files',
    steps: [
      { title: 'Add Documents', desc: 'Select or drag in the multiple PDF files you want to merge.' },
      { title: 'Arrange Layout', desc: 'Drag page thumbnails to sort them into your preferred sequence.' },
      { title: 'Compile PDF', desc: 'Click "Merge" to compile and save your unified document.' }
    ],
    toolParam: 'merge'
  },
  'split-pdf': {
    title: 'Split PDF Locally: Extract Pages Without Uploading | TheNexTools',
    description: 'Pull specific pages out of a PDF or split it into separate documents. Runs locally in your browser, no server involved.',
    h1: 'Split PDF files and extract pages locally',
    p: 'You have a 200-page report but only need pages 14 through 22. Or you want to split a document into three separate files by chapter. NexPDF handles both without uploading anything.',
    features: [
      'Custom page ranges (e.g., 1–3, 7, 12–18)',
      'Split into equal parts automatically',
      'Download as separate PDFs or a single ZIP',
      'Handles encrypted and large documents'
    ],
    howToTitle: 'How to extract pages from a PDF',
    steps: [
      { title: 'Open Document', desc: 'Upload your PDF document into the secure workspace.' },
      { title: 'Select Pages', desc: 'Specify the page numbers or page ranges you wish to extract.' },
      { title: 'Save Output', desc: 'Generate and download the selected pages as a new PDF.' }
    ],
    toolParam: 'split'
  },
  'pdf-to-images': {
    title: 'PDF to JPG/PNG Locally: Convert Pages to Images | TheNexTools',
    description: 'Turn each page of a PDF into a high-quality JPEG or PNG image. Processed in your browser, no upload required.',
    h1: 'Convert PDF pages into JPG or PNG images',
    p: 'Need to embed a page from a contract in a presentation? Or save a design mockup PDF as individual PNGs? NexPDF converts each page to a high-res image, pick JPEG for smaller files or PNG for lossless quality.',
    features: [
      'High-resolution output at your chosen DPI',
      'JPEG and PNG format options',
      'Batch download all pages as a ZIP',
      'No server involved, everything stays on your device'
    ],
    howToTitle: 'How to convert PDF pages to JPEG or PNG',
    steps: [
      { title: 'Upload PDF', desc: 'Select the PDF document you wish to convert.' },
      { title: 'Choose Format', desc: 'Select JPEG for compression or PNG for lossless image quality.' },
      { title: 'Save Images', desc: 'Convert and download all pages individually or as a single ZIP archive.' }
    ],
    toolParam: 'images'
  },
  'scan-to-pdf': {
    title: 'Scan to PDF: Use Your Camera as a Document Scanner | TheNexTools',
    description: 'Capture physical documents with your camera and convert them to PDF pages instantly. Everything stays on your device.',
    h1: 'Scan physical documents to PDF with your camera',
    p: 'Point your camera at a receipt, a whiteboard, or a paper form, NexPDF captures it and converts it to a clean PDF page. No dedicated scanner hardware needed, and the images never leave your device.',
    features: [
      'Capture directly from your device camera',
      'Works well on phones and tablets',
      'Automatic contrast enhancement for text documents',
      'Combine multiple scans into one PDF'
    ],
    howToTitle: 'How to scan documents using your camera',
    steps: [
      { title: 'Capture Page', desc: 'Grant camera permission and take a photo of your physical document.' },
      { title: 'Crop & Enhance', desc: 'Review the capture and let our scanner crop and enhance text readability.' },
      { title: 'Export PDF', desc: 'Compile your scans into a single, clean PDF document.' }
    ],
    toolParam: 'scan'
  },
  'protect-pdf': {
    title: 'Protect PDF with Password Offline: Free Tool | TheNexTools',
    description: 'Add password protection and AES encryption to your PDFs. Runs entirely in your browser, the password never touches a server.',
    h1: 'Password-protect PDF files with local AES encryption',
    p: 'Set an open password so only authorized people can view the document, and optionally set a separate owner password to restrict printing and editing. The encryption happens locally, your password is never transmitted anywhere.',
    features: [
      'AES encryption applied in your browser',
      'Separate open and owner passwords',
      'Control printing, copying, and editing permissions',
      'The password never leaves your device'
    ],
    howToTitle: 'How to add a password to your PDF',
    steps: [
      { title: 'Upload PDF', desc: 'Select the PDF file you wish to encrypt and protect.' },
      { title: 'Define Key', desc: 'Enter a strong password and customize printing or copying permissions.' },
      { title: 'Secure File', desc: 'Apply local encryption and download your secured PDF.' }
    ],
    toolParam: 'protect'
  },
  'unlock-pdf': {
    title: 'Unlock PDF Offline: Remove PDF Password Free | TheNexTools',
    description: 'Remove password protection from your PDF files. Enter the password once and download an unprotected copy, all in your browser.',
    h1: 'Unlock password-protected PDF files locally',
    p: 'You know the password but you\'re tired of typing it every time you open the file. Or you need to share an unlocked version with someone. Enter the password once here and download a clean, unprotected copy.',
    features: [
      'Removes open passwords instantly',
      'Unlocks printing and editing restrictions',
      'Decryption runs locally in your browser',
      'No need to upload the file anywhere'
    ],
    howToTitle: 'How to unlock a password-protected PDF',
    steps: [
      { title: 'Select File', desc: 'Upload your password-protected PDF document.' },
      { title: 'Enter Password', desc: 'Provide the correct document password to authorize decryption.' },
      { title: 'Remove Lock', desc: 'Click "Unlock" to save a clean, unprotected copy of the file.' }
    ],
    toolParam: 'unlock'
  },
  'watermark-pdf': {
    title: 'Add Watermark to PDF Locally: Stamp Text on Pages | TheNexTools',
    description: 'Stamp "CONFIDENTIAL", "DRAFT", or custom text across your PDF pages. Customize opacity, size, and position, all in your browser.',
    h1: 'Add custom watermarks to PDF pages locally',
    p: 'Mark a draft with "DRAFT" so nobody treats it as final. Stamp "CONFIDENTIAL" on an internal report. Or add your company name as a subtle watermark across every page. Adjust the text, size, opacity, and position to get exactly the look you want.',
    features: [
      'Custom text with adjustable font size and opacity',
      'Center, diagonal, header, or footer positioning',
      'Apply to specific pages or the whole document',
      'Live preview before saving'
    ],
    howToTitle: 'How to watermark a PDF document',
    steps: [
      { title: 'Load PDF', desc: 'Upload the PDF document you wish to stamp.' },
      { title: 'Design Stamp', desc: 'Type your watermark text, adjust opacity, sizing, and position.' },
      { title: 'Stamp File', desc: 'Render the stamp across your pages and download the file.' }
    ],
    toolParam: 'watermark'
  },
  'ocr-pdf': {
    title: 'OCR PDF Offline: Extract Text from Scans Free | TheNexTools',
    description: 'Convert scanned PDFs and images into searchable, selectable text using browser-based OCR. No upload required.',
    h1: 'Extract searchable text from scanned PDFs with local OCR',
    p: 'Someone sent you a scan of a contract and you need to copy a paragraph. Or you have a stack of old paper documents photographed as PDFs and need to search through them. NexPDF\'s OCR engine reads the text from the image and gives you a copyable, searchable result.',
    features: [
      'Powered by Tesseract.js, runs in your browser',
      'Supports multiple languages',
      'No server involved, so sensitive documents stay private',
      'Export extracted text as a .txt file'
    ],
    howToTitle: 'How to extract text from a scanned PDF',
    steps: [
      { title: 'Upload Scan', desc: 'Select your scanned PDF or image document.' },
      { title: 'Set Language', desc: 'Choose the document language to optimize OCR accuracy.' },
      { title: 'Copy Text', desc: 'Extract text and copy the results or save them as a plain text file.' }
    ],
    toolParam: 'ocr'
  },
  'redact-pdf': {
    title: 'Redact PDF Offline: Permanently Hide Text | TheNexTools',
    description: 'Draw black boxes over names, numbers, and addresses in your PDF. The redaction is permanent, the hidden text cannot be recovered.',
    h1: 'Permanently redact sensitive text in a PDF locally',
    p: 'Draw redaction boxes over social security numbers, client names, financial figures, or anything else that needs to stay hidden. The output is flattened, the text underneath is permanently destroyed, not just covered with a shape.',
    features: [
      'Area-based redaction with permanent flattening',
      'Hidden text cannot be copy-pasted or extracted',
      'Suitable for legal, financial, and medical documents',
      'Everything processed on your device'
    ],
    howToTitle: 'How to permanently redact text in a PDF',
    steps: [
      { title: 'Open PDF', desc: 'Select the PDF file containing sensitive details.' },
      { title: 'Draw Box', desc: 'Draw blackout boxes over names, numbers, or private text.' },
      { title: 'Sanitize file', desc: 'Click "Redact" to permanently flatten and download your file.' }
    ],
    toolParam: 'redact'
  },
  'html-to-pdf': {
    title: 'HTML to PDF Locally: Convert Web Content to PDF | TheNexTools',
    description: 'Paste HTML and CSS code and convert it into a formatted PDF document locally. Live preview runs directly in your browser with zero uploads.',
    h1: 'Convert HTML and CSS into a downloadable PDF',
    p: 'Paste in your HTML, an invoice template, a report layout, a styled email, and NexPDF renders it as a clean PDF you can save or print. Handy for developers who need a quick PDF preview without setting up a headless browser.',
    features: [
      'Renders HTML with CSS styling',
      'Instant preview before conversion',
      'Useful for invoices, reports, and email templates',
      'No external API or service required'
    ],
    howToTitle: 'How to convert HTML to PDF',
    steps: [
      { title: 'Paste Markup', desc: 'Enter your raw HTML and CSS layout code into the workspace.' },
      { title: 'Verify Preview', desc: 'Review the interactive rendering window to check formatting.' },
      { title: 'Export PDF', desc: 'Click "Convert to PDF" to save the formatted document.' }
    ],
    toolParam: 'html'
  },
  'images-to-pdf': {
    title: 'Images to PDF Offline: Convert JPG/PNG Free | TheNexTools',
    description: 'Convert JPG, PNG, and WebP images into a single PDF document. Rearrange pages, adjust margins, and download, all in your browser.',
    h1: 'Combine JPG, PNG, and WebP images into a single PDF',
    p: 'You photographed a multi-page document with your phone and now you need it as a single PDF. Or you have a set of design mockups that need to go out as one file. Drop them in, arrange the order, and export.',
    features: [
      'Accepts JPG, PNG, and WebP',
      'Drag-and-drop page ordering',
      'Adjustable margins and page orientation',
      'No image count or file size limits'
    ],
    howToTitle: 'How to compile images into a PDF',
    steps: [
      { title: 'Add Photos', desc: 'Select the images (JPG, PNG, or WebP) you want to compile.' },
      { title: 'Sort Layout', desc: 'Drag thumbnails to arrange their page order.' },
      { title: 'Compile PDF', desc: 'Click "Create PDF" to save the compiled pages.' }
    ],
    toolParam: 'batch-upload'
  },
  'rotate-pdf': {
    title: 'Rotate PDF Pages Locally: Fix Sideways Scans | TheNexTools',
    description: 'Rotate individual pages or the entire PDF by 90, 180, or 270 degrees. Saved permanently. No upload required.',
    h1: 'Rotate sideways PDF pages permanently in your browser',
    p: 'Scanned documents and phone photos end up in the wrong orientation all the time. Click to rotate individual pages or the whole document, and save the corrected version. The rotation is permanent, it\'s not just a viewer setting.',
    features: [
      'Rotate individual pages or the full document',
      'Visual preview of every rotation',
      'Lossless, no recompression of content',
      'Works on any PDF regardless of size'
    ],
    howToTitle: 'How to rotate PDF pages',
    steps: [
      { title: 'Open PDF', desc: 'Upload the PDF containing sideways or upside-down pages.' },
      { title: 'Align Layout', desc: 'Click rotate controls on individual page thumbnails to align them.' },
      { title: 'Save Rotation', desc: 'Download the corrected document with orientation baked in.' }
    ],
    toolParam: 'rotate'
  },
  'rearrange-pdf': {
    title: 'Rearrange PDF Pages Offline: Reorder Free | TheNexTools',
    description: 'Reorder, delete, and organize PDF pages visually with drag and drop. Everything runs locally inside your browser with zero server uploads.',
    h1: 'Rearrange and delete PDF pages locally',
    p: 'The appendix ended up before the introduction, or there are three blank pages in the middle that need to go. Drag thumbnails around to reorder, click to delete, and download the cleaned-up version.',
    features: [
      'Visual drag-and-drop page reordering',
      'Delete unwanted pages with one click',
      'Combine and reorder across multiple PDFs',
      'Handles large documents smoothly'
    ],
    howToTitle: 'How to reorder PDF pages',
    steps: [
      { title: 'Upload PDF', desc: 'Select the PDF file you wish to organize.' },
      { title: 'Order Pages', desc: 'Drag thumbnails to rearrange pages, or click delete to remove them.' },
      { title: 'Save File', desc: 'Click "Save" to download the finalized document.' }
    ],
    toolParam: 'rearrange'
  },
  'sign-pdf': {
    title: 'Sign PDF Offline: Add Signature Without Upload | TheNexTools',
    description: 'Draw or type your signature onto any PDF page. The output is flattened so the signature can\'t be moved or edited. No upload required.',
    h1: 'Sign PDF documents locally without printing',
    p: 'Draw your signature with a mouse or touchscreen, or type it and pick a cursive font. Place it on the right line, resize it, and export a flattened PDF. The signature becomes part of the page, it can\'t be selected, moved, or edited by the recipient.',
    features: [
      'Handwritten (draw) and typed signature modes',
      'Save signatures for reuse across documents',
      'Flattened output, signature can\'t be tampered with',
      'Works for leases, NDAs, HR forms, and more'
    ],
    howToTitle: 'How to sign a PDF document',
    steps: [
      { title: 'Load PDF', desc: 'Upload the PDF contract or form requiring your signature.' },
      { title: 'Create Signature', desc: 'Draw your signature on screen or type it using cursive styles.' },
      { title: 'Place & Save', desc: 'Drag the signature onto the signing line and click export.' }
    ],
    toolParam: 'sign'
  },
  'add-page-numbers': {
    title: 'Add Page Numbers to PDF Offline: Free Tool | TheNexTools',
    description: 'Stamp sequential page numbers onto PDF headers or footers locally in your browser. Customize placement with zero uploads or limits.',
    h1: 'Add sequential page numbers to a PDF locally',
    p: 'Reports, manuscripts, court filings, anything longer than a few pages usually needs page numbers. Pick where they go (bottom center, top right, etc.) and NexPDF stamps them across every page.',
    features: [
      'Sequential numbering across all pages',
      'Multiple position options (top, bottom, left, right, center)',
      'Works on documents of any length',
      'Processed locally for sensitive documents'
    ],
    howToTitle: 'How to add page numbers to a PDF',
    steps: [
      { title: 'Upload Document', desc: 'Select and upload the PDF file you wish to paginate.' },
      { title: 'Select Placement', desc: 'Choose the style, formatting, and layout positioning for page numbers.' },
      { title: 'Stamp Pages', desc: 'Apply numbers across the document and download.' }
    ],
    toolParam: 'page-numbers'
  },
  'text-to-pdf': {
    title: 'Text to PDF Offline: Convert Plain Text Free | TheNexTools',
    description: 'Paste plain text and get a clean, formatted PDF back. Preserves line breaks and spacing. Runs in your browser.',
    h1: 'Convert plain text into a formatted PDF',
    p: 'You have meeting notes, server logs, or a code snippet that needs to go out as a PDF. Paste the text in, check the preview, and download a cleanly formatted document. Line breaks and spacing are preserved exactly.',
    features: [
      'Clean typography with consistent formatting',
      'Preserves line breaks, indentation, and spacing',
      'Instant conversion with live preview',
      'No data leaves your browser'
    ],
    howToTitle: 'How to convert text files to PDF',
    steps: [
      { title: 'Paste Text', desc: 'Type or paste your text content into the workspace editor.' },
      { title: 'Format Page', desc: 'Configure paper margins and check typography in the preview window.' },
      { title: 'Export PDF', desc: 'Click "Convert to PDF" to save the completed document.' }
    ],
    toolParam: 'text'
  }
};
