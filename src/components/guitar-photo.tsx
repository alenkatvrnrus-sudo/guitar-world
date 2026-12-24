"use client";
import { useState } from "react";
import { Guitar } from "lucide-react";

const STUDIO_PHOTOS: Array<{ match: RegExp; file: string }> = [
    { match: /sg/i, file: "https://wikimedia.org" },
    { match: /les paul|eclipse|ec-1000|singlecut/i, file: "https://wikimedia.org" },
    { match: /explorer|ml/i, file: "https://wikimedia.org" },
    { match: /flying v|king v|rhoads|arrow/i, file: "https://wikimedia.org" },
    { match: /es-335|electromatic/i, file: "https://wikimedia.org" },
    { match: /stratocaster|pacifica|pro-mod/i, file: "https://wikimedia.org" },
    { match: /telecaster/i, file: "https://wikimedia.org" },
    { match: /jazzmaster|jaguar|mustang|firebird/i, file: "https://wikimedia.org" },
    { match: /rg|s series|az|jem|rga|iron|soloist|dinky|horizon|m-ii|mh-1000|c-1|omen|hellraiser|custom 24/i, file: "https://wikimedia.org" },
    { match: /j-45|hummingbird|fg800|214ce|acoustic/i, file: "https://wikimedia.org" },
    { match: /precision|jazz bass|thunderbird|sr series|stingray|trbx|bass/i, file: "https://wikimedia.org" },
];

const FALLBACK = "https://wikimedia.org";

export function GuitarPhoto({ brand, model }: { brand: string; model: string }) {
    const [failed, setFailed] = useState(false);
    const full = `${brand} ${model}`;
    const found = STUDIO_PHOTOS.find((item) => item.match.test(full))?.file || FALLBACK;

    if (failed) {
        return (
            <div className="guitar-silhouette">
                <Guitar size={104} strokeWidth={1.05} />
            </div>
        );
    }

    return (
        <img
            src={found}
            alt={full}
            loading="lazy"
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
