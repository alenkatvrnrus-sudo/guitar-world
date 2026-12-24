"use client";
import { useEffect, useState } from "react";
import { Guitar } from "lucide-react";

const cache: Record<string, string | null> = {};

export function GuitarPhoto({ brand, model }: { brand: string; model: string }) {
    const [src, setSrc] = useState<string | null>(null);

    useEffect(() => {
        const query = `${brand} ${model} electric acoustic bass guitar`;

        if (query in cache) {
            setSrc(cache[query]);
            return;
        }

        let active = true;
        const base = ["https://", "en.", "wikipedia.org"].join("");
        const url = new URL("/w/api.php", base);
        url.searchParams.set("action", "query");
        url.searchParams.set("generator", "search");
        url.searchParams.set("gsrsearch", `${brand} ${model}`);
        url.searchParams.set("gsrlimit", "5");
        url.searchParams.set("prop", "pageimages");
        url.searchParams.set("piprop", "original|thumbnail");
        url.searchParams.set("pithumbsize", "800");
        url.searchParams.set("format", "json");
        url.searchParams.set("origin", "*");

        fetch(url.toString())
            .then((r) => r.json())
            .then((data) => {
                if (!active) return;
                const pages = data?.query?.pages
                    ? (Object.values(data.query.pages) as Array<{
                        index?: number;
                        thumbnail?: { source?: string; width?: number; height?: number };
                        original?: { source?: string };
                    }>)
                    : [];

                pages.sort((a, b) => (a.index ?? 99) - (b.index ?? 99));

                const valid = pages.find((p) => {
                    const link = (p.original?.source || p.thumbnail?.source || "").toLowerCase();
                    return (
                        link &&
                        !link.endsWith(".svg") &&
                        !link.includes("logo") &&
                        !link.includes("headstock")
                    );
                });

                const found = valid?.thumbnail?.source || valid?.original?.source || null;
                cache[query] = found;
                setSrc(found);
            })
            .catch(() => {
                if (active) {
                    cache[query] = null;
                    setSrc(null);
                }
            });

        return () => {
            active = false;
        };
    }, [brand, model]);

    if (!src) {
        return (
            <div className="guitar-silhouette">
                <Guitar size={104} strokeWidth={1.05} />
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={`${brand} ${model}`}
            loading="lazy"
            style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                padding: "12px",
                position: "relative",
                zIndex: 2,
            }}
        />
    );
}
