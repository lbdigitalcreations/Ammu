/**
 * Multi-Page Birthday Storybook & Quiz Application for Ammu
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Particle FX and Audio
  const fx = new RomanticFX('fx-canvas');
  const audio = new RomanticAudio();
  window.fx = fx;
  window.audio = audio;

  // Chapter List for Table of Contents
  const chapters = [
    { idx: 0, icon: '✨', num: 'Cover', title: 'Welcome & Love Story' },
    { idx: 1, icon: '💑', num: 'Ch. 1', title: 'First Close Meet (Q1)' },
    { idx: 2, icon: '🌸', num: 'Ch. 2', title: 'First Outing Date (Q2)' },
    { idx: 3, icon: '🎬', num: 'Ch. 3', title: 'Second Movie Date (Q3)' },
    { idx: 4, icon: '🥺', num: 'Ch. 4', title: 'Do You Love Me? (Q4)' },
    { idx: 5, icon: '💍', num: 'Ch. 5', title: 'Sacred Promise (Q5)' },
    { idx: 6, icon: '🎂', num: 'Ch. 6', title: 'Birthday Cake Ceremony' },
    { idx: 7, icon: '💖', num: 'Reason 1', title: 'Your Radiant Laugh' },
    { idx: 8, icon: '💖', num: 'Reason 2', title: 'Your Kind & Pure Heart' },
    { idx: 9, icon: '💖', num: 'Reason 3', title: 'Our Quiet Moments' },
    { idx: 10, icon: '💖', num: 'Reason 4', title: 'You Feel Like Home' },
    { idx: 11, icon: '💖', num: 'Reason 5', title: 'Your Strength & Grace' },
    { idx: 12, icon: '💖', num: 'Reason 6', title: 'The Sparkle In Your Eyes' },
    { idx: 13, icon: '💖', num: 'Reason 7', title: 'Your Tender Care' },
    { idx: 14, icon: '💖', num: 'Reason 8', title: 'You Believe In Me' },
    { idx: 15, icon: '💖', num: 'Reason 9', title: 'Our Silly Inside Jokes' },
    { idx: 16, icon: '💖', num: 'Reason 10', title: 'Your Irresistible Beauty' },
    { idx: 17, icon: '💖', num: 'Reason 11', title: 'My Best Friend For Life' },
    { idx: 18, icon: '💖', num: 'Reason 12', title: 'Simply Because You Are You' },
    { idx: 19, icon: '📸', num: 'Ch. 8', title: 'Treasured Photo Album' },
    { idx: 20, icon: '💓', num: 'Ch. 9', title: 'Infinite Love Meter' },
    { idx: 21, icon: '✉️', num: 'Ch. 10', title: 'Birthday Wishes Vault' },
    { idx: 22, icon: '📜', num: 'Ch. 11', title: 'Forever Keepsake Letter' }
  ];

  // State
  const state = {
    currentPage: 0,
    totalPages: 23,
    wifeName: localStorage.getItem('ammu_wife_name') || 'Ammu',
    openedWishes: JSON.parse(localStorage.getItem('ammu_opened_wishes') || '[]'),
    customWishes: JSON.parse(localStorage.getItem('ammu_custom_wishes') || '[]'),
    reasonsFlipped: new Set(),
    answeredQuestions: new Set(),
    candlesBlown: false,
    photos: JSON.parse(localStorage.getItem('ammu_photos_v2') || 'null') || [
      {
        id: 1,
        src: 'assets/images/1.jpeg',
        tag: 'Cinema Date 🍿',
        title: 'Movie Magic With My Star',
        caption: 'Cinema Seats & Sweet Glances',
        date: 'Theatre Date Nights',
        memo: 'Sitting right next to you in the theatre, sharing popcorn and smiles... I was looking at your beautiful face ten times more than the screen! Every moment with you is my favorite memory.'
      },
      {
        id: 2,
        src: 'assets/images/2.jpeg',
        tag: 'Soulmates 💑',
        title: 'My Safe Haven Beside You',
        caption: 'Side by Side, Heart to Heart',
        date: 'Unforgettable Journeys',
        memo: 'Whenever I am sitting next to you, the whole restless world fades away. Your presence gives me peace, strength, and pure happiness. You are my favorite traveling companion for life.'
      },
      {
        id: 3,
        src: 'assets/images/3.jpeg',
        tag: 'May 21st Outing 🌸',
        title: 'Our First Outing Adventure',
        caption: 'Bus Rides, Laughs & New Beginnings',
        date: '21 May • Our First Outing',
        memo: 'May 21st! The day we stepped out into the world together. Looking at your shy, sweet smile and hearing your laughter during our journey made me fall completely in love. Here is to a million more miles together.'
      },
      {
        id: 4,
        src: 'assets/images/4.jpeg',
        tag: 'Radiant Queen 👑',
        title: 'The Smile That Lights My Universe',
        caption: 'Pure Grace & Sweetest Bindi',
        date: 'Breathtaking Beauty',
        memo: 'Just look at you! That gentle smile, your sparkling eyes, and the sheer elegance you carry. Every single time I look at this picture, my heart beats a little faster. You are the prettiest woman in the universe.'
      },
      {
        id: 5,
        src: 'assets/images/5.jpeg',
        tag: 'Grace & Charm ✨',
        title: 'Elegance In Every Step',
        caption: 'Traditional Grace & Poise',
        date: 'Cherished Days',
        memo: 'You carry yourself with such dignity, kindness, and beauty. Standing beside you makes me the proudest man alive. Happy Birthday to the queen who rules my heart with gentleness and love.'
      },
      {
        id: 6,
        src: 'assets/images/6.jpeg',
        tag: 'Pure Joy 🌺',
        title: 'Laughter Among the Blooms',
        caption: 'Sunny Skies & Blooming Smiles',
        date: 'Sweet Phone Calls & Smiles',
        memo: 'Hearing you laugh while talking on the phone, seeing you glow under the blue sky among all the flowers... nothing in nature is half as radiant as your laughter. Never stop smiling, my Jaanu.'
      },
      {
        id: 7,
        src: 'assets/images/7.jpeg',
        tag: 'Live The Moments 🌸',
        title: 'Live The Moments With You',
        caption: 'Jasmine In Hair & Petals In Bloom',
        date: 'Nature & Pure Warmth',
        memo: 'Surrounded by bougainvillea petals with fresh fragrant jasmine in your hair... you are absolute perfection. "Live the moments" is true—because every second with you is a moment worth living forever.'
      },
      {
        id: 8,
        src: 'assets/images/8.jpeg',
        tag: 'Endless Horizons 🛣️',
        title: 'Walking Down Life’s Highway',
        caption: 'Fresh Breeze & Open Roads',
        date: 'Every Road Leads To You',
        memo: 'No matter where life’s winding roads take us, as long as I have your hand in mine, I know we are heading in the right direction. You make the longest journey feel effortless and joyful.'
      },
      {
        id: 9,
        src: 'assets/images/9.jpeg',
        tag: 'Vintage Romance 🏍️',
        title: 'Classic Rides & Modern Love',
        caption: 'Vintage Yamaha & Timeless Love',
        date: 'Memories On Wheels',
        memo: 'A classic ride and my forever love standing proudly next to it! Every trip with you is an adventure I want to replay again and again. You bring charm and excitement to every single day.'
      },
      {
        id: 10,
        src: 'assets/images/10.jpeg',
        tag: '1:06 PM Mood 🤍',
        title: 'Our Forever Mood',
        caption: '1:06 PM Mood • Forever Us',
        date: 'Infinite Love & Devotion',
        memo: '1:06 PM Mood... and 24/7 my heart’s absolute truth. Look at us! Two souls who found each other against all odds, now writing our beautiful story together. I love you to infinity and beyond, Ammu!'
      }
    ]
  };

  /* --------------------------------------------------------------------------
     UPDATE WIFE'S NAME ACROSS THE DOM
     -------------------------------------------------------------------------- */
  function applyWifeName(name) {
    state.wifeName = name || 'Ammu';
    localStorage.setItem('ammu_wife_name', state.wifeName);
    document.querySelectorAll('.wife-name-slot').forEach(el => {
      el.textContent = state.wifeName;
    });
  }

  applyWifeName(state.wifeName);

  // Edit Name Modal
  const editNameBtn = document.getElementById('edit-name-btn');
  const nameModal = document.getElementById('name-editor-modal');
  const nameInput = document.getElementById('name-input-field');
  const saveNameBtn = document.getElementById('save-name-btn');

  if (editNameBtn && nameModal) {
    editNameBtn.addEventListener('click', () => {
      if (nameInput) nameInput.value = state.wifeName;
      nameModal.classList.add('show');
    });
  }

  if (saveNameBtn && nameInput && nameModal) {
    saveNameBtn.addEventListener('click', () => {
      const val = nameInput.value.trim();
      if (val) {
        applyWifeName(val);
        fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 20);
      }
      nameModal.classList.remove('show');
    });
  }

  /* --------------------------------------------------------------------------
     DYNAMIC LOVE SCORE GENERATOR
     -------------------------------------------------------------------------- */
  function updateLoveScore() {
    const answeredCount = state.answeredQuestions.size;
    const basePercent = Math.min(answeredCount * 20, 100);

    const liveBadgeNum = document.getElementById('live-love-score-num');
    const liveBadge = document.getElementById('floating-love-badge');
    const meterVal = document.getElementById('love-meter-value');
    const fillBar = document.getElementById('love-meter-fill-bar');

    if (liveBadgeNum) {
      if (answeredCount >= 5) {
        liveBadgeNum.textContent = '1000% ♾️';
      } else {
        liveBadgeNum.textContent = `${basePercent}%`;
      }
    }

    if (liveBadge) {
      liveBadge.classList.add('bump');
      setTimeout(() => liveBadge.classList.remove('bump'), 400);
    }

    // Update milestones list
    for (let i = 1; i <= 5; i++) {
      const item = document.getElementById(`milestone-item-${i}`);
      if (item) {
        item.classList.toggle('achieved', state.answeredQuestions.has(i));
      }
    }

    if (fillBar) {
      fillBar.style.width = (answeredCount >= 5) ? '100%' : `${basePercent}%`;
    }

    if (meterVal) {
      if (answeredCount >= 5) {
        meterVal.textContent = '1000% — Infinite & Beyond! ♾️❤️';
      } else if (answeredCount > 0) {
        meterVal.textContent = `${basePercent}%`;
      } else {
        meterVal.textContent = '0%';
      }
    }
  }

  /* --------------------------------------------------------------------------
     MULTI-PAGE BOOK NAVIGATION SYSTEM
     -------------------------------------------------------------------------- */
  const pages = document.querySelectorAll('.book-page');
  const prevBtn = document.getElementById('book-prev-btn');
  const nextBtn = document.getElementById('book-next-btn');
  const pageNumDisplay = document.getElementById('current-page-num');
  const pageTitleDisplay = document.getElementById('current-page-title');
  const chaptersModal = document.getElementById('chapters-modal');
  const chaptersGrid = document.getElementById('chapters-modal-grid');
  const chaptersTrigger = document.getElementById('book-chapters-trigger');
  const menuBtn = document.getElementById('book-menu-btn');
  const heroChaptersBtn = document.getElementById('open-chapters-btn-hero');

  function goToPage(pageIdx) {
    pageIdx = Math.max(0, Math.min(pageIdx, pages.length - 1));
    state.currentPage = pageIdx;

    pages.forEach((p, idx) => {
      p.classList.toggle('active', idx === pageIdx);
    });

    const activePage = pages[pageIdx];
    const pageTitle = activePage ? (activePage.dataset.title || `Chapter ${pageIdx}`) : '';

    if (pageNumDisplay) {
      pageNumDisplay.textContent = `Page ${pageIdx + 1} / ${pages.length}`;
    }
    if (pageTitleDisplay) {
      pageTitleDisplay.textContent = pageTitle;
    }

    if (prevBtn) prevBtn.disabled = (pageIdx === 0);
    if (nextBtn) nextBtn.disabled = (pageIdx === pages.length - 1);

    // Render Chapters Modal Tiles active state
    document.querySelectorAll('.chapter-tile').forEach((tile, idx) => {
      tile.classList.toggle('active', idx === pageIdx);
    });

    // Page-specific delights
    if (pageIdx === 6) {
      // Cake page: sparkler burst
      fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.45, 14);
    } else if (pageIdx >= 7 && pageIdx <= 18) {
      // Individual Reason pages: soft floating heart burst
      fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.4, 8);
    } else if (pageIdx === 20) {
      // Love Calculator page
      updateLoveScore();
      fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.4, 20);
    } else if (pageIdx === 22) {
      // Letter page: soft confetti
      fx.triggerConfetti(window.innerWidth / 2, window.innerHeight * 0.3, 40);
    }

    // Smooth scroll to top of window
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Previous / Next button listeners
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToPage(state.currentPage - 1);
      audio.initContext();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToPage(state.currentPage + 1);
      audio.initContext();
    });
  }

  // Direct Page Buttons (e.g. "Turn to Next Page", "Open Birthday Cake", etc.)
  document.addEventListener('click', (e) => {
    const directBtn = e.target.closest('.page-direct-btn');
    if (directBtn) {
      const targetPage = parseInt(directBtn.dataset.page, 10);
      if (!isNaN(targetPage)) {
        if (!audio.isPlaying && targetPage > 0) {
          audio.play();
        }
        goToPage(targetPage);
        fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 12);
      }
    }
  });

  // Keyboard navigation (Left / Right arrow keys)
  window.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      goToPage(state.currentPage + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      goToPage(state.currentPage - 1);
    }
  });

  // Build Chapters Overview Modal
  if (chaptersGrid) {
    chaptersGrid.innerHTML = '';
    chapters.forEach(ch => {
      const tile = document.createElement('div');
      tile.className = `chapter-tile ${ch.idx === 0 ? 'active' : ''}`;
      tile.innerHTML = `
        <div class="chapter-tile-num">${ch.num}</div>
        <div class="chapter-tile-icon">${ch.icon}</div>
        <div class="chapter-tile-title">${ch.title}</div>
      `;

      tile.addEventListener('click', () => {
        goToPage(ch.idx);
        if (chaptersModal) chaptersModal.classList.remove('show');
      });

      chaptersGrid.appendChild(tile);
    });
  }

  function openChaptersModal() {
    if (chaptersModal) chaptersModal.classList.add('show');
  }

  if (chaptersTrigger) chaptersTrigger.addEventListener('click', openChaptersModal);
  if (menuBtn) menuBtn.addEventListener('click', openChaptersModal);
  if (heroChaptersBtn) heroChaptersBtn.addEventListener('click', openChaptersModal);

  /* --------------------------------------------------------------------------
     QUESTION QUIZ INTERACTIONS (PAGES 1 TO 5)
     -------------------------------------------------------------------------- */
  document.querySelectorAll('.options-grid').forEach(grid => {
    const qNum = grid.dataset.question;
    const optionBtns = grid.querySelectorAll('.option-btn');
    const feedbackBox = document.getElementById(`feedback-${qNum}`);
    const correctOpt = grid.dataset.correct;

    optionBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        optionBtns.forEach(b => {
          b.classList.remove('selected', 'glow-correct');
        });
        btn.classList.add('selected');

        const isCorrect = (btn.dataset.correct === 'true') || (btn.dataset.opt === correctOpt);
        const rect = btn.getBoundingClientRect();

        if (isCorrect) {
          audio.playCelebrationChime();
          fx.triggerFireworks(3);
          fx.triggerConfetti(rect.left + rect.width / 2, rect.top, 50);
          fx.spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
        } else {
          audio.playEnvelopeSound();
          fx.spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);

          // Highlight the right answer playfully
          const rightBtn = grid.querySelector('[data-correct="true"], [data-opt="' + correctOpt + '"]');
          if (rightBtn) {
            rightBtn.classList.add('glow-correct');
          }
        }

        if (qNum) {
          state.answeredQuestions.add(parseInt(qNum, 10));
          updateLoveScore();
        }

        if (feedbackBox) {
          feedbackBox.classList.add('show');
          feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     PLAYFUL "DO YOU LOVE ME?" RUNAWAY NO BUTTON & YES CELEBRATION
     -------------------------------------------------------------------------- */
  const loveNoBtn = document.getElementById('love-no-btn');
  const loveYesBtn = document.getElementById('love-yes-btn');
  const noTauntBubble = document.getElementById('no-taunt-bubble');
  const loveFeedback = document.getElementById('feedback-4');

  const taunts = [
    "Hey! You can't click that! 😜",
    "Nice try, only YES is allowed! 💕",
    "Nope! You know you love me! 🥰",
    "You can't escape my love! 😂💍",
    "Try pressing the big YES button! ❤️",
    "Caught you! Still only YES! 😘"
  ];
  let tauntIdx = 0;
  let yesScale = 1.0;

  function moveNoButton() {
    if (!loveNoBtn) return;
    const maxX = 120;
    const maxY = 65;
    const randomX = (Math.random() * 2 - 1) * maxX;
    const randomY = (Math.random() * 2 - 1) * maxY;
    loveNoBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;

    if (noTauntBubble) {
      noTauntBubble.textContent = taunts[tauntIdx % taunts.length];
      noTauntBubble.classList.add('show');
      tauntIdx++;
    }

    yesScale = Math.min(yesScale + 0.08, 1.45);
    if (loveYesBtn) {
      loveYesBtn.style.transform = `scale(${yesScale})`;
    }

    audio.playEnvelopeSound();
    const rect = loveNoBtn.getBoundingClientRect();
    fx.spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
  }

  if (loveNoBtn) {
    loveNoBtn.addEventListener('mouseenter', moveNoButton);
    loveNoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      moveNoButton();
    });
    loveNoBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      moveNoButton();
    });
  }

  if (loveYesBtn) {
    loveYesBtn.addEventListener('click', () => {
      audio.playCelebrationChime();
      fx.triggerFireworks(6);
      fx.triggerConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 120);

      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          const x = Math.random() * window.innerWidth;
          const y = Math.random() * window.innerHeight;
          fx.spawnHeartBurst(x, y, 20);
        }, i * 160);
      }

      if (loveNoBtn) {
        loveNoBtn.style.display = 'none';
      }
      if (noTauntBubble) {
        noTauntBubble.style.display = 'none';
      }

      state.answeredQuestions.add(4);
      updateLoveScore();

      if (loveFeedback) {
        loveFeedback.classList.add('show');
        loveFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* --------------------------------------------------------------------------
     AUDIO PLAYER CONTROLS
     -------------------------------------------------------------------------- */
  const musicPlayBtn = document.getElementById('music-play-btn');
  const musicVinylDisc = document.getElementById('music-vinyl-disc');
  const musicTrackTitle = document.getElementById('music-track-title');
  const customAudioInput = document.getElementById('custom-audio-upload');
  const audioUploadTrigger = document.getElementById('audio-upload-trigger');

  if (musicPlayBtn) {
    musicPlayBtn.addEventListener('click', () => audio.toggle());
  }

  if (musicVinylDisc) {
    musicVinylDisc.addEventListener('click', () => audio.toggle());
  }

  if (musicTrackTitle) {
    musicTrackTitle.addEventListener('click', () => audio.toggle());
  }

  if (audioUploadTrigger && customAudioInput) {
    audioUploadTrigger.addEventListener('click', () => customAudioInput.click());
  }

  if (customAudioInput) {
    customAudioInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        audio.loadCustomFile(file);
        audio.play();
        fx.spawnHeartBurst(window.innerWidth - 100, 50, 16);
      }
    });
  }

  // Smoothly start "Thaarame Thaarame" on user's first touch/click anywhere on the book
  const startMusicOnFirstGesture = () => {
    if (!audio.isPlaying) {
      audio.play();
    }
  };
  document.addEventListener('click', startMusicOnFirstGesture, { once: true });
  document.addEventListener('touchstart', startMusicOnFirstGesture, { once: true });

  /* --------------------------------------------------------------------------
     FIRST POPUP: MUSIC ONBOARDING MODAL
     -------------------------------------------------------------------------- */
  const musicIntroModal = document.getElementById('music-intro-modal');
  const musicIntroPlayBtn = document.getElementById('music-intro-play-btn');
  const musicIntroSkipBtn = document.getElementById('music-intro-skip-btn');
  const musicIntroCloseBtn = document.getElementById('music-intro-close-btn');

  function closeMusicIntro() {
    if (musicIntroModal) {
      musicIntroModal.classList.remove('show');
    }
  }

  if (musicIntroPlayBtn) {
    musicIntroPlayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      audio.play();
      closeMusicIntro();
      audio.playCelebrationChime();
      fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 28);
    });
  }

  if (musicIntroSkipBtn) {
    musicIntroSkipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMusicIntro();
    });
  }

  if (musicIntroCloseBtn) {
    musicIntroCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMusicIntro();
    });
  }

  /* --------------------------------------------------------------------------
     WISHES & ENVELOPES SYSTEM (PAGE 10)
     -------------------------------------------------------------------------- */
  const defaultWishes = [
    {
      id: 'wish-1',
      category: 'romance',
      title: 'To the Queen of My Heart',
      badge: 'Deep Love',
      preview: 'From the moment you walked into my life, everything changed for the better...',
      content: `Happy Birthday to the most breathtaking, kind-hearted, and incredible woman I know.\n\nFrom the moment you entered my world, ordinary days turned into poetry. You fill our home with laughter, our life with meaning, and my heart with a love so deep words can never truly capture it.\n\nThank you for loving me, for your sweet patience, and for being the woman of my dreams every single day.`
    },
    {
      id: 'wish-2',
      category: 'partnership',
      title: 'My Soulmate & Best Friend',
      badge: 'Partnership',
      preview: 'More than my wife, you are my confidante, my greatest comfort, and my favorite hello...',
      content: `Happy Birthday to my favorite human in the entire universe!\n\nThrough every high and low, you are my steadfast rock. I love our late-night talks, our silly shared glances across the room, and the quiet comfort of just sitting next to you.\n\nThere is no one else I would rather share this wild, beautiful journey of life with. Here is to growing old together, hand in hand.`
    },
    {
      id: 'wish-3',
      category: 'dreams',
      title: 'To All Our Future Adventures',
      badge: 'Future Dreams',
      preview: 'Looking at you, I see all my tomorrows shining brightly...',
      content: `Happy Birthday, my love! May this year bring you all the endless happiness, success, and peace you deserve.\n\nI look forward to all the sunrises we will watch together, the new places we will explore, and the quiet cozy evenings we will cherish.\n\nEvery dream I have for the future has you right at the center of it.`
    },
    {
      id: 'wish-4',
      category: 'joy',
      title: 'My Daily Sunshine & Inspiration',
      badge: 'Gratitude',
      preview: 'Your laughter is my favorite melody, your smile my greatest reward...',
      content: `You bring so much gentle warmth into this world, Ammu.\n\nThe genuine kindness you show, the radiant smile that lights up any room, and the care you pour into everything you touch inspires me every day.\n\nI hope today brings you as much pure joy as you bring into my life every second.`
    },
    {
      id: 'wish-5',
      category: 'vows',
      title: 'My Sacred Birthday Promise',
      badge: 'Forever Vow',
      preview: 'On this special day, I reaffirm my love and devotion to you...',
      content: `On your birthday, I promise to always listen with an open heart, to hold your hand through every storm, to celebrate your victories, and to love you even more fiercely tomorrow than I do today.\n\nYou will always be cherished, protected, and adored. Happy Birthday, my forever love.`
    },
    {
      id: 'wish-6',
      category: 'romance',
      title: 'Why Today Is Sacred To Me',
      badge: 'Special Day',
      preview: 'Because today was the day the world was blessed with you...',
      content: `Today is my favorite day of the entire year—because it is the day the universe gave birth to the person who would become my whole world.\n\nI thank God every single day for bringing you into my life. May this new year of your life be filled with sweet surprises, laughter, and endless blessing.`
    }
  ];

  /* --------------------------------------------------------------------------
     WISHES VAULT SPOTLIGHT DECK (CHAPTER 10)
     -------------------------------------------------------------------------- */
  const wishModal = document.getElementById('wish-unfold-modal');
  const wishModalTitle = document.getElementById('modal-wish-title');
  const wishModalCategory = document.getElementById('modal-wish-category');
  const wishModalText = document.getElementById('modal-wish-text');
  const filterPills = document.querySelectorAll('.category-pills .pill-btn');

  const spotlightWishCard = document.getElementById('spotlight-envelope-card');
  const spotlightWishBadge = document.getElementById('spotlight-envelope-badge');
  const spotlightWishDot = document.getElementById('spotlight-envelope-dot');
  const spotlightWishTitle = document.getElementById('spotlight-envelope-title');
  const spotlightWishPreview = document.getElementById('spotlight-envelope-preview');
  const spotlightWishAction = document.getElementById('spotlight-envelope-action');
  const wishPrevBtn = document.getElementById('deck-prev-wish-btn');
  const wishNextBtn = document.getElementById('deck-next-wish-btn');
  const wishDots = document.getElementById('deck-wish-dots');

  let currentWishCategory = 'all';
  let currentWishIdx = 0;

  function getAllWishes() {
    return [...defaultWishes, ...state.customWishes];
  }

  function getFilteredWishes() {
    const all = getAllWishes();
    return currentWishCategory === 'all' 
      ? all 
      : all.filter(w => w.category === currentWishCategory);
  }

  function renderSpotlightWish(idx = 0) {
    const wishes = getFilteredWishes();
    if (!wishes || wishes.length === 0) return;

    idx = Math.max(0, Math.min(idx, wishes.length - 1));
    currentWishIdx = idx;
    const wish = wishes[idx];
    const isRead = state.openedWishes.includes(wish.id);

    if (spotlightWishBadge) spotlightWishBadge.textContent = wish.badge || 'Birthday Wish';
    if (spotlightWishTitle) spotlightWishTitle.textContent = wish.title;
    if (spotlightWishPreview) spotlightWishPreview.textContent = `"${wish.preview}"`;
    if (spotlightWishDot) spotlightWishDot.classList.toggle('read', isRead);
    if (spotlightWishAction) spotlightWishAction.textContent = isRead ? 'Read Again' : 'Tap to Unseal';

    if (wishPrevBtn) wishPrevBtn.disabled = (idx === 0);
    if (wishNextBtn) wishNextBtn.disabled = (idx === wishes.length - 1);

    if (wishDots) {
      wishDots.innerHTML = '';
      wishes.forEach((w, dotIdx) => {
        const dot = document.createElement('div');
        dot.className = `deck-dot ${dotIdx === idx ? 'active' : ''} ${state.openedWishes.includes(w.id) ? 'unlocked' : ''}`;
        dot.title = w.title;
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          renderSpotlightWish(dotIdx);
        });
        wishDots.appendChild(dot);
      });
    }
  }

  if (spotlightWishCard) {
    spotlightWishCard.addEventListener('click', () => {
      const wishes = getFilteredWishes();
      const wish = wishes[currentWishIdx];
      if (!wish) return;

      audio.playEnvelopeSound();
      const rect = spotlightWishCard.getBoundingClientRect();
      fx.spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 14);

      if (!state.openedWishes.includes(wish.id)) {
        state.openedWishes.push(wish.id);
        localStorage.setItem('ammu_opened_wishes', JSON.stringify(state.openedWishes));
      }

      if (wishModalTitle) wishModalTitle.textContent = wish.title;
      if (wishModalCategory) wishModalCategory.textContent = wish.badge || wish.category;
      if (wishModalText) wishModalText.textContent = wish.content.replace(/Ammu/g, state.wifeName);
      if (wishModal) wishModal.classList.add('show');
      renderSpotlightWish(currentWishIdx);
    });
  }

  if (wishPrevBtn) {
    wishPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderSpotlightWish(currentWishIdx - 1);
    });
  }

  if (wishNextBtn) {
    wishNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderSpotlightWish(currentWishIdx + 1);
    });
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentWishCategory = pill.dataset.category;
      renderSpotlightWish(0);
    });
  });

  renderSpotlightWish(0);

  // Add Custom Wish Modal
  const addWishBtn = document.getElementById('add-wish-btn');
  const addWishModal = document.getElementById('add-wish-modal');
  const saveCustomWishBtn = document.getElementById('save-custom-wish-btn');
  const customWishTitle = document.getElementById('custom-wish-title');
  const customWishCategory = document.getElementById('custom-wish-category');
  const customWishContent = document.getElementById('custom-wish-content');

  if (addWishBtn && addWishModal) {
    addWishBtn.addEventListener('click', () => addWishModal.classList.add('show'));
  }

  if (saveCustomWishBtn && customWishTitle && customWishContent) {
    saveCustomWishBtn.addEventListener('click', () => {
      const title = customWishTitle.value.trim();
      const content = customWishContent.value.trim();
      const category = customWishCategory.value || 'romance';

      if (!title || !content) {
        alert('Please write both a title and your heartfelt wish!');
        return;
      }

      const newWish = {
        id: 'custom-' + Date.now(),
        title: title,
        category: category,
        badge: category.charAt(0).toUpperCase() + category.slice(1),
        preview: content.slice(0, 75) + '...',
        content: content
      };

      state.customWishes.push(newWish);
      localStorage.setItem('ammu_custom_wishes', JSON.stringify(state.customWishes));
      
      customWishTitle.value = '';
      customWishContent.value = '';
      addWishModal.classList.remove('show');
      renderSpotlightWish(getFilteredWishes().length - 1);
      fx.triggerConfetti();
    });
  }

  /* --------------------------------------------------------------------------
     12 REASONS INDIVIDUAL PAGES (PAGES 7 TO 18)
     -------------------------------------------------------------------------- */
  const individualReasonBoxes = document.querySelectorAll('.individual-reason-box');

  function updateAllReasonDots() {
    document.querySelectorAll('.mini-dots-bar').forEach(bar => {
      const dots = bar.querySelectorAll('.mini-dot');
      dots.forEach((dot, dotIdx) => {
        const reasonNum = dotIdx + 1;
        dot.classList.toggle('unlocked', state.reasonsFlipped.has(reasonNum));
      });
    });
  }

  individualReasonBoxes.forEach(box => {
    box.addEventListener('click', () => {
      const reasonNum = parseInt(box.dataset.reason, 10);
      const inner = box.querySelector('.spotlight-card-inner');
      if (!inner) return;

      const isFlipped = inner.classList.toggle('flipped');
      if (isFlipped) {
        state.reasonsFlipped.add(reasonNum);
        audio.playEnvelopeSound();
        const rect = box.getBoundingClientRect();
        fx.spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
        updateAllReasonDots();
        if (state.reasonsFlipped.size === 12) {
          fx.triggerFireworks(4);
        }
      }
    });
  });

  // Mini-dots click handler: jump directly to any reason page!
  document.querySelectorAll('.mini-dots-bar').forEach(bar => {
    const dots = bar.querySelectorAll('.mini-dot');
    dots.forEach((dot, dotIdx) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        goToPage(7 + dotIdx);
      });
    });
  });

  updateAllReasonDots();

  /* --------------------------------------------------------------------------
     VIRTUAL BIRTHDAY CAKE & CANDLE BLOWOUT (PAGE 6)
     -------------------------------------------------------------------------- */
  const blowCandlesBtn = document.getElementById('blow-candles-btn');
  const relightCandlesBtn = document.getElementById('relight-candles-btn');
  const flames = document.querySelectorAll('.candle .flame');
  const smokes = document.querySelectorAll('.candle .candle-smoke');
  const cakeBanner = document.getElementById('cake-celebration-banner');

  if (blowCandlesBtn) {
    blowCandlesBtn.addEventListener('click', () => {
      if (state.candlesBlown) return;
      state.candlesBlown = true;
      audio.playBlowoutSound();

      flames.forEach(f => f.classList.add('blown-out'));
      smokes.forEach(s => s.classList.add('active'));

      setTimeout(() => {
        audio.playCelebrationChime();
        fx.triggerFireworks(6);
        fx.triggerConfetti(window.innerWidth / 2, window.innerHeight * 0.5, 120);
        if (cakeBanner) cakeBanner.classList.add('show');
        blowCandlesBtn.style.display = 'none';
        if (relightCandlesBtn) relightCandlesBtn.style.display = 'inline-flex';
      }, 500);
    });
  }

  if (relightCandlesBtn) {
    relightCandlesBtn.addEventListener('click', () => {
      state.candlesBlown = false;
      flames.forEach(f => f.classList.remove('blown-out'));
      smokes.forEach(s => s.classList.remove('active'));
      if (cakeBanner) cakeBanner.classList.remove('show');
      relightCandlesBtn.style.display = 'none';
      if (blowCandlesBtn) blowCandlesBtn.style.display = 'inline-flex';
      fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.6, 15);
    });
  }

  /* --------------------------------------------------------------------------
     ULTRA-PREMIUM 3D POLAROID & MEMORY PAVILION (CHAPTER 8 - 10 REAL PHOTOS)
     -------------------------------------------------------------------------- */
  let currentPhotoIdx = 0;
  let slideshowInterval = null;

  const spotlightPolaroidImg = document.getElementById('spotlight-polaroid-img');
  const spotlightPhotoTag = document.getElementById('spotlight-photo-tag');
  const spotlightPolaroidCaption = document.getElementById('spotlight-polaroid-caption');
  const spotlightPolaroidDate = document.getElementById('spotlight-polaroid-date');
  const spotlightPolaroidMemo = document.getElementById('spotlight-polaroid-memo');
  const spotlightNoteIdx = document.getElementById('spotlight-note-idx');
  const memoryCounterBadge = document.getElementById('memory-counter-badge');
  const polaroidFlipper = document.getElementById('polaroid-flipper');
  const flipPhotoCardBtn = document.getElementById('flip-photo-card-btn');
  const slideshowToggleBtn = document.getElementById('slideshow-toggle-btn');
  const viewFullscreenBtn = document.getElementById('view-fullscreen-btn');
  const photoPrevBtn = document.getElementById('deck-prev-photo-btn');
  const photoNextBtn = document.getElementById('deck-next-photo-btn');
  const photoDots = document.getElementById('deck-photo-dots');
  const filmstripThumbnails = document.getElementById('filmstrip-thumbnails');
  const photoFileInput = document.getElementById('polaroid-file-input');
  const spotlightChangePhotoBtn = document.getElementById('spotlight-change-photo-btn');

  // Lightbox Elements
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxMemo = document.getElementById('lightbox-memo');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');

  function renderSpotlightPhoto(idx, keepFlip = false) {
    if (!state.photos.length) return;
    idx = Math.max(0, Math.min(idx, state.photos.length - 1));
    currentPhotoIdx = idx;
    const photo = state.photos[idx];

    // Reset flip to front when changing photo unless specified
    if (!keepFlip && polaroidFlipper) {
      polaroidFlipper.classList.remove('flipped');
      if (flipPhotoCardBtn) flipPhotoCardBtn.innerHTML = '<span>💌 Read Love Note</span>';
    }

    if (spotlightPolaroidImg) {
      spotlightPolaroidImg.style.opacity = '0.4';
      setTimeout(() => {
        spotlightPolaroidImg.src = photo.src;
        spotlightPolaroidImg.style.opacity = '1';
      }, 100);
    }

    if (spotlightPhotoTag) spotlightPhotoTag.textContent = photo.tag || 'Our Memory';
    if (spotlightPolaroidCaption) spotlightPolaroidCaption.textContent = photo.caption || photo.title;
    if (spotlightPolaroidDate) spotlightPolaroidDate.textContent = photo.date;
    if (spotlightPolaroidMemo) spotlightPolaroidMemo.textContent = `"${photo.memo.replace(/Ammu/g, state.wifeName)}"`;
    if (spotlightNoteIdx) spotlightNoteIdx.textContent = `Memory ${idx + 1} of ${state.photos.length}`;
    if (memoryCounterBadge) memoryCounterBadge.textContent = `Memory ${idx + 1} of ${state.photos.length}`;

    if (photoPrevBtn) photoPrevBtn.disabled = (idx === 0);
    if (photoNextBtn) photoNextBtn.disabled = (idx === state.photos.length - 1);

    // Update Dots
    if (photoDots) {
      photoDots.innerHTML = '';
      state.photos.forEach((p, dotIdx) => {
        const dot = document.createElement('div');
        dot.className = `deck-dot ${dotIdx === idx ? 'active' : ''}`;
        dot.title = p.caption;
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          renderSpotlightPhoto(dotIdx);
          fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.45, 12);
        });
        photoDots.appendChild(dot);
      });
    }

    // Update Filmstrip thumbnails active state & scroll into view
    if (filmstripThumbnails) {
      const thumbs = filmstripThumbnails.querySelectorAll('.filmstrip-thumb');
      thumbs.forEach((th, tIdx) => {
        const isActive = (tIdx === idx);
        th.classList.toggle('active', isActive);
        if (isActive) {
          th.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    }

    // Update Lightbox if currently open
    if (lightboxModal && lightboxModal.classList.contains('show')) {
      updateLightboxContent();
    }
  }

  // Populate Filmstrip Mini-Thumbnails
  function initFilmstrip() {
    if (!filmstripThumbnails) return;
    filmstripThumbnails.innerHTML = '';
    state.photos.forEach((photo, idx) => {
      const thumb = document.createElement('div');
      thumb.className = `filmstrip-thumb ${idx === 0 ? 'active' : ''}`;
      thumb.title = `${photo.title} (${photo.date})`;
      thumb.innerHTML = `
        <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
        <span class="filmstrip-thumb-num">#${idx + 1}</span>
      `;
      thumb.addEventListener('click', () => {
        renderSpotlightPhoto(idx);
        audio.playEnvelopeSound();
        fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.4, 14);
      });
      filmstripThumbnails.appendChild(thumb);
    });
  }

  initFilmstrip();

  // 3D Card Flip Handler
  function togglePhotoFlip() {
    if (!polaroidFlipper) return;
    const isFlipped = polaroidFlipper.classList.toggle('flipped');
    audio.playEnvelopeSound();
    const rect = polaroidFlipper.getBoundingClientRect();
    fx.spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);

    if (flipPhotoCardBtn) {
      flipPhotoCardBtn.innerHTML = isFlipped
        ? '<span>📷 View Photo</span>'
        : '<span>💌 Read Love Note</span>';
    }
  }

  if (flipPhotoCardBtn) {
    flipPhotoCardBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePhotoFlip();
    });
  }

  // Clicking the polaroid card toggles flip (unless clicking change photo button)
  if (polaroidFlipper) {
    polaroidFlipper.addEventListener('click', (e) => {
      if (e.target.closest('#spotlight-change-photo-btn')) return;
      togglePhotoFlip();
    });
  }

  // Slideshow Autoplay Toggle
  function toggleSlideshow() {
    if (slideshowInterval) {
      clearInterval(slideshowInterval);
      slideshowInterval = null;
      if (slideshowToggleBtn) {
        slideshowToggleBtn.innerHTML = '<span>▶️ Play Slideshow</span>';
        slideshowToggleBtn.classList.remove('active');
      }
    } else {
      if (slideshowToggleBtn) {
        slideshowToggleBtn.innerHTML = '<span>⏸️ Pause Slideshow</span>';
        slideshowToggleBtn.classList.add('active');
      }
      fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.45, 20);

      slideshowInterval = setInterval(() => {
        const nextIdx = (currentPhotoIdx + 1) % state.photos.length;
        renderSpotlightPhoto(nextIdx);
        fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight * 0.4, 8);
      }, 3400);
    }
  }

  if (slideshowToggleBtn) {
    slideshowToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSlideshow();
    });
  }

  // Fullscreen Lightbox Open & Handlers
  function updateLightboxContent() {
    const photo = state.photos[currentPhotoIdx];
    if (!photo) return;
    if (lightboxImg) lightboxImg.src = photo.src;
    if (lightboxCaption) lightboxCaption.textContent = `${photo.caption} (${photo.date})`;
    if (lightboxMemo) lightboxMemo.textContent = `"${photo.memo.replace(/Ammu/g, state.wifeName)}"`;
  }

  function openLightbox() {
    updateLightboxContent();
    if (lightboxModal) {
      lightboxModal.classList.add('show');
      audio.playCelebrationChime();
      fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 20);
    }
  }

  if (viewFullscreenBtn) {
    viewFullscreenBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox();
    });
  }

  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const newIdx = (currentPhotoIdx - 1 + state.photos.length) % state.photos.length;
      renderSpotlightPhoto(newIdx);
      updateLightboxContent();
      fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 10);
    });
  }

  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const newIdx = (currentPhotoIdx + 1) % state.photos.length;
      renderSpotlightPhoto(newIdx);
      updateLightboxContent();
      fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 10);
    });
  }

  // Dedicated Close Handlers for Lightbox Fullscreen Mode
  const lightboxBottomCloseBtn = document.getElementById('lightbox-bottom-close-btn');
  const lightboxCloseIconBtn = document.getElementById('lightbox-close-icon-btn');

  function closeLightboxModal() {
    if (lightboxModal) {
      lightboxModal.classList.remove('show');
    }
  }

  if (lightboxBottomCloseBtn) {
    lightboxBottomCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightboxModal();
    });
  }

  if (lightboxCloseIconBtn) {
    lightboxCloseIconBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightboxModal();
    });
  }

  // Keyboard navigation inside lightbox: ESC to close, ArrowLeft / ArrowRight
  window.addEventListener('keydown', (e) => {
    if (lightboxModal && lightboxModal.classList.contains('show')) {
      if (e.key === 'Escape') {
        closeLightboxModal();
      } else if (e.key === 'ArrowLeft') {
        const newIdx = (currentPhotoIdx - 1 + state.photos.length) % state.photos.length;
        renderSpotlightPhoto(newIdx);
        updateLightboxContent();
      } else if (e.key === 'ArrowRight') {
        const newIdx = (currentPhotoIdx + 1) % state.photos.length;
        renderSpotlightPhoto(newIdx);
        updateLightboxContent();
      }
    }
  });

  // Prev / Next Navigation Buttons
  if (photoPrevBtn) {
    photoPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderSpotlightPhoto(currentPhotoIdx - 1);
      audio.playEnvelopeSound();
    });
  }

  if (photoNextBtn) {
    photoNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderSpotlightPhoto(currentPhotoIdx + 1);
      audio.playEnvelopeSound();
    });
  }

  // Change Photo File Upload
  if (spotlightChangePhotoBtn && photoFileInput) {
    spotlightChangePhotoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      photoFileInput.click();
    });
  }

  if (photoFileInput) {
    photoFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target.result;
        state.photos[currentPhotoIdx].src = base64;
        try {
          localStorage.setItem('ammu_photos_v2', JSON.stringify(state.photos));
        } catch (err) {
          console.warn('LocalStorage limit:', err);
        }
        initFilmstrip();
        renderSpotlightPhoto(currentPhotoIdx);
        fx.spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 16);
      };
      reader.readAsDataURL(file);
    });
  }

  renderSpotlightPhoto(0);

  /* --------------------------------------------------------------------------
     LOVE METER & SHOWER OF HEARTS (PAGE 9)
     -------------------------------------------------------------------------- */
  const loveShowerBtn = document.getElementById('love-shower-btn');
  const loveMeterValue = document.getElementById('love-meter-value');

  if (loveShowerBtn && loveMeterValue) {
    loveShowerBtn.addEventListener('click', () => {
      let currentVal = state.answeredQuestions.size * 20;
      loveShowerBtn.disabled = true;

      const fillBar = document.getElementById('love-meter-fill-bar');
      audio.playCelebrationChime();

      const timer = setInterval(() => {
        currentVal += Math.floor(Math.random() * 45) + 30;
        if (currentVal > 1000) {
          clearInterval(timer);
          loveMeterValue.textContent = '1000% — Infinity & Beyond! ♾️❤️';
          if (fillBar) fillBar.style.width = '100%';
          loveShowerBtn.disabled = false;
          fx.triggerFireworks(6);
          fx.triggerConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 150);

          const liveBadgeNum = document.getElementById('live-love-score-num');
          if (liveBadgeNum) liveBadgeNum.textContent = '1000% ♾️';
        } else {
          loveMeterValue.textContent = `${currentVal}%`;
          if (fillBar) fillBar.style.width = `${Math.min(currentVal / 10, 100)}%`;
        }
      }, 45);

      for (let i = 0; i < 6; i++) {
        setTimeout(() => {
          const x = Math.random() * window.innerWidth;
          const y = Math.random() * window.innerHeight;
          fx.spawnHeartBurst(x, y, 18);
        }, i * 150);
      }
    });
  }

  /* --------------------------------------------------------------------------
     PRINT / SAVE LOVE LETTER AS PDF (PAGE 11)
     -------------------------------------------------------------------------- */
  const printLetterBtn = document.getElementById('print-letter-btn');
  if (printLetterBtn) {
    printLetterBtn.addEventListener('click', () => {
      window.print();
    });
  }

  /* --------------------------------------------------------------------------
     MODAL CLOSE HANDLERS
     -------------------------------------------------------------------------- */
  document.querySelectorAll('.modal-close-btn, .modal-backdrop').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.classList.contains('modal-close-btn') || e.target.closest('.modal-close-btn')) {
        document.querySelectorAll('.modal-backdrop').forEach(modal => modal.classList.remove('show'));
      }
    });
  });

  // Start on initial page
  goToPage(0);
});
