// --- FIREBASE CONFIGURATION & INITIALIZATION ---

const firebaseConfig = {
    apiKey: "AIzaSyAf2RPH0PKcqI6W0KPLlqLjnX8yXtW9Cgk",
    authDomain: "techie-4e3de.firebaseapp.com",
    projectId: "techie-4e3de",
    storageBucket: "techie-4e3de.appspot.com",
    messagingSenderId: "122938706490",
    appId: "1:122938706490:web:bc0d44915d99d830498303",
    measurementId: "G-612C2R8X3R"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const postsCollection = db.collection("posts");

// --- END FIREBASE CONFIGURATION ---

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
    const feedContent = document.getElementById('feedContent');
    const loadingIndicator = document.getElementById('loadingIndicator');

    const tooltipElement = document.getElementById('tooltip');
    const bookmarksListEl = document.getElementById('bookmarksList');

    // Initialize Showdown.js Markdown converter
    const markdownConverter = new showdown.Converter();
    markdownConverter.setOption('simpleLineBreaks', true);
    markdownConverter.setOption('ghCompatibleHeaderId', true);

    // --- State & Data ---
    let articles = [];
    let isLoadingMore = false;
    let currentUsername = '';

    // --- Functions ---

    // Modal Handling Utility Functions
    function openModal(modalElement) {
        if (modalElement) {
            modalElement.style.display = 'flex';
        }
    }

    function closeModal(modalElement) {
        if (modalElement) {
            modalElement.style.display = 'none';
        }
    }

    document.querySelectorAll('[data-modal-close]').forEach(button => {
        button.addEventListener('click', () => {
            const modalToClose = document.getElementById(button.dataset.modalClose);
            closeModal(modalToClose);
        });
    });
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(modal => closeModal(modal));
        }
    });
    window.addEventListener('click', (event) => {
        document.querySelectorAll('.modal').forEach(modal => {
            if (event.target === modal) {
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
            userAvatarImg.src = `https://placehold.co/28x28/7F00FF/FFFFFF?text=${currentUsername.substring(0,1).toUpperCase()}&font=inter`;
            closeModal(usernameModal);
        } else {
            openModal(usernameModal);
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
            usernameInput.value = '';
        } else {
            alert('Please enter a name.');
        }
    });

    // Article Rendering Function
    function createArticleCardHTML(article) {
        const tagsHTML = article.tags.map(tag => `<span class="tag">#${tag}</span>`).join('');
        const plainTextContent = markdownConverter.makeHtml(article.content).replace(/<[^>]*>?/gm, '');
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
        if (!articleGrid) return;
        articleGrid.innerHTML = articlesToRender.map(createArticleCardHTML).join('');
        addEventListenersToCards();
        updateBookmarksListDisplay();
    }

    // --- FIRESTORE: FETCH ARTICLES ---
    async function fetchArticlesFromFirestore() {
        const querySnapshot = await postsCollection.orderBy("createdAt", "desc").get();
        articles = [];
        querySnapshot.forEach((docSnap) => {
            const data = docSnap.data();
            articles.push({
                ...data,
                id: docSnap.id,
                isBookmarked: data.isBookmarked || false,
                isLiked: data.isLiked || false
            });
        });
        renderArticles();
    }

    // --- FIRESTORE: ADD NEW POST ---
    async function addArticleToFirestore(article) {
        const docRef = await postsCollection.add({
            ...article,
            createdAt: new Date()
        });
        article.id = docRef.id;
        articles.unshift(article);
        renderArticles();
    }

    // --- FIRESTORE: UPDATE POST ---
    async function updateArticleInFirestore(articleId, updateObj) {
        await db.collection("posts").doc(articleId).update(updateObj);
    }

    // New Post Handling
    if (newPostBtn) newPostBtn.addEventListener('click', () => openModal(newPostModal));
    if (newPostForm) {
        newPostForm.addEventListener('submit', async (e) => {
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
                author: currentUsername || 'Anonymous User',
                avatar: `https://placehold.co/32x32/3498DB/FFFFFF?text=${(currentUsername || 'A').substring(0,1).toUpperCase()}&font=inter`,
                title,
                tags,
                image: imageUrl || `https://placehold.co/600x338/CCCCCC/969696?text=New+Post&font=inter`,
                content,
                likes: 0,
                comments: 0,
                isBookmarked: false,
                isLiked: false,
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'}),
                readTime: `${Math.max(1, Math.ceil(content.split(/\s+/).length / 200))} min read`
            };

            await addArticleToFirestore(newArticle);
            closeModal(newPostModal);
            newPostForm.reset();
        });
    }

    // Full Post Modal Display
    function displayFullPost(articleId) {
        const article = articles.find(a => a.id === articleId);
        if (!article || !fullPostContentEl || !fullPostModal) return;

        const tagsHTML = article.tags.map(tag => `<span class="tag">#${tag}</span>`).join('');
        const htmlContent = markdownConverter.makeHtml(article.content);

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
        fullPostModal.querySelector('.modal-content').scrollTop = 0;
    }

    // Event Listeners for Article Card Actions (Like, Comment, Bookmark, Open Full Post)
    function addEventListenersToCards() {
        document.querySelectorAll('.article-card').forEach(card => {
            const articleId = card.dataset.id;
            const article = articles.find(a => a.id === articleId);
            if (!article) return;

            card.addEventListener('click', (e) => {
                if (!e.target.closest('.action-item')) {
                    displayFullPost(articleId);
                }
            });

            // Like Button
            const likeBtn = card.querySelector('.like-btn');
            if (likeBtn) {
                likeBtn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    article.isLiked = !article.isLiked;
                    article.likes += article.isLiked ? 1 : -1;
                    likeBtn.classList.toggle('liked', article.isLiked);
                    likeBtn.innerHTML = `<i class="fas fa-heart"></i> ${article.likes}`;
                    await updateArticleInFirestore(articleId, {
                        isLiked: article.isLiked,
                        likes: article.likes
                    });
                });
            }

            // Comment Button (Placeholder - increments count)
            const commentBtn = card.querySelector('.comment-btn');
            if (commentBtn) {
                commentBtn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    article.comments++;
                    commentBtn.innerHTML = `<i class="fas fa-comment"></i> ${article.comments}`;
                    alert(`Imagine a comment section opening for "${article.title}"!`);
                    await updateArticleInFirestore(articleId, {
                        comments: article.comments
                    });
                });
            }

            // Bookmark Button
            const bookmarkBtn = card.querySelector('.bookmark-btn');
            if (bookmarkBtn) {
                bookmarkBtn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    article.isBookmarked = !article.isBookmarked;
                    bookmarkBtn.classList.toggle('bookmarked', article.isBookmarked);
                    updateBookmarksListDisplay();
                    await updateArticleInFirestore(articleId, {
                        isBookmarked: article.isBookmarked
                    });
                });
            }

            // Share button (Placeholder)
            const shareBtn = card.querySelector('.share-btn');
            if(shareBtn) {
                shareBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (navigator.share) {
                        navigator.share({
                            title: article.title,
                            text: `Check out this article: ${article.title}`,
                            url: window.location.href + '#article-' + article.id,
                        })
                        .then(() => console.log('Successful share'))
                        .catch((error) => console.log('Error sharing', error));
                    } else {
                        // Fallback: copy link to clipboard
                        navigator.clipboard.writeText(window.location.href + '#article-' + article.id);
                        alert('Link copied to clipboard!');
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
                article.content.toLowerCase().includes(searchTerm)
            );
            renderArticles(filteredArticles);
        });
    }

    // "Upgrade" Button Functionality
    if (upgradeBtn) {
        upgradeBtn.addEventListener('click', () => {
            upgradeBtn.style.transform = 'scale(0.95)';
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
            const threshold = 200;
            if (feedContent.scrollHeight - feedContent.scrollTop <= feedContent.clientHeight + threshold) {
                // Optionally implement Firestore pagination here
            }
        });
    }

    // Tooltip Handling
    function showTooltip(element, text) {
        if (!tooltipElement || !text) return;
        tooltipElement.textContent = text;
        tooltipElement.classList.add('visible');

        const rect = element.getBoundingClientRect();
        const tooltipRect = tooltipElement.getBoundingClientRect();

        let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2) + window.scrollX;
        let top = rect.bottom + window.scrollY + 8;

        if (left < 0) left = 5;
        if (left + tooltipRect.width > window.innerWidth) left = window.innerWidth - tooltipRect.width - 5;
        if (top + tooltipRect.height > window.innerHeight && rect.top - tooltipRect.height - 8 > 0) {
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
        el.addEventListener('focus', () => showTooltip(el, el.dataset.tooltip));
        el.addEventListener('blur', hideTooltip);
        el.addEventListener('click', hideTooltip);
    });

    // Sidebar Collapsible Sections
    document.querySelectorAll('.sidebar-section.collapsible .collapsible-header').forEach(header => {
        const section = header.closest('.sidebar-section');
        if (!section) return;
        header.addEventListener('click', () => {
            section.classList.toggle('collapsed');
        });
    });

    // Sidebar Active Link
    const sidebarLinks = document.querySelectorAll('.sidebar .main-nav ul li a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            sidebarLinks.forEach(l => l.parentElement.classList.remove('active'));
            this.parentElement.classList.add('active');
        });
    });

    // --- Initializations ---
    loadUsername();
    fetchArticlesFromFirestore();

    const initialCollapsibleSections = document.querySelectorAll('.sidebar-section.collapsible[data-collapsed-default="true"]');
    initialCollapsibleSections.forEach(section => section.classList.add('collapsed'));
});