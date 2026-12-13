(() => {
  const imageUrl = '/NGHS%2060TH%20THUMB.png';
  const buttons = [...document.querySelectorAll('[data-story-share]')];
  if (!buttons.length) return;

  const preparedFiles = {};
  let currentLanguage = () => document.body.dataset.language === 'bn' ? 'bn' : 'en';
  const image = new Image();
  image.onload = () => { ['en', 'bn'].forEach(renderForLanguage); };
  function renderForLanguage(lang) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 1080, 1920);
    gradient.addColorStop(0, '#111a32');
    gradient.addColorStop(.58, '#172543');
    gradient.addColorStop(1, '#351e24');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1920);

    // Warm cinematic glow, echoing the supplied trailer-campaign reference.
    const glow = ctx.createRadialGradient(880, 1140, 30, 880, 1140, 760);
    glow.addColorStop(0, 'rgba(239,115,61,.42)');
    glow.addColorStop(1, 'rgba(239,115,61,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 500, 1080, 1200);

    const title = lang === 'bn' ? 'এনজিএইচএস ৬০তম\nসাইন ডে' : 'NGHS 60TH\nSIGN DAY';
    const titleSub = lang === 'bn' ? 'অফিসিয়াল ট্রেলার' : 'OFFICIAL TRAILER';
    const release = lang === 'bn' ? '১৪ ডিসেম্বর ২০২৬ · রাত ৮টা' : '14 DECEMBER 2026 · 8:00 PM';
    const brand = lang === 'bn' ? 'নাসিরাবাদ সরকারি উচ্চ বিদ্যালয়' : 'NASIRABAD GOVERNMENT HIGH SCHOOL';
    const margin = 76;

    ctx.fillStyle = '#ffb16f';
    ctx.fillRect(margin, 104, 74, 8);
    ctx.fillStyle = '#f7f4ef';
    ctx.font = '700 26px "DM Sans", sans-serif';
    ctx.letterSpacing = '4px';
    ctx.fillText('NGHSIANS  /  NEWS', margin, 166);

    ctx.fillStyle = '#ffb16f';
    ctx.font = '800 26px "DM Sans", sans-serif';
    ctx.letterSpacing = '3px';
    ctx.fillText(lang === 'bn' ? 'ব্যাচ ’২৭ · ৬০তম সাইন ডে' : 'BATCH ’27  ·  THE 60TH SIGN DAY', margin, 282);

    ctx.fillStyle = '#fff8ef';
    ctx.font = lang === 'bn' ? '700 76px "Hind Siliguri", sans-serif' : '800 91px "DM Sans", sans-serif';
    ctx.letterSpacing = '0px';
    title.split('\n').forEach((line, i) => ctx.fillText(line, margin, 397 + i * 100));
    ctx.fillStyle = '#ff9c5c';
    ctx.font = lang === 'bn' ? '700 46px "Hind Siliguri", sans-serif' : '800 39px "DM Sans", sans-serif';
    ctx.fillText(titleSub, margin, 626);

    // The supplied 16:9 art fills a framed, rounded 9:5-ish window inside the 9:16 story card.
    const x = 54, y = 704, w = 972, h = 547, r = 28;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.clip();
    const scale = Math.max(w / image.width, h / image.height);
    const iw = image.width * scale, ih = image.height * scale;
    ctx.drawImage(image, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,177,111,.88)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.stroke();

    ctx.fillStyle = '#ffb16f';
    ctx.fillRect(margin, 1324, 86, 6);
    ctx.fillStyle = '#fff8ef';
    ctx.font = '700 34px "DM Sans", sans-serif';
    ctx.letterSpacing = '2px';
    ctx.fillText(release, margin, 1400);
    ctx.fillStyle = 'rgba(247,244,239,.88)';
    ctx.font = lang === 'bn' ? '500 34px "Hind Siliguri", sans-serif' : '500 32px "DM Sans", sans-serif';
    ctx.letterSpacing = '0px';
    ctx.fillText(brand, margin, 1480, 920);

    ctx.fillStyle = '#ffbd7d';
    ctx.font = 'italic 500 38px Georgia, serif';
    ctx.fillText('“This is our field. This is our sixty.”', margin, 1650);

    ctx.fillStyle = '#f8eee5';
    ctx.font = '800 25px "DM Sans", sans-serif';
    ctx.letterSpacing = '3px';
    ctx.fillText(lang === 'bn' ? 'ট্রেলার দেখুন  ↗' : 'WATCH THE TRAILER  ↗', margin, 1780);
    ctx.fillStyle = 'rgba(255,255,255,.58)';
    ctx.font = '600 21px "DM Sans", sans-serif';
    ctx.letterSpacing = '2px';
    ctx.fillText('NGHSIANS.COM/NEWS', margin, 1850);

    canvas.toBlob(blob => {
      if (!blob) return;
      const filename = lang === 'bn' ? 'nghs-60th-sign-day-story-bn.png' : 'nghs-60th-sign-day-story.png';
      preparedFiles[lang] = new File([blob], filename, { type: 'image/png' });
      if (preparedFiles.en && preparedFiles.bn) {
        buttons.forEach(button => { button.disabled = false; button.removeAttribute('aria-busy'); delete button.dataset.waiting; });
      }
    }, 'image/png');
  }
  image.src = imageUrl;

  function download(file) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1500);
  }

  buttons.forEach(button => {
    button.addEventListener('click', async () => {
      const lang = currentLanguage();
      const file = preparedFiles[lang];
      if (!file) {
        button.disabled = true;
        button.dataset.waiting = 'true';
        button.setAttribute('aria-busy', 'true');
        return;
      }
      const title = lang === 'bn' ? 'NGHS ৬০তম সাইন ডে' : 'NGHS 60th Sign Day Official Trailer';
      const text = lang === 'bn' ? '৬০তম সাইন ডে-এর ট্রেলার স্টোরিতে শেয়ার করুন।' : 'Share the NGHS 60th Sign Day trailer in your story.';
      try {
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title, text });
          return;
        }
      } catch (error) {
        if (error && error.name === 'AbortError') return;
      }
      download(file);
    });
  });
})();
