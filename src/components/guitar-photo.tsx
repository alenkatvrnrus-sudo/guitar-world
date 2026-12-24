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
    const [c1, c2] = (finish && COLORS[finish]) || ["#991b1b", "#ef4444"];
    const key = detectShape(brand, model, category);
    const spec = SHAPES[key] || SHAPES.strat;
    const gid = `g-${brand}-${model}-${large ? "lg" : "sm"}`.replace(/[^a-zA-Z0-9]/g, "");
    const isLight = /white|blonde|natural|butterscotch|seafoam|sonic|yellow/i.test(finish || "");
    const pgFill = key === "jaguar" || key === "mustang" ? "#6b1d18" : isLight ? "#18181b" : "#f4f4f5";
    const isBass = key === "bass";
    const isWarlock = key === "warlock";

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
                { id: gid, cx: "35%", cy: "45%", r: "68%" },
                h("stop", { offset: "0%", stopColor: c2 }),
                h("stop", { offset: "100%", stopColor: c1 })
            )
        ),
        h("path", {
            key: "body",
            d: spec.body,
            fill: `url(#${gid})`,
            stroke: spec.hole ? "#e5c185" : "rgba(255,255,255,0.26)",
            strokeWidth: spec.hole ? "2" : "1.5",
        }),
    ];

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
        children.push(h("path", { key: "pg", d: spec.pg, fill: pgFill, opacity: "0.9" }));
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
            stroke: "#26160c",
            strokeWidth: "0.8",
        })
    );

    const fretCount = isBass ? 20 : 24;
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
            }),
            h("path", {
                key: "truss",
                d: `M ${headStart + 2} 75 L ${headStart + 13} 78 L ${headStart + 2} 81 Z`,
                fill: "#27272a",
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
            h("rect", { key: "br", x: "83", y: "59", width: "9", height: "38", rx: "1.5", fill: isWarlock ? "#18181b" : "#d4d4d8", stroke: "#71717a", strokeWidth: "0.8" }),
            h("rect", { key: "p1", x: "108", y: "60", width: "12", height: "36", rx: "2", fill: "#18181b", stroke: "#a1a1aa", strokeWidth: "1" }),
            h("rect", { key: "p2", x: "134", y: "60", width: "12", height: "36", rx: "2", fill: "#18181b", stroke: "#a1a1aa", strokeWidth: "1" })
        );
        for (let s = 0; s < 6; s++) {
            const py = (64 + s * 5.6).toFixed(1);
            children.push(
                h("circle", { key: "pa-" + s, cx: "112", cy: py, r: "1", fill: "#d4d4d8" }),
                h("circle", { key: "pb-" + s, cx: "116", cy: py, r: "1", fill: "#d4d4d8" }),
                h("circle", { key: "pc-" + s, cx: "138", cy: py, r: "1", fill: "#d4d4d8" }),
                h("circle", { key: "pd-" + s, cx: "142", cy: py, r: "1", fill: "#d4d4d8" })
            );
        }
    }

    const stringCount = isBass ? 4 : 6;
    for (let s = 0; s < stringCount; s++) {
        const sy = ((isBass ? 73.5 : 73.2) + s * (isBass ? 3 : 1.9)).toFixed(1);
        const endX = (isWarlock ? headStart + 10 + (s % 3) * 11 : headStart + 7 + s * (isBass ? 9 : 6.2)).toFixed(1);
        const endY = (isWarlock ? (s < 3 ? 63 : 93) : 67 - s * 0.9).toFixed(1);
        children.push(
            h("polyline", {
                key: "str-" + s,
                points: `87,${sy} ${headStart},${sy} ${endX},${endY}`,
                fill: "none",
                stroke: "rgba(244,244,245,0.62)",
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
