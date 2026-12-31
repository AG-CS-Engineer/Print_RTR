/* SLIDES for upright phones. */
/* phone layout: same elements and names, 800 x 1360 */
slideW = 800;
slideH = 1360;
const phoneBrand = brandAt(50, 44),
  phoneBrandOnly = keep(phoneBrand),
  phoneTitle = (t, st = '') => title(t, 'left:50px;top:92px;width:710px;white-space:normal;font-size:60px;' + st);
const tall = [
  /* 1 */
  waves() +
    backdrop(null, 570, null, null, 'var(--r)') +
    cols((i) => shape('p' + i, 54 + i * 42, 60, 28, 84, ACCENTS[i], 0)) +
    bigBrand(48, 172, 124) +
    morph('label', 60, 965, 420, 280, label(), -6) +
    morph('meter', 330, 510, 370, 481, meter(), 4) +
    text('up', 54, 336, 700, 'Scan a meter. Get its certificate.', 'big') +
    text('up', 54, 1286, 700, 'Tap or swipe to start', 's dk'),
  /* 2 */
  backdrop(90, 240, 710, 780, 'var(--y)', '310px 310px 0 0') +
    phoneBrand +
    phoneTitle('Meet the electricity meter') +
    morph('meter', 220, 284, 360, 468, meter()) +
    [
      [say('The screen', 'counts the electricity a home uses.'), 815],
      [say('The serial number', 'is its name. No two meters share one.'), 970],
      [say('The QR code', 'is the same name, made for a scanner.'), 1125],
    ]
      .map((t) => text('up', 50, t[1], 720, t[0]))
      .join(''),
  /* 3 */
  backdrop(null, 350, null, 900, 'var(--b)') +
    phoneBrand +
    phoneTitle('Every meter needs a certificate') +
    text('up', 50, 262, 700, 'It is the meter’s report card.', 'big') +
    morph('label', 50, 382, 700, 467, label()) +
    highlight(244, 475, 313, 33, '--r') +
    highlight(223, 737, 495, 47, '--y') +
    highlight(83, 737, 140, 47, '--b') +
    text('up', 50, 854, 700, 'Made-up example with invented numbers.', 's c dk') +
    key3.map((v, i) => text('up', 50, 930 + i * 58, 700, swatch(v[0]) + v[1])).join('') +
    morph('meter', 60, 1130, 150, 195, meter(), -5) +
    text('up', 260, 1176, 480, '<b>One sticker per meter,</b><br>4 × 6 inches.'),
  /* 4 */
  backdrop(null, 600, null, 1100, 'var(--r)') +
    phoneBrand +
    phoneTitle('Now do it for a big order') +
    Array.from({ length: 50 }, (_, i) =>
      i === 22 ? '' : `<div class="gm" style="${at(50 + (i % 10) * 71, 628 + Math.floor(i / 10) * 92, 60, 78)}">${mini(i)}</div>`,
    ).join('') +
    morph('meter', 50 + 2 * 71 - 8, 628 + 2 * 92 - 10, 76, 99, meter()) +
    count(44, 232, 172) +
    text('up', 50, 412, 700, 'meters in one order.', 'big') +
    text('up', 50, 476, 700, 'By hand, that is slow<br>and easy to get wrong.') +
    morph('label', 60, 1144, 240, 160, label(), -6) +
    text('up', 350, 1178, 400, '<b>Every label</b><br>is different.'),
  /* 5 */
  backdrop(null, 1170, null, null, 'var(--plum)') +
    phoneBrandOnly +
    phoneTitle('One brain, three doors') +
    morph('server', 60, 208, 240, 320, server) +
    text('up', 350, 310, 390, say('The server', 'remembers everything.')) +
    lines('M180 540V572' + down) +
    cols((i) => backdrop(null, 594 + i * 192, null, 786 + i * 192, ACCENTS[i], 0, 'p' + i)) +
    morph('i-key', 70, 630, 120, 120, key) +
    morph('i-clip', 70, 822, 120, 120, clip) +
    morph('i-scan', 70, 1014, 120, 120, scan) +
    doors.map((t, i) => text('up', 240, 640 + i * 192, 400, say(...t), 'n dk')).join('') +
    cols((i) => `<div data-a="scale" style="${at(720, 681 + i * 192, 18, 18)}background:${ink};border-radius:50%"></div>`) +
    text('up', 50, 1210, 720, say('Everyone opens the same app.', 'Your login picks your door.')),
  /* 6 */
  backdrop(null, 190, null, 736, 'var(--b)') +
    phoneBrand +
    phoneTitle('A job is a box of meters') +
    shape('job', 50, 222, 700, 482, 'var(--paper)', 10) +
    morph('i-clip', 636, 234, 74, 74, clip) +
    text('up', 90, 250, 400, 'New job', 'big dk') +
    jobRows(90, 326, 620) +
    text('scale', 90, 636, 620, '= 500 meters', 'big dk') +
    text('up', 50, 768, 720, 'Type the first and the last.<br>The app knows all the ones between.') +
    text('up', 50, 886, 740, 'A meter can never be in two jobs.', 'big') +
    thing('wipe', 50, 970, 330, 84, 'Job 1: 0001 to 0500', 'j1') +
    `<div class="j2" data-a="up" style="${at(310, 1070, 330, 84)}">Job 2: 0400 to 0900</div>` +
    `<div class="msg n" data-a="up" style="${at(50, 1190, 700)}"><b>Stop! Some are taken.</b></div>` +
    text('up', 50, 1242, 700, 'The app checks while you type.', 's'),
  /* 7 */
  backdrop(null, 190, null, 1034, 'var(--y)') +
    phoneBrand +
    phoneTitle('Save once, get every page', 'font-size:57px') +
    shape('job', 50, 230, 230, 270, 'var(--paper)', 10) +
    morph('i-clip', 105, 252, 120, 120, clip) +
    text('up', 50, 400, 230, '1 job', 'big dk c') +
    lines(['M310 370H425' + arrow, 'M575 535V596' + down], ink) +
    morph('server', 465, 222, 222, 296, server) +
    stack(110, 650, 520, 347, 12) +
    morph('label', 110, 650, 520, 347, label()) +
    facts.map((t, i) => text('up', 50 + (i % 2) * 365, 1056 + Math.floor(i / 2) * 154, 345, fact(t))).join(''),
  /* 8 */
  backdrop(null, 250, null, 640, 'var(--plum)') +
    phoneBrandOnly +
    phoneTitle('Scan the meter, the label prints') +
    morph('meter', 50, 290, 240, 312, meter()) +
    beam(218, 454, 158, 80) +
    morph('i-scan', 366, 440, 130, 130, scanLit) +
    morph('label', 550, 314, 180, 120, label()) +
    thing('scale', 515, 410, 250, 178, printer) +
    results
      .map(
        (t, i) =>
          backdrop(null, 640 + i * 156, null, 640 + (i + 1) * 156, t[0], 0, 'p' + i) +
          text('up', 50, 664 + i * 156, 700, result(t), 'n dk'),
      )
      .join('') +
    text('up', 50, 1146, 700, say('No typing. No choosing.', 'The app finds the right job by itself.')),
  /* 9 */
  backdrop(null, 250, null, 800, 'var(--y)') +
    phoneBrandOnly +
    phoneTitle('Pack the boxes, get the list', 'width:520px') +
    boxes(75, 280, 185, 232, 180) +
    text('up', 50, 662, 700, say('Pick the order', 'and type how many go in a box.'), 'n dk c') +
    shape('job', 60, 838, 680, 370, 'var(--paper)', 10) +
    list(85, 848, 630, 49) +
    packs
      .map((t, i) =>
        text(
          'up',
          50 + i * 365,
          1226,
          345,
          `<span class="big" style="font-size:36px">${t[0]}</span><span class="s" style="font-size:26px">${t[1]}</span>`,
        ),
      )
      .join(''),
  /* 10 */
  phoneBrandOnly +
    phoneTitle('Who can do what') +
    cols((i) => backdrop(null, 190 + i * 390, null, i === 2 ? null : 580 + i * 390, ACCENTS[i], 0, 'p' + i)) +
    morph('i-key', 50, 222, 88, 88, key) +
    morph('i-clip', 50, 612, 88, 88, clip) +
    morph('i-scan', 50, 1002, 88, 88, scan) +
    roles
      .map(
        (r, i) =>
          text('up', 160, 238 + i * 390, 400, r[0], 'big dk') +
          text('up', 50, 336 + i * 390, 700, `<b>${r[1]}</b>`, 'n dk') +
          r[2].map((t, j) => text('up', 50 + (j % 2) * 350, 398 + i * 390 + Math.floor(j / 2) * 56, 345, t, 'n dk')).join(''),
      )
      .join(''),
  /* 11 */
  backdrop(null, 360, null, 890, 'var(--plum)') +
    phoneBrandOnly +
    phoneTitle('Big changes need a yes') +
    backdrop(null, 190, null, 360, ACCENTS[1], 0, 'p1') +
    morph('i-clip', 65, 218, 115, 115, clip) +
    text('up', 225, 226, 450, say('Manager', 'asks'), 'n dk') +
    lines(['M400 374V414' + down, 'M400 826V866' + down], 'var(--paper)') +
    shape('job', 50, 436, 700, 370, 'var(--paper)', 10) +
    text('up', 90, 464, 620, 'Please edit job 12', 'big dk') +
    editRows(90, 544, 620) +
    stamp(280, 700) +
    backdrop(null, 890, null, 1060, ACCENTS[0], 0, 'p0') +
    morph('i-key', 65, 918, 115, 115, key) +
    text('up', 225, 926, 450, say('Admin', 'decides'), 'n dk') +
    backdrop(null, 1060, null, 1206, ACCENTS[2], 0, 'p2') +
    text('up', 50, 1086, 700, '<b>Yes:</b> the job gets a fresh PDF.<br><b>No:</b> nothing changes.', 'n dk') +
    text('up', 50, 1238, 700, 'Adding a third admin, or more?<br>Then every admin must say yes.', 's'),
  /* 12 */
  backdrop(360, 250, null, 880, 'var(--b)') +
    phoneBrand +
    phoneTitle('One upload updates every PC') +
    shape('job', 85, 290, 190, 76, 'var(--y)', 10) +
    text('up', 85, 304, 190, 'New', 'big dk c') +
    morph('server', 50, 396, 255, 340, server) +
    Array.from({ length: 6 }, (_, i) =>
      thing('scale', 400 + (i % 2) * 190, 294 + Math.floor(i / 2) * 190, 165, 132, pc(), 'pc'),
    ).join('') +
    text('up', 50, 925, 700, say('Polite', 'It waits until nobody is using the PC.')) +
    text('up', 50, 1085, 700, say('Safe', 'If the new one will not start,<br>the old one comes back.')),
  /* 13 */
  backdrop(190, 200, 610, 575, 'var(--y)', '210px 210px 0 0') +
    phoneBrand +
    phoneTitle('It never forgets') +
    morph('server', 283, 250, 234, 312, server) +
    notes
      .map((t, i) =>
        text(
          'up',
          50,
          600 + i * 157,
          715,
          `<span class="big">${t[0]}</span><span class="t" style="font-size:32px;line-height:1.3">${t[1]}</span>`,
        ),
      )
      .join('') +
    text('up', 50, 1240, 700, '<b>Every print is remembered:</b><br>which meter, who, where and when.', 'n c'),
  /* 14 */
  waves() +
    phoneTitle('Make a job, scan, print', 'left:0;width:800px;text-align:center;top:60px;') +
    cols((i) => backdrop(null, 170 + i * 248, null, 418 + i * 248, ACCENTS[i], 0, 'p' + i)) +
    morph('i-clip', 90, 204, 180, 180, clip) +
    morph('i-scan', 90, 452, 180, 180, scan) +
    morph('label', 60, 710, 240, 160, label(), -5) +
    ['Once', 'For each meter', 'All by itself'].map((t, i) => text('up', 370, 266 + i * 248, 400, t, 'big dk')).join('') +
    `<div class="brand" data-m="brand" data-word style="left:0;width:800px;text-align:center;top:962px;font-size:124px;line-height:1.05;letter-spacing:-.025em">Print_RTR</div>` +
    text('up', 50, 1180, 700, 'Every meter gets<br>its own certificate.', 'big c'),
  /* 15 */
  backdrop(null, 190, null, 720, 'var(--y)') +
    phoneBrand +
    phoneTitle('Read the full story') +
    thing('scale', 90, 230, 540, 397, story) +
    morph('label', 410, 490, 330, 220, label(), -5) +
    morph('meter', 50, 470, 180, 234, meter(), 5) +
    text('up', 50, 768, 700, 'I wrote it down on GitHub.', 'big') +
    inside
      .map((t, i) => text('up', 50, 850 + i * 70, 720, swatch(['--r', '--y', '--b'][i]) + `<b>${t[0]}.</b> ${t[1]}`))
      .join('') +
    text('up', 50, 1090, 700, link(repoUrl, 'Read the story')) +
    text('up', 50, 1220, 700, link(profileUrl, 'See my other projects', 'two')),
];
