/**
 * =========================================================================
 * DIAGRAMS.JS — MODULE VẼ ĐỒ THỊ & GIẢN ĐỒ HÓA HỌC THPT (JSXGRAPH)
 * Hỗ trợ 3 khối 10 • 11 • 12 (nạp lười & co giãn mượt trên điện thoại)
 * =========================================================================
 */
(function () {
    "use strict";

    const DIAGRAM_RENDERERS = {
        /* ===== HÓA HỌC 10 ===== */

        /* Hình 1 (Hóa 10): Giản đồ biến thiên enthalpy phản ứng tỏa nhiệt A + B -> C */
        "hoa10_enthalpy_exo": {
            box: [-1.1, 315, 10.6, -30],
            width: 480,
            height: 295,
            isBBT: true,
            caption: "Giản đồ biến thiên enthalpy chuẩn của phản ứng A(g) + B(g) → C(g)",
            render(board) {
                // Trục tung (Năng lượng / Enthalpy) & Trục hoành (Tiến trình phản ứng)
                board.create("arrow", [[0, 0], [10.0, 0]], { strokeColor: "#334155", strokeWidth: 1.7, fixed: true });
                board.create("arrow", [[0, 0], [0, 300]], { strokeColor: "#334155", strokeWidth: 1.7, fixed: true });
                board.create("text", [6.8, -18, "<i>Tiến trình phản ứng</i>"], { fontSize: 13.5, color: "#334155", fixed: true });
                board.create("text", [0.25, 292, "<b><i>H</i> (kJ)</b>"], { fontSize: 13.5, color: "#0f172a", fixed: true });

                // Đường mức chất đầu H1 = 250 kJ
                board.create("segment", [[0.8, 250], [3.8, 250]], { strokeColor: "#1d4ed8", strokeWidth: 3.2, fixed: true });
                board.create("segment", [[0, 250], [0.8, 250]], { strokeColor: "#94a3b8", strokeWidth: 1.3, dash: 2, fixed: true });
                board.create("text", [-0.95, 250, "<b>250</b>"], { fontSize: 13, color: "#1d4ed8", fixed: true });
                board.create("text", [1.05, 267, "<b>Chất đầu: A(g) + B(g)</b>"], { fontSize: 13, color: "#1d4ed8", fixed: true });

                // Đường mức sản phẩm H2 = 110 kJ
                board.create("segment", [[6.0, 110], [9.2, 110]], { strokeColor: "#059669", strokeWidth: 3.2, fixed: true });
                board.create("segment", [[0, 110], [6.0, 110]], { strokeColor: "#94a3b8", strokeWidth: 1.3, dash: 2, fixed: true });
                board.create("text", [-0.95, 110, "<b>110</b>"], { fontSize: 13, color: "#059669", fixed: true });
                board.create("text", [6.35, 127, "<b>Sản phẩm: C(g)</b>"], { fontSize: 13, color: "#059669", fixed: true });

                // Đường nối chuyển tiếp
                board.create("segment", [[3.8, 250], [6.0, 110]], { strokeColor: "#64748b", strokeWidth: 1.6, dash: 2, fixed: true });

                // Mũi tên chỉ biến thiên enthalpy Delta H đi xuống (tỏa nhiệt)
                board.create("arrow", [[4.85, 248], [4.85, 114]], { strokeColor: "#dc2626", strokeWidth: 2.6, fixed: true });
                board.create("segment", [[3.8, 250], [5.15, 250]], { strokeColor: "#cbd5e1", strokeWidth: 1.2, dash: 2, fixed: true });
                board.create("text", [5.1, 185, "<b>Δ<sub>r</sub>H°<sub>298</sub> = ?</b>"], { fontSize: 14, color: "#dc2626", fixed: true });
                board.create("text", [-0.45, -14, "0"], { fontSize: 12.5, color: "#475569", fixed: true });
            }
        },

        /* Hình 2 (Hóa 10): Đồ thị tốc độ phản ứng Mg + HCl (2 đường cong) */
        "hoa10_rate_curve": {
            box: [-1.1, 74, 11.2, -10],
            width: 490,
            height: 285,
            isBBT: true,
            caption: "Đồ thị thể tích khí H₂ sinh ra theo thời gian trong hai thí nghiệm (1) và (2)",
            render(board) {
                [2, 4, 6, 8, 10].forEach(xv => {
                    board.create("segment", [[xv, 0], [xv, 66]], { strokeColor: "#e2e8f0", strokeWidth: 1, dash: 2, fixed: true });
                    board.create("text", [xv - 0.15, -5.5, String(xv)], { fontSize: 12.5, color: "#475569", fixed: true });
                });
                [20, 40, 60].forEach(yv => {
                    board.create("segment", [[0, yv], [10.4, yv]], { strokeColor: "#e2e8f0", strokeWidth: 1, dash: 2, fixed: true });
                    board.create("text", [-0.85, yv, String(yv)], { fontSize: 12.5, color: "#475569", fixed: true });
                });

                board.create("arrow", [[0, 0], [10.8, 0]], { strokeColor: "#334155", strokeWidth: 1.7, fixed: true });
                board.create("arrow", [[0, 0], [0, 70]], { strokeColor: "#334155", strokeWidth: 1.7, fixed: true });
                board.create("text", [7.8, -8.5, "<i>Thời gian t (phút)</i>"], { fontSize: 12.5, color: "#334155", fixed: true });
                board.create("text", [0.25, 68, "<b>V(H₂) (mL)</b>"], { fontSize: 13, color: "#0f172a", fixed: true });
                board.create("text", [-0.45, -5, "0"], { fontSize: 12.5, color: "#475569", fixed: true });

                // Đường (1): nhanh hơn, đạt 60 mL sớm (~3.5 phút)
                board.create("functiongraph", [
                    x => x <= 3.5 ? 60 * (1 - Math.pow(1 - x / 3.5, 2.2)) : 60,
                    0, 10
                ], { strokeColor: "#dc2626", strokeWidth: 2.8, fixed: true });
                board.create("text", [1.55, 53, "<b>Đường (1)</b>"], { fontSize: 13.5, color: "#dc2626", fixed: true });

                // Đường (2): chậm hơn, đạt 60 mL muộn (~8 phút)
                board.create("functiongraph", [
                    x => x <= 8 ? 60 * (1 - Math.pow(1 - x / 8, 2.0)) : 60,
                    0, 10
                ], { strokeColor: "#2563eb", strokeWidth: 2.6, dash: 0, fixed: true });
                board.create("text", [4.8, 43, "<b>Đường (2)</b>"], { fontSize: 13.5, color: "#2563eb", fixed: true });
            }
        },

        /* ===== HÓA HỌC 11 ===== */

        /* Hình 3 (Hóa 11): Đồ thị nồng độ đạt cân bằng N2 + 3H2 <=> 2NH3 */
        "hoa11_equilibrium_curve": {
            box: [-1.1, 2.35, 8.6, -0.35],
            width: 500,
            height: 295,
            isBBT: true,
            caption: "Biến thiên nồng độ các chất theo thời gian trong hệ N₂ + 3H₂ ⇌ 2NH₃",
            render(board) {
                [1, 2, 3, 4, 5, 6, 7].forEach(xv => {
                    board.create("segment", [[xv, 0], [xv, 2.15]], { strokeColor: "#e2e8f0", strokeWidth: 1, dash: 2, fixed: true });
                    board.create("text", [xv - 0.1, -0.16, String(xv)], { fontSize: 12.5, color: "#475569", fixed: true });
                });
                [0.5, 1.0, 1.5, 2.0].forEach(yv => {
                    board.create("segment", [[0, yv], [7.8, yv]], { strokeColor: "#e2e8f0", strokeWidth: 1, dash: 2, fixed: true });
                    board.create("text", [-0.85, yv, yv.toFixed(1).replace(".", ",")], { fontSize: 12.5, color: "#475569", fixed: true });
                });

                board.create("arrow", [[0, 0], [8.2, 0]], { strokeColor: "#334155", strokeWidth: 1.7, fixed: true });
                board.create("arrow", [[0, 0], [0, 2.25]], { strokeColor: "#334155", strokeWidth: 1.7, fixed: true });
                board.create("text", [5.7, -0.28, "<i>Thời gian t (phút)</i>"], { fontSize: 12.5, color: "#334155", fixed: true });
                board.create("text", [0.18, 2.2, "<b>Nồng độ (M)</b>"], { fontSize: 13, color: "#0f172a", fixed: true });
                board.create("text", [-0.38, -0.14, "0"], { fontSize: 12.5, color: "#475569", fixed: true });

                // Đường đánh dấu thời điểm cân bằng t = 4 phút
                board.create("segment", [[4, 0], [4, 2.15]], { strokeColor: "#f59e0b", strokeWidth: 1.8, dash: 3, fixed: true });

                // H2: giảm từ 2.0 xuống 1.1 ở t = 4 rồi không đổi
                board.create("functiongraph", [
                    x => x <= 4 ? 1.1 + 0.9 * Math.pow(1 - x / 4, 2) : 1.1,
                    0, 7.6
                ], { strokeColor: "#2563eb", strokeWidth: 2.6, fixed: true });
                board.create("text", [6.2, 1.2, "<b>H₂</b>"], { fontSize: 13.5, color: "#2563eb", fixed: true });

                // N2: giảm từ 1.0 xuống 0.7 ở t = 4 rồi không đổi
                board.create("functiongraph", [
                    x => x <= 4 ? 0.7 + 0.3 * Math.pow(1 - x / 4, 2) : 0.7,
                    0, 7.6
                ], { strokeColor: "#0f766e", strokeWidth: 2.6, fixed: true });
                board.create("text", [6.2, 0.8, "<b>N₂</b>"], { fontSize: 13.5, color: "#0f766e", fixed: true });

                // NH3: tăng từ 0 lên 0.6 ở t = 4 rồi không đổi
                board.create("functiongraph", [
                    x => x <= 4 ? 0.6 * (1 - Math.pow(1 - x / 4, 2)) : 0.6,
                    0, 7.6
                ], { strokeColor: "#dc2626", strokeWidth: 2.8, fixed: true });
                board.create("text", [6.2, 0.45, "<b>NH₃</b>"], { fontSize: 13.5, color: "#dc2626", fixed: true });
            }
        },

        /* Hình 4 (Hóa 11): Đường cong chuẩn độ 20 mL HCl 0.1M bằng NaOH 0.1M */
        "hoa11_titration_curve": {
            box: [-5.5, 15.2, 43, -2.2],
            width: 500,
            height: 295,
            isBBT: true,
            caption: "Đường cong chuẩn độ 20 mL dung dịch HCl bằng dung dịch chuẩn NaOH 0,1 M",
            render(board) {
                [10, 20, 30, 40].forEach(xv => {
                    board.create("segment", [[xv, 0], [xv, 14]], { strokeColor: "#e2e8f0", strokeWidth: 1, dash: 2, fixed: true });
                    board.create("text", [xv - 1.3, -1.0, String(xv)], { fontSize: 12.5, color: "#475569", fixed: true });
                });
                [2, 4, 7, 10, 12, 14].forEach(yv => {
                    board.create("segment", [[0, yv], [40.5, yv]], { strokeColor: yv === 7 ? "#cbd5e1" : "#e2e8f0", strokeWidth: yv === 7 ? 1.3 : 1, dash: 2, fixed: true });
                    board.create("text", [-3.8, yv, String(yv)], { fontSize: 12.5, color: yv === 7 ? "#dc2626" : "#475569", fixed: true });
                });

                board.create("arrow", [[0, 0], [42, 0]], { strokeColor: "#334155", strokeWidth: 1.7, fixed: true });
                board.create("arrow", [[0, 0], [0, 14.8]], { strokeColor: "#334155", strokeWidth: 1.7, fixed: true });
                board.create("text", [25, -1.8, "<i>V(NaOH) (mL)</i>"], { fontSize: 12.5, color: "#334155", fixed: true });
                board.create("text", [1.0, 14.4, "<b>pH</b>"], { fontSize: 13.5, color: "#0f172a", fixed: true });
                board.create("text", [-2.2, -0.9, "0"], { fontSize: 12.5, color: "#475569", fixed: true });

                // Hàm đường cong chuẩn độ mạnh-mạnh (HCl 0.1M 20mL + NaOH 0.1M V mL)
                board.create("functiongraph", [
                    v => {
                        if (Math.abs(v - 20) < 0.02) return 7;
                        if (v < 20) {
                            const h = (0.1 * (20 - v)) / (20 + v);
                            return Math.min(6.9, -Math.log10(Math.max(h, 1e-7)));
                        }
                        const oh = (0.1 * (v - 20)) / (20 + v);
                        return Math.max(7.1, 14 + Math.log10(Math.max(oh, 1e-7)));
                    },
                    0, 40
                ], { strokeColor: "#1d4ed8", strokeWidth: 2.8, fixed: true });

                // Đánh dấu điểm tương đương (20; 7)
                board.create("segment", [[20, 0], [20, 7]], { strokeColor: "#dc2626", strokeWidth: 1.6, dash: 3, fixed: true });
                board.create("segment", [[0, 7], [20, 7]], { strokeColor: "#dc2626", strokeWidth: 1.6, dash: 3, fixed: true });
                board.create("point", [20, 7], { size: 4.5, fillColor: "#dc2626", strokeColor: "#dc2626", name: "", fixed: true });
                board.create("text", [21.5, 7.2, "<b>Điểm tương đương (pH = 7)</b>"], { fontSize: 12.5, color: "#dc2626", fixed: true });
            }
        },

        /* ===== HÓA HỌC 12 ===== */

        /* Hình 5 (Hóa 12): Giản đồ thế điện cực chuẩn pin Galvani Zn - Cu */
        "hoa12_galvanic_cell": {
            box: [-1.6, 0.72, 10.4, -1.08],
            width: 490,
            height: 295,
            isBBT: true,
            caption: "Giản đồ thế điện cực chuẩn E° (V) của hai cặp oxi hóa – khử Zn²⁺/Zn và Cu²⁺/Cu",
            render(board) {
                // Trục thế điện cực E° (V)
                board.create("arrow", [[1.2, -1.0], [1.2, 0.66]], { strokeColor: "#334155", strokeWidth: 1.8, fixed: true });
                board.create("text", [0.15, 0.6, "<b>E° (V)</b>"], { fontSize: 13.5, color: "#0f172a", fixed: true });

                // Mốc 0 V (điện cực hydrogen chuẩn)
                board.create("segment", [[0.95, 0], [9.6, 0]], { strokeColor: "#94a3b8", strokeWidth: 1.3, dash: 2, fixed: true });
                board.create("text", [-0.6, 0.02, "0,00"], { fontSize: 12.5, color: "#475569", fixed: true });
                board.create("text", [6.6, 0.06, "<i>2H⁺/H₂ (0,00 V)</i>"], { fontSize: 12, color: "#64748b", fixed: true });

                // Mức Cu2+/Cu (+0,34 V) - Cathode (+)
                board.create("segment", [[1.2, 0.34], [5.8, 0.34]], { strokeColor: "#dc2626", strokeWidth: 3.4, fixed: true });
                board.create("text", [-0.95, 0.34, "<b>+0,34</b>"], { fontSize: 13, color: "#dc2626", fixed: true });
                board.create("text", [2.1, 0.44, "<b>Cathode (+): Cu²⁺/Cu</b>"], { fontSize: 13.5, color: "#dc2626", fixed: true });

                // Mức Zn2+/Zn (-0,76 V) - Anode (-)
                board.create("segment", [[1.2, -0.76], [5.8, -0.76]], { strokeColor: "#1d4ed8", strokeWidth: 3.4, fixed: true });
                board.create("text", [-0.95, -0.76, "<b>−0,76</b>"], { fontSize: 13, color: "#1d4ed8", fixed: true });
                board.create("text", [2.1, -0.89, "<b>Anode (−): Zn²⁺/Zn</b>"], { fontSize: 13.5, color: "#1d4ed8", fixed: true });

                // Mũi tên hai đầu chỉ E°pin
                board.create("segment", [[5.8, 0.34], [7.2, 0.34]], { strokeColor: "#cbd5e1", strokeWidth: 1.2, dash: 2, fixed: true });
                board.create("segment", [[5.8, -0.76], [7.2, -0.76]], { strokeColor: "#cbd5e1", strokeWidth: 1.2, dash: 2, fixed: true });
                board.create("arrow", [[6.4, -0.74], [6.4, 0.32]], { strokeColor: "#059669", strokeWidth: 2.6, firstArrow: { type: 2, size: 6 }, lastArrow: { type: 2, size: 6 }, fixed: true });
                board.create("text", [6.75, -0.22, "<b>E°<sub>pin</sub> = ?</b>"], { fontSize: 14.5, color: "#059669", fixed: true });
            }
        },

        /* Hình 6 (Hóa 12): Đồ thị số mol khí thoát ra khi điện phân dung dịch CuSO4 */
        "hoa12_electrolysis_curve": {
            box: [-1.1, 1.32, 9.2, -0.24],
            width: 500,
            height: 285,
            isBBT: true,
            caption: "Đồ thị tổng số mol khí thoát ra ở hai điện cực theo thời gian điện phân dung dịch CuSO₄",
            render(board) {
                [2, 4, 6, 8].forEach(xv => {
                    board.create("segment", [[xv, 0], [xv, 1.18]], { strokeColor: "#e2e8f0", strokeWidth: 1, dash: 2, fixed: true });
                });
                [0.25, 0.5, 0.75, 1.0].forEach(yv => {
                    board.create("segment", [[0, yv], [8.4, yv]], { strokeColor: "#e2e8f0", strokeWidth: 1, dash: 2, fixed: true });
                    board.create("text", [-0.95, yv, yv.toFixed(2).replace(".", ",")], { fontSize: 12, color: "#475569", fixed: true });
                });

                board.create("arrow", [[0, 0], [8.8, 0]], { strokeColor: "#334155", strokeWidth: 1.7, fixed: true });
                board.create("arrow", [[0, 0], [0, 1.25]], { strokeColor: "#334155", strokeWidth: 1.7, fixed: true });
                board.create("text", [6.4, -0.17, "<i>Thời gian t</i>"], { fontSize: 12.5, color: "#334155", fixed: true });
                board.create("text", [0.22, 1.2, "<b>n<sub>khí</sub> (mol)</b>"], { fontSize: 13, color: "#0f172a", fixed: true });
                board.create("text", [-0.38, -0.1, "0"], { fontSize: 12.5, color: "#475569", fixed: true });

                // Đoạn 1: 0 -> t1 = 4, hệ số góc nhỏ (chỉ có O2 ở anode: 0 -> 0.25)
                board.create("segment", [[0, 0], [4, 0.25]], { strokeColor: "#1d4ed8", strokeWidth: 3.0, fixed: true });
                // Đoạn 2: t1 = 4 -> 8, hệ số góc gấp 3 lần (có cả H2 và O2: 0.25 -> 1.00)
                board.create("segment", [[4, 0.25], [8, 1.00]], { strokeColor: "#dc2626", strokeWidth: 3.0, fixed: true });

                // Điểm gãy khúc tại t1 = 4
                board.create("segment", [[4, 0], [4, 0.25]], { strokeColor: "#f59e0b", strokeWidth: 1.6, dash: 3, fixed: true });
                board.create("point", [4, 0.25], { size: 4.5, fillColor: "#dc2626", strokeColor: "#dc2626", name: "", fixed: true });
                board.create("text", [3.85, -0.11, "<b><i>t</i>₁</b>"], { fontSize: 13.5, color: "#dc2626", fixed: true });

                board.create("text", [1.0, 0.24, "<b>Giai đoạn 1</b>"], { fontSize: 12.5, color: "#1d4ed8", fixed: true });
                board.create("text", [4.8, 0.85, "<b>Giai đoạn 2 (độ dốc gấp 3)</b>"], { fontSize: 12.5, color: "#dc2626", fixed: true });
            }
        }
    };

    const renderedDiagrams = {};
    const activeBoards = [];
    let jsxLoading = false;
    let jsxLoaded = false;
    const jsxCallbacks = [];

    function ensureJsxGraphLoaded(cb) {
        if (jsxLoaded && typeof window.JXG !== "undefined") { cb(); return; }
        jsxCallbacks.push(cb);
        if (jsxLoading) return;
        jsxLoading = true;

        if (!document.getElementById("jsxgraph-css")) {
            const link = document.createElement("link");
            link.id = "jsxgraph-css";
            link.rel = "stylesheet";
            link.href = "https://cdn.jsdelivr.net/npm/jsxgraph@1.8.0/distrib/jsxgraph.css";
            document.head.appendChild(link);
        }
        const sc = document.createElement("script");
        sc.src = "https://cdn.jsdelivr.net/npm/jsxgraph@1.8.0/distrib/jsxgraphcore.js";
        sc.async = true;
        sc.onload = () => {
            jsxLoaded = true;
            jsxLoading = false;
            while (jsxCallbacks.length) {
                const fn = jsxCallbacks.shift();
                try { fn(); } catch (e) { console.error(e); }
            }
        };
        sc.onerror = () => { jsxLoading = false; };
        document.head.appendChild(sc);
    }

    function destroyAllBoards() {
        while (activeBoards.length) {
            const b = activeBoards.pop();
            try { if (window.JXG && b) JXG.JSXGraph.freeBoard(b); } catch (e) {}
        }
        Object.keys(renderedDiagrams).forEach(k => delete renderedDiagrams[k]);
    }

    function applyResponsiveDiagramHeight(el, cfg) {
        if (!el || !cfg) return;
        const baseW = cfg.width || 480;
        const baseH = cfg.height || 290;
        const parentW = (el.parentElement && el.parentElement.clientWidth) ? (el.parentElement.clientWidth - 20) : 0;
        const cw = parentW > 0 ? Math.min(baseW, parentW) : Math.min(baseW, el.clientWidth || baseW);
        const targetH = cw < baseW ? Math.max(175, Math.round(baseH * (cw / baseW))) : baseH;
        el.style.width = cw + "px";
        el.style.height = targetH + "px";
    }

    function ensureDiagramRendered(q, onTypeset) {
        if (!q || !q.diagramId || !DIAGRAM_RENDERERS[q.diagramId]) return;
        const jxgDomId = "jxg-" + q.id;
        const el = document.getElementById(jxgDomId);
        if (!el || el.offsetParent === null) return;
        const cfg = DIAGRAM_RENDERERS[q.diagramId];
        applyResponsiveDiagramHeight(el, cfg);
        if (renderedDiagrams[q.id]) {
            try {
                const board = renderedDiagrams[q.id];
                if (board && typeof board.resizeContainer === "function") {
                    board.resizeContainer(el.clientWidth, el.clientHeight);
                }
            } catch (e) {}
            return;
        }
        ensureJsxGraphLoaded(() => {
            const target = document.getElementById(jxgDomId);
            if (!target || target.offsetParent === null || renderedDiagrams[q.id]) return;
            applyResponsiveDiagramHeight(target, cfg);
            try {
                const board = JXG.JSXGraph.initBoard(jxgDomId, {
                    boundingbox: cfg.box,
                    keepaspectratio: !cfg.isBBT,
                    axis: false,
                    showNavigation: false,
                    showCopyright: false,
                    pan: { enabled: false },
                    zoom: { enabled: false },
                    drag: { enabled: false },
                    browserPan: true
                });
                cfg.render(board);
                activeBoards.push(board);
                renderedDiagrams[q.id] = board;
                if (typeof onTypeset === "function") onTypeset([target]);
            } catch (e) {
                console.error("Lỗi khi vẽ đồ thị JSXGraph cho " + jxgDomId, e);
            }
        });
    }

    function getConfig(diagramId) {
        return diagramId ? (DIAGRAM_RENDERERS[diagramId] || null) : null;
    }

    function register(diagramId, def) {
        if (diagramId && def) DIAGRAM_RENDERERS[diagramId] = def;
    }

    window.ExamDiagrams = {
        RENDERERS: DIAGRAM_RENDERERS,
        getConfig,
        register,
        destroyAllBoards,
        applyResponsiveDiagramHeight,
        ensureDiagramRendered
    };
})();
