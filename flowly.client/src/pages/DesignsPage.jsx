import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { M, FONT, BORDER, BORDER_THIN, SHADOW_SM } from '../memphis/theme';

const STORAGE_KEY = 'flowly.designs.lastSlug';

const DESIGNS = [
    {
        slug: 'live',
        title: 'Live App (Memphis)',
        kicker: 'CURRENT',
        file: null,
        blurb: 'The real Flowly app you ship today — Memphis aesthetic with live data.',
    },
    {
        slug: 'wireframes',
        title: 'Wireframes — 6 Directions',
        kicker: 'EXPLORATION',
        file: 'Flowly Wireframes.html',
        blurb: 'A · chat-first · B · split canvas · C · ⌘K palette · D · notebook · E · ops terminal · F · flow map.',
    },
    {
        slug: 'memphis',
        title: 'Memphis Edition',
        kicker: '80s POSTMODERN',
        file: 'Flowly Memphis.html',
        blurb: 'Yellow + pink + teal, chunky shadows, confetti shapes. The look our app is built on.',
    },
    {
        slug: 'data-art',
        title: 'Data-art (Editorial)',
        kicker: 'NYT UPSHOT',
        file: 'Flowly Data-art.html',
        blurb: 'Cream + ink + red. Serif headlines, charts as essays. Like NYT Upshot / The Pudding.',
    },
    {
        slug: 'data-art-full',
        title: 'Data-art — Full Set',
        kicker: 'NYT UPSHOT EXTRA',
        file: 'Flowly Data-art Full.html',
        blurb: 'Extended editorial set with overview, funnels, retention as visual essays.',
    },
    {
        slug: 'newspaper',
        title: 'Newspaper',
        kicker: 'PRESS AESTHETIC',
        file: 'Flowly Newspaper.html',
        blurb: 'Georgia masthead, multi-column layouts, dropcaps. Front-page vibes.',
    },
    {
        slug: 'style-sampler',
        title: 'Style Sampler',
        kicker: 'COMPARISON',
        file: 'Flowly Style Sampler.html',
        blurb: 'Side-by-side mini-mocks of every aesthetic on one canvas.',
    },
    {
        slug: 'style-sampler-v2',
        title: 'Style Sampler v2',
        kicker: 'COMPARISON',
        file: 'Flowly Style Sampler v2.html',
        blurb: 'Updated sampler with later iterations.',
    },
    {
        slug: 'compare',
        title: 'Compare',
        kicker: 'A/B BOARD',
        file: 'Flowly Compare.html',
        blurb: 'Direct head-to-head comparison board.',
    },
];

function loadInitialSlug() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && DESIGNS.some(d => d.slug === saved)) return saved;
    } catch {
        // localStorage may be blocked — fall through to default
    }
    return 'wireframes';
}

export default function DesignsPage() {
    const [slug, setSlug] = useState(loadInitialSlug);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, slug);
        } catch {
            // ignore
        }
    }, [slug]);

    const current = DESIGNS.find(d => d.slug === slug) ?? DESIGNS[0];
    const iframeSrc = current.file ? `/designs/${encodeURIComponent(current.file)}` : null;

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 18, fontFamily: FONT, color: M.black, minHeight: 'calc(100vh - 200px)' }}>
            <aside style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontSize: 11, letterSpacing: 2, fontWeight: 700, marginBottom: 6 }}>
                    DESIGN GALLERY
                </div>
                {DESIGNS.map(d => {
                    const isActive = d.slug === slug;
                    return (
                        <button
                            key={d.slug}
                            onClick={() => setSlug(d.slug)}
                            style={{
                                textAlign: 'left',
                                padding: '10px 12px',
                                background: isActive ? M.yellow : M.cream,
                                border: BORDER_THIN,
                                boxShadow: isActive ? SHADOW_SM : 'none',
                                transform: isActive ? 'translate(-1px,-1px)' : 'none',
                                cursor: 'pointer',
                                fontFamily: FONT,
                                color: M.black,
                            }}
                        >
                            <div style={{ fontSize: 9, letterSpacing: 2, fontWeight: 700, opacity: 0.6 }}>
                                {d.kicker}
                            </div>
                            <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>
                                {d.title}
                            </div>
                        </button>
                    );
                })}
            </aside>
            <section style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                    <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: -0.5 }}>{current.title}</div>
                    <div style={{ fontSize: 11, letterSpacing: 2, fontWeight: 700, opacity: 0.6 }}>{current.kicker}</div>
                    {iframeSrc && (
                        <a
                            href={iframeSrc}
                            target="_blank"
                            rel="noreferrer"
                            style={{ marginLeft: 'auto', fontSize: 11, letterSpacing: 1.5, fontWeight: 700, color: M.black }}
                        >
                            OPEN IN NEW TAB ↗
                        </a>
                    )}
                </div>
                <div style={{ fontSize: 13, opacity: 0.75, maxWidth: 720 }}>{current.blurb}</div>
                {iframeSrc ? (
                    <div style={{ border: BORDER, background: M.white, boxShadow: SHADOW_SM, height: 820, overflow: 'hidden' }}>
                        <iframe
                            key={current.slug}
                            title={current.title}
                            src={iframeSrc}
                            style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
                        />
                    </div>
                ) : (
                    <div style={{ border: BORDER, background: M.white, boxShadow: SHADOW_SM, padding: 32, display: 'grid', placeItems: 'center', minHeight: 320 }}>
                        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
                            <div style={{ fontSize: 18, fontWeight: 900 }}>This is the live app.</div>
                            <div style={{ fontSize: 13, opacity: 0.7, maxWidth: 380 }}>
                                Switch to any other entry on the left to preview an alternate design exploration in the iframe.
                            </div>
                            <Link
                                to="/dashboard/overview"
                                style={{
                                    display: 'inline-block',
                                    background: M.pink,
                                    color: M.cream,
                                    border: BORDER_THIN,
                                    boxShadow: SHADOW_SM,
                                    padding: '10px 18px',
                                    fontSize: 12,
                                    fontWeight: 700,
                                    letterSpacing: 1.5,
                                    textDecoration: 'none',
                                }}
                            >
                                GO TO LIVE DASHBOARD →
                            </Link>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}
