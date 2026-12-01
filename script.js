/* =========================================================
   DAFTAR VIDEO PORTFOLIO
   ---------------------------------------------------------
   Cukup edit bagian ini untuk menambah, mengganti, atau
   menghapus video. Jumlah "X VIDEOS" di kartu dan nomor
   01, 02, 03 terhitung otomatis.

   Ada 3 jenis isian:

   1) Video yang diputar langsung di portfolio
      (file .mp4 di GitHub atau di Cloudflare R2):
      {
          src: "assets/videos/nama-video.mp4",
          poster: "assets/posters/nama-video.jpg",   // opsional
          title: "JUDUL SINGKAT"                       // opsional
      }

   2) Video TikTok / Instagram (dibuka di tab baru):
      {
          link: "https://www.tiktok.com/@akun/video/123",
          image: "assets/images/gambar-sampul.jpg",
          title: "JUDUL SINGKAT",
          desc: "Keterangan singkat (opsional)."
      }

   3) Video YouTube (dibuka di tab baru):
      {
          youtube: "ID_VIDEO",        // bagian setelah watch?v=
          title: "JUDUL SINGKAT"
      }

   Jangan lupa tanda koma di antara setiap { ... }.
========================================================= */

const PORTFOLIO_VIDEOS = {

    /* ---------- 01 — SHORT FORM ---------- */
    short: [

        { src: "assets/videos/short/short-01.mp4", poster: "assets/posters/short/short-01.jpg", title: "SHORT FORM 01" },
        { src: "assets/videos/short/short-02.mp4", poster: "assets/posters/short/short-02.jpg", title: "SHORT FORM 02" },
        { src: "assets/videos/short/short-03.mp4", poster: "assets/posters/short/short-03.jpg", title: "SHORT FORM 03" },
        { src: "assets/videos/short/short-04.mp4", poster: "assets/posters/short/short-04.jpg", title: "SHORT FORM 04" },
        { src: "assets/videos/short/short-05.mp4", poster: "assets/posters/short/short-05.jpg", title: "SHORT FORM 05" },
        { src: "assets/videos/short/short-06.mp4", poster: "assets/posters/short/short-06.jpg", title: "SHORT FORM 06" },
        { src: "assets/videos/short/short-07.mp4", poster: "assets/posters/short/short-07.jpg", title: "SHORT FORM 07" },
        { src: "assets/videos/short/short-08.mp4", poster: "assets/posters/short/short-08.jpg", title: "SHORT FORM 08" },
        { src: "assets/videos/short/short-09.mp4", poster: "assets/posters/short/short-09.jpg", title: "SHORT FORM 09" },
        { src: "assets/videos/short/short-10.mp4", poster: "assets/posters/short/short-10.jpg", title: "SHORT FORM 10" },
        { src: "assets/videos/short/short-11.mp4", poster: "assets/posters/short/short-11.jpg", title: "SHORT FORM 11" },
        { src: "assets/videos/short/short-12.mp4", poster: "assets/posters/short/short-12.jpg", title: "SHORT FORM 12" },
        { src: "assets/videos/short/short-13.mp4", poster: "assets/posters/short/short-13.jpg", title: "SHORT FORM 13" },
        { src: "assets/videos/short/short-14.mp4", poster: "assets/posters/short/short-14.jpg", title: "SHORT FORM 14" },

        {
            link: "https://www.tiktok.com/@lux_frame1/video/7673145643053157639",
            image: "assets/images/luxury.jpg",
            title: "FASHION — 852K+ VIEWS",
            desc: "This fashion video reached 852K+ views on TikTok. Click to watch."
        },

        {
            link: "https://vt.tiktok.com/ZSqRQqtVa/",
            image: "assets/images/interior.jpeg",
            title: "PROPERTY — 40K+ VIEWS",
            desc: "This property design video reached 40K+ views on TikTok. Click to watch."
        }

    ],

    /* ---------- 02 — LONG FORM ---------- */
    long: [

        { src: "assets/videos/long/long-01.mp4", poster: "assets/posters/long/long-01.jpg", title: "TRAVEL VLOG" },

        {
            youtube: "WAfKqEUP4uI",
            title: "EVENT — DEKLARASI YAKUZA SALATIGA"
        }

    ],

    /* ---------- 03 — CINEMATIC ---------- */
    cinematic: [

        { src: "assets/videos/cinematic/cinematic-01.mp4", poster: "assets/posters/cinematic/cinematic-01.jpg", title: "CINEMATIC 01" },
        { src: "assets/videos/cinematic/cinematic-02.mp4", poster: "assets/posters/cinematic/cinematic-02.jpg", title: "CINEMATIC 02" },
        { src: "assets/videos/cinematic/cinematic-03.mp4", poster: "assets/posters/cinematic/cinematic-03.jpg", title: "CINEMATIC 03" },
        { src: "assets/videos/cinematic/cinematic-04.mp4", poster: "assets/posters/cinematic/cinematic-04.jpg", title: "CINEMATIC 04" },
        { src: "assets/videos/cinematic/cinematic-05.mp4", poster: "assets/posters/cinematic/cinematic-05.jpg", title: "CINEMATIC 05" },
        { src: "assets/videos/cinematic/cinematic-06.mp4", poster: "assets/posters/cinematic/cinematic-06.jpg", title: "CINEMATIC 06" }

    ],

    /* ---------- 04 — AUTOMOTIVE ---------- */
    automotive: [

        { src: "assets/videos/automotive/automotive-01.mp4", poster: "assets/posters/automotive/automotive-01.jpg", title: "AUTOMOTIVE 01" },
        { src: "assets/videos/automotive/automotive-02.mp4", poster: "assets/posters/automotive/automotive-02.jpg", title: "AUTOMOTIVE 02" },
        { src: "assets/videos/automotive/automotive-03.mp4", poster: "assets/posters/automotive/automotive-03.jpg", title: "AUTOMOTIVE 03" },
        { src: "assets/videos/automotive/automotive-04.mp4", poster: "assets/posters/automotive/automotive-04.jpg", title: "AUTOMOTIVE 04" },
        { src: "assets/videos/automotive/automotive-05.mp4", poster: "assets/posters/automotive/automotive-05.jpg", title: "AUTOMOTIVE 05" },
        { src: "assets/videos/automotive/automotive-06.mp4", poster: "assets/posters/automotive/automotive-06.jpg", title: "AUTOMOTIVE 06" },
        { src: "assets/videos/automotive/automotive-07.mp4", poster: "assets/posters/automotive/automotive-07.jpg", title: "AUTOMOTIVE 07" }

    ]

};


document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       NAVBAR
    ===================================================== */

    const navbar = document.querySelector(".navbar");

    if (navbar) {
        window.addEventListener("scroll", () => {

            if (window.scrollY > 40) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }

        });
    }


    /* =====================================================
       REVEAL ANIMATION
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".project-card, .about-content, .skills-grid, .results-content, .contact-content, .section-heading, .footer-brand"
    );

    const revealObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });


    /* =====================================================
       STAT COUNT-UP
    ===================================================== */

    const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    const counters =
        document.querySelectorAll(
            ".stat strong, .big-result strong"
        );


    function animateCounter(element) {

        const original =
            element.dataset.target;

        const match =
            original.match(/^([\d,.]+)(.*)$/);

        if (!match) return;

        const target =
            parseFloat(match[1].replace(/,/g, ""));

        const suffix = match[2];

        const useComma =
            match[1].includes(",");

        const duration = 1600;

        const start = performance.now();


        function frame(now) {

            const progress =
                Math.min((now - start) / duration, 1);

            const eased =
                1 - Math.pow(1 - progress, 3);

            const value =
                Math.round(target * eased);

            element.textContent =
                (useComma
                    ? value.toLocaleString("en-US")
                    : value) + suffix;

            if (progress < 1) {

                requestAnimationFrame(frame);

            } else {

                element.textContent = original;

            }

        }

        requestAnimationFrame(frame);

    }


    if (!prefersReducedMotion) {

        const counterObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            animateCounter(entry.target);

                            counterObserver.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.6
                }
            );

        counters.forEach((counter) => {

            const original =
                counter.textContent.trim();

            const match =
                original.match(/^([\d,.]+)(.*)$/);

            if (!match) return;

            counter.dataset.target = original;

            counter.textContent = "0" + match[2];

            counterObserver.observe(counter);

        });

    }


    /* =====================================================
       MESH WAVE BACKGROUND
    ===================================================== */

    function createMesh(section) {

        const canvas =
            document.createElement("canvas");

        canvas.className = "mesh-canvas";

        canvas.setAttribute("aria-hidden", "true");

        section.prepend(canvas);


        const context =
            canvas.getContext("2d");

        if (!context) return;

        const pixelRatio =
            Math.min(window.devicePixelRatio || 1, 2);

        let width = 0;
        let height = 0;
        let running = false;
        let frameId = null;


        function resize() {

            const rect =
                canvas.getBoundingClientRect();

            width = rect.width;
            height = rect.height;

            canvas.width = width * pixelRatio;
            canvas.height = height * pixelRatio;

            context.setTransform(
                pixelRatio, 0, 0,
                pixelRatio, 0, 0
            );

        }


        function pointY(u, v, t) {

            const wave =
                Math.sin(u * 6 + t * 2 + v * 3) *
                    Math.cos(v * 4 - t) * 0.5 +
                Math.sin(u * 3 - t + v * 2) * 0.5;

            return (
                height * (0.18 + v * 0.62) +
                wave * height * 0.13 * (0.4 + v)
            );

        }


        function draw(time) {

            const t = time * 0.00025;

            const rows = 22;
            const cols = 64;

            context.clearRect(0, 0, width, height);

            context.lineWidth = 0.7;


            /*
             * Garis horizontal
             */

            for (let j = 0; j < rows; j++) {

                const v = j / (rows - 1);

                context.beginPath();

                for (let i = 0; i <= cols; i++) {

                    const u = i / cols;

                    const x = u * width;

                    const y = pointY(u, v, t);

                    if (i === 0) {
                        context.moveTo(x, y);
                    } else {
                        context.lineTo(x, y);
                    }

                }

                context.strokeStyle =
                    `rgba(255, 255, 255, ${0.05 + v * 0.13})`;

                context.stroke();

            }


            /*
             * Garis vertikal tipis
             */

            context.strokeStyle =
                "rgba(255, 255, 255, 0.045)";

            for (let i = 0; i <= cols; i += 4) {

                const u = i / cols;

                context.beginPath();

                for (let j = 0; j < rows; j++) {

                    const v = j / (rows - 1);

                    const x = u * width;

                    const y = pointY(u, v, t);

                    if (j === 0) {
                        context.moveTo(x, y);
                    } else {
                        context.lineTo(x, y);
                    }

                }

                context.stroke();

            }


            /*
             * Pudarkan tepi agar berbentuk organik
             */

            context.globalCompositeOperation =
                "destination-in";

            const gradient =
                context.createRadialGradient(
                    width * 0.5, height * 0.5, 0,
                    width * 0.5, height * 0.5,
                    Math.max(width, height) * 0.55
                );

            gradient.addColorStop(0, "rgba(0, 0, 0, 1)");
            gradient.addColorStop(0.6, "rgba(0, 0, 0, 0.6)");
            gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

            context.fillStyle = gradient;

            context.fillRect(0, 0, width, height);

            context.globalCompositeOperation =
                "source-over";

        }


        function loop(time) {

            draw(time);

            if (running) {
                frameId = requestAnimationFrame(loop);
            }

        }


        resize();

        draw(0);

        canvas.classList.add("ready");


        window.addEventListener("resize", () => {

            resize();

            draw(performance.now());

        });


        if (prefersReducedMotion) return;


        /*
         * Animasi hanya berjalan saat terlihat.
         */

        new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting && !running) {

                    running = true;

                    frameId = requestAnimationFrame(loop);

                } else if (!entry.isIntersecting && running) {

                    running = false;

                    cancelAnimationFrame(frameId);

                }

            });

        }).observe(canvas);

    }


    document
        .querySelectorAll(".hero, .results, .contact")
        .forEach(createMesh);


    /* =====================================================
       HERO PARALLAX
    ===================================================== */

    const heroImage = document.querySelector(".hero-image img");

    const canHover =
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (heroImage && canHover && !prefersReducedMotion) {

        document.addEventListener("mousemove", (event) => {

            const x =
                (event.clientX / window.innerWidth - 0.5) * 5;

            const y =
                (event.clientY / window.innerHeight - 0.5) * 5;

            heroImage.style.transform =
                `scale(1.02) translate(${x}px, ${y}px)`;

        });

    }


    /* =====================================================
       PROJECT IMAGE HOVER
    ===================================================== */

    const projectImages =
        document.querySelectorAll(".project-media img");

    projectImages.forEach((image) => {

        const parent =
            image.closest(".project-media");

        if (!parent) return;

        parent.addEventListener("mouseenter", () => {

            image.style.transform = "scale(1.04)";

        });

        parent.addEventListener("mouseleave", () => {

            image.style.transform = "scale(1)";

        });

    });


    /* =====================================================
       SHOWCASE — DIBANGUN DARI videos.js
    ===================================================== */

    const VIDEO_DATA =
        typeof PORTFOLIO_VIDEOS === "object" ? PORTFOLIO_VIDEOS : {};

    const escapeHTML = (text) =>
        String(text ?? "").replace(/[&<>"']/g, (c) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[c]);

    const pad = (n) => String(n).padStart(2, "0");


    function buildCard(item, index, label) {

        const number = pad(index + 1);
        const title = escapeHTML(item.title || `${label} ${number}`);
        const card = document.createElement("button");

        card.type = "button";
        card.className = "showcase-card";

        let media = "";
        let action = "WATCH VIDEO";
        let desc = "";

        if (item.src) {

            card.dataset.video = item.src;

            media = `<video src="${escapeHTML(item.src)}"${item.poster ? ` poster="${escapeHTML(item.poster)}"` : ""} muted loop playsinline preload="none"></video>`;

        } else if (item.youtube) {

            card.dataset.youtube = item.youtube;

            const thumb = item.image || `https://i.ytimg.com/vi/${encodeURIComponent(item.youtube)}/hqdefault.jpg`;

            media = `<img src="${escapeHTML(thumb)}" alt="${title}" loading="lazy">`;
            action = "WATCH ON YOUTUBE ↗";

        } else if (item.link) {

            card.dataset.link = item.link;

            media = item.image
                ? `<img src="${escapeHTML(item.image)}" alt="${title}" loading="lazy">`
                : "";
            action = /tiktok/i.test(item.link) ? "WATCH ON TIKTOK ↗" : "OPEN VIDEO ↗";
        }

        if (item.desc) {
            desc = `<span class="showcase-desc">${escapeHTML(item.desc)}</span>`;
        }

        card.innerHTML = `
            ${media}
            <div class="showcase-overlay"></div>
            <span class="showcase-number">${number}</span>
            <div class="showcase-info">
                <strong>${action}</strong>
                ${desc}
                <small>${title}</small>
            </div>`;

        return card;
    }


    const showcaseModals =
        document.querySelectorAll(".showcase-modal[data-showcase]");

    showcaseModals.forEach((modal) => {

        const key = modal.dataset.showcase;
        const items = Array.isArray(VIDEO_DATA[key]) ? VIDEO_DATA[key] : [];
        const grid = modal.querySelector(".showcase-grid");
        const label = (modal.querySelector(".showcase-heading span")?.textContent || "VIDEO").trim();

        if (grid) {

            if (items.length) {
                items.forEach((item, i) => grid.appendChild(buildCard(item, i, label)));
            } else {
                grid.innerHTML = `<p class="showcase-empty">COMING SOON</p>`;
            }
        }

        document
            .querySelectorAll(`[data-count="${key}"]`)
            .forEach((el) => {
                el.textContent = items.length === 1 ? "1 VIDEO" : `${items.length} VIDEOS`;
            });
    });


    /* =====================================================
       SHOWCASE OPEN / CLOSE
    ===================================================== */

    function playVisible(modal) {

        modal.querySelectorAll(".showcase-card video").forEach((video) => {

            const rect = video.getBoundingClientRect();

            if (rect.top < window.innerHeight && rect.bottom > 0) {
                video.play().catch(() => {});
            }
        });
    }


    function openShowcase(modal) {

        if (!modal) return;

        modal.classList.add("active");

        document.body.classList.add("video-open");

        modal.querySelectorAll(".showcase-card video").forEach((video) => {
            video.muted = true;
            video.pause();
        });

        setTimeout(() => playVisible(modal), 100);
    }


    function closeShowcase(modal) {

        if (!modal) return;

        modal.querySelectorAll(".showcase-card video").forEach((video) => video.pause());

        modal.classList.remove("active");

        document.body.classList.remove("video-open");
    }


    document.querySelectorAll(".showcase-trigger").forEach((trigger) => {

        trigger.addEventListener("click", (event) => {

            event.preventDefault();

            openShowcase(
                document.querySelector(`.showcase-modal[data-showcase="${trigger.dataset.showcase}"]`)
            );
        });
    });


    showcaseModals.forEach((modal) => {

        modal.querySelector(".showcase-modal-close")
            ?.addEventListener("click", () => closeShowcase(modal));

        modal.addEventListener("click", (event) => {
            if (event.target === modal) closeShowcase(modal);
        });
    });


    /* =====================================================
       PREVIEW: HANYA VIDEO YANG TERLIHAT YANG PLAY
    ===================================================== */

    const previewObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            const video = entry.target;
            const modal = video.closest(".showcase-modal");

            if (!modal || !modal.classList.contains("active")) {
                video.pause();
                return;
            }

            if (entry.isIntersecting) {
                video.muted = true;
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        });

    }, { threshold: 0.25 });


    document.querySelectorAll(".showcase-card video").forEach((video) => {

        video.muted = true;
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");

        previewObserver.observe(video);
    });


    /* =====================================================
       SHOWCASE CARD → FULLSCREEN VIDEO / TAB BARU
    ===================================================== */

    const fullscreenModal = document.getElementById("fullscreenVideoModal");
    const fullscreenVideo = document.getElementById("fullscreenVideo");
    const fullscreenClose = document.getElementById("fullscreenVideoClose");

    let previousShowcaseModal = null;


    document.querySelectorAll(".showcase-card").forEach((card) => {

        card.addEventListener("click", (event) => {

            event.preventDefault();
            event.stopPropagation();

            const { video, youtube, link } = card.dataset;

            if (youtube || link) {

                window.open(
                    link || `https://www.youtube.com/watch?v=${youtube}`,
                    "_blank",
                    "noopener"
                );

                return;
            }

            if (!video) return;

            const parentModal = card.closest(".showcase-modal");

            if (parentModal) {

                previousShowcaseModal = parentModal;

                parentModal.querySelectorAll(".showcase-card video").forEach((v) => v.pause());
            }

            openFullscreenVideo(video);
        });
    });


    function openFullscreenVideo(videoSource) {

        if (!fullscreenModal || !fullscreenVideo || !videoSource) return;

        fullscreenVideo.pause();
        fullscreenVideo.removeAttribute("src");
        fullscreenVideo.load();

        fullscreenVideo.src = videoSource;

        fullscreenModal.classList.add("active");

        document.body.classList.add("video-open");

        fullscreenVideo.addEventListener("loadedmetadata", () => {
            fullscreenVideo.play().catch(() => {});
        }, { once: true });
    }


    function closeFullscreenVideo() {

        if (!fullscreenModal || !fullscreenVideo) return;

        fullscreenVideo.pause();
        fullscreenVideo.currentTime = 0;
        fullscreenVideo.removeAttribute("src");
        fullscreenVideo.load();

        fullscreenModal.classList.remove("active");

        if (previousShowcaseModal) {

            const returnedModal = previousShowcaseModal;

            previousShowcaseModal = null;

            returnedModal.classList.add("active");

            document.body.classList.add("video-open");

            setTimeout(() => playVisible(returnedModal), 150);

        } else {

            document.body.classList.remove("video-open");
        }
    }


    fullscreenClose?.addEventListener("click", (event) => {

        event.preventDefault();
        event.stopPropagation();

        closeFullscreenVideo();
    });


    fullscreenModal?.addEventListener("click", (event) => {
        if (event.target === fullscreenModal) closeFullscreenVideo();
    });


    /* =====================================================
       ESC KEY
    ===================================================== */

    document.addEventListener("keydown", (event) => {

        if (event.key !== "Escape") return;

        if (fullscreenModal?.classList.contains("active")) {
            closeFullscreenVideo();
            return;
        }

        const activeShowcase =
            document.querySelector(".showcase-modal.active");

        if (activeShowcase) closeShowcase(activeShowcase);
    });

});
