import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, money } from "@/lib/products";
import { ArrowLeft } from "lucide-react";
import { GuitarPhoto } from "@/components/guitar-photo";

export function generateStaticParams() {
    return products.map((p) => ({ id: p.id }));
}

export default async function ProductPage({
                                              params,
                                          }: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const p = products.find((x) => x.id === id);
    if (!p) notFound();

    const h = React.createElement;

    return h(
        "main",
        { className: "detail-page" },
        h(
            Link,
            { href: "/#catalog", className: "back" },
            h(ArrowLeft, { size: 16 }),
            " BACK TO CATALOG"
        ),
        h(
            "div",
            { className: "detail-layout" },
            h(
                "div",
                {
                    className: "detail-visual",
                    style: { minHeight: "360px", display: "flex", flexDirection: "column", justifyContent: "center" },
                },
                h("span", { className: "demo-tag" }, "DEMO LISTING · NOT FOR SALE"),
                h(GuitarPhoto, {
                    brand: p.brand,
                    model: p.model,
                    finish: p.finish,
                    category: p.category,
                    large: true,
                }),
                h("p", { style: { marginTop: "8px" } }, `${p.brand} ${p.model} · ${p.finish}`)
            ),
            h(
                "div",
                { className: "detail-copy" },
                h("span", { className: "eyebrow" }, p.brand.toUpperCase()),
                h("h1", null, p.model),
                h("p", { className: "muted" }, `${p.category} guitar · ${p.finish}`),
                h("h2", null, money(p.price)),
                h(
                    "div",
                    { className: "notice" },
                    "Demonstration catalog data. This is not a verified offer, live price or stock status."
                ),
                h("h3", null, "Overview"),
                h(
                    "p",
                    null,
                    "This product page is a foundation record. Verified specifications, official photography, availability and audio samples can be added through the product data pipeline."
                ),
                h(
                    "dl",
                    null,
                    h("dt", null, "Brand"),
                    h("dd", null, p.brand),
                    h("dt", null, "Model"),
                    h("dd", null, p.model),
                    h("dt", null, "Category"),
                    h("dd", null, p.category),
                    h("dt", null, "Finish example"),
                    h("dd", null, p.finish),
                    h("dt", null, "Tags"),
                    h("dd", null, p.tags.join(", "))
                ),
                h(Link, { className: "btn primary", href: "/#catalog" }, "BACK TO EXPLORING")
            )
        )
    );
}
