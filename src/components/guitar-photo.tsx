"use client";
import React from "react";
import { COLORS, SHAPES, detectShape } from "./guitar-data";

export function GuitarPhoto({
                                brand,
                                model,
                                finish,
                                category,
                                large = false,
                            }: {
    brand: string;
    model: string;
    finish?: string;
    category?: string;
    large?: boolean;
}) {
    const [c1, c2] = (finish && COLORS[finish]) || ["#0f5e63", "#1b8a8f"];
    const key = detectShape(brand, model, category);
    const spec = SHAPES[key] || SHAPES.strat;
    const gid = `g-${brand}-${model}-${large ? "lg" : "sm"}`.replace(/[^a-zA-Z0-9]/g, "");
    const isLight = /white|blonde|natural|butterscotch|seafoam|sonic|yellow/i.test(finish || "");
    const pgFill = key === "sg" ? "#141416" : key === "jaguar" || key === "mustang" ? "#6b1d18" : isLight ? "#18181b" : "#f4f4f5";
    const isBass = key === "bass";
    const isWarlock = key === "warlock";
    const isSG = key === "sg";

    const h = React.createElement;
    const neckStart = 156;
    const neckLen = isBass ? 214 : 196;
    const headStart = neckStart + neckLen;

    const children: React.ReactNode[] = [
        h(
            "defs",
            { key: "defs" },
            h(
                "radialGradient",
                { id: gid, cx: "36%", cy: "44%", r: "68%" },
                h("stop", { offset: "0%", stopColor: c2 }),
                h("stop", { offset: "100%", stopColor: c1 })
            )
        ),
        h("path", {
            key: "body",
            d: spec.body,
            fill: `url(#${gid})`,
            stroke: spec.hole ? "#e5c185" : "rgba(255,255,255,0.28)",
            strokeWidth: spec.hole ? "2" : "1.5",
        }),
    ];

    if (isSG) {
        children.push(
            h("rect", { key: "sg-strap", x: "31", y: "75", width: "4", height: "6", rx: "1", fill: "#d4d4d8" }),
            h("path", {
                key: "sg-bevel",
                d: "M 64 26 C 32 26, 30 130, 64 130 C 90 130, 104 112, 126 112 C 146 112, 158 118, 170 112",
                fill: "none",
                stroke: "rgba(255,255,255,0.16)",
                strokeWidth: "2",
            }),
            h("circle", { key: "sg-jack", cx: "48", cy: "104", r: "2.5", fill: "#d4d4d8", stroke: "#18181b", strokeWidth: "1" }),
            h("circle", { key: "sg-sw", cx: "88", cy: "112", r: "4.2", fill: "#18181b", stroke: "#d4d4d8", strokeWidth: "1" }),
            h("circle", { key: "sg-swc", cx: "88", cy: "112", r: "1.6", fill: "#f4f4f5" })
        );
        Array.of([56, 100], [72, 104], [54, 118], [70, 122]).forEach((pt, idx) => {
            children.push(
                h("circle", {
                    key: "sg-k-" + idx,
                    cx: String(pt[0]),
                    cy: String(pt[1]),
                    r: "4.2",
                    fill: "#18181b",
                    stroke: "#d4d4d8",
                    strokeWidth: "1.1",
                }),
                h("circle", {
                    key: "sg-kc-" + idx,
                    cx: String(pt[0]),
                    cy: String(pt[1]),
                    r: "2",
                    fill: "#a1a1aa",
                })
            );
        });
    }

    if (isWarlock) {
        children.push(
            h("path", {
                key: "wl-fl1",
                d: "M 34 47 L 82 20 C 96 42, 76 58, 64 78 C 76 98, 96 114, 82 136 L 34 109 L 66 90 L 66 66 Z",
                fill: "#dc2626",
                opacity: "0.75",
            }),
            h("path", {
                key: "wl-fl2",
                d: "M 118 56 L 166 50 L 146 66 L 146 90 L 166 106 L 118 100 C 128 86, 128 70, 118 56 Z",
                fill: "#dc2626",
                opacity: "0.68",
            }),
            h("circle", { key: "k1", cx: "82", cy: "110", r: "3.2", fill: "#09090b", stroke: "#71717a", strokeWidth: "0.8" }),
            h("circle", { key: "k2", cx: "102", cy: "116", r: "3.2", fill: "#09090b", stroke: "#71717a", strokeWidth: "0.8" }),
            h("circle", { key: "k3", cx: "120", cy: "106", r: "2.8", fill: "#09090b", stroke: "#71717a", strokeWidth: "0.8" })
        );
    }

    if (spec.pg) {
        children.push(
            h("path", {
                key: "pg",
                d: spec.pg,
                fill: pgFill,
                stroke: isSG ? "#e4e4e7" : "none",
                strokeWidth: isSG ? "1.1" : "0",
                opacity: "0.95",
            })
        );
    }

    if (key === "es335") {
        children.push(
            h("path", { key: "f1", d: "M 88 38 C 104 34, 122 36, 134 40", stroke: "#09090b", strokeWidth: "3", strokeLinecap: "round", fill: "none" }),
            h("path", { key: "f2", d: "M 88 118 C 104 122, 122 120, 134 116", stroke: "#09090b", strokeWidth: "3", strokeLinecap: "round", fill: "none" })
        );
    }

    if (spec.hole) {
        children.push(
            h("circle", { key: "sh", cx: "146", cy: "78", r: "17", fill: "#18120e", stroke: "#e5c185", strokeWidth: "2" }),
            h("rect", { key: "ab", x: "82", y: "58", width: "8", height: "40", rx: "2", fill: "#291d16" })
        );
    }

    children.push(
        h("rect", {
            key: "neck",
            x: String(neckStart),
            y: isBass ? "71" : "72",
            width: String(neckLen),
            height: isBass ? "14" : "12",
            rx: "1.5",
            fill: "#4a2e1b",
            stroke: isSG ? "#e4e4e7" : "#26160c",
            strokeWidth: isSG ? "0.7" : "0.8",
        })
    );
    const fretCount = isBass ? 20 : 22;
    for (let i = 1; i <= fretCount; i++) {
        const fx = (neckStart + (neckLen * i) / (fretCount + 1)).toFixed(1);
        children.push(
            h("line", {
                key: "fr-" + i,
                x1: fx,
                y1: isBass ? "71.5" : "72.5",
                x2: fx,
                y2: isBass ? "84.5" : "83.5",
                stroke: "rgba(228,228,231,0.55)",
                strokeWidth: "0.75",
            })
        );
    }

    Array.of(3, 5, 7, 9, 12, 15, 17, 19, 21).forEach((fret) => {
        const mx = (neckStart + (neckLen * (fret - 0.5)) / (fretCount + 1)).toFixed(1);
        if (fret === 12) {
            children.push(
                h("circle", { key: "m12a", cx: mx, cy: "75.5", r: "1.3", fill: "#e4e4e7" }),
                h("circle", { key: "m12b", cx: mx, cy: "80.5", r: "1.3", fill: "#e4e4e7" })
            );
        } else {
            children.push(h("circle", { key: "m-" + fret, cx: mx, cy: "78", r: "1.4", fill: "#e4e4e7" }));
        }
    });

    children.push(
        h("rect", {
            key: "nut",
            x: String(headStart - 1),
            y: isBass ? "71" : "72",
            width: "2.5",
            height: isBass ? "14" : "12",
            fill: "#f4f4f5",
        })
    );

    if (isWarlock) {
        Array.of(10, 21, 32).forEach((offset, i) => {
            const tx = headStart + offset;
            children.push(
                h("rect", { key: "wts-" + i, x: String(tx - 1), y: "59", width: "2", height: "7", fill: "#18181b" }),
                h("ellipse", { key: "wtk-" + i, cx: String(tx), cy: "58", rx: "3.2", ry: "2", fill: "#09090b", stroke: "#71717a", strokeWidth: "0.7" }),
                h("rect", { key: "wbs-" + i, x: String(tx - 1), y: "90", width: "2", height: "7", fill: "#18181b" }),
                h("ellipse", { key: "wbk-" + i, cx: String(tx), cy: "98", rx: "3.2", ry: "2", fill: "#09090b", stroke: "#71717a", strokeWidth: "0.7" })
            );
        });
        children.push(
            h("path", {
                key: "head-widow",
                d: `M ${headStart} 72 L ${headStart + 8} 61 L ${headStart + 18} 65 L ${headStart + 30} 63 L ${headStart + 44} 58 L ${headStart + 34} 71 C ${headStart + 28} 75, ${headStart + 28} 81, ${headStart + 34} 85 L ${headStart + 44} 98 L ${headStart + 30} 93 L ${headStart + 18} 91 L ${headStart + 8} 95 L ${headStart} 84 Z`,
                fill: "#141416",
                stroke: "#dc2626",
                strokeWidth: "1.1",
            })
        );
    } else if (isSG || key === "lespaul" || key === "es335") {
        Array.of(12, 23, 34).forEach((offset, i) => {
            const tx = headStart + offset;
            children.push(
                h("rect", { key: "gts-" + i, x: String(tx - 1), y: "58", width: "2", height: "7", fill: "#d4d4d8" }),
                h("ellipse", { key: "gtk-" + i, cx: String(tx), cy: "57", rx: "3.4", ry: "2.1", fill: "#f4f4f5", stroke: "#71717a", strokeWidth: "0.7" }),
                h("rect", { key: "gbs-" + i, x: String(tx - 1), y: "91", width: "2", height: "7", fill: "#d4d4d8" }),
                h("ellipse", { key: "gbk-" + i, cx: String(tx), cy: "99", rx: "3.4", ry: "2.1", fill: "#f4f4f5", stroke: "#71717a", strokeWidth: "0.7" })
            );
        });
        children.push(
            h("path", {
                key: "head-gibson",
                d: `M ${headStart} 71 L ${headStart + 8} 63 L ${headStart + 42} 62 C ${headStart + 45} 68, ${headStart + 42} 74, ${headStart + 40} 78 C ${headStart + 42} 82, ${headStart + 45} 88, ${headStart + 42} 94 L ${headStart + 8} 93 L ${headStart} 85 Z`,
                fill: "#141416",
                stroke: "rgba(255,255,255,0.25)",
                strokeWidth: "0.9",
            }),
            h("path", {
                key: "truss-bell",
                d: `M ${headStart + 2} 74 C ${headStart + 8} 74, ${headStart + 11} 76, ${headStart + 14} 78 C ${headStart + 11} 80, ${headStart + 8} 82, ${headStart + 2} 82 Z`,
                fill: "#27272a",
                stroke: "#a1a1aa",
                strokeWidth: "0.5",
            })
        );
    } else {
        const tunerCount = isBass ? 4 : 6;
        for (let i = 0; i < tunerCount; i++) {
            const tx = headStart + 7 + i * (isBass ? 9 : 6.2);
            const ty = 67 - i * 0.9;
            children.push(
                h("rect", { key: "ts-" + i, x: tx.toFixed(1), y: (ty - 4).toFixed(1), width: "1.8", height: "5", fill: "#d4d4d8" }),
                h("ellipse", { key: "tk-" + i, cx: (tx + 0.9).toFixed(1), cy: (ty - 4.5).toFixed(1), rx: "2.6", ry: "1.7", fill: "#e4e4e7", stroke: "#52525b", strokeWidth: "0.6" })
            );
        }
        children.push(
            h("path", {
                key: "head",
                d: `M ${headStart} 71 L ${headStart + 44} 64 L ${headStart + 48} 88 L ${headStart} 85 Z`,
                fill: "#241710",
                stroke: "rgba(255,255,255,0.18)",
                strokeWidth: "0.8",
            })
        );
    }

    if (!spec.hole) {
        children.push(
            h("rect", { key: "br", x: "86", y: "59", width: "7", height: "38", rx: "2.5", fill: isWarlock ? "#18181b" : "#e4e4e7", stroke: "#71717a", strokeWidth: "0.8" }),
            h("rect", { key: "p1", x: "105", y: "58", width: "14", height: "40", rx: "2", fill: "#141416", stroke: "#71717a", strokeWidth: "0.9" }),
            h("rect", { key: "p2", x: "136", y: "58", width: "14", height: "40", rx: "2", fill: "#141416", stroke: "#71717a", strokeWidth: "0.9" })
        );
        for (let s = 0; s < 6; s++) {
            const py = (63 + s * 6).toFixed(1);
            children.push(
                h("circle", { key: "p90a-" + s, cx: "112", cy: py, r: "1.1", fill: "#d4d4d8" }),
                h("circle", { key: "p90b-" + s, cx: "143", cy: py, r: "1.1", fill: "#d4d4d8" })
            );
        }
    }

    const is3x3 = isWarlock || isSG || key === "lespaul" || key === "es335";
    const stringCount = isBass ? 4 : 6;
    for (let s = 0; s < stringCount; s++) {
        const sy = ((isBass ? 73.5 : 73.2) + s * (isBass ? 3 : 1.9)).toFixed(1);
        const endX = (is3x3 ? headStart + 12 + (s % 3) * 11 : headStart + 7 + s * (isBass ? 9 : 6.2)).toFixed(1);
        const endY = (is3x3 ? (s < 3 ? 64 : 92) : 67 - s * 0.9).toFixed(1);
        children.push(
            h("polyline", {
                key: "str-" + s,
                points: `89,${sy} ${headStart},${sy} ${endX},${endY}`,
                fill: "none",
                stroke: "rgba(244,244,245,0.65)",
                strokeWidth: s < 3 ? "0.85" : "0.6",
            })
        );
    }

    return h(
        "div",
        {
            style: {
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: large ? "24px" : "14px",
                position: "relative",
                zIndex: 2,
            },
        },
        h(
            "svg",
            {
                viewBox: "0 0 430 156",
                style: {
                    width: "100%",
                    height: "100%",
                    maxHeight: large ? "340px" : "136px",
                    filter: "drop-shadow(0 14px 24px rgba(0,0,0,0.8))",
                },
            },
            ...children
        )
    );
}
