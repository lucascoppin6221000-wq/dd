"use strict";
/* =========================================================================
   IMPERIVM — couche d'animations (indépendante de la logique métier)
   Ripple, barre de progression, compteurs, projecteurs, étoiles filantes,
   particules, sparkles de copie… tout est piloté par le DOM.
   ========================================================================= */
(() => {
    "use strict";
    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const coarsePointer = window.matchMedia("(hover: none) and (pointer: coarse)");
    const raf = window.requestAnimationFrame.bind(window);
    const caf = window.cancelAnimationFrame.bind(window);
    function haptic(ms = 8) {
        if (!coarsePointer.matches)
            return;
        const nav = navigator;
        try {
            if (typeof nav.vibrate === "function")
                nav.vibrate(ms);
        }
        catch (error) { /* vibration non supportée */ }
    }
    function setVars(node, vars) {
        for (const key of Object.keys(vars))
            node.style.setProperty(key, vars[key]);
    }
    function replayClass(node, className) {
        if (!node)
            return;
        node.classList.remove(className);
        void node.offsetWidth;
        node.classList.add(className);
    }
    /* -----------------------------------------------------------------------
       1. Barre de progression de lecture + en-tête compact au scroll
       ----------------------------------------------------------------------- */
    function initScrollFx() {
        const progress = document.createElement("div");
        progress.className = "scroll-progress";
        progress.setAttribute("aria-hidden", "true");
        const bar = document.createElement("i");
        progress.appendChild(bar);
        document.body.appendChild(progress);
        const header = $(".app-header");
        let ticking = false;
        const update = () => {
            ticking = false;
            const max = Math.max(1, root.scrollHeight - window.innerHeight);
            const ratio = Math.max(0, Math.min(1, window.scrollY / max));
            bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
            progress.classList.toggle("is-visible", window.scrollY > 6);
            header?.classList.toggle("is-scrolled", window.scrollY > 24);
        };
        const request = () => {
            if (ticking)
                return;
            ticking = true;
            raf(update);
        };
        window.addEventListener("scroll", request, { passive: true });
        window.addEventListener("resize", request);
        update();
    }
    /* -----------------------------------------------------------------------
       2. Décor céleste : étoiles filantes + poussières lumineuses
       ----------------------------------------------------------------------- */
    function initSkyFx() {
        const world = $(".world");
        if (!world)
            return;
        const fx = document.createElement("div");
        fx.className = "fx-sky-fx";
        fx.setAttribute("aria-hidden", "true");
        const shooters = document.createElement("div");
        shooters.className = "fx-shooting-stars";
        const shootingData = [
            ["86vw", "3vh", "150deg", "8.5s", "1.2s", "36vw"],
            ["68vw", "9vh", "147deg", "12s", "5.4s", "28vw"],
            ["94vw", "15vh", "153deg", "15s", "9.6s", "44vw"]
        ];
        for (const [x, y, rot, dur, delay, travel] of shootingData) {
            const star = document.createElement("i");
            setVars(star, { "--x": x, "--y": y, "--rot": rot, "--dur": dur, "--delay": delay, "--travel": travel });
            shooters.appendChild(star);
        }
        const motes = document.createElement("div");
        motes.className = "fx-motes";
        for (let i = 0; i < 8; i++) {
            const mote = document.createElement("i");
            setVars(mote, {
                "--x": ((i * 37 + 11) % 96) + "vw",
                "--y": (3 + ((i * 13) % 30)) + "vh",
                "--s": (2 + (i % 4)) + "px",
                "--dur": (9 + (i % 5) * 2.2) + "s",
                "--delay": (-(i * 2.7)).toFixed(1) + "s",
                "--drift": ((i % 2 ? 1 : -1) * (16 + (i % 3) * 10)) + "px"
            });
            motes.appendChild(mote);
        }
        fx.append(shooters, motes);
        world.appendChild(fx);
    }
    /* -----------------------------------------------------------------------
       2b. Parallaxe douce de la couche céleste (souris uniquement)
       ----------------------------------------------------------------------- */
    function initParallax() {
        if (!finePointer.matches || reduced.matches)
            return;
        const layer = $(".fx-sky-fx");
        if (!layer)
            return;
        let queued = false;
        let px = 0, py = 0;
        window.addEventListener("pointermove", event => {
            if (event.pointerType !== "mouse")
                return;
            px = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
            py = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
            if (queued)
                return;
            queued = true;
            raf(() => {
                queued = false;
                layer.style.setProperty("--fx-px", px.toFixed(3));
                layer.style.setProperty("--fx-py", py.toFixed(3));
            });
        }, { passive: true });
    }
    /* -----------------------------------------------------------------------
       3. Halo qui suit le curseur
       ----------------------------------------------------------------------- */
    function initCursorGlow() {
        if (!finePointer.matches || reduced.matches)
            return;
        const glow = document.createElement("div");
        glow.className = "fx-cursor-glow";
        glow.setAttribute("aria-hidden", "true");
        document.body.appendChild(glow);
        let visible = false;
        let queued = false;
        let gx = 0, gy = 0;
        const paint = () => {
            queued = false;
            glow.style.transform = "translate3d(" + gx + "px," + gy + "px,0)";
        };
        window.addEventListener("pointermove", event => {
            if (event.pointerType !== "mouse")
                return;
            if (!visible) {
                visible = true;
                glow.classList.add("is-visible");
            }
            gx = event.clientX;
            gy = event.clientY;
            /* Le halo suit le curseur à la cadence de l'écran, pas à celle du pointeur. */
            if (!queued) {
                queued = true;
                raf(paint);
            }
        }, { passive: true });
        document.addEventListener("mouseleave", () => {
            visible = false;
            glow.classList.remove("is-visible");
        });
    }
    /* -----------------------------------------------------------------------
       4. Effet ripple sur tous les boutons
       ----------------------------------------------------------------------- */
    function initRipples() {
        document.addEventListener("pointerdown", event => {
            if (event.button !== 0 || reduced.matches)
                return;
            const target = event.target instanceof Element
                ? event.target.closest("button, [role='tab']") : null;
            if (!target || (target instanceof HTMLButtonElement && target.disabled))
                return;
            if (target.dataset.fxRipple === "off")
                return;
            haptic(5);
            target.classList.add("fx-ripple-host");
            const rect = target.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height, 44) * 2.2;
            const ripple = document.createElement("span");
            ripple.className = "fx-ripple";
            ripple.setAttribute("aria-hidden", "true");
            ripple.style.width = size + "px";
            ripple.style.height = size + "px";
            ripple.style.left = (event.clientX - rect.left - size / 2) + "px";
            ripple.style.top = (event.clientY - rect.top - size / 2) + "px";
            target.appendChild(ripple);
            const cleanup = () => { ripple.remove(); };
            ripple.addEventListener("animationend", cleanup, { once: true });
            window.setTimeout(cleanup, 720);
        }, { passive: true });
    }
    /* -----------------------------------------------------------------------
       5. Projecteur lumineux qui suit le curseur sur les cartes
       ----------------------------------------------------------------------- */
    function initSpotlights() {
        if (!finePointer.matches)
            return;
        const selector = ".infraction-row, .total-card, .pv-paper, .selected-chef-item, .pn-generated-code";
        let pending = null;
        let scheduled = false;
        document.addEventListener("pointermove", event => {
            if (event.pointerType !== "mouse" || reduced.matches)
                return;
            const node = event.target instanceof Element ? event.target.closest(selector) : null;
            if (!node)
                return;
            pending = { node, x: event.clientX, y: event.clientY };
            if (scheduled)
                return;
            scheduled = true;
            raf(() => {
                scheduled = false;
                const next = pending;
                pending = null;
                if (!next)
                    return;
                const rect = next.node.getBoundingClientRect();
                next.node.style.setProperty("--mx", (next.x - rect.left).toFixed(1) + "px");
                next.node.style.setProperty("--my", (next.y - rect.top).toFixed(1) + "px");
            });
        }, { passive: true });
    }
    /* -----------------------------------------------------------------------
       5b. Inclinaison 3D très douce des cartes sous le curseur
       ----------------------------------------------------------------------- */
    function initTilt() {
        if (!finePointer.matches || reduced.matches)
            return;
        const selector = ".total-card, .pn-welcome-card, .pn-auth-card";
        let pending = null;
        let scheduled = false;
        document.addEventListener("pointermove", event => {
            if (event.pointerType !== "mouse")
                return;
            const node = event.target instanceof Element ? event.target.closest(selector) : null;
            if (!node)
                return;
            pending = { node, x: event.clientX, y: event.clientY };
            if (scheduled)
                return;
            scheduled = true;
            raf(() => {
                scheduled = false;
                const next = pending;
                pending = null;
                if (!next)
                    return;
                const rect = next.node.getBoundingClientRect();
                if (!rect.width || !rect.height)
                    return;
                const rx = ((next.y - rect.top) / rect.height - 0.5) * -2;
                const ry = ((next.x - rect.left) / rect.width - 0.5) * 2;
                next.node.style.setProperty("--tilt-x", (rx * 4.2).toFixed(2) + "deg");
                next.node.style.setProperty("--tilt-y", (ry * 4.8).toFixed(2) + "deg");
                next.node.classList.add("fx-tilting");
            });
        }, { passive: true });
        const release = (event) => {
            if (!(event.target instanceof Element))
                return;
            const node = event.target.closest(selector);
            if (!node)
                return;
            const related = event.relatedTarget;
            if (related instanceof Node && node.contains(related))
                return;
            node.classList.remove("fx-tilting");
            node.style.removeProperty("--tilt-x");
            node.style.removeProperty("--tilt-y");
        };
        document.addEventListener("pointerout", release, { passive: true });
        document.addEventListener("pointerleave", release, { passive: true });
    }
    const parseDigits = text => {
        const digits = text.replace(/[^\d]/g, "");
        return digits ? Number(digits) : null;
    };
    const numberFr = new Intl.NumberFormat("fr-FR");
    const formatCurrencyCounter = value => numberFr.format(Math.round(value)) + " €";
    const formatPrisonCounter = (value, finalText) => Math.round(value) + (finalText.includes("jours") ? " jours" : " jour");
    const formatDaysShort = value => Math.round(value) + " j";
    const formatHours = value => Math.round(value) + " h";
    function attachCounter(node, parse, format) {
        if (!node)
            return;
        let value = parse(node.textContent || "") ?? 0;
        let lastWritten = node.textContent || "";
        let rafId = 0;
        let origin = value;
        let target = value;
        let startedAt = 0;
        let duration = 280;
        let finalText = lastWritten;
        const animateTo = (nextTarget, nextFinal) => {
            caf(rafId);
            target = nextTarget;
            finalText = nextFinal;
            if (reduced.matches || value === target) {
                value = target;
                node.textContent = finalText;
                lastWritten = finalText;
                return;
            }
            origin = value;
            startedAt = performance.now();
            duration = Math.min(460, 210 + Math.log10(Math.abs(target - origin) + 2) * 95);
            const step = (now) => {
                const k = Math.min(1, (now - startedAt) / duration);
                const eased = 1 - Math.pow(1 - k, 3);
                if (k < 1) {
                    value = origin + (target - origin) * eased;
                    const shown = format(value, finalText);
                    node.textContent = shown;
                    lastWritten = shown;
                    rafId = raf(step);
                }
                else {
                    value = target;
                    node.textContent = finalText;
                    lastWritten = finalText;
                }
            };
            rafId = raf(step);
        };
        new MutationObserver(() => {
            const current = node.textContent || "";
            if (current === lastWritten)
                return;
            const parsed = parse(current);
            if (parsed === null) {
                lastWritten = current;
                return;
            }
            animateTo(parsed, current);
        }).observe(node, { childList: true, characterData: true, subtree: true });
    }
    function initCounters() {
        attachCounter($("#totalFineDisplay"), parseDigits, formatCurrencyCounter);
        attachCounter($("#totalPrisonDisplay"), parseDigits, formatPrisonCounter);
        attachCounter($("#maxGavDisplay"), parseDigits, formatHours);
        attachCounter($("#mobileFine"), parseDigits, formatCurrencyCounter);
        attachCounter($("#mobilePrison"), parseDigits, formatDaysShort);
        attachCounter($("#mobileGav"), parseDigits, formatHours);
    }
    /* -----------------------------------------------------------------------
       7. Badges et compteurs qui rebondissent quand leur valeur change
       ----------------------------------------------------------------------- */
    function pulseOnTextChange(node, className = "fx-bump") {
        if (!node)
            return;
        let last = node.textContent;
        node.addEventListener("animationend", event => {
            if (event.target === node)
                node.classList.remove(className);
        });
        new MutationObserver(() => {
            const current = node.textContent;
            if (current === last)
                return;
            last = current;
            node.classList.remove(className);
            void node.offsetWidth;
            node.classList.add(className);
        }).observe(node, { childList: true, characterData: true, subtree: true });
    }
    function initCountBadges() {
        pulseOnTextChange($("#countSelected"));
        pulseOnTextChange($("#chefCounterBadge"));
        pulseOnTextChange($("#pnGeneratedCodeCount"));
        pulseOnTextChange($("#pnReportCount"));
        pulseOnTextChange($("#factsCharCount"));
    }
    /* -----------------------------------------------------------------------
       8. Flash sur une ligne d'infraction au moment où elle est cochée
       ----------------------------------------------------------------------- */
    function initRowFx() {
        document.addEventListener("change", event => {
            if (!(event.target instanceof HTMLInputElement))
                return;
            if (!event.target.classList.contains("infraction-checkbox"))
                return;
            const row = event.target.closest(".infraction-row");
            if (!row)
                return;
            if (event.target.checked) {
                haptic(8);
                flyChefChip(row);
            }
            else {
                haptic(4);
            }
            row.classList.remove("fx-row-pop");
            void row.offsetWidth;
            row.classList.add("fx-row-pop");
        });
        document.addEventListener("animationend", event => {
            if (event.target instanceof HTMLElement && event.target.classList.contains("fx-row-pop"))
                event.target.classList.remove("fx-row-pop");
        });
    }
    /* -----------------------------------------------------------------------
       9. Recherche : halo et icône animés
       ----------------------------------------------------------------------- */
    function initSearchFx() {
        const input = $("#searchInput");
        const wrap = input?.closest(".search-wrap");
        if (!input || !wrap)
            return;
        input.addEventListener("focus", () => wrap.classList.add("is-active"));
        input.addEventListener("blur", () => wrap.classList.remove("is-active"));
        input.addEventListener("input", () => wrap.classList.toggle("has-value", input.value.length > 0));
        $("#clearSearchBtn")?.addEventListener("click", () => wrap.classList.remove("has-value"));
        wrap.classList.toggle("has-value", input.value.length > 0);
    }
    /* -----------------------------------------------------------------------
       10. Sparkles (copie du PV, connexion réussie, code généré)
       ----------------------------------------------------------------------- */
    function sparkBurst(anchor, count = 11, spread = 1) {
        if (reduced.matches)
            return;
        const rect = anchor.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const colors = ["#9fe8ff", "#7deccf", "#ffd57a", "#ffffff", "var(--accent)", "#ff9ab5"];
        for (let i = 0; i < count; i++) {
            const spark = document.createElement("i");
            spark.className = "fx-spark";
            spark.setAttribute("aria-hidden", "true");
            const angle = (Math.PI * 2 * i) / count + (i % 3) * 0.23;
            const distance = (46 + (i % 4) * 22) * spread;
            spark.style.left = cx.toFixed(1) + "px";
            spark.style.top = cy.toFixed(1) + "px";
            setVars(spark, {
                "--dx": (Math.cos(angle) * distance).toFixed(1) + "px",
                "--dy": (Math.sin(angle) * distance - 16).toFixed(1) + "px",
                "--s": (4 + (i % 3) * 2) + "px",
                "--c": colors[i % colors.length],
                "--delay": (i * 9) + "ms"
            });
            document.body.appendChild(spark);
            const cleanup = () => { spark.remove(); };
            spark.addEventListener("animationend", cleanup, { once: true });
            window.setTimeout(cleanup, 900);
        }
    }
    /* -----------------------------------------------------------------------
       10b. Pluie de confettis (copie du PV, accueil, connexion)
       ----------------------------------------------------------------------- */
    function confettiBurst(anchor, count = 26, spread = 1) {
        if (reduced.matches)
            return;
        const rect = anchor.getBoundingClientRect();
        if (!rect.width || !rect.height)
            return;
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const colors = ["#6fb6ff", "#b8e6ff", "#ffd57a", "#4fe0a8", "#ff7d9b", "#ffffff", "var(--accent)"];
        for (let i = 0; i < count; i++) {
            const piece = document.createElement("i");
            piece.className = "fx-confetti" + (i % 3 === 0 ? " is-round" : "");
            piece.setAttribute("aria-hidden", "true");
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.25;
            const distance = (80 + Math.random() * 120) * spread;
            const rot = Math.round(Math.random() * 720 - 360);
            piece.style.left = cx.toFixed(1) + "px";
            piece.style.top = cy.toFixed(1) + "px";
            setVars(piece, {
                "--dx": (Math.cos(angle) * distance).toFixed(1) + "px",
                "--dy": (Math.sin(angle) * distance).toFixed(1) + "px",
                "--fall": (distance * 0.85 + 90).toFixed(1) + "px",
                "--rot": rot + "deg",
                "--rot-mid": (rot * 0.55).toFixed(1) + "deg",
                "--c": colors[i % colors.length],
                "--w": (5 + (i % 3) * 2) + "px",
                "--h": (8 + (i % 4) * 2) + "px",
                "--delay": (i * 8) + "ms",
                "--dur": (760 + (i % 5) * 90) + "ms"
            });
            document.body.appendChild(piece);
            const cleanup = () => { piece.remove(); };
            piece.addEventListener("animationend", cleanup, { once: true });
            window.setTimeout(cleanup, 1800);
        }
    }
    /* -----------------------------------------------------------------------
       10c. Puce volante : de la ligne cochée vers le compteur de chefs
       ----------------------------------------------------------------------- */
    function flyChefChip(row) {
        if (reduced.matches)
            return;
        const badge = $("#chefCounterBadge");
        const panel = $("#dossierPanel");
        const mobileBtn = $("#openDossierBtn");
        const panelOpen = !!panel && panel.classList.contains("open");
        let target = null;
        if (panelOpen && mobileBtn)
            target = mobileBtn;
        else if (badge && badge.offsetParent !== null)
            target = badge;
        else if (mobileBtn && mobileBtn.offsetParent !== null)
            target = mobileBtn;
        if (!target)
            return;
        const source = row.getBoundingClientRect();
        const dest = target.getBoundingClientRect();
        if (!source.width || !dest.width)
            return;
        const nameNode = $(".infraction-name", row);
        const rawTitle = (nameNode?.textContent || "Infraction").replace(/\s+/g, " ").trim();
        const title = rawTitle.length > 44 ? rawTitle.slice(0, 42).trimEnd() + "…" : rawTitle;
        const pill = $(".cat-pill", row);
        const category = pill?.classList.contains("crime") ? "crime" : pill?.classList.contains("delit") ? "delit" : "contravention";
        const chip = document.createElement("div");
        chip.className = "fx-fly-chip is-" + category;
        chip.setAttribute("aria-hidden", "true");
        const dot = document.createElement("i");
        dot.className = "fx-fly-chip-dot";
        chip.append(dot, document.createTextNode(title));
        const startX = source.left + Math.min(44, source.width * 0.2);
        const startY = source.top + Math.min(source.height - 18, 34);
        const endX = dest.left + dest.width / 2;
        const endY = dest.top + dest.height / 2;
        chip.style.left = startX.toFixed(1) + "px";
        chip.style.top = startY.toFixed(1) + "px";
        document.body.appendChild(chip);
        const ctrlX = (startX + endX) / 2 + Math.min(150, Math.abs(endX - startX) * 0.24);
        const ctrlY = Math.min(startY, endY) - 64;
        const frames = [];
        const steps = 16;
        for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const inv = 1 - t;
            const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
            const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
            const scale = 1 - 0.58 * t;
            const opacity = t < 0.08 ? t / 0.08 : t > 0.84 ? Math.max(0, (1 - t) / 0.16) : 1;
            frames.push({
                transform: "translate3d(" + (x - startX).toFixed(1) + "px," + (y - startY).toFixed(1) + "px,0) scale(" + scale.toFixed(3) + ")",
                opacity: opacity.toFixed(3)
            });
        }
        try {
            const anim = chip.animate(frames, { duration: 660, easing: "cubic-bezier(.22,.7,.25,1)" });
            anim.onfinish = () => {
                chip.remove();
                replayClass(target, "fx-target-hit");
            };
            anim.oncancel = () => { chip.remove(); };
        }
        catch (error) {
            chip.remove();
        }
        window.setTimeout(() => chip.remove(), 950);
    }
    /* -----------------------------------------------------------------------
       11. Procès-verbal : transition d'onglet, copie, chevron
       ----------------------------------------------------------------------- */
    function initPvFx() {
        const preview = $("#pvPreviewContent");
        $$(".pv-view-btn").forEach(button => {
            button.addEventListener("click", () => replayClass(preview, "fx-pane-enter"));
        });
        if (preview) {
            preview.addEventListener("animationend", event => {
                if (event.target === preview)
                    preview.classList.remove("fx-pane-enter");
            });
        }
        const copyBtn = $("#copyPvBtn");
        if (copyBtn) {
            let lastCopied = copyBtn.classList.contains("copied");
            copyBtn.addEventListener("animationend", event => {
                if (event.target === copyBtn)
                    copyBtn.classList.remove("fx-copy-pop");
            });
            new MutationObserver(() => {
                const copied = copyBtn.classList.contains("copied");
                if (copied && !lastCopied) {
                    copyBtn.classList.remove("fx-copy-pop");
                    void copyBtn.offsetWidth;
                    copyBtn.classList.add("fx-copy-pop");
                    sparkBurst(copyBtn, 16, 1.15);
                    confettiBurst(copyBtn, 30, 1.15);
                    haptic(14);
                }
                lastCopied = copied;
            }).observe(copyBtn, { attributes: true, attributeFilter: ["class"] });
        }
    }
    /* -----------------------------------------------------------------------
       12. Connexion : étincelles + gestionnaire de codes
       ----------------------------------------------------------------------- */
    function initAuthFx() {
        const gate = $("#pnAuthGate");
        if (gate) {
            const card = $(".pn-auth-card", gate);
            let wasHidden = gate.classList.contains("is-hidden");
            if (card)
                card.classList.toggle("fx-auth-scan", !wasHidden);
            new MutationObserver(() => {
                const hidden = gate.classList.contains("is-hidden");
                if (hidden && !wasHidden) {
                    if (card) {
                        card.classList.remove("fx-auth-scan");
                        sparkBurst(card, 20, 1.8);
                        confettiBurst(card, 18, 1.25);
                        haptic(12);
                    }
                }
                else if (!hidden && wasHidden) {
                    card?.classList.add("fx-auth-scan");
                }
                wasHidden = hidden;
            }).observe(gate, { attributes: true, attributeFilter: ["class"] });
            const errorBox = $("#pnAuthError");
            if (errorBox && card) {
                new MutationObserver(() => {
                    if ((errorBox.textContent || "").trim())
                        haptic(18);
                }).observe(errorBox, { childList: true, characterData: true, subtree: true });
            }
        }
        const codeBox = $("#pnGeneratedCodeBox");
        const codeValue = $("#pnGeneratedCodeValue");
        if (codeBox) {
            new MutationObserver(() => {
                if (!codeBox.hidden)
                    replayClass(codeBox, "fx-code-reveal");
            }).observe(codeBox, { attributes: true, attributeFilter: ["hidden"] });
        }
        if (codeValue) {
            new MutationObserver(() => {
                if (codeBox && !codeBox.hidden)
                    replayClass(codeBox, "fx-code-reveal");
            }).observe(codeValue, { childList: true, characterData: true, subtree: true });
        }
        const welcome = $("#pnWelcome");
        if (welcome) {
            let wasHidden = welcome.hidden;
            new MutationObserver(() => {
                const hidden = welcome.hidden;
                if (!hidden && wasHidden) {
                    const card = $(".pn-welcome-card", welcome);
                    if (card) {
                        sparkBurst(card, 24, 2.1);
                        confettiBurst(card, 30, 1.35);
                        const previous = $(".fx-welcome-progress", card);
                        if (previous)
                            previous.remove();
                        const progressBar = document.createElement("i");
                        progressBar.className = "fx-welcome-progress";
                        progressBar.setAttribute("aria-hidden", "true");
                        card.appendChild(progressBar);
                        const cleanupBar = () => { progressBar.remove(); };
                        progressBar.addEventListener("animationend", cleanupBar, { once: true });
                        window.setTimeout(cleanupBar, 4200);
                    }
                    haptic(12);
                }
                wasHidden = hidden;
            }).observe(welcome, { attributes: true, attributeFilter: ["hidden"] });
        }
    }
    /* -----------------------------------------------------------------------
       13. Révélation progressive des blocs hors écran (catalogue + dossier)
       ----------------------------------------------------------------------- */
    function initScrollReveal() {
        if (reduced.matches || !("IntersectionObserver" in window))
            return;
        const selector = ".category-block, .dossier-scroll > .totals-grid, .dossier-scroll > .sub-box, .dossier-scroll > .facts-box, .dossier-scroll > .rules-box";
        const vh = window.innerHeight || root.clientHeight;
        const offscreen = $$(selector).filter(node => {
            const rect = node.getBoundingClientRect();
            return rect.height > 0 && (rect.top > vh * 0.94 || rect.bottom < 0);
        });
        if (!offscreen.length)
            return;
        const observer = new IntersectionObserver((entries, obs) => {
            let order = 0;
            for (const entry of entries) {
                if (!entry.isIntersecting)
                    continue;
                const node = entry.target;
                node.style.setProperty("--fx-stagger", Math.min(order++, 5) * 42 + "ms");
                node.classList.add("is-revealed");
                obs.unobserve(node);
            }
        }, { root: null, rootMargin: "0px 0px -5% 0px", threshold: 0.06 });
        for (const node of offscreen) {
            node.classList.add("fx-reveal");
            observer.observe(node);
        }
    }
    /* -----------------------------------------------------------------------
       14. Étincelles sur les copies de codes, exports et PV archivés
       ----------------------------------------------------------------------- */
    function initCopySparkles() {
        document.addEventListener("click", event => {
            if (reduced.matches || !(event.target instanceof Element))
                return;
            const button = event.target.closest("#pnCopyGeneratedCodeBtn, .pn-generated-code-list button:not(.revoke), .pn-admin-report-list button, .btn-export");
            if (!button || button.disabled)
                return;
            sparkBurst(button, 10, 0.9);
            haptic(6);
        });
    }
    /* -----------------------------------------------------------------------
       15. Tiroir mobile : retour haptique à l'ouverture / fermeture
       ----------------------------------------------------------------------- */
    function initDrawerFx() {
        const panel = $("#dossierPanel");
        if (!panel)
            return;
        let wasOpen = panel.classList.contains("open");
        new MutationObserver(() => {
            const open = panel.classList.contains("open");
            if (open === wasOpen)
                return;
            wasOpen = open;
            haptic(open ? 10 : 5);
        }).observe(panel, { attributes: true, attributeFilter: ["class"] });
    }
    initScrollFx();
    initSkyFx();
    initParallax();
    initCursorGlow();
    initRipples();
    initSpotlights();
    initTilt();
    initCounters();
    initCountBadges();
    initRowFx();
    initSearchFx();
    initPvFx();
    initAuthFx();
    initScrollReveal();
    initCopySparkles();
    initDrawerFx();
})();
