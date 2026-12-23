export const PDF_TOOL_GUIDES = {
  'compress-pdf': {
    shortName: 'Compress PDF',
    howItWorksTitle: 'How local PDF compression works',
    howItWorks: [
      'NexPDF parses the PDF object tree directly in browser memory using JavaScript and WebAssembly. Instead of sending pages to a cloud queue, it rasterizes embedded photos and heavy bitmap streams onto an offscreen canvas at the quality ratio you pick, then writes them back into a clean PDF container.',
      'Text-only pages stay light because font glyphs are small, while scanned contracts and slide decks shrink sharply once redundant pixel data is re-encoded. Because you see the estimated output size before saving, you can aim cleanly under email caps such as 10 MB or 25 MB without repeated trial uploads.'
    ],
    useCasesTitle: 'Common PDF compression tasks',
    useCases: [
      'Shrinking scanned tax returns, leases, or ID packets to fit strict portal upload limits.',
      'Trimming photo-heavy real estate brochures and pitch decks before emailing clients.',
      'Reducing archive folder size on local drives while keeping text legible at zoom.',
      'Preparing medical or legal exhibits when files cannot touch third-party servers.'
    ],
    faqs: [
      {
        q: 'Why do some PDFs shrink less than others?',
        a: 'PDFs built from native vector text and simple shapes are already compact. Compression produces the biggest size drops on scanned documents, phone photos, and decks containing large uncompressed JPEG or PNG images.'
      },
      {
        q: 'Will compressing a PDF blur my signatures or small print?',
        a: 'Moderate quality settings keep printed text sharp while cutting background noise in scans. Start around medium quality and inspect the output file before deleting the original, especially for fine footnotes or barcodes.'
      },
      {
        q: 'Does NexPDF enforce a daily limit or max file size?',
        a: 'No. Because processing runs on your own CPU and RAM, there are no account walls, hourly queues, or server-imposed file caps. Very large multi-hundred-page scans simply depend on available browser memory.'
      }
    ]
  },
  'merge-pdf': {
    shortName: 'Merge PDF',
    howItWorksTitle: 'How local PDF merging works',
    howItWorks: [
      'When you drop multiple PDFs into NexPDF, the browser reads each file byte array locally and imports individual page objects into a single output document tree. Fonts, embedded vector shapes, and page dimensions are copied directly rather than re-rendered into blurry images.',
      'Because pages are combined in memory before export, you can reorder individual sheets across different source files, remove blank dividers, or mix in supporting images prior to generating the final download.'
    ],
    useCasesTitle: 'When to combine PDFs locally',
    useCases: [
      'Bundling a cover letter, resume, and portfolio into one application PDF.',
      'Assembling monthly receipts, invoices, and bank statements for bookkeeping.',
      'Joining signed signature pages back onto the main contract body.',
      'Combining lecture notes or scanned chapters into a single printable packet.'
    ],
    faqs: [
      {
        q: 'Does merging PDFs reduce text sharpness or searchability?',
        a: 'No. NexPDF copies the underlying PDF page structures directly into the combined file, so selectable text, vector diagrams, and high-resolution print quality remain intact.'
      },
      {
        q: 'Can I mix portrait and landscape pages in one merged PDF?',
        a: 'Yes. Each imported page keeps its original width, height, and orientation, so wide spreadsheets or charts stay readable alongside standard letter or A4 sheets.'
      },
      {
        q: 'Are password-protected source files supported during a merge?',
        a: 'Encrypted PDFs must be opened with their password first. Remove the password using the local Unlock PDF tool before dropping the clean copy into Merge PDF.'
      }
    ]
  },
  'split-pdf': {
    shortName: 'Split PDF',
    howItWorksTitle: 'How local PDF splitting works',
    howItWorks: [
      'NexPDF indexes every page reference inside the PDF catalog in browser memory without transmitting any content. When you enter ranges such as 1-3, 7, 12-18 or choose fixed page chunks, it constructs separate lightweight PDF objects containing only those selected pages.',
      'This copy-by-reference approach runs quickly even on long reports and preserves internal text layers, embedded graphics, and exact page sizing in every extracted document.'
    ],
    useCasesTitle: 'Practical ways to split PDFs',
    useCases: [
      'Pulling only the signed signature sheet or appendix out of a long contract.',
      'Breaking a 200-page annual report into individual chapters for review teams.',
      'Separating a batch scan of receipts into one PDF per expense item.',
      'Extracting specific worksheet pages from a large textbook or workbook.'
    ],
    faqs: [
      {
        q: 'Can I extract non-consecutive pages into a single file?',
        a: 'Yes. Enter comma-separated page numbers and ranges (for example 2, 5-8, 14) to save only the pages you need into a fresh PDF document.'
      },
      {
        q: 'Does splitting remove the original file from my computer?',
        a: 'No. Your source PDF is read into browser memory only and never modified or overwritten. You download the newly created split files as separate copies.'
      },
      {
        q: 'How are multiple split outputs delivered?',
        a: 'When you generate several separate PDFs at once, NexPDF can package them neatly so you do not have to manually confirm dozens of individual browser prompts.'
      }
    ]
  },
  'pdf-to-images': {
    shortName: 'PDF to Images',
    howItWorksTitle: 'How browser PDF-to-image rendering works',
    howItWorks: [
      'Each page of your PDF is decoded by PDF.js inside your browser and painted onto an HTML5 Canvas at your selected resolution. The canvas buffer is then encoded directly into JPEG or PNG bytes without touching any external conversion server.',
      'JPEG works best for photographic flyers and full-color slides because lossy compression keeps downloads compact. PNG preserves crisp edges around small text, line drawings, UI screenshots, and diagrams without compression halos.'
    ],
    useCasesTitle: 'Common PDF-to-image workflows',
    useCases: [
      'Dropping a chart or contract preview page straight into PowerPoint or Google Slides.',
      'Creating web-ready PNG thumbnails of brochures, menus, and event flyers.',
      'Posting single-page announcements to messaging apps that do not preview PDFs inline.',
      'Converting design mockups into individual image assets for client feedback.'
    ],
    faqs: [
      {
        q: 'Should I choose JPEG or PNG output?',
        a: 'Choose PNG for crisp text, forms, tables, and black-and-white scans. Choose JPEG when the PDF contains mostly photos or full-bleed graphics and you want smaller file sizes.'
      },
      {
        q: 'Are multi-page PDFs exported one by one or together?',
        a: 'You can save individual pages directly or download the entire batch as a single ZIP archive so multi-page documents stay organized.'
      },
      {
        q: 'Why does a higher DPI setting take slightly longer?',
        a: 'Higher DPI multiplies the total pixel count painted on each canvas. A 2x or high-DPI render gives print-grade sharpness, while standard resolution finishes almost instantaneously on most laptops.'
      }
    ]
  },
  'scan-to-pdf': {
    shortName: 'Scan to PDF',
    howItWorksTitle: 'How camera scanning runs in the browser',
    howItWorks: [
      'Scan to PDF requests temporary camera access through the standard browser MediaDevices API and captures still frames locally in memory. Contrast cleanup and cropping run on your device canvas so crumpled receipts, forms, and whiteboards turn into readable page images.',
      'When you finish capturing pages, NexPDF wraps all frames into a single multi-page PDF container and triggers a local download. No camera frames are streamed to a cloud storage bucket.'
    ],
    useCasesTitle: 'Everyday camera-to-PDF scans',
    useCases: [
      'Capturing paper receipts while traveling for instant expense submissions.',
      'Turning signed physical forms into clean PDFs without a flatbed scanner.',
      'Saving whiteboard diagrams right after a team meeting.',
      'Digitizing warranties, manuals, and printed ID cards privately on your phone.'
    ],
    faqs: [
      {
        q: 'Does Scan to PDF work on both phones and laptops?',
        a: 'Yes. It works in modern mobile browsers using your rear camera as well as desktop browsers connected to a webcam or document camera.'
      },
      {
        q: 'Are my captured photos saved anywhere online?',
        a: 'No. Camera permission is only used inside your active browser tab to grab frames and build the PDF locally. Closing the tab clears temporary page buffers.'
      },
      {
        q: 'How can I get the sharpest possible scan from a phone camera?',
        a: 'Place the sheet on a contrasting dark surface, shoot straight overhead in even lighting to avoid shadows, and wait for autofocus to lock before snapping each page.'
      }
    ]
  },
  'protect-pdf': {
    shortName: 'Protect PDF',
    howItWorksTitle: 'How client-side PDF encryption works',
    howItWorks: [
      'NexPDF applies password encryption directly inside your browser before writing the output file bytes. Your open password, owner password, and permission flags never traverse the network and are never logged on a server.',
      'Setting a user (open) password requires anyone opening the file in Preview, Acrobat, or Chrome to enter that passphrase first. Setting a separate owner password restricts copying, editing, or printing actions in compliant PDF viewers.'
    ],
    useCasesTitle: 'Documents worth password-protecting',
    useCases: [
      'Sending payroll records, W-2s, or tax returns over email.',
      'Sharing bank statements or mortgage paperwork with a lender.',
      'Locking draft legal agreements or HR files before internal distribution.',
      'Restricting copying or printing on client-only reports and proposals.'
    ],
    faqs: [
      {
        q: 'Can you recover my password if I forget it?',
        a: 'No. Because the password never leaves your computer, we have no copy and no reset mechanism. Store the passphrase safely in a password manager before deleting the unprotected original.'
      },
      {
        q: 'What is the difference between open and owner passwords?',
        a: 'An open password blocks anyone from viewing the PDF at all without entering it. An owner password lets recipients view the file while signaling PDF readers to block printing, text copying, or edits.'
      },
      {
        q: 'Will encrypted PDFs open in standard viewers on macOS and Windows?',
        a: 'Yes. Standard AES-protected PDFs open natively in Apple Preview, Adobe Acrobat Reader, Microsoft Edge, Chrome, and Firefox when the viewer enters the password.'
      }
    ]
  },
  'unlock-pdf': {
    shortName: 'Unlock PDF',
    howItWorksTitle: 'How local PDF password removal works',
    howItWorks: [
      'When you supply the valid password for an encrypted PDF, NexPDF decrypts the document streams locally in browser memory, strips the encryption dictionary, and exports a clean standard PDF copy with no open prompt.',
      'Because decryption takes place on your own hardware, sensitive statements and payslips stay completely off third-party decryption servers.'
    ],
    useCasesTitle: 'When removing a PDF password helps',
    useCases: [
      'Removing repetitive open prompts on your own archived bank statements.',
      'Preparing a decrypted copy so you can merge, split, or annotate it in other tools.',
      'Sharing a document internally after a password is no longer needed.',
      'Saving searchable tax paperwork into encrypted personal cloud storage without double prompts.'
    ],
    faqs: [
      {
        q: 'Can this tool crack a PDF password I do not know?',
        a: 'No. You must already know the valid open or owner password. NexPDF removes encryption only after authenticating with the password you provide.'
      },
      {
        q: 'Is my PDF password sent anywhere during decryption?',
        a: 'No. Both the encrypted file and the password stay inside your browser tab memory and are discarded when you close or reload the page.'
      },
      {
        q: 'Does removing protection alter layout, fonts, or tables?',
        a: 'No. Once decrypted, the original page streams and vector elements are written cleanly into the new file without re-rasterizing text.'
      }
    ]
  },
  'rotate-pdf': {
    shortName: 'Rotate PDF',
    howItWorksTitle: 'How lossless PDF rotation works',
    howItWorks: [
      'Rotating pages in NexPDF updates the native /Rotate metadata value (0, 90, 180, or 270 degrees) on each PDF page dictionary in memory. The underlying content streams, fonts, and embedded images are untouched.',
      'That means rotation is both instant and completely lossless, and you can fix a single sideways exhibit inside a 50-page packet without disturbing the other 49 pages.'
    ],
    useCasesTitle: 'Quick PDF rotation fixes',
    useCases: [
      'Straightening upside-down pages coming out of an office feeder scanner.',
      'Turning landscape spreadsheets upright after combining mixed documents.',
      'Correcting phone-captured receipts saved sideways in a batch PDF.',
      'Preparing signed forms cleanly for printing or archiving.'
    ],
    faqs: [
      {
        q: 'Does rotating a PDF hurt image or text quality?',
        a: 'No. Updating the page rotation attribute keeps every glyph, vector line, and embedded photo pixel-identical to the source document.'
      },
      {
        q: 'Will the new orientation stick in every PDF reader?',
        a: 'Yes. Because the rotation angle is saved permanently inside each page dictionary of the exported PDF, Adobe Reader, Preview, Chrome, and print drivers all honor it.'
      },
      {
        q: 'Can I rotate only selected pages instead of the whole file?',
        a: 'Yes. You can adjust individual page thumbnails independently or apply a 90-degree or 180-degree turn across the entire document at once.'
      }
    ]
  },
  'rearrange-pdf': {
    shortName: 'Rearrange PDF',
    howItWorksTitle: 'How browser page reordering works',
    howItWorks: [
      'NexPDF generates lightweight thumbnail previews for each page locally and maps drag-and-drop moves to an internal page order array. When you export, it assembles a new PDF catalog copying only the kept pages in your updated sequence.',
      'Nothing is re-encoded or rasterized during export, so rearranging a large packet keeps fonts selectable, hyperlinks intact, and file size comparable to the original.'
    ],
    useCasesTitle: 'Everyday page ordering tasks',
    useCases: [
      'Deleting stray blank sheets left behind by a duplex scanner.',
      'Putting cover sheets, tables of contents, or executive summaries at the front.',
      'Sorting scanned notebook pages that fed into the scanner out of sequence.',
      'Dropping internal notes pages before sending a final copy to a client.'
    ],
    faqs: [
      {
        q: 'Can I delete pages and reorder the rest in one pass?',
        a: 'Yes. Remove unwanted pages and drag the remaining thumbnails into the right sequence before clicking export once.'
      },
      {
        q: 'Does reordering work on PDFs with mixed page sizes?',
        a: 'Yes. Each page keeps its exact dimensions and rotation angle when moved to a new position in the exported document.'
      },
      {
        q: 'Will links and selectable text survive page reordering?',
        a: 'Yes. NexPDF copies native page objects instead of taking screenshots, preserving vector graphics and embedded text.'
      }
    ]
  },
  'sign-pdf': {
    shortName: 'Sign PDF',
    howItWorksTitle: 'How client-side PDF signing works',
    howItWorks: [
      'NexPDF renders your document onto an interactive browser canvas where you can draw a handwritten signature, type one in a clean script font, or upload a signature image. When you export, the signature, initials, or date stamp is embedded directly onto the PDF page coordinates.',
      'Because the entire signing flow executes inside browser memory, confidential employment offers, NDAs, and lease agreements never pass through an external e-signature vendor database.'
    ],
    useCasesTitle: 'Common documents to sign offline',
    useCases: [
      'Signing apartment leases, sublease forms, and rental addenda.',
      'Completing contractor NDAs, W-9s, and freelance statements of work.',
      'Adding dates and initials to school permission slips or medical intake forms.',
      'Approving vendor quotes and purchase orders without printing paper.'
    ],
    faqs: [
      {
        q: 'Can I draw a signature with a trackpad, mouse, or touchscreen?',
        a: 'Yes. The signature pad supports mouse, laptop trackpad, finger touch on phones and tablets, and stylus input. You can also type your name or import a transparent PNG signature.'
      },
      {
        q: 'Is my signature image stored on NexPDF servers?',
        a: 'No. Your signature exists only inside your browser session while placing it on the document and is never uploaded or saved remotely.'
      },
      {
        q: 'What is the difference between this visual signature and a certificate-based digital signature?',
        a: 'This embeds a flattened handwritten or typed signature directly onto the PDF, ideal for everyday contracts, HR forms, and leases. Certificate-based cryptographic PKI signatures require a third-party Certificate Authority token.'
      }
    ]
  },
  'add-page-numbers': {
    shortName: 'Add Page Numbers',
    howItWorksTitle: 'How local PDF pagination works',
    howItWorks: [
      'NexPDF loads your PDF locally and draws crisp vector text strings directly onto each page margin using exact page bounding-box coordinates. You control placement (header or footer, left, center, or right), font sizing, and numbering format.',
      'Because page numbers are written as true PDF text overlays rather than raster stamps, every page stays searchable and sharp when printed on laser or inkjet hardware.'
    ],
    useCasesTitle: 'Documents that benefit from page numbers',
    useCases: [
      'Numbering court exhibits, discovery bundles, and legal appendices.',
      'Adding clean footer pagination to theses, manuals, and policy handbooks.',
      'Labeling merged slide decks or board packets before printing handouts.',
      'Formatting Page X of Y numbering across multi-section client reports.'
    ],
    faqs: [
      {
        q: 'Can I format numbers as Page X of Y instead of plain digits?',
        a: 'Yes. Choose from standard formats including plain digits (1, 2, 3) or total-aware styles like Page 1 of 12, positioned in the header or footer.'
      },
      {
        q: 'Does adding page numbers cover existing footer text?',
        a: 'You can pick left, center, or right alignment and preview placement before saving so numbers sit clearly inside empty margin space.'
      },
      {
        q: 'Will this alter original fonts or document searchability?',
        a: 'No. Existing page streams remain untouched and the added page numbers stay lightweight selectable vector text.'
      }
    ]
  },
  'watermark-pdf': {
    shortName: 'Watermark PDF',
    howItWorksTitle: 'How browser PDF watermarking works',
    howItWorks: [
      'NexPDF stamps customizable text or image overlays directly onto every page in memory, letting you adjust opacity, rotation angle, font scale, and positioning. Diagonal DRAFT, CONFIDENTIAL, or custom company labels are written as clean PDF layer operations.',
      'Because the file never leaves your computer, pre-release financial decks, unpublished manuscripts, and confidential legal drafts stay strictly local while being marked for review.'
    ],
    useCasesTitle: 'Practical PDF watermarking scenarios',
    useCases: [
      'Marking unapproved contracts and invoices with DRAFT or SAMPLE.',
      'Stamping CONFIDENTIAL across investor decks or board packages before sharing.',
      'Adding subtle ownership tags to photography proofs or design portfolios.',
      'Labeling obsolete document revisions as ARCHIVED or SUPERSEDED.'
    ],
    faqs: [
      {
        q: 'Can I control how dark or transparent the watermark looks?',
        a: 'Yes. Lower opacity keeps body copy and charts easy to read while keeping the watermark clearly visible both on screen and in print.'
      },
      {
        q: 'Are both diagonal and centered watermarks supported?',
        a: 'Yes. You can rotate text diagonally across the center of each page or anchor it straight in a header, footer, or corner.'
      },
      {
        q: 'Can recipients easily click and delete the watermark text?',
        a: 'Standard overlay watermarks deter casual reuse and clearly label document status. If you need permanent removal of underlying content, use Redact PDF instead.'
      }
    ]
  },
  'ocr-pdf': {
    shortName: 'OCR PDF',
    howItWorksTitle: 'How browser-based OCR reads scanned PDFs',
    howItWorks: [
      'NexPDF renders each scanned PDF page into an offscreen bitmap and runs Tesseract.js compiled to WebAssembly directly on your CPU. It analyzes pixel clusters against your selected language pack to recognize words, punctuation, and line breaks.',
      'Because the recognition model runs locally in your browser rather than on a remote OCR API, sensitive legal scans, receipts, and handwritten-adjacent office forms stay entirely on your machine.'
    ],
    useCasesTitle: 'When local OCR saves time',
    useCases: [
      'Copying clauses and tables out of flattened fax or scan PDFs.',
      'Extracting text from old paper invoices, receipts, and archival letters.',
      'Pulling citations or quotes from image-only academic papers and handouts.',
      'Converting photographed multi-page forms into editable .txt files.'
    ],
    faqs: [
      {
        q: 'Why does selecting the right document language matter?',
        a: 'Tesseract loads character patterns and dictionaries specific to each language. Picking the matching language cuts misread accents, ligatures, and diacritics significantly.'
      },
      {
        q: 'How accurate is browser OCR on low-contrast scans?',
        a: 'Clean 300 DPI black-and-white or sharp color scans produce the highest accuracy. Heavily skewed pages, dark shadows, or cursive handwriting may require quick manual proofreading.'
      },
      {
        q: 'Why is the first OCR run slightly slower than later pages?',
        a: 'The first run fetches and caches the Tesseract WebAssembly worker and language training file in your browser cache. Subsequent runs execute quickly offline.'
      }
    ]
  },
  'redact-pdf': {
    shortName: 'Redact PDF',
    howItWorksTitle: 'Why flattened redaction actually hides data',
    howItWorks: [
      'Simply drawing a black rectangle over text in a standard PDF editor does not erase the characters underneath. Anyone who opens the file can delete the rectangle or highlight and copy the hidden text straight out of the PDF stream.',
      'NexPDF performs destructive flattened redaction inside your browser. Covered regions are permanently replaced when the page is rasterized into flat pixel output, destroying the original hidden text tokens and vector paths before the file is saved.'
    ],
    useCasesTitle: 'Sensitive details to redact locally',
    useCases: [
      'Removing Social Security numbers, tax IDs, and bank account numbers before filing.',
      'Blacking out client names, home addresses, and phone numbers in shared case studies.',
      'Sanitizing medical records or pay stubs before sending proof of income.',
      'Hiding proprietary pricing lines inside vendor quotes and contracts.'
    ],
    faqs: [
      {
        q: 'Can someone copy-paste text from underneath a redacted box?',
        a: 'No. Because the exported output is permanently flattened, the underlying text characters inside redacted zones no longer exist anywhere inside the downloaded file.'
      },
      {
        q: 'Should I verify the redacted file before emailing it?',
        a: 'Yes. Always open the newly downloaded file in a separate PDF viewer, try selecting text across the blacked-out areas, and run a Ctrl/Cmd+F search for a redacted term to confirm zero matches.'
      },
      {
        q: 'Is my unredacted document ever uploaded anywhere?',
        a: 'No. Drawing, flattening, and export all run inside browser memory on your device, so the unredacted original never leaves your computer.'
      }
    ]
  },
  'html-to-pdf': {
    shortName: 'HTML to PDF',
    howItWorksTitle: 'How local HTML-to-PDF rendering works',
    howItWorks: [
      'NexPDF renders your HTML markup and inline CSS directly inside a sandboxed preview surface in your browser, letting you verify layout spacing, tables, borders, and typography before exporting a downloadable PDF file.',
      'Because rendering happens client-side, you can turn local invoice templates, internal reports, or email drafts into formatted PDFs without provisioning Puppeteer, wkhtmltopdf, or external API keys.'
    ],
    useCasesTitle: 'Developer and business HTML exports',
    useCases: [
      'Generating clean PDF invoices from reusable HTML and CSS templates.',
      'Saving styled email newsletters or receipts as printable archival copies.',
      'Exporting documentation snippets, specs, or change logs for offline review.',
      'Previewing CSS print rules quickly without running a headless browser locally.'
    ],
    faqs: [
      {
        q: 'Does inline CSS styling appear in the exported PDF?',
        a: 'Yes. Inline styles and embedded style blocks control colors, borders, spacing, tables, and typography directly in the live preview and final output.'
      },
      {
        q: 'Why might external web fonts or remote images not appear?',
        a: 'External assets blocked by CORS or unavailable offline cannot be painted into the exported canvas reliably. System fonts and data-URI embedded images always render consistently.'
      },
      {
        q: 'Can I paste sensitive internal reports containing client data?',
        a: 'Yes. Nothing you paste into the HTML editor is transmitted to an external rendering server.'
      }
    ]
  },
  'images-to-pdf': {
    shortName: 'Images to PDF',
    howItWorksTitle: 'How images are compiled into one PDF',
    howItWorks: [
      'NexPDF reads each selected JPG, PNG, or WebP file directly from your device, calculates aspect-preserving placement inside your chosen page size and margin settings, and writes the image streams into a single clean PDF document.',
      'Because compilation executes in local memory, you can drop dozens of photos, reorder thumbnails visually, and export immediately with zero upload progress bars.'
    ],
    useCasesTitle: 'Common image-to-PDF compilations',
    useCases: [
      'Combining photographed passport pages, IDs, or signed forms into one submission file.',
      'Bundling UI mockups or art portfolio pieces into a shareable client PDF.',
      'Turning sequential receipt photos into one monthly expense document.',
      'Archiving handwritten whiteboard photos and study sheets as one printable packet.'
    ],
    faqs: [
      {
        q: 'Which image formats can I drop in together?',
        a: 'You can mix JPG, PNG, and WebP images inside the same batch and arrange them into any final page sequence before exporting.'
      },
      {
        q: 'Can I adjust margins or switch between portrait and landscape?',
        a: 'Yes. Configure page orientation and border margins before compiling so tall phone screenshots and wide camera photos fit cleanly without awkward clipping.'
      },
      {
        q: 'Is there a cap on how many images go into one PDF?',
        a: 'No artificial count limit applies. Very large batches of uncompressed 12 MP photos simply use more local RAM while generating the PDF file.'
      }
    ]
  },
  'text-to-pdf': {
    shortName: 'Text to PDF',
    howItWorksTitle: 'How plain text becomes a formatted PDF',
    howItWorks: [
      'NexPDF wraps your plain text or pasted notes into cleanly paginated PDF frames inside your browser, applying consistent line height, margins, and typography automatically so paragraphs break cleanly across pages.',
      'Exported PDFs contain true selectable vector text rather than rasterized images, keeping final file sizes down to a few kilobytes.'
    ],
    useCasesTitle: 'Quick plain-text-to-PDF tasks',
    useCases: [
      'Turning meeting notes, drafts, or README files into clean shareable documents.',
      'Archiving log excerpts or configuration snippets for audit records.',
      'Converting raw pasted letters or policies into fixed-layout printable copies.',
      'Creating lightweight handouts from plain text without opening a heavy word processor.'
    ],
    faqs: [
      {
        q: 'Is text inside the generated PDF selectable and searchable?',
        a: 'Yes. Text to PDF writes native vector glyph objects into each page, so Ctrl/Cmd+F search and copy-paste work in every PDF viewer.'
      },
      {
        q: 'How tiny is a typical text-only PDF file?',
        a: 'A multi-page plain text document usually exports to only a few dozen kilobytes, making it fast to email or store.'
      },
      {
        q: 'Are pasted notes stored or logged anywhere?',
        a: 'No. Everything stays inside your browser tab memory and clears as soon as you close or refresh the page.'
      }
    ]
  }
};
