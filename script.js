// ১. EmailJS Initialization
(function() {
    // এখানে আপনার আসল Public Key বসান (Account -> API Keys এ পাবেন)
    emailjs.init("aH0CF8kubaGdkjAGj"); 
})();

const bookGrid = document.getElementById('book-grid');
const pageNumText = document.getElementById('page-num');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentQuery = 'Bangla Popular Books';
let currentPage = 0;
const resultsPerPage = 30;

// ২. রিভিউ রিকোয়েস্ট সাবমিট এবং ইমেইল পাঠানোর মূল ফাংশন
function submitReviewRequest() {
    const bookName = document.getElementById('request-book-name').value;
    const authorName = document.getElementById('request-author-name').value;
    const status = document.getElementById('request-status');
    const btn = document.getElementById('submit-req-btn');

    if (!bookName.trim() || !authorName.trim()) {
        alert("বই এবং লেখক—উভয়ের নামই আবশ্যক!");
        return;
    }

    btn.innerText = "SENDING...";
    btn.disabled = true;

    // টেমপ্লেটের ভেরিয়েবল অনুযায়ী ডাটা সাজানো
    const templateParams = {
        book_title: bookName,
        author_name: authorName,
        message: `নতুন রিভিউ রিকোয়েস্ট: ${bookName} লিখেছেন ${authorName}`
    };

    // --- EmailJS পাঠানোর আসল অংশ ---
    const serviceID = "service_45seqgi";   // এখানে সার্ভিস আইডি বসান
    const templateID = "template_dtm1m8c"; // এখানে টেমপ্লেট আইডি বসান

    emailjs.send(serviceID, templateID, templateParams)
        .then(function(response) {
           status.innerText = "সফল হয়েছে! অনুরোধটি শান্তর মেইলে পাঠানো হয়েছে।";
           status.style.display = "block";
           status.style.color = "#10b981";
           btn.innerText = "SUBMIT REQUEST";
           btn.disabled = false;
           document.getElementById('request-book-name').value = "";
           document.getElementById('request-author-name').value = "";
           
           // ৫ সেকেন্ড পর মেসেজ মুছে যাবে
           setTimeout(() => { status.style.display = "none"; }, 5000);
        }, function(error) {
           console.log('FAILED...', error);
           status.innerText = "দুঃখিত, মেইল পাঠানো যায়নি। আইডিগুলো চেক করুন।";
           status.style.color = "red";
           status.style.display = "block";
           btn.innerText = "SUBMIT REQUEST";
           btn.disabled = false;
        });
}

// ৩. হাই-রেজোলিউশন ইমেজ এবং সাজেশন লজিক (আগের মতোই থাকবে)
function getHighResImage(url) {
    if (!url) return 'https://via.placeholder.com/300x450?text=No+Cover';
    return url.replace('zoom=5', 'zoom=2').replace('zoom=1', 'zoom=2').replace('&edge=curl', '');
}

async function getSuggestions() {
    const input = document.getElementById('main-search-input');
    const datalist = document.getElementById('book-suggestions');
    if (input.value.length < 3) return;
    try {
        const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(input.value)}&maxResults=5`);
        const data = await res.json();
        if (data.items) {
            datalist.innerHTML = '';
            data.items.forEach(item => {
                const option = document.createElement('option');
                option.value = item.volumeInfo.title;
                datalist.appendChild(option);
            });
        }
    } catch (e) { console.error(e); }
}

// ৪. বুক লোডিং এবং গ্রিড লজিক
async function loadBooks(query, page) {
    bookGrid.innerHTML = '<h2 style="grid-column: 1/-1; text-align: center; color: #38bdf8; padding: 50px;">লোড হচ্ছে... 📚</h2>';
    const startIndex = page * resultsPerPage;
    const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&startIndex=${startIndex}&maxResults=${resultsPerPage}&orderBy=relevance&printType=books`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.items) renderBooks(data.items);
        else bookGrid.innerHTML = '<h2 style="grid-column: 1/-1; text-align: center;">বই পাওয়া যায়নি।</h2>';
    } catch (e) { console.error(e); }
}

function renderBooks(books) {
    bookGrid.innerHTML = '';
    books.forEach(book => {
        const info = book.volumeInfo;
        const thumbnail = getHighResImage(info.imageLinks ? info.imageLinks.thumbnail : null);
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <img src="${thumbnail.replace('http:', 'https:')}" alt="Cover">
            <div class="book-meta">
                <h4 title="${info.title}">${info.title}</h4>
                <p style="font-size: 0.7rem; color: #94a3b8; margin: 5px 0;">${info.authors ? info.authors[0] : 'অজানা লেখক'}</p>
                <div style="display: flex; gap: 5px;">
                    <a href="${info.previewLink}" target="_blank" style="flex: 1; text-align: center; padding: 8px; font-size: 0.65rem; font-weight: 800; background: #38bdf8; color: #000; text-decoration: none; border-radius: 2px;">READ</a>
                    <a href="${info.infoLink}" target="_blank" style="flex: 1; text-align: center; padding: 8px; font-size: 0.65rem; color: #fff; border: 1px solid #444; text-decoration: none; border-radius: 2px;">DETAILS</a>
                </div>
            </div>`;
        bookGrid.appendChild(card);
    });
}

// ৫. ক্যাটাগরি এবং পেজিনেশন কন্ট্রোল
function filterCategory(cat) {
    currentQuery = cat; currentPage = 0;
    document.getElementById('current-cat-name').innerText = cat + " Books";
    loadBooks(currentQuery, 0); updatePaginationUI();
    window.location.hash = '#library-grid';
}

function startSearch() {
    const val = document.getElementById('main-search-input').value;
    if (val) filterCategory(val);
}

function changePage(dir) {
    currentPage += dir;
    if (currentPage < 0) currentPage = 0;
    loadBooks(currentQuery, currentPage); updatePaginationUI();
    window.scrollTo({ top: document.getElementById('library-grid').offsetTop - 100, behavior: 'smooth' });
}

function updatePaginationUI() {
    pageNumText.innerText = `Page ${currentPage + 1}`;
    prevBtn.disabled = currentPage === 0;
}

// ৬. উক্তি পরিবর্তন সিস্টেম
const quotes = [{t: "বই পড়ে কেউ দেউলিয়া হয় না।", a: "প্রমথ চৌধুরী"}, {t: "ভালো বই একশ বন্ধুর সমান।", a: "আব্দুল কালাম"}];
let qIdx = 0;
setInterval(() => {
    qIdx = (qIdx + 1) % quotes.length;
    const qT = document.getElementById('dynamic-quote');
    const qA = document.getElementById('dynamic-author');
    if(qT && qA){
        qT.innerText = quotes[qIdx].t;
        qA.innerText = "- " + quotes[qIdx].a;
    }
}, 5000);

loadBooks(currentQuery, 0);