import { extname, join } from 'node:path'
import { readFile, stat } from 'node:fs/promises'
import { createServer, type Server } from 'node:http'
import { siteCallout } from '../../app/content/callout'
import { selectedWork } from '../../app/content/projects'
import { NARROW_VIEWPORT, WIDE_VIEWPORT } from '../../elements/chassis/viewports.js'
import {
  collectBrokenWords,
  collectInvisibleText,
  collectStrandedText,
} from '../../scripts/utils/render-health-page.js'
import {
  describeBrokenWord,
  describeInvisibleText,
  describeStrandedText,
  INVISIBLE_FIX,
  isKnownShred,
  STRANDED_FIX,
  WORD_BREAK_FIX,
} from '../../scripts/utils/render-health.js'
import { readStampedCalloutLine } from '../../scripts/utils/site-callout.js'
import { CANONICAL_ORIGIN, RECOGNIZED_ORIGINS } from '../../shared/site-origin.js'
import { test, expect, type Locator, type Page } from '@playwright/test'

// Runs against PREVIEW_URL (Vercel preview deploy, or localhost dev server)
// Usage: PREVIEW_URL=https://your-preview.vercel.app pnpm test:e2e:site

// The archived days these tests lean on, and why each one. A date here is a
// fixture: it was chosen because of what it carries, and a test that switches
// to another date silently changes what it proves. Display forms ("June 28,
// 2026") in a few assertions are the same days spelled the way the page does.
const CORPUS = {
  // Prose era, record only: has a record.json and no captured pages, so the
  // calendar must send it to the explainer, and four fields predate its era.
  recordOnly: '2026-03-12',
  // The earliest day with preserved static HTML under public/archive/.
  firstStatic: '2026-03-26',
  // A fully built day — pages, brief, signals, a full moon — the workhorse.
  built: '2026-06-28',
  // A sealed design, used to prove no link escapes onto the live site.
  sealed: '2026-07-17',
  // 07-25 was never built, so Next from 07-24 must land on 07-26.
  beforeGap: '2026-07-24',
  afterGap: '2026-07-26',
  // No such day, ever.
  never: '9999-99-99',
} as const

// The nightly runs this file against the night it just built, and sets
// NIGHTLY_RUN=1 to say so (.github/workflows/daily-redesign.yml). PR CI runs it
// against the committed design and does not.
//
// A few routes here are hand-written: the engineer does not write them, and
// the Layout and Sidebar the engineer does write sit around them. What a
// night's shell does to those routes cannot be measured here: the design PR CI
// sees is whatever the last night committed, and on 2026-09-21 the published
// night's lockup sat on /elements and /experiments and turned main and every
// PR after it red. The surface gate measures it during the night instead and
// reports it for a human (`shell-overlap`, #640); the routes' own assertions
// stay here.
const NIGHTLY = process.env.NIGHTLY_RUN === '1'
// Loosened 2026-09-21 (#633): the surface gate runs these three probes during
// the night and revises on them, and a night that still fails them after its
// rounds ships with the faults logged rather than being thrown away. PR CI
// keeps running them against the committed design.
const NIGHT_RENDER = 'render health: the surface gate measured this during the run (#633)'
const NIGHT_HYDRATION = "hydration: a night's own Layout can differ from the shell (#789)"

// Helper: check page loads with HTTP 200 and renders content
async function expectPageLoads(page: Page, path: string) {
  const response = await page.goto(path)
  expect(response?.status()).toBeLessThan(500)
  await expect(page).not.toHaveURL(/\/error/)

  // Page should render some visible content
  const body = await page.textContent('body')
  expect(body?.length).toBeGreaterThan(50)
}

test.describe('site health — core pages', () => {
  const corePages = ['/', '/about', '/elements']

  for (const path of corePages) {
    test(`${path} loads and renders`, async ({ page }) => {
      await expectPageLoads(page, path)
    })
  }
})

const PROJECT_SLUGS = [
  'spaceman',
  'fishsticks',
  '15th-club',
  'dougmar-ch',
  'teeturn',
  'politweets',
  'twittertale',
]

test.describe('site health — project pages', () => {
  for (const slug of PROJECT_SLUGS) {
    test(`/work/${slug} loads and renders`, async ({ page }) => {
      await expectPageLoads(page, `/work/${slug}`)
    })
  }
})

/**
 * /work/dougmar-ch is the one page whose layout does not change nightly. The
 * engineer still rewrites the route around it, so the build validator reads
 * the route's source and this reads what the route rendered: the fixed
 * component is on the page and it carries the whole paper. The palette and the
 * faces are the day's, so none of this names a colour or a font. See #533.
 * How wide the night's Layout lets its column run is not held here: PR CI has
 * no known shell to hold it against (#640).
 */
test.describe('site health — the white paper holds its layout', () => {
  test('/work/dougmar-ch renders the fixed page and no other slug does', async ({ page }) => {
    await page.goto('/work/dougmar-ch')
    const paper = page.locator('[data-white-paper]')
    await expect(paper).toHaveCount(1)

    await expect(paper.locator('h2')).toHaveText([
      'Problem',
      'Constraints',
      'Approach',
      'What changed in version 2',
      'Process',
      'Decisions',
      'Outcome',
      'References',
      'Built with',
    ])
    // Version 2's steps: signals, designer, precheck, engineer, build, critic, archive.
    await expect(paper.locator('ol > li')).toHaveCount(7)
    await expect(paper.locator('ol > li h3').first()).toHaveText('Signals')
    await expect(paper.locator('ol > li h3').last()).toHaveText('Archive')
    await expect(paper.locator('a[href^="https://chadfowler.com/"]')).toHaveCount(3)
    await expect(paper.locator('a[href="/pipeline-map/"]')).toHaveCount(1)
    // Version 1's paper and map, frozen (Spec 14 item 25).
    await expect(paper.locator('a[href="/archive/2026-12-11/work/dougmar-ch.html"]')).toHaveCount(1)
    await expect(paper.locator('a[href="/pipeline-map/v1/"]')).toHaveCount(1)

    // The title stays the route's, and there is one of it.
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(paper.locator('h1')).toHaveCount(0)

    await page.goto('/work/spaceman')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('[data-white-paper]')).toHaveCount(0)
  })
})

/**
 * Panda extracts styles at build time, so a value that only exists at run time
 * — a size picked from a word's length, a delay passed as an argument — yields
 * a class name with no rule behind it. Nothing errors. The markup is right,
 * the class is on the element, and the property simply never arrives.
 *
 * The day that shipped, the hero word carried `color: transparent` (static, so
 * emitted) and its `-webkit-text-stroke` (runtime, so not) and the home page
 * opened on a blank band where the largest thing on it should have been.
 *
 * Transparent text is legitimate when something else paints the glyphs — a
 * stroke, or a clipped background. With neither, it is invisible, and that is
 * the assertion. The design changes nightly, so this names no word and no size.
 */
test.describe('site health — nothing renders invisible', () => {
  for (const path of ['/', '/about']) {
    test(`${path} paints every piece of text it renders`, async ({ page }) => {
      test.skip(NIGHTLY, NIGHT_RENDER)
      await page.goto(path)
      await page.waitForLoadState('networkidle')

      const invisible = (await collectInvisibleText(page)).map(describeInvisibleText)

      expect(
        invisible,
        `text painted in nothing at all. ${INVISIBLE_FIX}\n${invisible.join('\n')}`
      ).toEqual([])
    })
  }
})

/**
 * Type sized without reference to the column it lands in. 2026-09-20 set
 * project titles at 273px in columns of 240px and 819px under `overflow-wrap:
 * anywhere`, so instead of overflowing, "Spaceman" ran one letter per line and
 * "Twittertale" came out as twit / tert / ale. The text was painted and nothing
 * scrolled sideways, so every other check here passed. See #530.
 *
 * The assertion is the break itself: one word whose glyphs sit on more than
 * one line. A word wider than its box is the cause, but a wide word can also
 * overflow or bleed on purpose without breaking, and telling those apart takes
 * thresholds. A word on two lines has no honest reading, at any size. Run over
 * the 19 archived designs from 2026-08-30 on, every hit was a word cut in half.
 *
 * A word is a run of letters and digits, so a URL or an email wrapping at its
 * punctuation is not a break, and neither is a hyphenated compound. A stack
 * of one word per line stays expressible: `<br>` between words breaks between
 * them, and vertical `writing-mode` is skipped outright. So is `hyphens:
 * auto`, where the break arrives with a hyphen and is ordinary typesetting.
 */
const SHRED_VIEWPORTS = [NARROW_VIEWPORT, WIDE_VIEWPORT]

test.describe('site health — no word breaks across lines', () => {
  const paths = ['/', '/about', ...PROJECT_SLUGS.map((slug) => `/work/${slug}`)]

  for (const path of paths) {
    for (const viewport of SHRED_VIEWPORTS) {
      test(`${path} at ${viewport.width} keeps every word on one line`, async ({ page }) => {
        test.skip(NIGHTLY, NIGHT_RENDER)
        await page.setViewportSize(viewport)
        await page.goto(path)
        await page.waitForLoadState('networkidle')
        // The probe waits for the fonts: a fallback face has different widths,
        // and the one that ships is the one to measure. It is the surface
        // gate's probe (scripts/utils/render-health-page.js), so the two agree.
        const { designDate, words } = await collectBrokenWords(page)
        test.fail(
          isKnownShred(designDate, path),
          `${designDate} shipped with shredded titles and stays up (#530)`
        )

        const shredded = words.map(describeBrokenWord)
        expect(
          shredded,
          `${path} at ${viewport.width}x${viewport.height}: a word is broken mid-word because its ` +
            `column is narrower than the word. ${WORD_BREAK_FIX}\n${shredded.join('\n')}`
        ).toEqual([])
      })
    }
  }
})

/**
 * The reveal must not be load-bearing.
 *
 * Sections arrive with `rise`/`wipe` under `animation-fill-mode: both`, so
 * their resting state before the animation runs is invisible. That makes the
 * whole page below the hero depend on a scroll-driven timeline advancing. The
 * `@supports (animation-timeline: view())` guard covers an engine that cannot
 * do it at all; it does not cover one that claims support and then does not
 * drive it, and the failure there is a blank page, not a still one.
 *
 * Under reduced motion no animation runs at all, which is the cheapest way to
 * ask the question the guard cannot: with the reveal taken away, is the page
 * still there? The chassis preset drops `animation-name` outright so that it is.
 *
 * The invisible-text scan above skips `opacity: 0` on purpose, since a reveal
 * caught mid-flight is legitimate. Nothing here is mid-flight.
 */
test.describe('site health — the reveal is not load-bearing', () => {
  for (const path of ['/', '/about']) {
    test(`${path} renders without the reveal running`, async ({ page }) => {
      test.skip(NIGHTLY, NIGHT_RENDER)
      // emulateMedia rather than `test.use({ reducedMotion })`: the fixture
      // did not reach the page under this project's `use` block, and the test
      // passed against a page that had never been asked for reduced motion.
      // Asserting the emulation took is cheaper than trusting it.
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(path)
      await page.waitForLoadState('networkidle')

      expect(
        await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches),
        'reduced motion was not emulated, so the rest of this test proves nothing'
      ).toBe(true)

      const stranded = (await collectStrandedText(page)).map(describeStrandedText)

      expect(
        stranded,
        `left at opacity 0 with no animation to finish. ${STRANDED_FIX}\n${stranded.join('\n')}`
      ).toEqual([])

      // And the page is genuinely populated, not merely free of zeroes.
      expect((await page.locator('body').innerText()).trim().length).toBeGreaterThan(200)
    })
  }
})

test.describe('site health — archive', () => {
  test('the calendar loads and shows days', async ({ page }) => {
    await page.goto('/archive')

    // A built day opens the design it shipped; a record-only day opens the
    // explainer, because there is no design to open. Both are cells.
    const days = page.locator('a[href^="/archive/20"], a[href^="/how/20"]')
    await expect(days.first()).toBeVisible({ timeout: 15000 })
    expect(await days.count()).toBeGreaterThan(0)
  })

  // Both spellings reach the same route, and for a while only one of them
  // worked: the strict archive CSP matched `/archive/` but not `/archive`, so
  // the trailing-slash form was served with script and fetch forbidden and
  // rendered its masthead over an empty page. Whichever URL a visitor has
  // bookmarked, the calendar has to come up.
  test('the calendar loads at the trailing-slash spelling too', async ({ page }) => {
    await page.goto('/archive/')

    const days = page.locator('a[href^="/archive/20"], a[href^="/how/20"]')
    await expect(days.first()).toBeVisible({ timeout: 15000 })
    expect(await days.count()).toBeGreaterThan(0)
  })

  test('the explainer renders and links back to the archive', async ({ page }) => {
    // The calendar-to-explainer journey itself is covered under "the calendar" below.
    await page.goto(`/how/${CORPUS.built}`)
    await expect(page.getByRole('heading', { name: /June 28, 2026/ })).toBeVisible({
      timeout: 15000,
    })
    await expect(page.locator('a[href="/archive"]').first()).toBeVisible()
  })

  test('explainer handles a date with no record gracefully', async ({ page }) => {
    await page.goto(`/how/${CORPUS.never}`)
    await expect(page.getByText(`Nothing archived for ${CORPUS.never}`)).toBeVisible({
      timeout: 15000,
    })
  })

  test('the record projection is served', async ({ request }) => {
    const index = await request.get('/archive-data/index.json')
    expect(index.status()).toBe(200)
    expect((await index.json()).length).toBeGreaterThan(0)
  })

  // The screenshot and viewport captures are copied out of archive/ at build
  // time, not committed a second time (#549). A build that stops copying them
  // would still answer 200 for these URLs, with the SPA shell, so the type is
  // what proves an image came back.
  test("the newest day's screenshot and phone capture are served as images", async ({
    request,
  }) => {
    const index = (await (await request.get('/archive-data/index.json')).json()) as {
      date: string
      hasScreenshot: boolean
    }[]
    const newest = index
      .filter((e) => e.hasScreenshot)
      .map((e) => e.date)
      .sort()
      .at(-1)
    expect(newest).toBeTruthy()

    const shot = await request.get(`/archive-data/${newest}.png`)
    expect(shot.status()).toBe(200)
    expect(shot.headers()['content-type']).toContain('image/png')

    // PNG before #549, WebP after; one of the two has to answer.
    const phone = await Promise.all(
      ['webp', 'png'].map((ext) => request.get(`/archive-data/${newest}/viewports/mobile.${ext}`))
    )
    expect(
      phone.some((r) => r.status() === 200 && r.headers()['content-type']?.startsWith('image/'))
    ).toBe(true)
  })
})

test.describe('site health — archived site serving', () => {
  test('archived HTML serves as static file, not SPA shell', async ({ page }) => {
    // Hard 200 on a date known to be preserved. This used to be wrapped in
    // `if (status === 200)`, so a 404 — the archive not being served at all —
    // passed the test whose whole job is to notice that.
    const response = await page.goto(`/archive/${CORPUS.firstStatic}/index.html`)
    expect(response?.status()).toBe(200)
    const content = await page.content()
    // Self-contained: CSS inlined, JS stripped by snapshot.js, so the SPA
    // entry point must not be there.
    expect(content).not.toContain('tanstack-start-client-entry')
  })

  // A preserved design's URL must end in a slash: every snapshot links its own
  // pages document-relative, and the browser resolves those against the
  // directory. The slash-less form redirects rather than serving. See #154.
  test('a preserved design serves at its own URL, and its pages resolve in-date', async ({
    page,
  }) => {
    const response = await page.goto(`/archive/${CORPUS.built}/`)
    expect(response?.status()).toBe(200)

    const about = await page.goto(`/archive/${CORPUS.built}/about.html`)
    expect(about?.status()).toBe(200)
  })

  test('the slash-less form redirects to the design', async ({ page }) => {
    await page.goto(`/archive/${CORPUS.built}`)
    await expect(page).toHaveURL(new RegExp(`/archive/${CORPUS.built}/$`))
  })
})

// The frame and the seal, exercised in a browser rather than asserted over
// bytes. The static checks live in tests/scripts/archive-seal-corpus.test.js;
// what only a real page can show is that the rail renders above a design that
// styles every bare element, and that its links go where they claim. See
// #156 and #158.
test.describe('site health — the archive frame', () => {
  test('the rail renders over the design and names the day', async ({ page }) => {
    await page.goto(`/archive/${CORPUS.built}/`)

    const frame = page.locator('[data-archive-frame]')
    await expect(frame).toBeVisible()
    await expect(frame).toContainText('June 28, 2026')
    // 'Archived design' is the note since #702. Pages sealed before it said
    // 'not the current site', and the nightly reseals every page, so after one
    // night every snapshot carries the new note.
    await expect(frame).toContainText('Archived design')
  })

  test('the rail is on the inner pages too, where the design invites the click', async ({
    page,
  }) => {
    await page.goto(`/archive/${CORPUS.built}/work/spaceman.html`)
    await expect(page.locator('[data-archive-frame]')).toBeVisible()
  })

  test('it displaces the design rather than covering it', async ({ page }) => {
    await page.goto(`/archive/${CORPUS.built}/`)
    const padding = await page.evaluate(() =>
      Number.parseInt(getComputedStyle(document.body).paddingTop, 10)
    )
    expect(padding).toBeGreaterThanOrEqual(44)
  })

  test('prev and next step over the days with no build', async ({ page }) => {
    await page.goto(`/archive/${CORPUS.beforeGap}/`)
    await page.locator('[data-archive-frame] a[title^="Next build"]').click()
    await expect(page).toHaveURL(new RegExp(`/archive/${CORPUS.afterGap}/$`))
  })

  test('the explainer is one click from the design', async ({ page }) => {
    await page.goto(`/archive/${CORPUS.built}/`)
    await page.locator('[data-archive-frame] a', { hasText: 'How it was made' }).click()
    await expect(page).toHaveURL(new RegExp(`/how/${CORPUS.built}$`))
  })

  test('a sealed design keeps no link onto the live site', async ({ page }) => {
    await page.goto(`/archive/${CORPUS.sealed}/`)
    // Every origin the site has ever served from, not just today's. After a
    // domain move a snapshot can carry either, and a check spelling one host
    // silently stops covering the other.
    const escaping = await page.evaluate(
      (origins) =>
        [...document.querySelectorAll('a')]
          .filter((a) => !a.closest('[data-archive-frame]'))
          .map((a) => a.getAttribute('href') ?? '')
          .filter(
            (href) => href.startsWith('/') || origins.some((o: string) => href.startsWith(o))
          ),
      RECOGNIZED_ORIGINS
    )
    expect(escaping).toEqual([])
  })
})

// The archive must not change when the site does. These run against a real
// build, so they fail the morning a redesign reaches in — which is the whole
// point of #152 and the reason the tokens live in panda.config.ts.
test.describe('site health — the archive keeps its own identity', () => {
  for (const path of ['/archive', `/how/${CORPUS.built}`]) {
    test(`${path} renders outside the nightly shell`, async ({ page }) => {
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible({ timeout: 15000 })

      // The nightly footer link belongs to every other page, not to these.
      await expect(page.locator('a[data-archive-link]')).toHaveCount(0)

      // The ground is the archive's, not the day's.
      const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
      expect(bg).toBe('rgb(14, 14, 16)')
    })

    test(`${path} sets its own type, not the day's chassis`, async ({ page }) => {
      await page.goto(path)
      // These pages fetch their record before rendering anything.
      await expect(page.locator('h1')).toBeVisible({ timeout: 15000 })
      const fonts = await page.evaluate(() => ({
        heading: getComputedStyle(document.querySelector('h1') as Element).fontFamily,
        loaded: [...document.querySelectorAll('link[rel=stylesheet]')].some((l) =>
          (l as HTMLLinkElement).href.includes('IBM+Plex')
        ),
      }))
      expect(fonts.heading).toContain('IBM Plex Sans')
      expect(fonts.loaded).toBe(true)
    })
  }

  test('the rest of the site is untouched by all of that', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('a[data-archive-link]')).toBeVisible({ timeout: 15000 })
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
    expect(bg).not.toBe('rgb(14, 14, 16)')
  })
})

test.describe('site health — the calendar', () => {
  test('opens on the newest month with the newest day marked (#414)', async ({ page }) => {
    await page.goto('/archive')
    const current = page.locator('a[aria-current="date"]')
    await expect(current).toBeVisible({ timeout: 15000 })
    // The marked cell is the latest day in the index, and it is on screen
    // without pressing Next — which is the whole point of the change.
    const index = await page.evaluate(() =>
      fetch('/archive-data/index.json').then((r) => r.json() as Promise<{ date: string }[]>)
    )
    const newest = index
      .map((e) => e.date)
      .sort()
      .at(-1)
    await expect(current).toHaveAttribute('href', new RegExp(`/${newest}/?$`))
    await expect(page.locator('button', { hasText: 'next' })).toBeDisabled()
  })

  test('the active view toggle is legible: light label on a filled button (#423)', async ({
    page,
  }) => {
    await page.goto('/archive')
    const pressed = page.locator('button[aria-pressed="true"]')
    await expect(pressed).toHaveCount(1)
    await expect(pressed).toHaveText('Month')
    // The bug was two classes both setting `background`, with the transparent
    // one winning the cascade; the label was then page-colored text on the page.
    const { background, color } = await pressed.evaluate((el) => {
      const s = getComputedStyle(el)
      return { background: s.backgroundColor, color: s.color }
    })
    expect(background).not.toBe('rgba(0, 0, 0, 0)')
    expect(background).not.toBe(color)
    await page.locator('button', { hasText: 'All' }).click()
    await expect(page.locator('button[aria-pressed="true"]')).toHaveText('All')
  })

  test('a day opens the design it shipped', async ({ page }) => {
    await page.goto('/archive')
    // The workhorse day is in June; the calendar opens on the newest month.
    await page.locator('button', { hasText: 'All' }).click()
    const cell = page.locator(`a[href="/archive/${CORPUS.built}/"]`).first()
    await expect(cell).toBeVisible({ timeout: 15000 })
    await cell.click()
    await expect(page).toHaveURL(new RegExp(`/archive/${CORPUS.built}/$`))
  })

  test('a day with no preserved pages goes to the explainer instead', async ({ page }) => {
    await page.goto('/archive')
    await page.locator('button', { hasText: 'All' }).click()
    const recordCell = page.locator(`a[href="/how/${CORPUS.recordOnly}"]`).first()
    await expect(recordCell).toBeVisible({ timeout: 15000 })
  })
})

test.describe('site health — the explainer', () => {
  test('leads with the brief and links to the design', async ({ page }) => {
    await page.goto(`/how/${CORPUS.built}`)
    await expect(page.getByRole('heading', { name: 'A brief was written' })).toBeVisible({
      timeout: 15000,
    })
    await expect(page.locator(`a[href="/archive/${CORPUS.built}/"]`)).toBeVisible()
  })

  test('names the era when a field did not exist yet, rather than looking broken', async ({
    page,
  }) => {
    await page.goto(`/how/${CORPUS.recordOnly}`)
    // Four fields predate the prose era, so the sentence appears more than once.
    await expect(page.getByText(/had no such concept in the prose era/).first()).toBeVisible({
      timeout: 15000,
    })
    // A record-only day has no design to offer.
    await expect(page.locator(`a[href="/archive/${CORPUS.recordOnly}/"]`)).toHaveCount(0)
  })

  test('summarizes each signal in words rather than counting items', async ({ page }) => {
    await page.goto(`/how/${CORPUS.built}`)
    await expect(page.getByText(/full moon, \d+% lit/)).toBeVisible({ timeout: 15000 })
    await expect(page.getByText(/\d+ items/)).toHaveCount(0)
  })

  test('never embeds the preserved design, which would put two identities on one page', async ({
    page,
  }) => {
    await page.goto(`/how/${CORPUS.built}`)
    await expect(page.locator('iframe')).toHaveCount(0)
  })
})

test.describe('site health — content verification', () => {
  test('home page shows real content', async ({ page }) => {
    await page.goto('/')

    // Non-Specimen/Poster days: project names appear in the listing.
    // Specimen/Poster days: phrase-only home page — no project listing, but h1 (hero phrase) is present.
    const projectNames = page
      .locator('body')
      .filter({ hasText: /Spaceman|FishSticks|Doug March|Teeturn|Politweets/ })
    const heroPhrase = page.locator('h1')
    await expect(projectNames.or(heroPhrase).first()).toBeVisible({ timeout: 15000 })
  })

  test('about page shows real timeline content', async ({ page }) => {
    await page.goto('/about')

    // Wait for content to hydrate by checking for real timeline content
    await expect(page.locator('body')).toContainText(/LivingSocial|iCapital|Doug March/, {
      timeout: 15000,
    })
  })
})

test.describe('site health — share-sheet meta', () => {
  test('shell HTML og meta is well-formed', async ({ page }) => {
    await page.goto('/')
    // __root.tsx has carried og meta since 2026-07-13 and the pipeline's
    // template always writes it, so a missing tag is a regression, not a
    // checkout that has not had its first run.
    const ogMeta = page.locator('meta[property="og:image"]')
    await expect(ogMeta).toHaveCount(1)
    const ogImage = await ogMeta.getAttribute('content')
    // Two shapes are valid. A dated capture is what the pipeline writes on a
    // green run; `default.png` is the committed fallback that ships a real card
    // before any run has succeeded, and is what a fresh checkout serves. See
    // #201 — asserting only the dated form encoded an assumption that the site
    // always has a successful capture behind it, which it did not.
    expect(ogImage).toMatch(/\/og\/(\d{4}-\d{2}-\d{2}|default)\.png$/)
    // Whichever it is, the card has to point at this site.
    expect(ogImage).toContain(CANONICAL_ORIGIN)
    const card = await page.locator('meta[name="twitter:card"]').getAttribute('content')
    expect(card).toBe('summary_large_image')
  })
})

test.describe('site health — archive link (#155)', () => {
  // This exists because the link silently disappeared. It was on every build
  // through 2026-07-10 and vanished on 2026-07-12, the day the page shell
  // became a declared Art Director choice. Sixteen builds shipped without it
  // before anyone looked. The link now lives in __root.tsx, outside <Layout>,
  // where no agent can delete it. On `/` the home callout carries it instead
  // (#532, below), on the same `data-archive-link` hook, so these assertions
  // hold for home without knowing which file rendered the link.
  //
  // Asserts VISIBLE, not merely present: a design using full-bleed
  // `position: fixed` or `overflow: hidden` can bury an element that is
  // perfectly well-formed in the markup.
  test('every page carries a visible link into the archive', async ({ page }) => {
    for (const path of ['/', '/about', '/work/spaceman']) {
      await page.goto(path)
      const link = page.locator('a[data-archive-link]')
      await expect(link, `no visible archive link on ${path}`).toBeVisible({ timeout: 15000 })
      await expect(link).toHaveAttribute('href', '/archive')
      await expect(link).toContainText(/Archive [—·] \d+ designs/)
    }
  })

  test('the archive link actually reaches the archive', async ({ page }) => {
    await page.goto('/')
    const link = page.locator('a[data-archive-link]')
    await expect(link).toBeVisible({ timeout: 15000 })
    await link.click()
    await expect(page).toHaveURL(/\/archive/, { timeout: 15000 })
  })
})

/**
 * The live rail (#702): the archive's top rail on the live site, so a first-time
 * visitor learns the site is redesigned every morning. It is hand-written and
 * rendered from __root.tsx outside <Layout>, with fixed colours, so none of this
 * depends on the night's design and all of it holds under NIGHTLY_RUN. The
 * rail's date is the night's; tonight's /how/<date> is not in dist/ yet (the
 * build runs before archive()), so the explainer link is checked by its href.
 */
const RAIL_ROUTES = ['/', '/about', '/work/spaceman']

test.describe('site health — light and dark (#691)', () => {
  for (const path of RAIL_ROUTES) {
    for (const colorScheme of ['light', 'dark'] as const) {
      test(`${path} follows a ${colorScheme} OS setting`, async ({ page }) => {
        await page.emulateMedia({ colorScheme })
        await page.goto(path)
        await page.waitForLoadState('networkidle')
        await expect(page.locator('html')).toHaveClass(new RegExp(`\\b${colorScheme}\\b`))
      })
    }

    // Tonight's design may have one look, where the button is removed. Both
    // branches run on real nights, so each asserts what its night should do.
    test(`${path} offers the switch only when it changes the page, and remembers it`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme: 'light' })
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      const readTokens = () =>
        page.evaluate(() => {
          const style = getComputedStyle(document.body)
          return ['--colors-bg', '--colors-text', '--colors-accent'].map((t) =>
            style.getPropertyValue(t).trim()
          )
        })
      const toggle = page.locator('[data-theme-toggle]')
      if ((await toggle.count()) === 0) {
        const light = await readTokens()
        await page.evaluate(() => {
          document.documentElement.classList.replace('light', 'dark')
        })
        expect(await readTokens()).toEqual(light)
        return
      }
      await expect(toggle).toBeVisible()
      const before = await readTokens()
      await toggle.click()
      await expect(page.locator('html')).toHaveClass(/\bdark\b/)
      expect(await readTokens()).not.toEqual(before)

      await page.reload()
      await page.waitForLoadState('networkidle')
      await expect(page.locator('html')).toHaveClass(/\bdark\b/)
      await expect(toggle).toHaveAttribute('aria-label', 'Switch to light mode')
    })
  }
})

test.describe('site health — the live rail (#702)', () => {
  for (const path of RAIL_ROUTES) {
    test(`${path} shows the rail first, in flow, linking the day's explainer`, async ({ page }) => {
      await page.goto(path)
      const rail = page.locator('[data-live-frame]')
      await expect(rail).toBeVisible({ timeout: 15000 })
      await expect(rail).toHaveCount(1)

      const date = await rail.getAttribute('data-live-frame')
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      await expect(rail.locator('a', { hasText: 'How it was made' })).toHaveAttribute(
        'href',
        `/how/${date}`
      )
      await expect(rail.locator('a', { hasText: 'Read the white paper' })).toHaveAttribute(
        'href',
        '/work/dougmar-ch'
      )
      await expect(rail).toContainText(/Archive · \d+ designs/)
      await expect(rail).toContainText(/Today, [A-Z][a-z]+ \d{1,2}/)

      // The rail carries no data-archive-link: the counts the #155 and #532
      // tests hold are the footer's and the callout's alone.
      await expect(rail.locator('[data-archive-link]')).toHaveCount(0)

      const box = await rail.evaluate((el) => {
        const r = el.getBoundingClientRect()
        return {
          top: r.top + window.scrollY,
          height: r.height,
          position: getComputedStyle(el).position,
        }
      })
      expect(box.top).toBe(0)
      expect(box.height).toBe(44)
      expect(['static', 'relative']).toContain(box.position)
    })
  }

  test('the previous-design arrow lands on a page', async ({ page }) => {
    await page.goto('/')
    const rail = page.locator('[data-live-frame]')
    await expect(rail).toBeVisible({ timeout: 15000 })
    const arrow = rail.locator('a[href^="/archive/20"]')
    // The archive has held captured designs since March, so every night has a
    // previous one; a missing arrow means the orchestrator wrote PREV_DATE null.
    await expect(arrow).toHaveCount(1)
    const href = (await arrow.getAttribute('href')) ?? ''
    expect(href).toMatch(/^\/archive\/\d{4}-\d{2}-\d{2}\/$/)
    const response = await page.request.get(href)
    expect(response.status()).toBe(200)
  })

  for (const path of ['/archive', `/how/${CORPUS.built}`, '/elements', '/work']) {
    test(`${path} carries no rail`, async ({ page }) => {
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      await expect(page.locator('[data-live-frame]')).toHaveCount(0)
    })
  }

  // 320 is the narrowest phone the site is held to; 559/560, 640/641 and
  // 720/721 sit either side of the three places the labels change.
  for (const width of [320, 390, 480, 559, 560, 640, 641, 720, 721, 768, 1440]) {
    test(`fits ${width}px with nothing pushed off the edge`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/')
      const rail = page.locator('[data-live-frame]')
      await expect(rail).toBeVisible({ timeout: 15000 })
      const fit = await rail.evaluate((el) => ({
        scroll: el.scrollWidth,
        client: el.clientWidth,
        right: Math.max(
          ...[...el.children]
            .filter((c) => getComputedStyle(c).display !== 'none')
            .map((c) => c.getBoundingClientRect().right)
        ),
        links: [...el.querySelectorAll('a')]
          .filter((a) => getComputedStyle(a).display !== 'none')
          .map((a) => a.getBoundingClientRect().height),
      }))
      expect(fit.scroll).toBeLessThanOrEqual(fit.client)
      expect(fit.right).toBeLessThanOrEqual(width)
      for (const height of fit.links) expect(height).toBeGreaterThanOrEqual(44)

      if (width < 560) {
        await expect(rail).toContainText('Archive')
        await expect(rail.locator('a[href^="/archive/20"]')).toBeHidden()
        await expect(rail.getByText('Today', { exact: true })).toBeVisible()
        await expect(rail.getByText('White paper', { exact: true })).toBeVisible()
        await expect(rail.getByText('How', { exact: true })).toBeVisible()
      }
      if (width <= 640) {
        await expect(rail.getByText('A new design ships every morning.')).toBeHidden()
      }
      if (width <= 720) {
        await expect(rail.getByText('White paper', { exact: true })).toBeVisible()
      } else {
        await expect(rail.getByText('Read the white paper')).toBeVisible()
      }
    })
  }
})

test.describe('site health — the home callout (#532)', () => {
  // The one element that says what the site does, and home's only link to the
  // white paper and the archive. The orchestrator writes the component and the
  // engineer places it, so this is the check on the placing: a callout the
  // build validator saw in index.tsx can still be buried, or put in the hero.
  test('home shows it below the hero, above the footer, with one of its lines', async ({
    page,
  }) => {
    await page.goto('/')
    const callout = page.locator('[data-site-callout]')
    await expect(callout).toBeVisible({ timeout: 15000 })
    await expect(callout).toHaveCount(1)
    await expect(callout).toHaveAccessibleName(siteCallout.label)

    // The night's own line when the designer wrote one (stamped as TODAY_LINE),
    // otherwise one of Doug's fixed lines.
    const line = (await callout.locator('p').first().textContent())?.trim()
    const stamped = readStampedCalloutLine(
      await readFile(join(process.cwd(), 'app', 'components', 'SiteCallout.tsx'), 'utf8')
    )
    if (stamped) expect(line).toBe(stamped)
    else expect(siteCallout.lines).toContain(line)

    const placed = await page.evaluate(() => {
      const el = document.querySelector('[data-site-callout]') as Element
      const h1 = document.querySelector('h1') as Element
      const footer = document.querySelector('footer')
      const top = (node: Element) => node.getBoundingClientRect().top + window.scrollY
      return {
        holdsHero: el.contains(h1),
        calloutTop: top(el),
        heroBottom: h1.getBoundingClientRect().bottom + window.scrollY,
        footerTop: footer && !footer.contains(el) ? top(footer) : null,
        overflows: el.getBoundingClientRect().right > window.innerWidth + 1,
      }
    })
    expect(placed.holdsHero).toBe(false)
    expect(placed.calloutTop).toBeGreaterThanOrEqual(placed.heroBottom)
    if (placed.footerTop !== null) expect(placed.calloutTop).toBeLessThan(placed.footerTop)
    expect(placed.overflows).toBe(false)
  })

  test('the archive link on home is the callout’s, and the only one', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('[data-site-callout]')).toBeVisible({ timeout: 15000 })
    await expect(page.locator('a[data-archive-link]')).toHaveCount(1)
    await expect(page.locator('[data-site-callout] a[data-archive-link]')).toHaveCount(1)
  })

  test('no other page carries the callout', async ({ page }) => {
    for (const path of ['/about', '/work/spaceman']) {
      await page.goto(path)
      await expect(page.locator('a[data-archive-link]')).toBeVisible({ timeout: 15000 })
      await expect(page.locator('[data-site-callout]')).toHaveCount(0)
    }
  })

  test('the main link reaches the white paper', async ({ page }) => {
    await page.goto('/')
    const link = page.locator('[data-site-callout] a[data-callout-white-paper]')
    await expect(link).toBeVisible({ timeout: 15000 })
    await expect(link).toHaveAttribute('href', '/work/dougmar-ch')
    await link.click()
    await expect(page).toHaveURL(/\/work\/dougmar-ch$/, { timeout: 15000 })
    await expect(page.locator('h1')).toBeVisible({ timeout: 15000 })
  })

  test('the second link reaches the archive', async ({ page }) => {
    await page.goto('/')
    const link = page.locator('[data-site-callout] a[data-archive-link]')
    await expect(link).toBeVisible({ timeout: 15000 })
    await link.click()
    await expect(page).toHaveURL(/\/archive/, { timeout: 15000 })
    await expect(page.locator('h1')).toContainText('every design it has made', { timeout: 15000 })
  })
})

const STATIC_MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
}

/**
 * A minimal static server over `dist/client`, covering just enough of
 * vercel.json's rewrites (`/<dir>` → `<dir>/index.html`, anything else that is
 * not a file → `_shell.html`) to serve the routes below — nothing else touches
 * this server.
 *
 * It exists because `vite preview`, which every other test in this file runs
 * against, does not serve these bytes. TanStack Start's own preview plugin
 * (`previewServerPlugin` in `@tanstack/start-plugin-core`) intercepts every
 * request and re-renders the route live through `dist/server/server.js`, so a
 * page loaded through `vite preview` never carries the `Content-Security-
 * Policy` meta `pin-inline-scripts.js` wrote into the file on disk — that
 * step only touches `dist/client`, and `vite preview` never reads it for an
 * app route. Confirmed by hand: appending a marker string to
 * `dist/client/archive/index.html` and requesting `/archive` from
 * `vite preview` does not return it. Production is unaffected — Vercel's
 * `outputDirectory: dist/client` serves the static files directly, with no
 * server in front of them for these routes — so this is the one place a real
 * static host needs standing in for `vite preview`, which is what the
 * decision in #332 assumed would work.
 */
function serveDistClient(root: string): Promise<{ server: Server; baseURL: string }> {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost')
    const pathname = decodeURIComponent(url.pathname)
    const shell = /^\/(og|archive|assets)\//.test(pathname) ? [] : [join(root, '_shell.html')]

    for (const candidate of [join(root, pathname), join(root, pathname, 'index.html'), ...shell]) {
      try {
        const info = await stat(candidate)
        if (!info.isFile()) continue
        res.writeHead(200, {
          'Content-Type': STATIC_MIME[extname(candidate)] ?? 'application/octet-stream',
        })
        res.end(await readFile(candidate))
        return
      } catch {
        // try the next candidate
      }
    }
    res.writeHead(404)
    res.end('not found')
  })

  return new Promise((resolve, reject) => {
    server.on('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      const port = typeof address === 'object' && address ? address.port : 0
      resolve({ server, baseURL: `http://127.0.0.1:${port}` })
    })
  })
}

test.describe('site health — the pipeline map (#738)', () => {
  // The page is static and vendored; it does not depend on the night, so these
  // hold with NIGHTLY_RUN=1 as well. The slash-less path is a vercel.json
  // rewrite that `vite preview` does not run; tests/scripts/vercel-routing.test.js
  // holds it.
  test('/pipeline-map/ loads with no console errors', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    page.on('pageerror', (err) => errors.push(String(err)))

    const response = await page.goto('/pipeline-map/')
    expect(response?.status()).toBe(200)
    await expect(page.locator('svg.map-svg .node').first()).toBeVisible()
    // The page asks Google Fonts for Inter; offline runs refuse it, which says
    // nothing about the map.
    expect(errors.filter((e) => !/fonts\.(googleapis|gstatic)\.com|ERR_/.test(e))).toEqual([])
  })

  test('the root view draws 12 nodes', async ({ page }) => {
    await page.goto('/pipeline-map/')
    await expect(page.locator('svg.map-svg .node')).toHaveCount(12)
  })

  test("version 1's frozen map still draws its 13", async ({ page }) => {
    await page.goto('/pipeline-map/v1/')
    await expect(page).toHaveTitle(/version 1/)
    await expect(page.locator('svg.map-svg .node')).toHaveCount(13)
  })

  test('clicking a node opens the details strip', async ({ page }) => {
    await page.goto('/pipeline-map/')
    await page.locator('svg.map-svg .node').first().click()
    await expect(page.locator('#m-panel')).toBeVisible()
  })

  test('#view=v-gates opens the gates view', async ({ page }) => {
    await page.goto('/pipeline-map/#view=v-gates')
    await expect(page.locator('body')).toContainText('The gates')
  })

  test('it fits a 390px screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/pipeline-map/')
    await expect(page.locator('svg.map-svg .node').first()).toBeVisible()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('it is marked noindex', async ({ page }) => {
    await page.goto('/pipeline-map/')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  })
})

test.describe('site health — inline script pinning (#332)', () => {
  let server: Server
  let baseURL: string

  test.beforeAll(async () => {
    ;({ server, baseURL } = await serveDistClient(join(process.cwd(), 'dist', 'client')))
  })

  test.afterAll(() => {
    server.close()
  })

  for (const path of ['/', '/archive', `/how/${CORPUS.built}`]) {
    test(`${path} carries a pinned CSP and logs no violation`, async ({ page }) => {
      const violations: string[] = []
      page.on('console', (msg) => {
        if (/Content-Security-Policy|Refused to execute/.test(msg.text())) {
          violations.push(msg.text())
        }
      })
      page.on('pageerror', (err) => {
        const text = String(err)
        if (/Content-Security-Policy|Refused to execute/.test(text)) violations.push(text)
      })

      await page.goto(`${baseURL}${path}`)
      await expect(page.locator('h1')).toBeVisible({ timeout: 15000 })

      const meta = page.locator('meta[http-equiv="Content-Security-Policy"]')
      await expect(meta).toHaveCount(1)
      expect(await meta.getAttribute('content')).toContain('sha256-')

      expect(violations).toEqual([])
    })
  }
})

test.describe('site health — hydrating the shell (#789)', () => {
  // Production answers these routes with `_shell.html`, rendered for `/`. `vite
  // preview` renders each one live, so only this static server shows what a
  // visitor's browser has to hydrate.
  //
  // Skipped on a night: the root is the template's, but the Layout inside that
  // shell is the engineer's and has read the router before, and a page that
  // recovers from a mismatch is no reason to lose the night. PR CI runs this
  // against the committed design.
  let server: Server
  let baseURL: string

  test.beforeAll(async () => {
    ;({ server, baseURL } = await serveDistClient(join(process.cwd(), 'dist', 'client')))
  })

  test.afterAll(() => {
    server.close()
  })

  for (const path of ['/about', '/work', `/work/${selectedWork[0].slug}`]) {
    test(`${path} hydrates the shell without a mismatch`, async ({ page }) => {
      test.skip(NIGHTLY, NIGHT_HYDRATION)

      const errors: string[] = []
      page.on('pageerror', (err) => errors.push(String(err)))

      await page.goto(`${baseURL}${path}`)
      // The root adds this link once it renders for the real path, so seeing it
      // means hydration has finished, or has failed and been rebuilt.
      await expect(page.locator('a[data-archive-link]')).toBeVisible({ timeout: 15000 })

      expect(errors).toEqual([])
    })
  }
})

test.describe('site health — navigation', () => {
  test('can navigate between pages without errors', async ({ page }) => {
    // Start at home
    const homeResponse = await page.goto('/')
    expect(homeResponse?.status()).toBeLessThan(500)

    // The first /about link in DOM order is not always the visible one: a
    // sidebar may render a phone-only nav row ahead of its desktop list, and
    // at Desktop Chrome's width that row is display: none (2026-09-14 shipped
    // exactly that and this test went red on main). The surface gate now
    // fails a route with no visible /about link at either rung, so the
    // assertion here is that a visible one can be clicked, not which one.
    const aboutLink = page.locator('a[href="/about"]:visible').first()
    await expect(aboutLink).toBeVisible({ timeout: 15000 })

    await aboutLink.click()
    await expect(page).toHaveURL(/\/about/, { timeout: 15000 })
  })
})

/**
 * /elements reads the presets, so the browser is where it gets held to them
 * (#552). Every colour it prints must be the colour its swatch paints from the
 * built stylesheet, and no text may sit under the type ramp's floor. None of
 * it names a token or a size: the preset changes every night.
 *
 * The route's text is told apart from the shell's by `data-page`. Whether the
 * shell sits on it is the surface gate's question, asked during the night
 * (#640).
 *
 * The page callbacks only gather numbers and strings; the comparing happens
 * here, so each stays a few lines long.
 */
const rgbToHex = (rgb: string) => {
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(rgb)
  if (!m) return rgb
  return `#${[m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`
}

type TextLine = {
  text: string
  own: boolean
  size: number
  left: number
  top: number
  right: number
  bottom: number
}

/** Every rendered line of text: `own` when it is inside `root`, else the night's shell's. */
function textLines(page: Page, root: string): Promise<TextLine[]> {
  return page.evaluate((selector) => {
    const out: TextLine[] = []
    const range = document.createRange()
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n.parentElement
      const text = n.textContent?.trim() ?? ''
      if (!el || !text || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) continue
      const size = Number.parseFloat(getComputedStyle(el).fontSize)
      range.selectNodeContents(n)
      for (const r of range.getClientRects()) {
        if (r.width <= 0 || r.height <= 0) continue
        const line = { text: text.slice(0, 24), own: Boolean(el.closest(selector)), size }
        out.push({ ...line, left: r.left, top: r.top, right: r.right, bottom: r.bottom })
      }
    }
    return out
  }, root)
}

test.describe('site health — /elements reads the preset', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/elements')
    await page.waitForLoadState('networkidle')
    await expect(page.locator('[data-token-path]').first()).toBeVisible()
  })

  test('every printed colour is the colour the built CSS paints', async ({ page }) => {
    // The page prints each colour's default. A preset may make the default the
    // dark one and put the light one under `_light` (2026-09-09 did), and the
    // theme script has put `light` or `dark` on <html> by now, so a browser
    // asking for light would paint the variant and never the printed value.
    await page.evaluate(() => document.documentElement.classList.remove('light', 'dark'))
    const swatches = await page.locator('[data-token-path]').evaluateAll((items) =>
      items.map((item) => ({
        path: item.getAttribute('data-token-path'),
        printed: item.querySelector('[data-token-value]')?.textContent?.trim() ?? '',
        paints: item.firstElementChild
          ? getComputedStyle(item.firstElementChild).backgroundColor
          : '',
      }))
    )
    const hexes = swatches.filter((s) => /^#[0-9a-f]{6}$/i.test(s.printed))
    expect(hexes.length, 'no swatch had a hex to compare').toBeGreaterThan(0)
    const wrong = hexes.filter((s) => rgbToHex(s.paints).toLowerCase() !== s.printed.toLowerCase())
    expect(wrong.map((s) => `${s.path}: prints ${s.printed}, paints ${s.paints}`)).toEqual([])
  })

  test('a semantic colour with no value tonight says so instead of painting nothing', async ({
    page,
  }) => {
    const swatches = await page.locator('[data-token-path^="semantic."]').evaluateAll((items) =>
      items.map((item) => ({
        path: item.getAttribute('data-token-path'),
        said: /not defined tonight/.test(item.textContent ?? ''),
        paints: item.firstElementChild
          ? getComputedStyle(item.firstElementChild).backgroundColor
          : '',
      }))
    )
    const blank = swatches.filter(
      (s) => !s.said && (s.paints === '' || s.paints === 'rgba(0, 0, 0, 0)')
    )
    expect(blank.map((s) => s.path)).toEqual([])
  })

  for (const width of [360, 820, 1440]) {
    test(`type floor at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.reload()
      await page.waitForLoadState('networkidle')

      // The ramp floor is whatever `2xs` is tonight.
      const floor = await page.evaluate(() => {
        const probe = document.createElement('span')
        probe.style.fontSize = 'var(--font-sizes-2xs)'
        document.body.append(probe)
        const size = Number.parseFloat(getComputedStyle(probe).fontSize)
        probe.remove()
        return size
      })

      const own = (await textLines(page, '[data-page="elements"]')).filter((l) => l.own)
      expect(own.length, 'the page rendered no text').toBeGreaterThan(0)
      const small = own.filter((l) => l.size < floor - 0.01)
      expect(
        small.map((l) => `${l.size}px "${l.text}"`),
        `text under the ${floor}px floor`
      ).toEqual([])
    })
  }
})

/**
 * The work index is hand-written and takes only the day's colours and type
 * (#561). Until then it was styled like a different site and clipped at 320:
 * a 208px column under a 54px title, so "Spaceman" read "Spacemar". What the
 * night's Layout leaves it room for (targets, clipping, broken words, the
 * shell's text on its own) the surface gate measures during the night (#640).
 */
test.describe('site health — the work index fits every width (#561)', () => {
  for (const width of [320, 768, 1440]) {
    const open = async (page: Page) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/work')
      await page.waitForLoadState('networkidle')
      await page.evaluate(() => document.fonts.ready)
    }

    // `data-page` marks the route's own header and main. The night's Layout and
    // Sidebar sit around them and draw links of their own, which are the
    // night's to size and not counted here.
    test(`/work at ${width} links every project`, async ({ page }) => {
      await open(page)

      await expect(page.locator('[data-page="work"] h1')).toHaveCount(1)
      for (const slug of PROJECT_SLUGS) {
        await expect(page.locator(`[data-page="work"] a[href="/work/${slug}"]`)).toBeVisible()
      }
    })
  }
})

/**
 * /experiments wrote `padding: '3 4'`. Panda resolves a token only when it is
 * the whole value, so the row shipped 3px of vertical padding and 4px of
 * horizontal, and stood 25px tall against a 44px tap target (#553). The page
 * sits in the nightly Layout wrapper, whose Sidebar is absolute from top to
 * bottom, so a wrapper as tall as three rows put the Sidebar's line on the rows.
 *
 * The spacing values are read back from the stylesheet's own `--spacing-*`
 * variables, so this names no pixel value: the chassis moves them nightly.
 */
test.describe('site health — /experiments spacing', () => {
  for (const width of [360, 820, 1440]) {
    // `data-page` marks the route's own rows. The night's Layout and Sidebar
    // draw links of their own, with no padding to speak of, and they are the
    // night's to size.
    test(`rows carry the spacing tokens and reach 44px at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/experiments')
      await page.waitForLoadState('networkidle')

      const token = (name: string) =>
        page.evaluate((n) => {
          const probe = document.createElement('div')
          probe.style.paddingLeft = `var(--spacing-${n})`
          document.body.append(probe)
          const px = getComputedStyle(probe).paddingLeft
          probe.remove()
          return px
        }, name)

      const rows = await page.locator('[data-page="experiments"] a[href]').evaluateAll((links) =>
        links.map((a) => {
          const cs = getComputedStyle(a)
          return {
            block: [cs.paddingTop, cs.paddingBottom],
            inline: [cs.paddingLeft, cs.paddingRight],
            height: a.getBoundingClientRect().height,
          }
        })
      )
      expect(rows.length).toBeGreaterThan(0)
      const block = await token('3')
      const inline = await token('4')
      for (const row of rows) {
        expect(row.block).toEqual([block, block])
        expect(row.inline).toEqual([inline, inline])
        expect(row.height).toBeGreaterThanOrEqual(44)
      }
    })
  }
})

/**
 * /how/<date> set its reading text at 15px in a column that held 95 characters
 * of it, printed labels at 9 to 11px, and let the Files changed list push the
 * document to 371px on a 320 or 360 phone (#559). The date is a fixture: its
 * file paths are the ones that overflowed, and its brief is long enough to
 * wrap. The floors are the pipeline's own (12px, a 44px target); the line cap
 * has headroom over the 68 to 72 characters the column now holds.
 */
test.describe('site health — the explainer reads on a phone (#559)', () => {
  const DAY = '2026-09-19'

  for (const width of [320, 360, 1440]) {
    test(`fits, holds a 12px floor and keeps lines under 80 characters at ${width}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(`/how/${DAY}`)
      await expect(page.getByRole('heading', { name: 'A brief was written' })).toBeVisible({
        timeout: 15000,
      })
      // The specification is folded away; open it so its prose is measured too.
      await page.locator('summary').click()
      await page.waitForLoadState('networkidle')

      const overflow = await page.evaluate(() => {
        const root = document.documentElement
        return root.scrollWidth - root.clientWidth
      })
      expect(overflow).toBeLessThanOrEqual(0)

      const small = await page.evaluate(() => {
        const out: string[] = []
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const el = n.parentElement
          const text = n.textContent?.trim() ?? ''
          if (!el || !text || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) continue
          const size = Number.parseFloat(getComputedStyle(el).fontSize)
          if (size < 12) out.push(`${size}px "${text.slice(0, 24)}"`)
        }
        return out
      })
      expect(small, 'text under 12px').toEqual([])

      // Characters per rendered line, counted one glyph at a time: `ch` is the
      // width of a zero, which says little about how many letters fit.
      const longest = await page.evaluate(() => {
        let max = { chars: 0, text: '' }
        const blocks = [...document.querySelectorAll('p, li')].filter(
          (e) => Number.parseFloat(getComputedStyle(e).fontSize) >= 15
        )
        for (const block of blocks) {
          const rows = new Map<number, string>()
          const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT)
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            const text = n.textContent ?? ''
            for (let i = 0; i < text.length; i++) {
              const range = document.createRange()
              range.setStart(n, i)
              range.setEnd(n, i + 1)
              const rect = range.getClientRects()[0]
              if (!rect || rect.width === 0) continue
              const row = Math.round(rect.top / 4)
              rows.set(row, (rows.get(row) ?? '') + text[i])
            }
          }
          for (const line of rows.values()) {
            const chars = line.trim().length
            if (chars > max.chars) max = { chars, text: line.trim().slice(0, 24) }
          }
        }
        return max
      })
      expect(longest.chars, 'no prose was measured').toBeGreaterThan(0)
      expect(longest.chars, `prose line "${longest.text}"`).toBeLessThanOrEqual(80)
    })
  }

  test('links and the specification toggle are 44px targets at 390', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 })
    await page.goto(`/how/${DAY}`)
    await expect(page.getByRole('heading', { name: 'A brief was written' })).toBeVisible({
      timeout: 15000,
    })

    const targets = await page.locator('a[href], summary, button').evaluateAll((els) =>
      els.map((el) => {
        const box = el.getBoundingClientRect()
        return { text: (el.textContent ?? '').trim().slice(0, 24), w: box.width, h: box.height }
      })
    )
    // The back link, the design link and the specification toggle.
    expect(targets.length).toBeGreaterThanOrEqual(3)
    for (const t of targets) {
      expect(t.h, `"${t.text}" is ${t.w}x${t.h}`).toBeGreaterThanOrEqual(44)
      expect(t.w, `"${t.text}" is ${t.w}x${t.h}`).toBeGreaterThanOrEqual(44)
    }
  })
})

/**
 * /archive set every label at 11px, truncated mood words to three letters on a
 * phone, put white ink on orange and sky blue at 2.1 to 2.4:1, and made its
 * controls 30px tall (#563). The floors are the pipeline's own: 12px text, 4.5:1
 * ink, a 44px control. Day cells are not held to 44px: a seven-column month is
 * 34px at 320 and 44px at 390, and WCAG 2.2's 24px minimum is what fits.
 */
test.describe('site health — the archive calendar reads on a phone (#563)', () => {
  for (const width of [320, 1440]) {
    test(`holds a 12px floor, 44px controls and no overflow at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/archive')
      await expect(page.locator('a[aria-current="date"]')).toBeVisible({ timeout: 15000 })

      for (const view of ['Month', 'All']) {
        const toggle = page.getByRole('button', { name: view, exact: true })
        await toggle.click()
        await expect(toggle).toHaveAttribute('aria-pressed', 'true')

        const overflow = await page.evaluate(() => {
          const root = document.documentElement
          return root.scrollWidth - root.clientWidth
        })
        expect(overflow, `${view} view overflows`).toBeLessThanOrEqual(0)

        const small = await page.evaluate(() => {
          const out: string[] = []
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            const el = n.parentElement
            const text = n.textContent?.trim() ?? ''
            if (!el || !text || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) continue
            const size = Number.parseFloat(getComputedStyle(el).fontSize)
            if (size < 12) out.push(`${size}px "${text.slice(0, 24)}"`)
          }
          return out
        })
        expect(small, `${view} view has text under 12px`).toEqual([])

        const controls = await page.locator('button').evaluateAll((els) =>
          els.map((el) => {
            const box = el.getBoundingClientRect()
            return { text: (el.textContent ?? '').trim().slice(0, 24), w: box.width, h: box.height }
          })
        )
        expect(controls.length).toBeGreaterThanOrEqual(3)
        for (const c of controls) {
          expect(c.h, `"${c.text}" is ${c.w}x${c.h}`).toBeGreaterThanOrEqual(44)
          expect(c.w, `"${c.text}" is ${c.w}x${c.h}`).toBeGreaterThanOrEqual(44)
        }
      }
    })
  }

  // The newest day's link is the one the calendar marks. Its accessible name is
  // the day number then its label, from the same index the page reads.
  async function newestDay(page: Page) {
    const current = page.locator('a[aria-current="date"]')
    await expect(current).toBeVisible({ timeout: 15000 })
    const index = await page.evaluate(() =>
      fetch('/archive-data/index.json').then(
        (r) =>
          r.json() as Promise<
            {
              date: string
              pages: number
              moodWord: string | null
              legacyArchetype: string | null
            }[]
          >
      )
    )
    const newest = index.sort((a, b) => a.date.localeCompare(b.date)).at(-1)
    if (!newest) throw new Error('the archive index is empty')
    // A day with no preserved pages is a record-only cell, and its label is
    // the word "record", not a mood. That is today's cell whenever the nightly
    // verifies: the pipeline builds dist/ before it archives the day, so the
    // index it serves knows the date and none of its pages (#619).
    const label = newest.pages > 0 ? (newest.moodWord ?? newest.legacyArchetype ?? '') : 'record'
    const name = new RegExp(`^${Number(newest.date.slice(8))}\\s*${label}$`, 'i')
    return { current, name, word: current.locator('span').nth(1) }
  }

  const rectOf = (el: Locator) =>
    el.evaluate((node) => {
      const r = node.getBoundingClientRect()
      return { x: r.x, y: r.y, w: r.width, h: r.height }
    })

  test('below md the mood label is hidden and still in the accessible name', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 })
    await page.goto('/archive')
    const { current, name, word } = await newestDay(page)
    await expect(current).toHaveAccessibleName(name)
    expect((await rectOf(word)).w, 'label is visible at 390').toBeLessThanOrEqual(2)
  })

  test('from md the mood label shows whole, inside its cell', async ({ page }) => {
    await page.setViewportSize({ width: 820, height: 900 })
    await page.goto('/archive')
    const { current, name, word } = await newestDay(page)
    await expect(current).toHaveAccessibleName(name)
    const label = await rectOf(word)
    const cell = await rectOf(current)
    expect(label.w, 'label is hidden at 820').toBeGreaterThan(10)
    expect(label.x).toBeGreaterThanOrEqual(cell.x - 0.5)
    expect(label.x + label.w).toBeLessThanOrEqual(cell.x + cell.w + 0.5)
    expect(label.y + label.h).toBeLessThanOrEqual(cell.y + cell.h + 0.5)
  })

  test('every day cell in the month reads at 4.5:1 and the disabled control at 3:1', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 820, height: 900 })
    await page.goto('/archive')
    await expect(page.locator('a[aria-current="date"]')).toBeVisible({ timeout: 15000 })

    const read = () =>
      page.evaluate(() => {
        type Rgb = { r: number; g: number; b: number }
        const channels = (css: string): Rgb => {
          const m = css.match(/rgba?\(([^)]+)\)/)
          const [r, g, b] = (m?.[1] ?? '0 0 0').split(/[ ,/]+/).map(Number)
          return { r, g, b }
        }
        const lin = (c: number) => {
          const s = c / 255
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
        }
        const lum = (c: Rgb) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b)
        const ratio = (a: Rgb, b: Rgb) => {
          const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
          return (hi + 0.05) / (lo + 0.05)
        }
        // The page's own div carries the ground; the headline's nearest div is it.
        const ground = channels(
          getComputedStyle(document.querySelector('h1')?.closest('div') as Element).backgroundColor
        )
        const cells = [...document.querySelectorAll<HTMLElement>('a[style*="--day"]')].map((a) => {
          const bg = channels(getComputedStyle(a).backgroundColor)
          const worst = Math.min(
            ...[...a.querySelectorAll('span')].map((s) =>
              ratio(channels(getComputedStyle(s).color), bg)
            )
          )
          return { href: a.getAttribute('href') ?? '', worst }
        })
        const disabled = [...document.querySelectorAll<HTMLElement>('button:disabled')].map(
          (b) => ({
            text: b.textContent ?? '',
            ratio: ratio(channels(getComputedStyle(b).color), ground),
            opacity: Number(getComputedStyle(b).opacity),
          })
        )
        return { cells, disabled }
      })

    const newest = await read()
    const { disabled } = newest
    // Built days are the ones with a color. On the first of a month the newest
    // month holds only tonight's record, so its cells are read one month back.
    let { cells } = newest
    for (let back = 0; back < 3 && cells.length === 0; back += 1) {
      await page.getByRole('button', { name: /prev/i }).click()
      cells = (await read()).cells
    }

    expect(cells.length).toBeGreaterThan(0)
    for (const c of cells) expect(c.worst, `${c.href} ink`).toBeGreaterThanOrEqual(4.5)
    expect(disabled.length, 'the newest month disables Next').toBeGreaterThan(0)
    for (const d of disabled) {
      expect(d.opacity, `"${d.text}" is dimmed with opacity`).toBe(1)
      expect(d.ratio, `"${d.text}" disabled ink`).toBeGreaterThanOrEqual(3)
    }
  })
})
