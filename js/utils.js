function getFileName() {
    return getDefaultFileName() + '.txt';
}

function getPdfFileName() {
    return getDefaultFileName() + '.pdf';
}

function getDocxFileName() {
    return getDefaultFileName() + '.docx';
}

function getHtmlFileName() {
    return getDefaultFileName() + '.html';
}

function getDefaultFileName() {
    return 'Notes-' + getCurrentDate();
}

async function promptForDownloadFileName(extension, formatName) {
    const result = await Swal.fire({
        title: `Download as ${formatName}`,
        input: 'text',
        inputLabel: `File name <span class="download-file-extension">.${extension}</span>`,
        inputValue: getDefaultFileName(),
        inputPlaceholder: 'File name',
        showCancelButton: true,
        confirmButtonText: 'Download',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#3085d6',
        customClass: {
            popup: 'download-file-dialog'
        },
        reverseButtons: true,
        allowOutsideClick: false,
        inputAutoTrim: true,
        didOpen: () => {
            const input = Swal.getInput();
            if (input) {
                input.focus();
                input.select();
            }
        },
        inputValidator: (inputValue) => {
            if (!inputValue || !inputValue.trim()) {
                return 'Please enter a file name.';
            }

            return undefined;
        }
    });

    // Older bundled SweetAlert2 versions only expose `value` on confirmation.
    const isConfirmed = typeof result.isConfirmed === 'boolean'
        ? result.isConfirmed
        : Boolean(result.value);

    if (!isConfirmed || !result.value) {
        return null;
    }

    const fileName = result.value.trim().replace(new RegExp(`\\.${extension}$`, 'i'), '');
    return `${fileName}.${extension}`;
}

function getCurrentDate() {
    const currentDate = new Date();

    return currentDate.getDate() + '-' + (currentDate.getMonth() + 1) + '-' + currentDate.getFullYear();
}

function showToast(message) {
    let toast = document.getElementById('toast');
    toast.className = 'show';
    toast.innerHTML = message;
    
    setTimeout(function () {
        toast.className = toast.className.replace('show', '');
    }, 2000);
}

function debounce(func, wait, immediate) {
    let timeout;
    return function () {
        let context = this;
        let args = arguments;
        let later = function () {
            timeout = null;
            if (!immediate) {
                func.apply(context, args);
            }
        };

        let callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) {
            func.apply(context, args);
        }
    };
}

function saveTextAsFile(textToWrite, fileNameToSaveAs) {
    let textFileAsBlob = new Blob([textToWrite], { type: 'text/plain' });
    let downloadLink = document.createElement('a');
    downloadLink.download = fileNameToSaveAs;
    downloadLink.innerHTML = 'Download File';

    if (window.webkitURL != null) {
        downloadLink.href = window.webkitURL.createObjectURL(textFileAsBlob);
    } else {
        downloadLink.href = window.URL.createObjectURL(textFileAsBlob);
        downloadLink.style.display = 'none';
        document.body.appendChild(downloadLink);
    }

    downloadLink.click();
}

function getPWADisplayMode() {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;

    if (document.referrer.startsWith('android-app://')) {
        return 'twa';
    } else if (navigator.standalone || isStandalone) {
        return 'standalone';
    }

    return 'browser';
}

function enableDarkMode(lightmodeText, darkMetaColor, metaThemeColor) {
    $(document.body).addClass('dark');
    $('.navbar').removeClass('navbar-default');
    $('#mode').attr('title', lightmodeText);
    $('#themeIcon').attr('src', 'img/navbar/light-theme.svg')
    metaThemeColor.setAttribute('content', darkMetaColor);
    localStorage.setItem('mode', 'dark');
}

function enableLightMode(darkmodeText, lightMetaColor, metaThemeColor) {
    $(document.body).removeClass('dark');
    $('.navbar').addClass('navbar-default');
    $('#mode').attr('title', darkmodeText);
    $('#themeIcon').attr('src', 'img/navbar/dark-theme.svg')
    metaThemeColor.setAttribute('content', lightMetaColor);
    localStorage.setItem('mode', 'light');
}

function enableDeviceTheme(themeConfig) {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        enableDarkMode(themeConfig.lightmodeText, themeConfig.darkMetaColor, themeConfig.metaThemeColor)
    } else {
        enableLightMode(themeConfig.darkmodeText, themeConfig.lightMetaColor, themeConfig.metaThemeColor)
    }

    localStorage.setItem('mode', 'device');
}

function resetFontSize(defaultFontSize) {
    $('#note').css('font-size', defaultFontSize + "px");
    $('#fontSize').val(defaultFontSize);
}

function resetLineHeight(defaultLineHeight) {
    $('#note').css('line-height', defaultLineHeight + "px");
    $('#lineHeight').val(defaultLineHeight);
}

function resetFontWeight(defaultFontWeight) {
    $('#note').css('font-weight', defaultFontWeight);
    $('#fontWeight').val(defaultFontWeight);
}

function resetShowWordCountPill(defaultShowWordCountPill) {
    defaultShowWordCountPill === 'Yes' ? $('.word-count-container').show() : $('.word-count-container').hide();
    $('#showWordCountPill').prop('checked', defaultShowWordCountPill === 'Yes');
}

function resetWriteDirection(defaultWriteDirection) {
    $('#note').css('direction', defaultWriteDirection);
    $('#writeDirection').val(defaultWriteDirection);
}

function resetTexture(defaultTexture) {
    $(document.body).removeClass('dotted-paper');
    $(document.body).removeClass('graph-paper');
    $(document.body).removeClass('chessboard-paper');
    $(document.body).removeClass('starfield-paper');
    $(document.body).removeClass('grain-paper');
    $(document.body).removeClass('linen-paper');
    $(document.body).removeClass('recycled-paper');
    $(document.body).removeClass('newspaper-paper');
    $(document.body).removeClass('marble-paper');
    $('#texture').val(defaultTexture);
}

function resetFont(defaultFont) {
    $('#note').removeClass('dyslexic monospaced serif handwritten humanist pixel typewriter crayon');
    $('#font').val(defaultFont);
}

function resetOptimalLineLength(defaultEditorPadding, defaultOption) {
    const textArea = document.getElementById('note');
    textArea.style.padding = defaultEditorPadding;
    $('#optimalLineLength').prop('checked', defaultOption);
}

function countWords(str) {
    const trimmedText = str.trim();

    if (trimmedText === '') {
        return 0;
    }

    return trimmedText.split(/\s+/).length;
}

function extractWordTokens(str) {
    return str.toLowerCase().match(/\b[a-z']+\b/g) || [];
}

function countSyllables(word) {
    const cleanedWord = word.toLowerCase().replace(/[^a-z']/g, '');

    if (cleanedWord.length === 0) {
        return 0;
    }

    let syllableCount = cleanedWord
        .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '')
        .replace(/^y/, '')
        .match(/[aeiouy]{1,2}/g);

    syllableCount = syllableCount ? syllableCount.length : 1;

    return syllableCount;
}

function calculateCharactersAndWords(str) {
    const characterCount = str.length;
    const wordCount = str !== '' ? countWords(str) : 0;
    const characterString = characterCount > 1 ? 'characters' : 'character';
    const wordString = wordCount > 1 ? 'words' : 'word';
    const wordCountText = `${characterCount} ${characterString} • ${wordCount} ${wordString}`;
    
    return wordCountText;
}

function calculateNoteStatistics(str) {
    if (!str || str.trim() === '') {
        return {
            characters: 0,
            words: 0,
            sentences: 0,
            paragraphs: 0,
            averageWordLength: 0,
            readingTime: '0 min',
            uniqueWords: 0,
            lexicalDensity: '0%',
            lexicalDensityScore: '0%',
            mostCommonWord: 'N/A',
            readabilityScore: '0.0',
            estimatedPages: '0 pages',
            estimatedSpeakingTime: '0 min'
        };
    }

    const characters = str.length;
    const words = countWords(str);
    const wordTokens = extractWordTokens(str);
    
    // Count sentences (split by . ! ?)
    const sentences = str.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    
    // Count paragraphs (split by double newlines or multiple line breaks)
    const paragraphs = str.split(/\n\n+/).filter(p => p.trim().length > 0).length;
    
    // Calculate average word length
    const averageWordLength = words > 0 ? (characters / words).toFixed(2) : 0;
    
    // Calculate reading time (average 200 words per minute)
    const readingTimeMinutes = Math.ceil(words / 200);
    const readingTime = readingTimeMinutes === 1 ? '1 min' : `${readingTimeMinutes} mins`;
    
    const contentWords = wordTokens.filter(word => !STOP_WORDS.has(word));

    // Calculate unique words from the full token set
    const wordFrequency = {};
    wordTokens.forEach(word => {
        wordFrequency[word] = (wordFrequency[word] || 0) + 1;
    });

    // Calculate most common content word separately so stop words are excluded
    const contentWordFrequency = {};
    let maxCount = 0;
    let mostCommonWord = 'N/A';

    contentWords.forEach(word => {
        contentWordFrequency[word] = (contentWordFrequency[word] || 0) + 1;
        if (contentWordFrequency[word] > maxCount) {
            maxCount = contentWordFrequency[word];
            mostCommonWord = word;
        }
    });

    const uniqueWords = Object.keys(wordFrequency).length;
    const lexicalDensityScore = words > 0 ? ((contentWords.length / words) * 100).toFixed(1) : 0;

    const syllableCount = wordTokens.reduce((total, word) => total + countSyllables(word), 0);
    const averageWordsPerSentence = sentences > 0 ? words / sentences : words;
    const averageSyllablesPerWord = words > 0 ? syllableCount / words : 0;
    const readabilityScore = sentences > 0 && words > 0
        ? Math.max(0, Math.min(100, 206.835 - (1.015 * averageWordsPerSentence) - (84.6 * averageSyllablesPerWord))).toFixed(1)
        : '0.0';

    const estimatedPagesValue = Math.round((words / 250) * 10) / 10;
    const estimatedPages = estimatedPagesValue === 0
        ? '0.0 pages'
        : `${estimatedPagesValue.toFixed(1)} ${estimatedPagesValue === 1 ? 'page' : 'pages'}`;

    const speakingTimeMinutes = Math.ceil(words / 130);
    const estimatedSpeakingTime = speakingTimeMinutes === 1 ? '1 min' : `${speakingTimeMinutes} mins`;
    
    return {
        characters,
        words,
        sentences,
        paragraphs,
        averageWordLength,
        readingTime,
        uniqueWords,
        lexicalDensity: `${lexicalDensityScore}%`,
        mostCommonWord: mostCommonWord === 'N/A' ? mostCommonWord : mostCommonWord.charAt(0).toUpperCase() + mostCommonWord.slice(1),
        readabilityScore,
        estimatedPages,
        estimatedSpeakingTime,
        lexicalDensityScore: `${lexicalDensityScore}%`
    };
}

const STOP_WORDS = new Set([
    'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'as', 'at',
    'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by',
    'can', 'cannot', 'could',
    'did', 'do', 'does', 'doing', 'down', 'during',
    'each',
    'few', 'for', 'from', 'further',
    'had', 'has', 'have', 'having', 'he', 'her', 'here', 'hers', 'herself', 'him', 'himself', 'his', 'how',
    'i', 'if', 'in', 'into', 'is', 'it', 'its', 'itself',
    'just',
    'me', 'more', 'most', 'my', 'myself',
    'no', 'nor', 'not', 'now',
    'of', 'off', 'on', 'once', 'only', 'or', 'other', 'our', 'ours', 'ourselves', 'out', 'over', 'own',
    'same', 'she', 'should', 'so', 'some', 'such',
    'than', 'that', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there', 'these', 'they', 'this',
    'those', 'through', 'to', 'too',
    'under', 'until', 'up',
    'very',
    'was', 'we', 'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'will', 'with',
    'you', 'your', 'yours', 'yourself', 'yourselves'
]);

function copyNotesToClipboard(note) {
    navigator.clipboard.writeText(note).then(function () {
        Swal.fire({
            toast: true,
            position: 'bottom',
            icon: 'success',
            title: 'Notes copied to clipboard!',
            showConfirmButton: false,
            timer: 2000,
            customClass: {
                popup: 'swal-toast-bottom-offset'
            }
        });
    }, function () {
        Swal.fire({
            toast: true,
            position: 'bottom',
            icon: 'failure',
            title: 'Fail to copy. Check permissions for clipboard.',
            showConfirmButton: false,
            timer: 2000,
            customClass: {
                popup: 'swal-toast-bottom-offset'
            }
        });
    });
}

function toggleTheme({
    lightmodeText, 
    darkmodeText, 
    lightMetaColor, 
    darkMetaColor, 
    metaThemeColor
}) {
    get(document.body).toggleClass('dark');
    let bodyClass = get(document.body).attr('class');

    if (bodyClass === 'dark') {
        enableDarkMode(lightmodeText, darkMetaColor, metaThemeColor)
    } else {
        enableLightMode(darkmodeText, lightMetaColor, metaThemeColor)
    }

    setState('isUserPreferredTheme', 'true');
}

function deleteNotes() {
    const { notepad } = selector();
    
    Swal.fire({
        title: 'Want to delete notes?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, Delete!',
        cancelButtonText: 'No, keep it.'
    }).then((result) => {
        if (result.value) {
            // save a snapshot before deleting it
            window.snapshotsManager.createSnapshot();

            notepad.note.val('').focus();
            setState('note', '');

            Swal.fire(
                'Deleted!',
                'Your notes has been deleted.',
                'success'
            )
        }
    })
}

let focusModeHoverTimer = null;

function toggleFocusMode(notepad) {
    const navbar = document.querySelector('.navbar');
    const bodyElement = document.body;
    const textArea = document.getElementById('note');
    const closeButton = document.getElementById('focusModeCloseButton');
    
    // Check if focus mode is currently active
    const isFocusMode = document.documentElement.hasAttribute('data-focus-mode');
    
    if (!isFocusMode) {
        // Entering focus mode
        document.documentElement.setAttribute('data-focus-mode', 'true');
        navbar.style.display = 'none';
        bodyElement.style.paddingTop = '0';
        textArea.style.borderRight = 'none';
        textArea.style.borderLeft = 'none';
        
        // Show close button
        closeButton.style.display = 'block';

        // Hide toast popup
        const toastPopup = document.querySelector('.toast-popup');
        if (toastPopup) {
            toastPopup.classList.remove('show');
        }
        
        notepad.bottomLine.hide();

        // Keep focus on textarea
        textArea.focus();
    } else {
        // Exiting focus mode
        turnOffFocusMode(notepad);
    }
}

// a function for turning off focus mode
function turnOffFocusMode(notepad) {
    const navbar = document.querySelector('.navbar');
    const bodyElement = document.body;
    const textArea = document.getElementById('note');
    const closeButton = document.getElementById('focusModeCloseButton');
    
    // Remove focus mode
    document.documentElement.removeAttribute('data-focus-mode');
    
    // Hide close button
    closeButton.style.display = 'none';
    
    // Reset styles
    navbar.style.display = '';
    bodyElement.style.paddingTop = '';
    textArea.style.borderRight = '';
    textArea.style.borderLeft = '';
    
    if (localStorage.getItem('userChosenWordCountPillSelected') === 'Yes' || selector().defaultConfig.defaultShowWordCountPill === 'Yes') {
        notepad.bottomLine.show();
    }

    // Keep focus on textarea
    textArea.focus();
}

function toggleFullScreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        $('#arrowPointsOut').hide();
        $('#arrowPointsIn').show();
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
            $('#arrowPointsIn').hide();
            $('#arrowPointsOut').show();
        }
    }
}

function exportNotesAsPDF(textToWrite, fileNameToSaveAs) {
    const pdf = new window.jspdf.jsPDF();
    const marginLeft = 10;
    const marginTop = 10;

    // Width of text area
    const maxWidth = 180; 
    
    const lineHeight = 10;

    // Height of a single page
    const pageHeight = pdf.internal.pageSize.height; 

    // Initial Y position for text
    let yPosition = marginTop; 

    // Split content into lines that fit within maxWidth
    const lines = pdf.splitTextToSize(textToWrite, maxWidth);

    lines.forEach(line => {
        if (yPosition + lineHeight > pageHeight) {
            pdf.addPage();  // Add a new page if content exceeds page height
            yPosition = marginTop; // Reset Y position for new page
        }
        pdf.text(line, marginLeft, yPosition);
        yPosition += lineHeight;
    });
    
    pdf.save(fileNameToSaveAs);
}

function exportNotesAsDocx(textToWrite, fileNameToSaveAs) {
    const doc = new docx.Document({
        sections: [{
            properties: {},
            children: [
                new docx.Paragraph({
                    children: [
                        new docx.TextRun({
                            text: textToWrite,
                        }),
                    ],
                }),
            ],
        }]
    });

    docx.Packer.toBlob(doc).then(blob => {
        const downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(blob);
        downloadLink.download = fileNameToSaveAs;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    });
}

function shareNotes(textToShare) {
    if (navigator.share) {
        navigator.share({
            text: textToShare,
            url: 'https://notepad.js.org',
        })
        .then( () => console.log("Successful share"))
        .catch(e => console.log("Error sharing:", e))
    }
}

function downloadHTML(textToWrite, fileNameToSaveAs) {
    const htmlContent = `<html>
        <head><title>Downloaded HTML</title></head>
        <body>
            <pre style="white-space: pre-wrap; word-wrap: break-word;">${textToWrite}</pre>
        </body>
    </html>`;
    
    const blob = new Blob([htmlContent], { type: "text/html" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = fileNameToSaveAs;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart-float';
    heart.innerHTML = '❤';

    // Random position around the coffee icon
    const size = Math.random() * 10 + 8; // Size between 10-20px
    const posX = Math.random() * 20 - 15; // Random X position (-10 to 10)
    const rotation = Math.random() * 40 - 20; // Random rotation (-20 to 20 degrees)

    heart.style.left = `calc(50% + ${posX}px)`;
    heart.style.fontSize = `${size}px`;
    heart.style.transform = `rotate(${rotation}deg)`;

    // Random animation duration (0.8s to 1.5s)
    const duration = Math.random() * 0.7 + 0.8;
    heart.style.animationDuration = `${duration}s`;

    // Remove the heart after animation completes
    heart.addEventListener('animationend', function () {
        this.remove();
    });

    return heart;
}

function setupCoffeeIconAnimation() {
    const coffeeIcon = document.querySelector('.coffee-icon');
    let hoverInterval;

    coffeeIcon.addEventListener('mouseenter', function () {
        // Create a heart every 200ms while hovering
        hoverInterval = setInterval(() => {
            const heart = createHeart();
            this.appendChild(heart);
        }, 350);
    });

    coffeeIcon.addEventListener('mouseleave', function () {
        // Clear the interval when mouse leaves
        clearInterval(hoverInterval);
    });

    coffeeIcon.onclick = function () {
        clearInterval(hoverInterval);
    };
}

function updateWordCountPill (note = '') {
    const { notepad } = selector();
    const characterAndWordCountText = calculateCharactersAndWords(note);
    notepad.wordCount.text(characterAndWordCountText);
}
