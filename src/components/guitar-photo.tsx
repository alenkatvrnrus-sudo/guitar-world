"use client";

const FINISH_COLORS: Record<string, [string, string]> = {
    "Heritage Cherry": ["#8e1118", "#d62828"],
    "Heritage Cherry Sunburst": ["#4a0e0e", "#e07a16"],
    "Ebony": ["#18181b", "#3f3f46"],
    "Black": ["#141416", "#323238"],
    "Vintage Black": ["#1c1917", "#44403c"],
    "Gloss Black": ["#09090b", "#27272a"],
    "Satin Black": ["#18181b", "#2e2e32"],
    "Classic Black": ["#121214", "#38383d"],
    "Translucent Ebony": ["#1f1d24", "#524d5e"],
    "Translucent Black": ["#1c1d21", "#4b505c"],
    "Weathered Black": ["#262423", "#57534e"],
    "Transparent Black": ["#1b1c20", "#474a54"],
    "See Thru Black": ["#1e1b24", "#4c445c"],
    "Tobacco Burst": ["#2b1608", "#a85a1c"],
    "Smokehouse Burst": ["#261c16", "#785a46"],
    "Vintage Sunburst": ["#291509", "#d97706"],
    "3-Color Sunburst": ["#241008", "#dc2626"],
    "Antique Natural": ["#b47b44", "#e5b882"],
    "Natural": ["#c68f56", "#f0cca1"],
    "Olympic White": ["#e5e5e0", "#ffffff"],
    "Snow White": ["#f1f5f9", "#ffffff"],
    "Butterscotch Blonde": ["#d99b38", "#f6cb72"],
    "Sonic Blue": ["#6ba4c8", "#a5d3f0"],
    "Cosmic Blue": ["#1e3a8a", "#3b82f6"],
    "Prussian Blue": ["#172554", "#2563eb"],
    "Faded Blue": ["#2b547e", "#6096ba"],
    "Competition Red": ["#991b1b", "#ef4444"],
    "Dark Night": ["#0f172a", "#1d4ed8"],
    "Seafoam Green": ["#5bb5a2", "#9be3d3"],
    "Loch Ness Green": ["#14532d", "#22c55e"],
    "Neon Yellow": ["#ca8a04", "#facc15"],
    "Charcoal Burst": ["#1f2937", "#6b7280"],
    "Black Cherry": ["#450a18", "#9f1239"],
    "Orange Stain": ["#9a3412", "#f97316"],
    "Satin Burgundy Mist": ["#701a45", "#be4b82"],
    "Butterscotch": ["#c88a2e", "#eab354"],
};

function getColors(finish?: string): [string, string] {
    if (finish && FINISH_COLORS[finish]) return FINISH_COLORS[finish];
    return ["#991b1b", "#ef4444"];
}

function getBodyType(brand: string, model: string, category?: string) {
    const full = `${brand} ${model}`.toLowerCase();
    if (category === "Acoustic" || /j-45|hummingbird|fg800|214ce/.test(full)) return "acoustic";
    if (category === "Bass" || /bass|thunderbird|stingray|sr series|trbx/.test(full)) return "bass";
    if (/flying v|king v|rhoads|arrow/.test(full)) return "v";
    if (/explorer|\bml\b|warrior|kelly/.test(full)) return "explorer";
    if (/les paul|eclipse|ec-1000|es-335|electromatic/.test(full)) return "singlecut";
    return "doublecut";
}

export function GuitarPhoto({
                                brand,
                                model,
                                finish,
                                category,
                            }: {
    brand: string;
    model: string;
    finish?: string;
    category?: string;
}) {
    const [c1, c2] = getColors(finish);
    const type = getBodyType(brand, model, category);
    const gradId = `g-${brand}-${model}`.replace(/[^a-zA-Z0-9]/g, "");

    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "16px",
                position: "relative",
                zIndex: 2,
            }}
        >
            <svg viewBox="0 0 420 150" style={{ width: "100%", height: "100%", maxHeight: "130px", filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.65))" }}>
                <defs>
                    <radialGradient id={gradId} cx="35%" cy="45%" r="65%">
                        <stop offset="0%" stopColor={c2} />
                        <stop offset="100%" stopColor={c1} />
                    </radialGradient>
                </defs>

                {/* Корпус в зависимости от формы гитары */}
                {type === "v" && (
                    <path
                        d="M 155 62 L 45 20 L 65 75 L 45 130 L 155 88 Z"
                        fill={`url(#${gradId})`}
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="1.5"
                    />
                )}
                {type === "explorer" && (
                    <path
                        d="M 55 32 L 158 55 L 155 95 L 85 132 L 42 108 L 78 75 L 42 52 Z"
                        fill={`url(#${gradId})`}
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="1.5"
                    />
                )}
                {type === "acoustic" && (
                    <g>
                        <path
                            d="M 75 26 C 42 26, 38 124, 75 124 C 98 124, 106 104, 122 104 C 138 104, 146 116, 162 116 C 182 116, 184 34, 162 34 C 146 34, 138 46, 122 46 C 106 46, 98 26, 75 26 Z"
                            fill={`url(#${gradId})`}
                            stroke="#e5c185"
                            strokeWidth="2"
                        />
                        <circle cx="144" cy="75" r="17" fill="#18120e" stroke="#e5c185" strokeWidth="2" />
                        <rect x="82" y="56" width="8" height="38" rx="2" fill="#291d16" />
                    </g>
                )}
                {type === "singlecut" && (
                    <path
                        d="M 78 26 C 44 26, 40 124, 78 124 C 102 124, 108 106, 124 106 C 142 106, 152 120, 166 112 C 176 105, 174 88, 162 86 L 162 58 C 172 52, 166 36, 154 38 C 140 40, 134 46, 122 46 C 106 46, 100 26, 78 26 Z"
                        fill={`url(#${gradId})`}
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1.5"
                    />
                )}
                {(type === "doublecut" || type === "bass") && (
                    <path
                        d="M 74 28 C 40 28, 38 122, 74 122 C 98 122, 105 104, 122 104 C 138 104, 148 118, 162 110 C 172 104, 168 90, 156 88 L 156 62 C 172 58, 178 40, 164 36 C 150 32, 140 46, 122 46 C 105 46, 98 28, 74 28 Z"
                        fill={`url(#${gradId})`}
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1.5"
                    />
                )}

                {/* Гриф и голова грифа */}
                <rect
                    x="156"
                    y={type === "bass" ? "69" : "70"}
                    width={type === "bass" ? "205" : "188"}
                    height={type === "bass" ? "12" : "10"}
                    rx="2"
                    fill="#3b2618"
                />
                <path
                    d={
                        type === "bass"
                            ? "M 361 67 L 402 62 L 406 83 L 361 82 Z"
                            : "M 344 68 L 386 62 L 390 84 L 344 82 Z"
                    }
                    fill="#261911"
                />

                {/* Бридж, датчики и струны для электро- и бас-гитар */}
                {type !== "acoustic" && (
                    <g>
                        <rect x="86" y="57" width="10" height="36" rx="2" fill="#d4d4d8" />
                        <rect x="112" y="58" width="11" height="34" rx="2" fill="#18181b" stroke="#a1a1aa" strokeWidth="1" />
                        <rect x="138" y="58" width="11" height="34" rx="2" fill="#18181b" stroke="#a1a1aa" strokeWidth="1" />
                    </g>
                )}

                {/* Струны */}
                <line x1="90" y1="72" x2={type === "bass" ? "392" : "376"} y2="72" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" />
                <line x1="90" y1="75" x2={type === "bass" ? "392" : "376"} y2="75" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" />
                <line x1="90" y1="78" x2={type === "bass" ? "392" : "376"} y2="78" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" />
            </svg>
        </div>
    );
}
