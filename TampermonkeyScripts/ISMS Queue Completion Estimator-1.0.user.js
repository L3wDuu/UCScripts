// ==UserScript==
// @name         ISMS Queue Completion Estimator
// @namespace    https://registrar.isms.itso-directory.org/ismsweb/public/PublicDashboard.action
// @version      1.0
// @description  Shows an estimated finish time / countdown for the message queue based on the last-60-minutes throughput
// @match        https://registrar.isms.itso-directory.org/ismsweb/public/PublicDashboard.action
// @grant        none
// @updateURL    https://github.com/L3wDuu/UCScripts/raw/2ba370c455f3bc784adea0f536ac026692b7c2a184c3eb45c2b22913b476f30d/TampermonkeyScripts/ISMS%20Queue%20Completion%20Estimator-1.0.user.js
// @downloadURL  https://github.com/L3wDuu/UCScripts/raw/2ba370c455f3bc784adea0f536ac026692b7c2a184c3eb45c2b22913b476f30d/TampermonkeyScripts/ISMS%20Queue%20Completion%20Estimator-1.0.user.js
// ==/UserScript==

(function () {
    'use strict';

    // ---- Selectors (from your page) ----
    const QUEUE_SEL = '#container > fieldset:nth-child(3) > table:nth-child(2) > tbody:nth-child(2) > tr:nth-child(1) > td:nth-child(2)';
    const PROCESSED_SEL = '#container > fieldset:nth-child(5) > table:nth-child(2) > tbody:nth-child(2) > tr:nth-child(1) > td:nth-child(2)';

    const REFRESH_MS = 5000; // how often to recalculate

    // ---- Helpers ----
    const readNumber = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const n = parseInt(el.textContent.replace(/[^\d]/g, ''), 10);
        return Number.isNaN(n) ? null : n;
    };

    const formatDuration = (totalMinutes) => {
        const mins = Math.round(totalMinutes);
        const d = Math.floor(mins / 1440);
        const h = Math.floor((mins % 1440) / 60);
        const m = mins % 60;
        const parts = [];
        if (d) parts.push(`${d}d`);
        if (h || d) parts.push(`${h}h`);
        parts.push(`${m}m`);
        return parts.join(' ');
    };

    const formatClock = (date) => {
        const now = new Date();
        const time = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (date.toDateString() === now.toDateString()) return time;
        return `${date.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' })} ${time}`;
    };

    // ---- UI ----
    const box = document.createElement('div');
    box.style.cssText = [
        'position:fixed', 'bottom:16px', 'right:16px', 'z-index:99999',
        'background:#1e1e1e', 'color:#fff', 'padding:10px 14px',
        'border-radius:8px', 'font:13px/1.5 system-ui,sans-serif',
        'box-shadow:0 2px 10px rgba(0,0,0,.4)', 'min-width:200px'
    ].join(';');
    document.body.appendChild(box);

    // ---- Main update ----
    function update() {
        const queue = readNumber(QUEUE_SEL);
        const perHour = readNumber(PROCESSED_SEL);

        if (queue === null || perHour === null) {
            box.innerHTML = '<b>Queue ETA</b><br>Could not read values (check selectors)';
            return;
        }

        if (queue === 0) {
            box.innerHTML = '<b>Queue ETA</b><br>✅ Queue is empty';
            return;
        }

        if (perHour === 0) {
            box.innerHTML = `<b>Queue ETA</b><br>Queue: ${queue.toLocaleString()}<br>⚠️ Nothing processed in the last 60 mins – no estimate`;
            return;
        }

        const minutesLeft = (queue / perHour) * 60;
        const finish = new Date(Date.now() + minutesLeft * 60000);

        box.innerHTML =
            '<b>Queue ETA</b><br>' +
            `Queue: ${queue.toLocaleString()} &nbsp;|&nbsp; Rate: ${perHour.toLocaleString()}/hr<br>` +
            `Time left: <b>${formatDuration(minutesLeft)}</b><br>` +
            `Finishes: <b>${formatClock(finish)}</b>`;
    }

    update();
    setInterval(update, REFRESH_MS);
})();
