/* SLIDES for computers: 1600 x 900. The numbers are left, top, width and height. */
const wide = [
  /* 1 intro */
  waves() +
    backdrop(1040, null, null, null, 'var(--r)') +
    cols((i) => shape('p' + i, 94 + i * 42, 150, 28, 92, ACCENTS[i], 0)) +
    bigBrand(86, 274, 160) +
    morph('label', 960, 560, 440, 293, label(), -6) +
    morph('meter', 1150, 80, 370, 481, meter(), 4) +
    text('up', 94, 480, 900, 'Scan a meter. Get its certificate.', 'big') +
    text('up', 94, 806, 700, 'Press the right arrow key, or click, to start', 's'),

  /* 2 */
  backdrop(480, 225, 1120, null, 'var(--y)', '320px 320px 0 0') +
    cornerBrand +
    title('Meet the electricity meter') +
    morph('meter', 580, 290, 440, 572, meter()) +
    lines(['M500 402H650', 'M1100 512H900', 'M1100 684H966'], ink) +
    text('up', 90, 372, 370, say('The screen', 'counts the electricity a home uses.')) +
    text('up', 1156, 482, 420, say('The serial number', 'is its name. No two meters share one.')) +
    text('up', 1156, 662, 420, say('The QR code', 'is the same name, made for a scanner.')),

  /* 3 */
  backdrop(600, 225, null, null, 'var(--b)') +
    cornerBrand +
    title('Every meter needs a certificate') +
    morph('label', 680, 270, 820, 547, label()) +
    highlight(907, 378, 366, 40, '--r') +
    highlight(882, 686, 580, 54, '--y') +
    highlight(718, 686, 164, 54, '--b') +
    text('up', 90, 262, 480, 'It is the meter’s<br>report card.', 'big') +
    key3.map((v, i) => text('up', 90, 396 + i * 60, 480, swatch(v[0]) + v[1])).join('') +
    morph('meter', 90, 620, 168, 218, meter(), -5) +
    text('up', 290, 670, 290, '<b>One sticker per meter,</b> 4 × 6 inches.') +
    text('up', 680, 838, 820, 'Made-up example. All names and numbers are invented.', 's c dk'),

  /* 4 */
  backdrop(700, null, null, null, 'var(--r)') +
    title('Now do it for a big order', 'white-space:normal;width:540px') +
    Array.from({ length: 50 }, (_, i) =>
      i === 22
        ? ''
        : `<div class="gm" style="${at(765 + (i % 10) * 78, 112 + Math.floor(i / 10) * 138, 70, 91)}">${mini(i)}</div>`,
    ).join('') +
    morph('meter', 765 + 2 * 78 - 8, 112 + 2 * 138 - 10, 86, 112, meter()) +
    count(82, 296, 172) +
    text('up', 90, 478, 560, 'meters in one order.', 'big') +
    text('up', 90, 544, 560, 'By hand, that is slow and easy to get wrong.') +
    morph('label', 96, 688, 225, 150, label(), -6) +
    text('up', 366, 712, 300, '<b>Every label</b><br>is different.'),

  /* 5 */
  backdrop(null, 640, null, null, 'var(--plum)') +
    cornerBrandOnly +
    title('One brain, three doors') +
    morph('server', 130, 330, 255, 340, server) +
    text('up', 90, 700, 400, say('The server', 'remembers everything.')) +
    lines(['M405 470H560' + arrow]) +
    cols((i) => shape('p' + i, 600 + i * 310, 235, 280, 405, ACCENTS[i], '140px 140px 0 0')) +
    morph('i-key', 680, 285, 120, 120, key) +
    morph('i-clip', 990, 285, 120, 120, clip) +
    morph('i-scan', 1300, 285, 120, 120, scan) +
    doors.map((t, i) => text('up', 600 + i * 310, 448, 280, say(...t), 'n dk c')).join('') +
    cols((i) => `<div data-a="scale" style="${at(600 + i * 310 + 236, 580, 18, 18)}background:${ink};border-radius:50%"></div>`) +
    text('up', 600, 700, 900, say('Everyone opens the same app.', 'Your login picks your door.')),

  /* 6 */
  backdrop(null, 225, 740, null, 'var(--b)') +
    cornerBrand +
    title('A job is a box of meters') +
    shape('job', 90, 275, 580, 560, 'var(--paper)', 10) +
    morph('i-clip', 550, 298, 88, 88, clip) +
    text('up', 130, 312, 400, 'New job', 'big dk') +
    jobRows(130, 398, 500) +
    text('scale', 130, 734, 500, '= 500 meters', 'big dk') +
    text('up', 820, 275, 700, 'Type the first and the last.<br>The app knows all the ones between.', 'n') +
    text('up', 820, 408, 740, 'A meter can never be in two jobs.', 'big') +
    thing('wipe', 820, 505, 360, 84, 'Job 1: 0001 to 0500', 'j1') +
    `<div class="j2" data-a="up" style="${at(1108, 605, 360, 84)}">Job 2: 0400 to 0900</div>` +
    `<div class="msg n" data-a="up" style="${at(820, 728, 740)}"><b>Stop! Some are taken.</b></div>` +
    text('up', 820, 780, 740, 'The app checks while you type.', 's'),

  /* 7 */
  backdrop(null, 225, null, 660, 'var(--y)') +
    cornerBrand +
    title('Save once, get every page') +
    shape('job', 90, 285, 260, 316, 'var(--paper)', 10) +
    morph('i-clip', 150, 312, 140, 140, clip) +
    text('up', 90, 488, 260, '1 job', 'big dk c') +
    lines(['M385 443H540' + arrow, 'M850 443H1000' + arrow], ink) +
    morph('server', 580, 278, 246, 328, server) +
    stack(1040, 312, 435, 290, 13) +
    morph('label', 1040, 312, 435, 290, label()) +
    facts.map((t, i) => text('up', 90 + i * 362, 704, 330, fact(t))).join(''),

  /* 8 */
  backdrop(null, 225, 1060, 719, 'var(--plum)') +
    cornerBrandOnly +
    title('Scan the meter, the label prints') +
    morph('meter', 90, 290, 280, 364, meter()) +
    beam(290, 494, 160, 96) +
    morph('i-scan', 444, 476, 165, 165, scanLit) +
    morph('label', 700, 288, 270, 180, label()) +
    thing('scale', 645, 438, 380, 270, printer).replace('438px', '420px') +
    results
      .map(
        (t, i) =>
          backdrop(1060, 225 + i * 164, null, 225 + (i + 1) * 164, t[0], 0, 'p' + i) +
          text('up', 1110, 253 + i * 164, 410, result(t), 'n dk'),
      )
      .join('') +
    text('up', 90, 762, 1420, `<span class="big">No typing. No choosing.</span><br>The app finds the right job by itself.`, 'n'),

  /* 9 */
  backdrop(null, 225, 770, null, 'var(--y)', '0 260px 0 0') +
    cornerBrandOnly +
    title('Pack the boxes, get the list') +
    boxes(90, 285, 180, 205, 180) +
    text('up', 90, 672, 620, say('Pick the order', 'and type how many go in a box.'), 'n dk') +
    shape('job', 860, 262, 650, 420, 'var(--paper)', 10) +
    text('up', 860, 282, 650, 'Packing list', 'big dk c') +
    list(885, 345, 600, 45) +
    packs
      .map((t, i) =>
        text(
          'up',
          860 + i * 340,
          722,
          315,
          `<span class="big" style="font-size:38px">${t[0]}</span><span class="s">${t[1]}</span>`,
        ),
      )
      .join(''),

  /* 10 */
  cornerBrandOnly +
    title('Who can do what') +
    cols((i) => backdrop([null, 543, 1056][i], 225, [543, 1056, null][i], null, ACCENTS[i], 0, 'p' + i)) +
    morph('i-key', 90, 268, 92, 92, key) +
    morph('i-clip', 588, 268, 92, 92, clip) +
    morph('i-scan', 1101, 268, 92, 92, scan) +
    roles
      .map((r, i) => {
        const x = [90, 593, 1106][i];
        return (
          text('up', x + 110, 284, 280, r[0], 'big dk') +
          text('up', x, 396, 410, `<b>${r[1]}</b>`, 'n dk') +
          r[2].map((t, j) => text('up', x, 474 + j * 74, 410, t, 'n dk')).join('')
        );
      })
      .join(''),

  /* 11 */
  backdrop(null, 225, null, 640, 'var(--plum)') +
    cornerBrandOnly +
    title('Big changes need a yes') +
    backdrop(null, 225, 390, 640, ACCENTS[1], 0, 'p1') +
    morph('i-clip', 165, 280, 130, 130, clip) +
    text('up', 90, 440, 280, say('Manager', 'asks'), 'n dk c') +
    backdrop(1210, 225, null, 640, ACCENTS[0], 0, 'p0') +
    morph('i-key', 1295, 280, 130, 130, key) +
    text('up', 1220, 440, 280, say('Admin', 'decides'), 'n dk c') +
    shape('job', 500, 260, 600, 345, 'var(--paper)', 10) +
    lines(['M412 432H478' + arrow, 'M1122 432H1188' + arrow], 'var(--paper)') +
    text('up', 540, 284, 520, 'Please edit job 12', 'big dk') +
    editRows(540, 358, 520) +
    stamp(680, 502) +
    backdrop(null, 640, null, 748, ACCENTS[2], 0, 'p2') +
    text('up', 90, 671, 1420, '<b>Yes:</b> the job changes and gets a fresh PDF. &nbsp; <b>No:</b> nothing changes.', 'n dk') +
    text('up', 90, 788, 1420, 'Adding a third admin, or more? Then every admin must say yes.', 's'),

  /* 12 */
  backdrop(560, 225, null, null, 'var(--b)') +
    cornerBrand +
    title('One upload updates every PC') +
    shape('job', 180, 262, 190, 76, 'var(--y)', 10) +
    text('up', 180, 276, 190, 'New', 'big dk c') +
    morph('server', 125, 372, 300, 400, server) +
    lines('M445 540H525' + arrow) +
    Array.from({ length: 6 }, (_, i) =>
      thing('scale', 640 + (i % 3) * 300, 268 + Math.floor(i / 3) * 214, 240, 192, pc(), 'pc'),
    ).join('') +
    text('up', 640, 712, 400, say('Polite', '<span class="s">It waits until nobody is using the PC.</span>'), 'n dk') +
    text(
      'up',
      1090,
      712,
      430,
      say('Safe', '<span class="s">If the new one will not start, the old one comes back.</span>'),
      'n dk',
    ),

  /* 13 */
  backdrop(530, 225, 1070, 750, 'var(--y)', '270px 270px 0 0') +
    cornerBrand +
    title('It never forgets') +
    morph('server', 640, 310, 320, 427, server) +
    notes.map((t) => text('up', t[2], t[3], 430, say(t[0], t[1]))).join('') +
    text('up', 90, 800, 1420, 'Every print is remembered: which meter, who, where and when.', 'big c'),

  /* 14 */
  waves() +
    title('Make a job, scan, print', 'left:0;width:1600px;text-align:center;top:70px;font-size:92px') +
    cols((i) => backdrop([null, 533, 1067][i], 225, [533, 1067, null][i], 565, ACCENTS[i], 0, 'p' + i)) +
    morph('i-clip', 180, 250, 210, 210, clip) +
    morph('i-scan', 695, 250, 210, 210, scan) +
    morph('label', 1180, 270, 280, 187, label(), -5) +
    ['Once', 'For each meter', 'All by itself'].map((t, i) => text('up', 20 + i * 515, 482, 530, t, 'big dk c')).join('') +
    `<div class="brand" data-m="brand" data-word style="left:0;width:1600px;text-align:center;top:606px;font-size:140px;line-height:1.05;letter-spacing:-.025em">Print_RTR</div>` +
    text('up', 0, 800, 1600, 'Every meter gets its own certificate.', 'big c'),

  /* 15 */
  backdrop(850, 225, null, null, 'var(--y)', '300px 0 0 0') +
    cornerBrand +
    title('Read the full story') +
    text('up', 90, 250, 700, 'I wrote it down on GitHub.', 'big') +
    inside
      .map((t, i) => text('up', 90, 340 + i * 88, 700, swatch(['--r', '--y', '--b'][i]) + `<b>${t[0]}.</b> ${t[1]}`))
      .join('') +
    text('up', 90, 640, 700, link(repoUrl, 'Read the story')) +
    text('up', 90, 770, 700, link(profileUrl, 'See my other projects', 'two')) +
    thing('scale', 960, 320, 540, 397, story) +
    morph('label', 1130, 620, 350, 239, label(), -5) +
    morph('meter', 900, 560, 210, 273, meter(), 5),
];
