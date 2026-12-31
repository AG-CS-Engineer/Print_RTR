# Print_RTR: a project story

**Scan an electricity meter, get its test certificate on a label.** I designed this system for a real production line. This page
tells what the problem was, what I decided and why.

*The app's code is not here: it belongs to the company, so it stays private. The only code in this repository is the
presentation's own web page. Every name and number in the presentation and the screenshots is made up.*

![A station after a scan: the label is printed](docs/screenshots/station-printed.png)

**Start with the [animated presentation](https://ag-cs-engineer.github.io/Print_RTR/).** It explains the idea in 15 short
slides, without technical words. Move with the arrow keys, a click or a swipe. Press **O** to see all slides, **F** for fullscreen.

## The problem

Every meter needs its own certificate label before it is packed. The template was fixed, but the serial number, customer and
order details were changed by hand for each batch. That was slow, and two mistakes were easy to make and hard to find later:

- a wrong serial, so a meter gets the wrong certificate
- the same serial in two orders

## The solution

The office enters an order once: the customer, the details, and the first and last serial. A server prepares the certificate of
every meter in that range. At the packing line a worker scans the meter, and its label prints. Nobody types or chooses
anything there.

When the meters go into boxes, the office picks the order and types how many meters go in a box. The app fills in the date and
the serials, counts the boxes, and writes the packing list: which serials are in which box, with totals, as a PDF.

```mermaid
flowchart LR
  O[Office enters an order] --> S[Server prepares every certificate]
  S --> L[Worker scans a meter]
  L --> P[Its label prints and is counted]
  S --> B[Office makes the packing list]
```

There are three kinds of users. A **station** scans and prints. A **manager** plans the orders and makes packing lists. An **admin** designs the label,
sets the rules and approves changes.

## Screens

**Station: scan and print**

| | |
|---|---|
| ![Printed](docs/screenshots/station-printed.png) A known meter: its label prints | ![Unknown serial](docs/screenshots/station-unknown.png) An unknown serial: nothing prints |

**Manager: plan the orders**

| | |
|---|---|
| ![Manager orders](docs/screenshots/manager-jobs.png) Orders. A manager can close one, but must ask before editing | ![Notifications](docs/screenshots/manager-notifications.png) The answers to those requests, with the changes in red |

**Packing list: say what is in every box** (managers and admins)

| | |
|---|---|
| ![Order number](docs/screenshots/packing-order.png) Typing a part of the order number shows the orders that fit | ![Packing list](docs/screenshots/packing-list.png) The date, serials and box count fill in, and the list appears |
| ![Meters left over](docs/screenshots/packing-count.png) Five meters would be left over: no list until it fits, and the app says which quantity would | ![History](docs/screenshots/packing-history.png) The history: who made which list, and its PDF |

**Admin: set the rules**

| | |
|---|---|
| ![Orders](docs/screenshots/jobs.png) Orders, with the exact label that will print | ![Overlap](docs/screenshots/new-job-overlap.png) A new order: serials already in use are found while typing |
| ![Requests](docs/screenshots/requests.png) Approvals: old and new side by side | ![Counts](docs/screenshots/counts.png) Counts: every print and reprint |
| ![Designer](docs/screenshots/designer.png) The label designer | ![Server](docs/screenshots/server.png) The server: connected PCs, backups and its log |

**Server: runs quietly in the background**

![Server window](docs/screenshots/server-window.png)

The test values on the labels are simulated for this demo.

## The decisions I am most proud of

| Decision | Why |
|---|---|
| The serial comes from the meter's QR code | Typing at the line is where mistakes start |
| What the app already knows, it fills in: the date, the serials, the number of boxes | Every box nobody types is a box nobody gets wrong |
| Overlapping serials are refused while you type, for all customers | It is cheaper to stop a mistake than to find it on a packed meter |
| A packing list must match a real order, and its boxes must add up exactly | A wrong list is found before the boxes leave, not by the customer |
| Certificates are prepared before they are needed | A worker should never wait for the computer |
| A reprint is allowed, identical and counted | Labels tear. Hiding reprints would only hide problems |
| Changing an order needs an admin's yes, creating one does not | Approvals should follow the risk, not slow everyone down |
| If the server is down, printing stops | A short stop is better than labels nobody counted |
| Updates install when a PC is idle, and undo themselves if they fail | An update must never stop the line |
| Every action is recorded | When something is wrong, the question is what happened, not who to blame |

## What can still go wrong

The system cannot know that the office typed the wrong customer, that a worker put a good label on the wrong meter, or that
a meter went into the wrong box. So it limits the damage: a preview before printing, approval for edits, and a record of every change.

## How the presentation page is built

Plain HTML, CSS and JavaScript, with no framework and no build step. The one library is [GSAP](https://gsap.com), for the animation.

| File in `docs/` | What it does |
|---|---|
| `index.html` | The empty page, and the order in which the files load |
| `css/style.css` | Colours, fonts and how things look |
| `js/drawings.js` | The pictures: meter, label, server, scanner, all as SVG |
| `js/blocks.js` | Small functions that each make one piece of a slide |
| `js/slides-wide.js`, `js/slides-phone.js` | The 15 slides, once for computers and once for phones |
| `js/motion.js` | Moves from one slide to the next. Things that are on both slides glide to their new place |
| `js/overview.js` | All slides on one screen |
| `js/controls.js` | Keyboard, mouse, touch, screen size and fullscreen |

It respects the "reduce motion" setting of a device, and every slide has its own link, for example `#slide-9`.

## My part, and what AI did

**Mine:** the problem and the workflow, the rules, the choices between options, testing, and sending work back until
it behaved as it should.

**AI's:** an AI assistant (Claude) wrote most of the code, and most of the presentation's code, and helped write this page, under my direction.

I am still building my own coding skills, and I am happy to talk through how the system works and why.
