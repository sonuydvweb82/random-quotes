// guys 50 QUOTES dal deta hu tab tk 
const allQuotes = [

  //  MOTIVATION (12 quotes)
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain", cat: "motivation" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", cat: "motivation" },
  { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown", cat: "motivation" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", cat: "motivation" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", cat: "motivation" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown", cat: "motivation" },
  { text: "Great things never come from comfort zones.", author: "Unknown", cat: "motivation" },
  { text: "Dream it. Wish it. Do it.", author: "Unknown", cat: "motivation" },
  { text: "Wake up with determination. Go to bed with satisfaction.", author: "Unknown", cat: "motivation" },
  { text: "Little things make big days.", author: "Unknown", cat: "motivation" },
  { text: "It's going to be hard, but hard is not impossible.", author: "Unknown", cat: "motivation" },
  { text: "Don't stop until you're proud.", author: "Unknown", cat: "motivation" },

  //  LIFE (10 quotes) 
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon", cat: "life" },
  { text: "In the end, it's not the years in your life that count. It's the life in your years.", author: "Abraham Lincoln", cat: "life" },
  { text: "Life is short, and it is here to be lived.", author: "Kate Winslet", cat: "life" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama", cat: "life" },
  { text: "You only live once, but if you do it right, once is enough.", author: "Mae West", cat: "life" },
  { text: "Many of life's failures are people who did not realize how close they were to success when they gave up.", author: "Thomas Edison", cat: "life" },
  { text: "Spread love everywhere you go. Let no one ever come to you without leaving happier.", author: "Mother Teresa", cat: "life" },
  { text: "When you reach the end of your rope, tie a knot in it and hang on.", author: "Franklin D. Roosevelt", cat: "life" },
  { text: "Always remember that you are absolutely unique. Just like everyone else.", author: "Margaret Mead", cat: "life" },
  { text: "Do not go where the path may lead, go instead where there is no path and leave a trail.", author: "Ralph Waldo Emerson", cat: "life" },

  // WISDOM (12 quotes)
  { text: "The only true wisdom is in knowing you know nothing.", author: "Socrates", cat: "wisdom" },
  { text: "Yesterday is history, tomorrow is a mystery, today is a gift of God.", author: "Bill Keane", cat: "wisdom" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", cat: "wisdom" },
  { text: "Knowledge speaks, but wisdom listens.", author: "Jimi Hendrix", cat: "wisdom" },
  { text: "The mind is everything. What you think you become.", author: "Buddha", cat: "wisdom" },
  { text: "An unexamined life is not worth living.", author: "Socrates", cat: "wisdom" },
  { text: "Happiness is not something ready-made. It comes from your own actions.", author: "Dalai Lama", cat: "wisdom" },
  { text: "No act of kindness, no matter how small, is ever wasted.", author: "Aesop", cat: "wisdom" },
  { text: "We know what we are, but know not what we may be.", author: "William Shakespeare", cat: "wisdom" },
  { text: "Be the change you wish to see in the world.", author: "Mahatma Gandhi", cat: "wisdom" },
  { text: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost", cat: "wisdom" },
  { text: "To handle yourself, use your head; to handle others, use your heart.", author: "Eleanor Roosevelt", cat: "wisdom" },

  //  FUNNY (16 quotes) 
  { text: "I'm writing a book. I've got the page numbers done.", author: "Steven Wright", cat: "funny" },
  { text: "A day without sunshine is like, you know, night.", author: "Steve Martin", cat: "funny" },
  { text: "I'm on a seafood diet. I see food and I eat it.", author: "Unknown", cat: "funny" },
  { text: "Age is of no importance unless you're a cheese.", author: "Billie Burke", cat: "funny" },
  { text: "I haven't slept for ten days, because that would be too long.", author: "Mitch Hedberg", cat: "funny" },
  { text: "Life is short. Smile while you still have teeth.", author: "Unknown", cat: "funny" },
  { text: "My bed is a magical place I suddenly remember everything I had to do.", author: "Unknown", cat: "funny" },
  { text: "The brain is a wonderful organ. It starts working the moment you get up and does not stop until you get into class.", author: "Unknown", cat: "funny" },
  { text: "Common sense is like deodorant. The people who need it most never use it.", author: "Unknown", cat: "funny" },
  { text: "I am not lazy. I am on energy saving mode.", author: "Unknown", cat: "funny" },
  { text: "I told myself I should stop drinking. But I'm not about to listen to a drunk who talks to themselves.", author: "Unknown", cat: "funny" },
  { text: "Do not take life too seriously. You will never get out of it alive.", author: "Elbert Hubbard", cat: "funny" },
  { text: "I used to think I was indecisive, but now I'm not so sure.", author: "Unknown", cat: "funny" },
  { text: "Behind every great man is a woman rolling her eyes.", author: "Jim Carrey", cat: "funny" },
  { text: "If you think you are too small to make a difference, try sleeping with a mosquito.", author: "Dalai Lama", cat: "funny" },
  { text: "When nothing goes right... go left.", author: "Unknown", cat: "funny" },
];

//  VARIABLES 
let currentCategory = 'all';
let lastIndex = -1;

//  FILTER BY CATEGORY 
function setCategory(cat, el) {
  currentCategory = cat;

  // Remove 'active' class from all chips
  document.querySelectorAll('.chip').forEach(function(chip) {
    chip.classList.remove('active');
  });

  // Add 'active' to clicked chip
  el.classList.add('active');

  // Show a new quote from selected category
  newQuote();
}

//  GET FILTERED QUOTES 
function getFiltered() {
  if (currentCategory === 'all') {
    return allQuotes;
  }
  return allQuotes.filter(function(q) {
    return q.cat === currentCategory;
  });
}

//  SHOW NEW RANDOM QUOTE
function newQuote() {
  const pool = getFiltered();

  // Pick a random index (avoid repeating last one)
  let idx;
  do {
    idx = Math.floor(Math.random() * pool.length);
  } while (idx === lastIndex && pool.length > 1);

  lastIndex = idx;
  const q = pool[idx];

  // Get elements
  const textEl   = document.getElementById('quote-text');
  const authorEl = document.getElementById('quote-author');
  const catEl    = document.getElementById('quote-cat');
  const countEl  = document.getElementById('quote-count');

  // Fade out first
  textEl.classList.add('fade-out');
  authorEl.style.opacity = '0';

  // After fade-out, update text and fade in
  setTimeout(function() {
    textEl.textContent   = q.text;
    authorEl.textContent = '— ' + q.author;
    catEl.textContent    = q.cat.charAt(0).toUpperCase() + q.cat.slice(1);
    countEl.textContent  = 'Quote ' + (allQuotes.indexOf(q) + 1) + ' of ' + allQuotes.length;

    textEl.classList.remove('fade-out');
    authorEl.style.opacity = '1';
  }, 350);
}

// lo guys COPY QUOTE TO CLIPBOARD 
function copyQuote() {
  const text   = document.getElementById('quote-text').textContent;
  const author = document.getElementById('quote-author').textContent;

  navigator.clipboard.writeText('"' + text + '" ' + author).then(function() {
    showToast('✅ Copied to clipboard!');
  });
}

// SHARE QUOTE 
function shareQuote() {
  const text      = document.getElementById('quote-text').textContent;
  const author    = document.getElementById('quote-author').textContent;
  const shareText = '"' + text + '" ' + author;

  // Use Web Share API if available (works on mobile)
  if (navigator.share) {
    navigator.share({ title: 'QuoteBox', text: shareText });
  } else {
    // Fallback: copy to clipboard
    navigator.clipboard.writeText(shareText);
    showToast('🔗 Copied! Now share it!');
  }
}

//  SHOW TOAST NOTIFICATION
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');

  setTimeout(function() {
    toast.classList.remove('show');
  }, 2200);
}

//  LOAD A QUOTE WHEN PAGE OPENS
newQuote();