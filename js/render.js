/* ═══════════════════════════════════════════════════════════
   RENDER — Plantillas HTML de hero y tarjetas del grid
   ═══════════════════════════════════════════════════════════ */
import { getNewsId, getCleanTitle, getCleanSummary, escapeHTML, escapeAttribute } from './utils.js?v=15';
import { t, getLang, getRelativeTime } from './i18n.js?v=15';
import { statsCache, getLikedNews } from './stats.js?v=15';

export function getBadgeHtml(severidad, isHero = false) {
    if (!severidad) return '';
    const sv = severidad.toUpperCase();
    let icon = 'alert-circle';
    let color = 'var(--accent)';
    let text = t(sv) || sv;

    if (sv === 'CRITICA') {
        icon = 'flame';
        color = '#e11d48';
    } else if (sv === 'ALTA') {
        icon = 'alert-triangle';
        color = '#ea580c';
    } else if (sv === 'MEDIA') {
        icon = 'alert-circle';
        color = '#ca8a04';
    } else if (sv === 'BAJA') {
        icon = 'info';
        color = '#2563eb';
    } else {
        return '';
    }

    const className = isHero ? 'hero-badge' : 'grid-badge';
    return `<div class="${className}" style="background-color: ${color}"><i data-lucide="${icon}"></i> ${text}</div>`;
}

function getShareUrl(news) {
    const origin = (typeof window !== 'undefined' && window.location && window.location.origin && !window.location.origin.startsWith('file')) ? window.location.origin : 'https://cyhbernews.dev101x.online';
    return (news && news.id) ? `${origin}/share/${news.id}/` : (news ? news.enlace_original : '');
}

export function renderHeroCard(news, trans) {
    if (!news) return '';
    const id = getNewsId(news.enlace_original);
    const title = trans ? trans.title : getCleanTitle(news);
    const summary = trans ? trans.summary : getCleanSummary(news);
    const category = trans ? trans.category : (news.categoria || 'Actualidad');
    const fuente = trans ? trans.fuente : (news.fuente || 'Fuente desconocida');
    const timeStr = getRelativeTime(news.fecha);
    const initial = (fuente || 'G')[0].toUpperCase();
    const badgeHtml = getBadgeHtml(news.severidad, true);

    const views = statsCache[id]?.views || 0;
    const likes = statsCache[id]?.likes || 0;
    const formatViews = views > 0 ? `${views} ${t('views')}` : t('new');

    const isLiked = !!getLikedNews()[id];
    const shareUrl = getShareUrl(news);

    return `
        <div class="hero-card" data-id="${id}">
            ${news.url_imagen ? `<img src="${escapeAttribute(news.url_imagen)}" alt="${escapeAttribute(title)}" fetchpriority="high" class="card-preview-trigger" data-news-id="${news.id || id}">` : ''}
            <div class="hero-content">
                <div class="hero-header-row">
                    ${badgeHtml}
                    <span class="hero-category">${escapeHTML(category)}</span>
                </div>
                <h1 class="hero-title">
                    <a href="#" class="card-preview-trigger" data-news-id="${news.id || id}">${escapeHTML(title)}</a>
                </h1>
                <p class="hero-desc">${escapeHTML(summary)}</p>
                <div class="hero-meta">
                    <div class="hero-source">
                        <div class="hero-source-avatar">${initial}</div>
                        <span>${escapeHTML(fuente)}</span>
                    </div>
                    <span class="hero-meta-dot">&bull;</span>
                    <span class="views-display" data-news-id="${id}">${formatViews}</span>
                    <span class="hero-meta-dot">&bull;</span>
                    <span class="hero-time">${timeStr}</span>
                </div>
                <div class="hero-actions">
                    <a href="${escapeAttribute(news.enlace_original)}" target="_blank" rel="noopener noreferrer" class="read-story-btn">
                        <span>${t('readFullStory')}</span> <i data-lucide="arrow-right"></i>
                    </a>
                    <button class="share-btn action-btn hero-action-btn like-btn ${isLiked ? 'active' : ''}" data-id="${id}" data-title="${escapeAttribute(title)}" aria-label="${t('ariaLike')}">
                        <i data-lucide="heart" fill="${isLiked ? 'currentColor' : 'none'}"></i>
                        <span class="action-label">${t('ariaLike')}</span>
                        <span class="like-count">${likes > 0 ? likes : ''}</span>
                    </button>
                    <button class="share-btn action-btn hero-action-btn" data-url="${escapeAttribute(shareUrl)}" data-title="${escapeAttribute(title)}" aria-label="${t('ariaShare')}">
                        <i data-lucide="share-2"></i>
                        <span class="action-label">${t('ariaShare')}</span>
                    </button>
                </div>
            </div>
        </div>
    `;
}

export function renderGridCard(news, trans) {
    const id = getNewsId(news.enlace_original);
    const title = trans ? trans.title : getCleanTitle(news);
    const category = trans ? trans.category : (news.categoria || 'Actualidad');
    const fuente = trans ? trans.fuente : (news.fuente || 'Fuente desconocida');
    const timeStr = getRelativeTime(news.fecha);
    const initial = (fuente || 'N')[0].toUpperCase();
    const badgeHtml = getBadgeHtml(news.severidad, false);

    const views = statsCache[id]?.views || 0;
    const likes = statsCache[id]?.likes || 0;
    const formatViews = views > 0 ? `${views} ${t('views')}` : t('new');

    const isLiked = !!getLikedNews()[id];
    const shareUrl = getShareUrl(news);

    return `
        <div class="news-card" data-id="${id}">
            <div class="card-thumbnail card-preview-trigger" data-news-id="${news.id || id}">
                ${news.url_imagen ? `<img src="${escapeAttribute(news.url_imagen)}" alt="${escapeAttribute(title)}" loading="lazy">` : ''}
                ${badgeHtml}
                <div class="card-thumbnail-overlay">
                    <div class="card-actions">
                        <button class="share-btn like-btn ${isLiked ? 'active' : ''}" data-id="${id}" data-title="${escapeAttribute(title)}" aria-label="${t('ariaLike')}">
                            <i data-lucide="heart" fill="${isLiked ? 'currentColor' : 'none'}"></i>
                            <span class="like-count">${likes > 0 ? likes : ''}</span>
                        </button>
                        <button class="share-btn" data-url="${escapeAttribute(shareUrl)}" data-title="${escapeAttribute(title)}" aria-label="${t('ariaShare')}">
                            <i data-lucide="share-2"></i>
                        </button>
                    </div>
                </div>
            </div>
            <div class="card-details">
                <div class="card-source-icon">${initial}</div>
                <div class="card-info">
                    <h3 class="card-title card-preview-trigger" data-news-id="${news.id || id}">${escapeHTML(title)}</h3>
                    <div class="card-meta-small">
                        <span class="source">${escapeHTML(fuente)}</span>
                        <div class="stats"><span class="views-display" data-news-id="${id}">${formatViews}</span> &bull; ${timeStr}</div>
                    </div>
                    <a href="${escapeAttribute(news.enlace_original)}" target="_blank" rel="noopener noreferrer" class="card-read-more">
                        ${getLang() === 'es' ? 'Ver más' : 'Read more'} <i data-lucide="arrow-right"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
}
