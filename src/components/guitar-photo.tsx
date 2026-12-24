"use client";
import { useEffect, useState } from "react";
import { Guitar } from "lucide-react";

const cache: Record<string, string | null> = {};
const usedUrls = new Set<string>();

export function GuitarPhoto({ brand, model }: { brand: string; model: string }) {
    const [src, setSrc] = useState<string | null>(null);

    useEffect(() => {
        const key = `${brand} ${model}`;

        if (key in cache) {
            setSrc(cache[key]);
            return;
        }

        let active = true;
        const base = ["https://", "commons.", "wikimedia.org"].join("");
        const url = new URL("/w/api.php", base);
        url.searchParams.set("action", "query");
        url.searchParams.set("generator", "search");
        url.searchParams.set("gsrnamespace", "6");
        url.searchParams.set("gsrsearch", `filetype:bitmap ${brand} ${model}`);
        url.searchParams.set("gsrlimit", "8");
        url.searchParams.set("prop", "imageinfo");
        url.searchParams.set("iiprop", "url|size");
        url.searchParams.set("iiurlwidth", "600");
        url.searchParams.set("format", "json");
        url.searchParams.set("origin", "*");

        fetch(url.toString())
            .then((r) => r.json())
            .then((data) => {
                if (!active) return;
                const pages = data?.query?.pages
                    ? (Object.values(data.query.pages) as Array<{
                        index?: number;
                        title?: string;
                        imageinfo?: Array<{
                            thumburl?: string;
                            url?: string;
                            width?: number;
                            height?: number;
                        }>;
                    }>)
                    : [];

                pages.sort((a, b) => (a.index ?? 99) - (b.index ?? 99));

                const badWords = ["headstock", "logo", "serial", "pickup", "bridge", "tuner", "case", "box", "amp", "pedal", "concert", "live", "playing"];

                const pick = pages.find((p) => {
                    const title = (p.title || "").toLowerCase();
                    const info = p.imageinfo?.[0];
                    const link = info?.thumburl || info?.url || "";
                    if (!link || usedUrls.has(link)) return false;
                    if (badWords.some((w) => title.includes(w))) return false;
                    return true;
                });

                const chosen = pick?.imageinfo?.[0]?.thumburl || pick?.imageinfo?.[0]?.url || null;
                if (chosen) usedUrls.add(chosen);
                cache[key] = chosen;
                setSrc(chosen);
            })
            .catch(() => {
                if (active) {
                    cache[key] = null;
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
