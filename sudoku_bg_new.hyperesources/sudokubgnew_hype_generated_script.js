(function () {
    (function m() {
        function k(a, b, c, d) {
            var e = !1;
            null == window[a] &&
                (null == window[b]
                    ? ((window[b] = []),
                        window[b].push(m),
                        (a = document.getElementsByTagName("head")[0]),
                        (b = document.createElement("script")),
                        (e = l),
                        false == !0 && (e = ""),
                        (b.type = "text/javascript"),
                        "" != d &&
                        ((b.integrity = d), b.setAttribute("crossorigin", "anonymous")),
                        (b.src = e + "/" + c),
                        a.appendChild(b))
                    : window[b].push(m),
                    (e = !0));
            return e;
        }
        var l = "sudoku_bg_new.hyperesources",
            f = "sudoku_bg_new",
            g = "sudokubgnew_hype_container";
        if (false == !1)
            try {
                for (
                    var c = document.getElementsByTagName("script"), a = 0;
                    a < c.length;
                    a++
                ) {
                    var d = c[a].src,
                        b =
                            null != d
                                ? d.indexOf("/sudokubgnew_hype_generated_script.js")
                                : -1;
                    if (-1 != b) {
                        l = d.substr(0, b);
                        break;
                    }
                }
            } catch (p) { }
        c =
            null == navigator.userAgentData &&
            navigator.userAgent.match(/MSIE (\d+\.\d+)/);
        c = parseFloat(c && c[1]) || null;
        d =
            !0 == (null != window.HYPE_786F || null != window.HYPE_dtl_786F) ||
            true == !0 ||
            (null != c && 10 > c);
        a = !0 == d ? "HYPE-786.full.min.js" : "HYPE-786.thin.min.js";
        c = !0 == d ? "F" : "T";
        d = d ? "" : "";
        if (
            false == !1 &&
            ((a = k("HYPE_786" + c, "HYPE_dtl_786" + c, a, d)),
                false == !0 &&
                (a =
                    a ||
                    k("HYPE_w_786", "HYPE_wdtl_786", "HYPE-786.waypoints.min.js", "")),
                false == !0 &&
                (a = a || k("Matter", "HYPE_pdtl_786", "HYPE-786.physics.min.js", "")),
                a)
        )
            return;
        d = window.HYPE.documents;
        if (null != d[f]) {
            b = 1;
            a = f;
            do f = "" + a + "-" + b++;
            while (null != d[f]);
            for (
                var e = document.getElementsByTagName("div"), b = !1, a = 0;
                a < e.length;
                a++
            )
                if (e[a].id == g && null == e[a].getAttribute("HYP_dn")) {
                    var b = 1,
                        h = g;
                    do g = "" + h + "-" + b++;
                    while (null != document.getElementById(g));
                    e[a].id = g;
                    b = !0;
                    break;
                }
            if (!1 == b) return;
        }
        b = [];
        b = [];
        e = {};
        h = {};
        for (a = 0; a < b.length; a++)
            try {
                ((h[b[a].identifier] = b[a].name),
                    (e[b[a].name] = eval("(function(){return " + b[a].source + "})();")));
            } catch (n) {
                (window.console && window.console.log(n),
                    (e[b[a].name] = function () { }));
            }
        c = new window["HYPE_786" + c](
            f,
            g,
            {
                3: { p: 1, n: "upscaled_2x_L-grass%20%281%29.png", g: "31", t: "@1x" },
                "-2": { n: "blank.gif" },
                4: { p: 1, n: "01-beach%20%281%29.png", g: "33", t: "@1x" },
                0: { p: 1, n: "upscaled_2x_R-leaf%20%281%29.png", g: "25", t: "@1x" },
                5: { p: 1, n: "clouds.svg", g: "56", t: "image/svg+xml" },
                1: { p: 1, n: "upscaled_2x_L-R-tree%20%281%29.png", g: "27", t: "@1x" },
                "-1": { n: "PIE.htc" },
                2: { p: 1, n: "upscaled_2x_L-L-tree%20%281%29.png", g: "29", t: "@1x" },
            },
            l,
            [],
            e,
            [{ n: "Untitled Scene", o: "1", X: [0] }],
            [
                {
                    o: "3",
                    p: "600px",
                    a: 100,
                    Y: 900,
                    Z: 1600,
                    b: 100,
                    cA: false,
                    c: "#FFF",
                    L: [],
                    bY: 1,
                    d: 900,
                    U: {},
                    T: {
                        kTimelineDefaultIdentifier: {
                            q: false,
                            z: 5.03,
                            i: "kTimelineDefaultIdentifier",
                            n: "Main Timeline",
                            a: [
                                { f: "b", y: 0, z: 1, i: "f", e: 155, s: 166, o: "81" },
                                { f: "b", y: 0.03, z: 1.22, i: "f", e: -3, s: 0, o: "83" },
                                { f: "b", y: 0.09, z: 0.3, i: "f", e: -5, s: 0, o: "78" },
                                { f: "c", y: 1, z: 1, i: "f", e: 166, s: 155, o: "81" },
                                { f: "c", y: 1.09, z: 1.14, i: "f", e: 2, s: -5, o: "78" },
                                { f: "c", y: 1.25, z: 1.17, i: "f", e: 1, s: -3, o: "83" },
                                { f: "p", y: 2, z: 1, i: "f", e: 166, s: 166, o: "81" },
                                { f: "c", y: 2.23, z: 1.06, i: "f", e: 0, s: 2, o: "78" },
                                { f: "p", y: 3, z: 1, i: "f", e: 155, s: 166, o: "81" },
                                { f: "c", y: 3.12, z: 1.21, i: "f", e: 0, s: 1, o: "83" },
                                { y: 3.29, i: "f", s: 0, z: 0, o: "78", f: "c" },
                                { f: "c", y: 4, z: 1, i: "f", e: 166, s: 155, o: "81" },
                                { y: 5, i: "f", s: 166, z: 0, o: "81", f: "b" },
                                {
                                    f: "c",
                                    p: 2,
                                    y: 5.03,
                                    z: 0,
                                    i: "ActionHandler",
                                    s: {
                                        a: [
                                            {
                                                b: "kTimelineDefaultIdentifier",
                                                p: 3,
                                                z: false,
                                                symbolOid: "2",
                                            },
                                        ],
                                    },
                                    o: "kTimelineDefaultIdentifier",
                                },
                                { y: 5.03, i: "f", s: 0, z: 0, o: "83", f: "c" },
                            ],
                            f: 30,
                            b: [],
                        },
                    },
                    bZ: 180,
                    O: [
                        "81",
                        "84",
                        "80",
                        "77",
                        "86",
                        "85",
                        "89",
                        "83",
                        "78",
                        "87",
                        "79",
                        "82",
                        "88",
                    ],
                    n: "Untitled Layout",
                    _: 0,
                    v: {
                        84: {
                            c: 1002,
                            bS: 319,
                            d: 1606,
                            I: "Solid",
                            J: "Solid",
                            K: "Solid",
                            L: "Solid",
                            M: 1,
                            N: 1,
                            A: "#D8DDE4",
                            j: "absolute",
                            x: "visible",
                            B: "#D8DDE4",
                            O: 1,
                            P: 1,
                            C: "#D8DDE4",
                            z: 1,
                            l: 0,
                            D: "#D8DDE4",
                            m: "#40E2E6",
                            k: "div",
                            n: "#2E6DBC",
                            a: -54,
                            b: 0,
                        },
                        89: {
                            x: "visible",
                            k: "div",
                            c: 900,
                            d: 984,
                            z: 6,
                            a: 0,
                            bS: 63,
                            j: "absolute",
                            b: 481,
                        },
                        80: {
                            x: "visible",
                            k: "div",
                            c: 900,
                            d: 454,
                            z: 16,
                            a: 0,
                            bS: 438,
                            j: "absolute",
                            b: 0,
                        },
                        79: {
                            h: "33",
                            p: "no-repeat",
                            x: "visible",
                            a: 52,
                            q: "100% 100%",
                            b: 6,
                            j: "absolute",
                            r: "inline",
                            z: 1,
                            bS: 415,
                            bF: "87",
                            d: 508,
                            dB: "img",
                            k: "div",
                            c: 1572,
                        },
                        85: {
                            h: "56",
                            p: "no-repeat",
                            x: "visible",
                            a: -112,
                            dB: "img",
                            q: "100% 100%",
                            j: "absolute",
                            r: "inline",
                            z: 1,
                            bF: "86",
                            b: 234,
                            d: 1162,
                            k: "div",
                            c: 1162,
                        },
                        81: {
                            bR: 0,
                            h: "25",
                            p: "no-repeat",
                            x: "visible",
                            a: -208,
                            q: "100% 100%",
                            tY: 1,
                            j: "absolute",
                            r: "inline",
                            bF: "80",
                            b: -431,
                            z: 1,
                            d: 433,
                            dB: "img",
                            k: "div",
                            c: 416,
                            f: 166,
                            tX: 0.48,
                        },
                        86: {
                            x: "visible",
                            k: "div",
                            c: 900,
                            d: 1600,
                            z: 2,
                            a: 0,
                            bS: 447,
                            j: "absolute",
                            b: 0,
                        },
                        82: {
                            h: "31",
                            p: "no-repeat",
                            x: "visible",
                            a: 190,
                            dB: "img",
                            q: "100% 100%",
                            j: "absolute",
                            r: "inline",
                            z: 4,
                            bF: "87",
                            b: 249,
                            d: 347,
                            k: "div",
                            c: 716,
                        },
                        87: {
                            x: "visible",
                            k: "div",
                            c: 1624,
                            d: 508,
                            z: 5,
                            a: -484,
                            bS: 415,
                            j: "absolute",
                            b: 1092,
                        },
                        77: {
                            x: "visible",
                            k: "div",
                            c: 900,
                            d: 1600,
                            z: 12,
                            r: "inline",
                            a: 0,
                            bS: 411,
                            j: "absolute",
                            b: 0,
                        },
                        83: {
                            h: "27",
                            p: "no-repeat",
                            x: "visible",
                            tY: 0.96,
                            q: "100% 100%",
                            a: -92,
                            j: "absolute",
                            r: "inline",
                            bS: 447,
                            bF: "89",
                            b: 30,
                            d: 984,
                            z: 1,
                            dB: "img",
                            k: "div",
                            c: 812,
                            f: 0,
                            tX: 0.05,
                        },
                        88: {
                            x: "visible",
                            a: 456,
                            b: 274,
                            j: "absolute",
                            bF: "87",
                            z: 2,
                            dC: {
                                path: [
                                    [144, 0, 144, 0, 20, 0, 20, 0],
                                    [20, 0, 20, 0, 0, 52, 0, 52],
                                    [0, 52, 0, 52, 144, 52, 144, 52],
                                    [144, 52, 144, 52, 144, 0, 144, 0],
                                ],
                                closed: true,
                            },
                            k: "div",
                            d: 52,
                            c: 144,
                            dD: 0,
                            dE: "#D8DDE4",
                            g: "#93A41A",
                        },
                        78: {
                            h: "29",
                            p: "no-repeat",
                            x: "visible",
                            tY: 0.93,
                            q: "100% 100%",
                            b: 946,
                            a: 572,
                            r: "inline",
                            j: "absolute",
                            bF: "77",
                            z: 2,
                            d: 695,
                            dB: "img",
                            k: "div",
                            c: 468,
                            f: 0,
                            tX: 0.45,
                        },
                    },
                },
            ],
            {},
            h,
            { p: { p: 0, q: [[0, 0, 0.25, 0.46, 0.45, 0.94, 1, 1]] } },
            null,
            false,
            false,
            -1,
            true,
            true,
            false,
            true,
            true,
        );
        d[f] = c.API;
        document.getElementById(g).setAttribute("HYP_dn", f);
        c.z_o(this.body);
    })();
})();
