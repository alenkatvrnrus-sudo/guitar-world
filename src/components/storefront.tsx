"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Search, GitCompareArrows, Guitar, ArrowUpRight } from "lucide-react";
import { products, money, type Product } from "@/lib/products";
import { GuitarPhoto } from "@/components/guitar-photo";

function read(key: string): string[] {
    if (typeof window === "undefined") return [];
    try {
        return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
        return [];
    }
}

export default function Storefront() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("featured");
    const [favorites, setFavorites] = useState<string[]>([]);
    const [cart, setCart] = useState<string[]>([]);
    const [compare, setCompare] = useState<string[]>([]);

    useEffect(() => {
        setFavorites(read("gw-favorites"));
        setCart(read("gw-cart"));
        setCompare(read("gw-compare"));
    }, []);

    const save = (key: string, values: string[]) => localStorage.setItem(key, JSON.stringify(values));

    const toggle = (id: string, key: "favorites" | "compare") => {
        const current = key === "favorites" ? favorites : compare;
        const next = current.includes(id)
            ? current.filter((x) => x !== id)
            : [...current, ...(key === "compare" && current.length >= 4 ? [] : [id])];
        if (key === "favorites") {
            setFavorites(next);
        } else {
            setCompare(next);
        }
        save(key === "favorites" ? "gw-favorites" : "gw-compare", next);
    };

    const filtered = useMemo(() => {
        let a = products.filter((p) => {
            const matchCat =
                category === "All"
                    ? true
                    : category === "Favorites"
                        ? favorites.includes(p.id)
                        : p.category === category;
            const matchQuery = `${p.brand} ${p.model} ${p.finish} ${p.tags.join(" ")}`
                .toLowerCase()
                .includes(query.toLowerCase());
            return matchCat && matchQuery;
        });
        if (sort === "low") a = [...a].sort((x, y) => x.price - y.price);
        if (sort === "high") a = [...a].sort((x, y) => y.price - x.price);
        return a;
    }, [query, category, sort, favorites]);

    const add = (id: string) => {
        const next = [...cart, id];
        setCart(next);
        save("gw-cart", next);
    };

    const h = React.createElement;
    return h(
        "main",
        null,
        h(
            "section",
            { className: "hero" },
            h(
                "div",
                { className: "hero-copy" },
                h("span", { className: "eyebrow" }, "THE ULTIMATE GUITAR EXPERIENCE"),
                h("h1", null, "FIND YOUR", h("br"), h("em", null, "PERFECT SOUND.")),
                h("p", null, "Discover iconic instruments. Shape your sound. Build your own guitar universe."),
                h(
                    "div",
                    { className: "hero-actions" },
                    h("a", { className: "btn primary", href: "#catalog" }, "EXPLORE THE CATALOG ", h(ArrowUpRight, { size: 16 })),
                    h(Link, { className: "btn ghost", href: "/guitar-lab" }, "ENTER GUITAR LAB")
                ),
                h("div", { className: "hero-note" }, h("span", { className: "live-dot" }), " A new world for guitar people")
            ),
            h(
                "div",
                { className: "hero-art" },
                h("div", { className: "hero-glow" }),
                h("div", { className: "guitar-mark" }, "✳"),
                h("div", { className: "hero-label" }, "BUILT AROUND", h("br"), "YOUR SOUND")
            )
        ),
        h(
            "section",
            { className: "ticker" },
            h("span", null, "GUITARS"),
            h("b", null, "✳"),
            h("span", null, "GEAR"),
            h("b", null, "✳"),
            h("span", null, "YOUR SOUND"),
            h("b", null, "✳"),
            h("span", null, "GUITAR LAB"),
            h("b", null, "✳"),
            h("span", null, "GUITAR AI")
        ),
        h(
            "section",
            { className: "section", id: "catalog" },
            h(
                "div",
                { className: "section-head" },
                h(
                    "div",
                    null,
                    h("span", { className: "eyebrow" }, "CURATED FOR PLAYERS"),
                    h("h2", null, "Explore the ", h("em", null, "catalog.")),
                    h("p", { className: "muted" }, "A growing collection of instruments. Demo listings are clearly marked.")
                ),
                h(
                    "div",
                    { className: "stats" },
                    h("div", null, h("strong", null, String(products.length)), h("small", null, "DEMO MODELS")),
                    h("div", null, h("strong", null, "03"), h("small", null, "CATEGORIES"))
                )
            ),
            h(
                "div",
                { className: "catalog-tools" },
                h(
                    "label",
                    { className: "searchbox" },
                    h(Search, { size: 17 }),
                    h("input", {
                        "aria-label": "Search guitars",
                        placeholder: "Search brand, model, style...",
                        value: query,
                        onChange: (e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value),
                    })
                ),
                h(
                    "div",
                    { className: "filters" },
                    ...Array.of("All", "Electric", "Acoustic", "Bass", "Favorites").map((c) =>
                        h(
                            "button",
                            {
                                key: c,
                                className: category === c ? "chip active" : "chip",
                                onClick: () => setCategory(c),
                            },
                            c === "Favorites" ? `Favorites (${favorites.length})` : c
                        )
                    ),
                    h(
                        "select",
                        {
                            "aria-label": "Sort products",
                            value: sort,
                            onChange: (e: React.ChangeEvent<HTMLSelectElement>) => setSort(e.target.value),
                        },
                        h("option", { value: "featured" }, "Featured"),
                        h("option", { value: "low" }, "Price: low to high"),
                        h("option", { value: "high" }, "Price: high to low")
                    )
                )
            ),
            h(
                "div",
                { className: "product-grid" },
                ...filtered.map((p) =>
                    h(ProductCard, {
                        key: p.id,
                        p,
                        favorite: favorites.includes(p.id),
                        compared: compare.includes(p.id),
                        onFav: () => toggle(p.id, "favorites"),
                        onCompare: () => toggle(p.id, "compare"),
                        onAdd: () => add(p.id),
                    })
                )
            ),
            !filtered.length &&
            h(
                "div",
                { className: "empty" },
                category === "Favorites"
                    ? "В избранном пока пусто. Нажмите на сердечко на любой карточке гитары."
                    : "No instruments match this search. Try another model or category."
            )
        ),
        h(
            "section",
            { className: "lab-banner" },
            h(
                "div",
                null,
                h("span", { className: "eyebrow" }, "MORE THAN A STORE"),
                h("h2", null, "Enter the", h("br"), h("em", null, "GUITAR LAB.")),
                h("p", null, "Design instruments, explore tones and build your dream signal chain."),
                h(Link, { className: "btn primary", href: "/guitar-lab" }, "EXPLORE THE LAB ", h(ArrowUpRight, { size: 16 }))
            ),
            h(
                "div",
                { className: "lab-orbit" },
                h("div", { className: "orbit-ring" }),
                h(Guitar, { size: 112, strokeWidth: 1 }),
                h("span", null, "01 / CREATE")
            )
        ),
        h(
            "section",
            { className: "section mini-grid" },
            h(
                Link,
                { href: "/guitar-lab" },
                h("span", { className: "eyebrow" }, "01 — DESIGN"),
                h("h3", null, "Guitar Builder ", h(ArrowUpRight)),
                h("p", null, "Start planning your own instrument.")
            ),
            h(
                Link,
                { href: "/guitar-lab" },
                h("span", { className: "eyebrow" }, "02 — DISCOVER"),
                h("h3", null, "Guitar AI ", h(ArrowUpRight)),
                h("p", null, "Architecture ready for an AI-powered gear advisor.")
            ),
            h(
                Link,
                { href: "/account" },
                h("span", { className: "eyebrow" }, "03 — COLLECT"),
                h("h3", null, "Your account ", h(ArrowUpRight)),
                h("p", null, "Personal space for your guitar journey.")
            )
        ),
        h(
            "footer",
            null,
            h(Link, { className: "brand", href: "/" }, "GUITAR", h("span", null, "WORLD"), h("i", null, "®")),
            h("span", null, "THE ULTIMATE GUITAR EXPERIENCE"),
            h("span", null, "DEMO FOUNDATION · 2026")
        ),
        h(
            "div",
            { className: "floating-tools", style: { zIndex: 50 } },
            h(Link, { href: "/account", title: "Account" }, h(ShoppingBag, { size: 18 }), h("small", null, String(cart.length))),
            h(
                "button",
                {
                    title: "Favorites",
                    onClick: () => {
                        setCategory((prev) => (prev === "Favorites" ? "All" : "Favorites"));
                        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                    },
                },
                h(Heart, { size: 18, fill: favorites.length ? "#ef4444" : "none", color: favorites.length ? "#ef4444" : "currentColor" }),
                h("small", null, String(favorites.length))
            ),
            h(
                "button",
                {
                    title: "Compare",
                    onClick: () =>
                        alert(
                            compare.length
                                ? `Compare list: ${compare.length} item(s). Full comparison UI is in the next build stage.`
                                : "Add guitars to compare."
                        ),
                },
                h(GitCompareArrows, { size: 18 }),
                h("small", null, String(compare.length))
            )
        )
    );
}

function ProductCard({
                         p,
                         favorite,
                         compared,
                         onFav,
                         onCompare,
                         onAdd,
                     }: {
    p: Product;
    favorite: boolean;
    compared: boolean;
    onFav: () => void;
    onCompare: () => void;
    onAdd: () => void;
}) {
    const h = React.createElement;
    return h(
        "article",
        { className: "product-card" },
        h(
            "div",
            { className: "product-visual" },
            h("span", { className: "demo-tag" }, "DEMO LISTING"),
            h(
                Link,
                { href: `/product/${p.id}`, style: { display: "block", width: "100%", height: "100%", position: "relative", zIndex: 1 } },
                h(GuitarPhoto, { brand: p.brand, model: p.model, finish: p.finish, category: p.category })
            ),
            h(
                "div",
                { className: "card-actions", style: { zIndex: 10 } },
                h(
                    "button",
                    {
                        type: "button",
                        "aria-label": "Add to favorites",
                        className: favorite ? "selected" : "",
                        style: favorite ? { borderColor: "#ef4444", color: "#ef4444" } : undefined,
                        onClick: (e: React.MouseEvent) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onFav();
                        },
                    },
                    h(Heart, { size: 17, fill: favorite ? "#ef4444" : "none", color: favorite ? "#ef4444" : "currentColor" })
                ),
                h(
                    "button",
                    {
                        type: "button",
                        "aria-label": "Add to compare",
                        className: compared ? "selected" : "",
                        onClick: (e: React.MouseEvent) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onCompare();
                        },
                    },
                    h(GitCompareArrows, { size: 17 })
                )
            )
        ),
        h(
            "div",
            { className: "product-info" },
            h("div", { className: "product-brand" }, p.brand),
            h(Link, { href: `/product/${p.id}`, className: "product-name" }, p.model),
            h("div", { className: "product-meta" }, p.category, " ", h("span", null, "·"), " ", p.finish),
            h(
                "div",
                { className: "product-bottom" },
                h("strong", null, money(p.price)),
                h("button", { type: "button", className: "add-btn", onClick: onAdd }, "ADD ", h(ShoppingBag, { size: 14 }))
            )
        )
    );
}
