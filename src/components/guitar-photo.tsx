"use client";

import { useEffect, useState } from "react";
import { Guitar } from "lucide-react";

const FILES: Array<{ match: RegExp; file: string }> = [
    { match: /\bsg\b/i, file: "Gibson_SG_Standard_2006.jpg" },
    { match: /les paul|eclipse|ec-1000|singlecut/i, file: "Les_Paul_Traditional.jpg" },
    { match: /explorer|\bml\b/i, file: "Gibson_Explorer.jpg" },
    { match: /flying v|king v|rhoads|arrow/i, file: "Gibson_Flying_V_White.jpg" },
    { match: /es-335|electromatic/i, file: "Gibson_ES-335.jpg" },
    { match: /stratocaster|pacifica|pro-mod/i, file: "Fender_strat.jpg" },
    { match: /telecaster/i, file: "1966_Fender_Telecaster_(SN159266).jpg" },
    { match: /jazzmaster|jaguar|mustang|firebird/i, file: "Fender_Jazzmaster.jpg" },
    {
        match: /\brg\b|s series|\baz\b|\bjem\b|\brga\b|iron|soloist|dinky|horizon|m-ii|mh-1000|\bc-1\b|omen|hellraiser|custom 24/i,
        file: "Ibanez_RG350DX_White.jpg",
    },
    { match: /j-45|hummingbird|fg800|214ce|acoustic/i, file: "Gibson_J-45_(by_Jim_Hutcheson).jpg" },
    {
        match: /precision|jazz bass|thunderbird|sr series|stingray|trbx|\bbass\b/i,
        file: "Fender_Precision_Bass.jpg",
    },
];

const buildUrl = (file: string) => {
    const base = ["https://", "commons.", "wikimedia.org"].join("");
    return new URL(`/wiki/Special:FilePath/${encodeURIComponent(file)}?width=600`, base).toString();
};

export function GuitarPhoto({ brand, model }: { brand: string; model: string }) {
    const [failed, setFailed] = useState(false);
    const full = `${brand} ${model}`;

    useEffect(() => {
        setFailed(false);
    }, [brand, model]);

    const file =
        FILES.find((item) => item.match.test(full))?.file || "Fender_strat.jpg";
    const src = buildUrl(file);

    if (failed) {
        return (
            <div className="guitar-silhouette">
                <Guitar size={104} strokeWidth={1.05} />
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={full}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                padding: "14px",
                position: "relative",
                zIndex: 2,
            }}
        />
    );
}
