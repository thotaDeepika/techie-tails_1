document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const usernameModal = document.getElementById('usernameModal');
    const usernameInput = document.getElementById('usernameInput');
    const saveUsernameBtn = document.getElementById('saveUsernameBtn');
    const usernameDisplay = document.getElementById('usernameDisplay');
    const userAvatarImg = document.getElementById('userAvatarImg');

    const newPostBtn = document.getElementById('newPostBtn');
    const newPostModal = document.getElementById('newPostModal');
    const newPostForm = document.getElementById('newPostForm');

    const fullPostModal = document.getElementById('fullPostModal');
    const fullPostContentEl = document.getElementById('fullPostContent');

    const upgradeBtn = document.getElementById('upgradeBtn');
    const upgradeModal = document.getElementById('upgradeModal');

    const articleGrid = document.getElementById('articleGrid');
    const searchInput = document.getElementById('searchInput');
    const feedContent = document.getElementById('feedContent'); // Scrollable feed area
    const loadingIndicator = document.getElementById('loadingIndicator');

    const tooltipElement = document.getElementById('tooltip');
    const bookmarksListEl = document.getElementById('bookmarksList'); // Corrected variable name

    // Initialize Showdown.js Markdown converter
    const markdownConverter = new showdown.Converter();
    markdownConverter.setOption('simpleLineBreaks', true); // Convert single newlines to <br>
    markdownConverter.setOption('ghCompatibleHeaderId', true); // GitHub compatible header IDs

    // --- State & Data ---
    // Initial set of articles (simulating data from a backend)
    let articles = [
        {
            id: '1',
            author: 'Tech Explorer',
            avatar: 'https://placehold.co/32x32/E8117F/FFFFFF?text=TE',
            title: 'The Future of Web Development: Trends to Watch in 2025',
            tags: ['webdev', 'future-tech', 'javascript', 'ai'],
            image: 'https://placehold.co/600x338/2E2E2E/CCCCCC?text=Future+Web',
            content: `## The Evolving Landscape of Web Development\n\nThe world of web development is in a constant state of flux. As we look towards 2025, several key trends are set to redefine how we build and interact with websites and applications.\n\n### 1. Artificial Intelligence (AI) and Machine Learning (ML)\nAI is no longer a buzzword but a practical tool. Expect more AI-powered:\n- Personalized user experiences\n- Automated testing and code generation\n- Intelligent chatbots and virtual assistants\n\n\`\`\`javascript\n// Example: Simple AI-driven content suggestion\nfunction suggestContent(userPreferences) {\n  // AI logic here\n  return "Recommended Article: Mastering AI in JS";\n}\n\`\`\`\n\n### 2. Server-Side Rendering (SSR) and Static Site Generation (SSG) Resurgence\nFor performance and SEO, frameworks like Next.js, Nuxt.js, and SvelteKit will continue to gain traction. The focus is on delivering content faster and more efficiently.\n\n### 3. WebAssembly (Wasm)\nWebAssembly allows running code written in languages like C++, Rust, and Go directly in the browser, unlocking near-native performance for web applications.\n\n> "WebAssembly is a game changer for performance-critical web applications." - A Web Developer\n\n### 4. Low-Code/No-Code Platforms\nThe democratization of web development continues with platforms that allow users to build applications with minimal coding. This empowers more people to bring their ideas to life.\n\n### 5. Enhanced Security Focus\nWith increasing cyber threats, expect even greater emphasis on:\n- Secure coding practices\n- Advanced authentication methods (Passkeys)\n- Proactive vulnerability management\n\nStay curious and keep learning to stay ahead in this exciting field!`,
            likes: 482,
            comments: 35,
            isBookmarked: false,
            isLiked: false,
            date: 'May 22, 2024',
            readTime: '7 min read'
        },
        {
            id: '2',
            author: 'Data Diva',
            avatar: 'https://placehold.co/32x32/4A90E2/FFFFFF?text=DD',
            title: 'Understanding DNSSEC: A Deep Dive into Domain Security',
            tags: ['dns', 'security', 'networking', 'infrastructure'],
            image: 'https://placehold.co/600x338/50E3C2/FFFFFF?text=DNSSEC+Shield',
            content: `### What is DNSSEC?\nDNSSEC stands for Domain Name System Security Extensions. It's a suite of specifications for securing certain kinds of information provided by the Domain Name System (DNS) as used on IP networks. DNSSEC provides origin authentication of DNS data, data integrity, and authenticated denial of existence.\n\n#### Why is it Important?\nWithout DNSSEC, an attacker can potentially hijack DNS lookups and redirect users to malicious websites (DNS spoofing or cache poisoning).\n\n**Key Components:**\n- **Resource Record Signature (RRSIG):** Contains a cryptographic signature of a DNS record set.\n- **DNSKEY:** Contains the public key used to verify signatures.\n- **Delegation Signer (DS):** Establishes a chain of trust between parent and child zones.\n\nImplementing DNSSEC is a crucial step towards a more secure internet. While it adds complexity, the protection it offers against common DNS attacks is invaluable.`,
            likes: 210,
            comments: 18,
            isBookmarked: true, // Example of a bookmarked article
            isLiked: false,
            date: 'May 20, 2024',
            readTime: '6 min read'
        },
        {
            id: '3',
            author: 'Code Crafter',
            avatar: 'https://placehold.co/32x32/F5A623/FFFFFF?text=CC',
            title: 'Mastering Asynchronous JavaScript: Callbacks, Promises, and Async/Await',
            tags: ['javascript', 'es6', 'async', 'promises'],
            image: 'https://placehold.co/600x338/BD10E0/FFFFFF?text=Async+JS',
            content: `## Navigating Asynchronous Operations in JavaScript\n\nJavaScript is single-threaded, meaning it can only do one thing at a time. Asynchronous operations allow your program to continue running while waiting for long-running tasks (like API calls or file reading) to complete.\n\n### 1. Callbacks\nThe traditional way. A function passed as an argument to another function, executed after the outer function has completed.\n\`\`\`javascript\nfunction fetchData(callback) {\n  setTimeout(() => {\n    callback(null, { data: "Sample Data" });\n  }, 1000);\n}\n\nfetchData((error, result) => {\n  if (error) console.error(error);\n  else console.log(result.data);\n});\n\`\`\`\n*Problem:* Callback Hell (deeply nested callbacks).\n\n### 2. Promises\nAn object representing the eventual completion (or failure) of an asynchronous operation. Promises offer better readability and error handling.\n\`\`\`javascript\nfunction fetchDataPromise() {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      resolve({ data: "Promise Data" });\n      // reject(new Error("Failed to fetch!"));\n    }, 1000);\n  });\n}\n\nfetchDataPromise()\n  .then(result => console.log(result.data))\n  .catch(error => console.error(error));\n\`\`\`\n\n### 3. Async/Await\nSyntactic sugar built on top of Promises, making asynchronous code look and behave a bit more like synchronous code.\n\`\`\`javascript\nasync function getData() {\n  try {\n    const result = await fetchDataPromise();\n    console.log(result.data);\n  } catch (error) {\n    console.error(error);\n  }\n}\n\ngetData();\n\`\`\`\nAsync/Await is generally the preferred method for modern JavaScript development due to its clarity.`,
            likes: 750,
            comments: 92,
            isBookmarked: false,
            isLiked: true, // Example of a liked article
            date: 'May 15, 2024',
            readTime: '8 min read'
        }
    ];
    let isLoadingMore = false; // Flag to prevent multiple simultaneous loads
    let currentUsername = '';

    // --- Functions ---

    // Modal Handling Utility Functions
    function openModal(modalElement) {
        if (modalElement) {
            modalElement.style.display = 'flex'; // Use flex for centering
            // Add a class to body to prevent background scrolling if needed
            // document.body.classList.add('modal-open');
        }
    }

    function closeModal(modalElement) {
        if (modalElement) {
            modalElement.style.display = 'none';
            // document.body.classList.remove('modal-open');
        }
    }

    // Event listeners for closing modals
    document.querySelectorAll('[data-modal-close]').forEach(button => {
        button.addEventListener('click', () => {
            const modalToClose = document.getElementById(button.dataset.modalClose);
            closeModal(modalToClose);
        });
    });
    // Close modal on Escape key press
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(modal => closeModal(modal));
        }
    });
    // Close modal on backdrop click
     window.addEventListener('click', (event) => {
        document.querySelectorAll('.modal').forEach(modal => {
            if (event.target === modal) { // If click is directly on the modal backdrop
                closeModal(modal);
            }
        });
    });


    // Username Handling
    function loadUsername() {
        const storedName = localStorage.getItem('techieTailsUsername');
        if (storedName) {
            currentUsername = storedName;
            usernameDisplay.textContent = currentUsername;
            // Update avatar with first letter of username
            userAvatarImg.src = `https://placehold.co/28x28/7F00FF/FFFFFF?text=${currentUsername.substring(0,1).toUpperCase()}&font=inter`;
            closeModal(usernameModal);
        } else {
            openModal(usernameModal); // Prompt for username if not found
        }
    }

    saveUsernameBtn.addEventListener('click', () => {
        const name = usernameInput.value.trim();
        if (name) {
            currentUsername = name;
            localStorage.setItem('techieTailsUsername', currentUsername);
            usernameDisplay.textContent = currentUsername;
            userAvatarImg.src = `https://placehold.co/28x28/7F00FF/FFFFFF?text=${currentUsername.substring(0,1).toUpperCase()}&font=inter`;
            closeModal(usernameModal);
            usernameInput.value = ''; // Clear input field
        } else {
            // Simple alert for now, could be a more integrated message
            alert('Please enter a name.');
        }
    });

    // Article Rendering Function
    function createArticleCardHTML(article) {
        const tagsHTML = article.tags.map(tag => `<span class="tag">#${tag}</span>`).join('');
        // Generate a short preview from the Markdown content (first ~100 chars, plain text)
        const plainTextContent = markdownConverter.makeHtml(article.content).replace(/<[^>]*>?/gm, ''); // Strip HTML tags
        const shortContentPreview = plainTextContent.substring(0, 100) + (plainTextContent.length > 100 ? '...' : '');

        return `
            <div class="article-card" data-id="${article.id}">
                <div class="card-header">
                    <img src="${article.avatar}" alt="${article.author}'s avatar" class="card-avatar" onerror="this.src='https://placehold.co/32x32/CCCCCC/969696?text=X&font=inter'">
                    <span class="card-author">${article.author}</span>
                </div>
                <h2 class="card-title">${article.title}</h2>
                <div class="card-tags">${tagsHTML}</div>
                <div class="card-meta">${article.date} &bull; ${article.readTime}</div>
                ${article.image ? `<div class="card-image-placeholder"><img src="${article.image}" alt="${article.title}" onerror="this.style.display='none'; this.parentElement.style.backgroundColor='var(--border-color)'; this.parentElement.innerHTML='<p style=\\'text-align:center;color:var(--text-secondary);padding:1rem;\\'>Image not found</p>';"></div>` : ''}
                <p class="card-content-preview">${shortContentPreview}</p>
                <div class="card-actions">
                    <span class="action-item like-btn ${article.isLiked ? 'liked' : ''}" data-tooltip="Like">
                        <i class="fas fa-heart"></i> ${article.likes}
                    </span>
                    <span class="action-item comment-btn" data-tooltip="Comments">
                        <i class="fas fa-comment"></i> ${article.comments}
                    </span>
                    <span class="action-item bookmark-btn ${article.isBookmarked ? 'bookmarked' : ''}" data-tooltip="Bookmark">
                        <i class="fas fa-bookmark"></i>
                    </span>
                    <span class="action-item share-btn" data-tooltip="Share">
                        <i class="fas fa-share-alt"></i>
                    </span>
                </div>
            </div>
        `;
    }

    function renderArticles(articlesToRender = articles) {
        if (!articleGrid) return; // Guard clause if element not found
        articleGrid.innerHTML = articlesToRender.map(createArticleCardHTML).join('');
        addEventListenersToCards(); // Re-attach event listeners to newly rendered cards
        updateBookmarksListDisplay(); // Update the bookmarks in the sidebar
    }

    // New Post Handling
    if (newPostBtn) newPostBtn.addEventListener('click', () => openModal(newPostModal));
    if (newPostForm) {
        newPostForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = e.target.postTitle.value.trim();
            const tags = e.target.postTags.value.split(',').map(tag => tag.trim().toLowerCase()).filter(tag => tag);
            const imageUrl = e.target.postImageUrl.value.trim();
            const content = e.target.postContent.value.trim();

            if (!title || !content) {
                alert('Title and Content are required fields.');
                return;
            }

            const newArticle = {
                id: String(Date.now()), // Simple unique ID based on timestamp
                author: currentUsername || 'Anonymous User',
                avatar: `https://placehold.co/32x32/3498DB/FFFFFF?text=${(currentUsername || 'A').substring(0,1).toUpperCase()}&font=inter`,
                title,
                tags,
                image: imageUrl || `https://placehold.co/600x338/CCCCCC/969696?text=New+Post&font=inter`, // Default placeholder if no image
                content, // Store raw Markdown
                likes: 0,
                comments: 0,
                isBookmarked: false,
                isLiked: false,
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'}),
                readTime: `${Math.max(1, Math.ceil(content.split(/\s+/).length / 200))} min read` // Approximate read time
            };

            articles.unshift(newArticle); // Add new article to the beginning of the main array
            renderArticles(); // Re-render all articles to show the new one
            closeModal(newPostModal);
            newPostForm.reset(); // Clear the form fields
        });
    }

    // Full Post Modal Display
    function displayFullPost(articleId) {
        const article = articles.find(a => a.id === articleId);
        if (!article || !fullPostContentEl || !fullPostModal) return;

        const tagsHTML = article.tags.map(tag => `<span class="tag">#${tag}</span>`).join('');
        const htmlContent = markdownConverter.makeHtml(article.content); // Convert Markdown to HTML

        fullPostContentEl.innerHTML = `
            <h1>${article.title}</h1>
            <div class="post-meta-full">
                <span>By ${article.author}</span> &bull;
                <span>${article.date}</span> &bull;
                <span>${article.readTime}</span>
            </div>
            ${article.image ? `<img src="${article.image}" alt="${article.title}" class="post-image-full" onerror="this.style.display='none';">` : ''}
            <div class="post-tags-full">${tagsHTML}</div>
            <div class="post-body-full">${htmlContent}</div>
        `;
        openModal(fullPostModal);
        fullPostModal.querySelector('.modal-content').scrollTop = 0; // Scroll to top of modal
    }

    // Event Listeners for Article Card Actions (Like, Comment, Bookmark, Open Full Post)
    function addEventListenersToCards() {
        document.querySelectorAll('.article-card').forEach(card => {
            const articleId = card.dataset.id;
            const article = articles.find(a => a.id === articleId);
            if (!article) return;

            // Click on card itself (not action items) to open full post
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.action-item')) { // Only if not clicking an action item
                    displayFullPost(articleId);
                }
            });

            // Like Button
            const likeBtn = card.querySelector('.like-btn');
            if (likeBtn) {
                likeBtn.addEventListener('click', (e) => {
                    e.stopPropagation(); // Prevent card click from firing
                    article.isLiked = !article.isLiked;
                    article.likes += article.isLiked ? 1 : -1;
                    likeBtn.classList.toggle('liked', article.isLiked);
                    likeBtn.innerHTML = `<i class="fas fa-heart"></i> ${article.likes}`;
                });
            }

            // Comment Button (Placeholder - increments count)
            const commentBtn = card.querySelector('.comment-btn');
            if (commentBtn) {
                commentBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    article.comments++; // Simple increment for demo
                    commentBtn.innerHTML = `<i class="fas fa-comment"></i> ${article.comments}`;
                    alert(`Imagine a comment section opening for "${article.title}"!`);
                });
            }

            // Bookmark Button
            const bookmarkBtn = card.querySelector('.bookmark-btn');
            if (bookmarkBtn) {
                bookmarkBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    article.isBookmarked = !article.isBookmarked;
                    bookmarkBtn.classList.toggle('bookmarked', article.isBookmarked);
                    // Icon change is handled by CSS based on 'bookmarked' class
                    updateBookmarksListDisplay(); // Update the sidebar display
                });
            }

            // Share button (Placeholder)
            const shareBtn = card.querySelector('.share-btn');
            if(shareBtn) {
                shareBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    // Basic share functionality (e.g., copy link or use Web Share API if available)
                    if (navigator.share) {
                        navigator.share({
                            title: article.title,
                            text: `Check out this article: ${article.title}`,
                            url: window.location.href + '#article-' + article.id, // Dummy URL
                        })
                        .then(() => console.log('Successful share'))
                        .catch((error) => console.log('Error sharing', error));
                    } else {
                        alert(`Sharing "${article.title}"! (Imagine a share dialog here)`);
                    }
                });
            }
        });
    }

    // Update Bookmarks List in Sidebar
    function updateBookmarksListDisplay() {
        if (!bookmarksListEl) return;
        const bookmarkedArticles = articles.filter(a => a.isBookmarked);
        if (bookmarkedArticles.length > 0) {
            bookmarksListEl.innerHTML = bookmarkedArticles.map(a =>
                `<a href="#" class="bookmarked-article-link" data-article-id="${a.id}" title="${a.title}">${a.title}</a>`
            ).join('');
            // Add event listeners to open bookmarked articles from sidebar
            bookmarksListEl.querySelectorAll('.bookmarked-article-link').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    displayFullPost(link.dataset.articleId);
                });
            });
        } else {
            bookmarksListEl.innerHTML = `<p class="empty-bookmark-message">No bookmarks yet. Click the <i class="fas fa-bookmark"></i> icon on an article to save it.</p>`;
        }
    }


    // Search Functionality
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            const filteredArticles = articles.filter(article =>
                article.title.toLowerCase().includes(searchTerm) ||
                article.author.toLowerCase().includes(searchTerm) ||
                article.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
                article.content.toLowerCase().includes(searchTerm) // Search in content too
            );
            renderArticles(filteredArticles);
        });
    }

    // "Upgrade" Button Functionality
    if (upgradeBtn) {
        upgradeBtn.addEventListener('click', () => {
            upgradeBtn.style.transform = 'scale(0.95)'; // Simple click animation
            setTimeout(() => {
                upgradeBtn.style.transform = 'scale(1)';
                openModal(upgradeModal);
            }, 150);
        });
    }

    // Infinite Scrolling (Basic Implementation)
    if (feedContent) {
        feedContent.addEventListener('scroll', () => {
            if (isLoadingMore || !loadingIndicator) return;
            // Check if user has scrolled to near the bottom of the feed content
            const threshold = 200; // Pixels from bottom to trigger load
            if (feedContent.scrollHeight - feedContent.scrollTop <= feedContent.clientHeight + threshold) {
                loadMoreArticles();
            }
        });
    }

    function loadMoreArticles() {
        if (isLoadingMore) return; // Prevent multiple calls
        isLoadingMore = true;
        if (loadingIndicator) loadingIndicator.style.display = 'flex'; // Show loading indicator

        // Simulate an API call to fetch more articles
        setTimeout(() => {
            // Create a few "new" articles for demonstration (in a real app, fetch from server)
            const moreArticlesData = articles.slice(0, 2).map(a => ({
                ...a,
                id: String(Date.now() + Math.random()), // Ensure unique ID for new items
                title: `${a.title} (Loaded More)`, // Modify title to show it's new
                likes: Math.floor(Math.random() * 200),
                comments: Math.floor(Math.random() * 50),
                isBookmarked: false, // Reset interactive states for new items
                isLiked: false,
            }));

            if (moreArticlesData.length > 0) {
                articles.push(...moreArticlesData); // Add new articles to the main array

                // Append new articles to the grid efficiently without re-rendering everything
                const newArticlesHTML = moreArticlesData.map(createArticleCardHTML).join('');
                if (articleGrid) articleGrid.insertAdjacentHTML('beforeend', newArticlesHTML);
                addEventListenersToCards(); // Crucial: attach listeners to the newly added cards
            }

            if (loadingIndicator) loadingIndicator.style.display = 'none'; // Hide loading indicator
            isLoadingMore = false;
        }, 1500); // Simulate network delay
    }

    // Tooltip Handling
    function showTooltip(element, text) {
        if (!tooltipElement || !text) return;
        tooltipElement.textContent = text;
        tooltipElement.classList.add('visible'); // Use class for opacity transition

        const rect = element.getBoundingClientRect();
        const tooltipRect = tooltipElement.getBoundingClientRect();

        // Position tooltip below the element, centered if possible
        let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2) + window.scrollX;
        let top = rect.bottom + window.scrollY + 8; // 8px gap

        // Adjust if tooltip goes off-screen
        if (left < 0) left = 5;
        if (left + tooltipRect.width > window.innerWidth) left = window.innerWidth - tooltipRect.width - 5;
        if (top + tooltipRect.height > window.innerHeight && rect.top - tooltipRect.height - 8 > 0) {
            // If it goes off bottom and there's space on top, show on top
            top = rect.top - tooltipRect.height - 8 + window.scrollY;
        }


        tooltipElement.style.left = `${left}px`;
        tooltipElement.style.top = `${top}px`;
    }

    function hideTooltip() {
        if (tooltipElement) tooltipElement.classList.remove('visible');
    }

    document.querySelectorAll('[data-tooltip]').forEach(el => {
        el.addEventListener('mouseenter', () => showTooltip(el, el.dataset.tooltip));
        el.addEventListener('mouseleave', hideTooltip);
        el.addEventListener('focus', () => showTooltip(el, el.dataset.tooltip)); // For keyboard navigation
        el.addEventListener('blur', hideTooltip); // For keyboard navigation
        el.addEventListener('click', hideTooltip); // Hide on click as well
    });

    // Sidebar Collapsible Sections
    document.querySelectorAll('.sidebar-section.collapsible .collapsible-header').forEach(header => {
        const section = header.closest('.sidebar-section');
        if (!section) return;

        // Initialize based on whether 'collapsed' class is present in HTML
        // If you want sections open by default, remove 'collapsed' class from HTML
        // If you want them closed by default, ensure 'collapsed' class is present
        // The CSS handles the display based on this class.

        header.addEventListener('click', () => {
            section.classList.toggle('collapsed');
        });
    });


    // Sidebar Active Link (simple visual cue)
    const sidebarLinks = document.querySelectorAll('.sidebar .main-nav ul li a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // In a real app with routing, this would be handled differently
            // event.preventDefault(); // Prevent actual navigation for this demo
            sidebarLinks.forEach(l => l.parentElement.classList.remove('active'));
            this.parentElement.classList.add('active');
        });
    });


    // --- Initializations ---
    loadUsername(); // Check for stored username or prompt
    renderArticles(); // Initial render of articles

    // Example: Make "Bookmarks" and "Recent" collapsed by default if desired
    // This can also be done by adding the 'collapsed' class directly in the HTML
    const initialCollapsibleSections = document.querySelectorAll('.sidebar-section.collapsible[data-collapsed-default="true"]');
    initialCollapsibleSections.forEach(section => section.classList.add('collapsed'));

});