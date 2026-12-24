"use client";
import { useEffect, useState } from "react";
import { Guitar } from "lucide-react";

const cache: Record<string, string | null> = {};

export function GuitarPhoto({ brand, model }: { brand: string; model: string }) {
    const [src, setSrc] = useState<string | null>(null);

    useEffect(() => {
        const clean = model
            .replace(/Series|Standard|Special|Modern|Custom|Player|American Professional|American Vintage/gi, "")
            .trim();
        const query = `${brand} ${clean || model} guitar`;

        if (query in cache) {
            setSrc(cache[query]);
            return;
        }

        let active = true;
        const base = ["https://", "en.", "wikipedia.org"].join("");
        const url = new URL("/w/api.php", base);
        url.searchParams.set("action", "query");
        url.searchParams.set("generator", "search");
        apiSet(url, query);

        fetch(url.toString())
            .then((r) => r.json())
            .then((data) => {
                if (!active) return;
                const pages = data?.query?.pages;
                const first = pages ? (Object.values(pages)[0] as { thumbnail?: { source?: string } }) : null;
                const found = first?.thumbnail?.source || null;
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
                padding: "16px",
                position: "relative",
                zIndex: 2,
            }}
        />
    );
}

function apiSet(url: URL, query: string) {
    url.searchParams.set("gsrsearch", query);
    url.searchParams.set("gsrlimit", "1");
    url.searchParams.set("prop", "pageimages");
    url.searchParams.set("pithumbsize", "500");
    url.searchParams.set("format", "json");
    url.searchParams.set("origin", "*");
}
