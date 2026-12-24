export const COLORS: Record<string, [string, string]> = {
    "Heritage Cherry": ["#7f1116", "#c81d25"],
    "Heritage Cherry Sunburst": ["#4a0e0e", "#d97706"],
    "Ebony": ["#18181b", "#3f3f46"],
    "Black": ["#141416", "#2e2e34"],
    "Vintage Black": ["#1c1917", "#44403c"],
    "Gloss Black": ["#09090b", "#27272a"],
    "Satin Black": ["#18181b", "#2e2e32"],
    "Classic Black": ["#121214", "#38383d"],
    "Translucent Ebony": ["#1f1d24", "#524d5e"],
    "Translucent Black": ["#1c1d21", "#4b505c"],
    "Weathered Black": ["#262423", "#57534e"],
    "Transparent Black": ["#1b1c20", "#474a54"],
    "See Thru Black": ["#1e1b24", "#4c445c"],
    "Tobacco Burst": ["#261205", "#9a4e16"],
    "Smokehouse Burst": ["#261c16", "#785a46"],
    "Vintage Sunburst": ["#241106", "#d97706"],
    "3-Color Sunburst": ["#241008", "#dc2626"],
    "Antique Natural": ["#a36b36", "#deb078"],
    "Natural": ["#b87d44", "#ecc492"],
    "Olympic White": ["#dcdcd6", "#f8f8f5"],
    "Snow White": ["#e2e8f0", "#ffffff"],
    "Butterscotch Blonde": ["#c88a2e", "#f3c263"],
    "Sonic Blue": ["#5d97bd", "#9bcbe8"],
    "Cosmic Blue": ["#1e3a8a", "#3b82f6"],
    "Prussian Blue": ["#172554", "#2563eb"],
    "Faded Blue": ["#244c73", "#568cb0"],
    "Competition Red": ["#991b1b", "#ef4444"],
    "Dark Night": ["#0f172a", "#1d4ed8"],
    "Seafoam Green": ["#4da693", "#8fd9c9"],
    "Loch Ness Green": ["#14532d", "#22c55e"],
    "Neon Yellow": ["#ca8a04", "#facc15"],
    "Charcoal Burst": ["#1f2937", "#6b7280"],
    "Black Cherry": ["#450a18", "#9f1239"],
    "Orange Stain": ["#9a3412", "#f97316"],
    "Satin Burgundy Mist": ["#701a45", "#be4b82"],
    "Butterscotch": ["#c88a2e", "#eab354"],
};

export const SHAPES: Record<string, { body: string; pg?: string; hole?: boolean }> = {
    tele: {
        body: "M 56 30 C 38 30, 38 126, 56 126 L 106 126 C 122 126, 130 112, 146 112 C 162 112, 166 96, 156 90 L 156 64 C 168 58, 168 42, 152 42 C 138 42, 134 50, 122 50 C 106 50, 98 30, 56 30 Z",
        pg: "M 108 54 C 124 54, 134 45, 148 45 C 160 45, 160 58, 150 64 L 150 92 C 136 96, 120 94, 108 86 Z",
    },
    strat: {
        body: "M 68 28 C 36 28, 34 128, 68 128 C 92 128, 102 108, 120 108 C 138 108, 150 122, 164 114 C 173 108, 168 92, 156 90 L 156 64 C 174 60, 184 42, 168 36 C 154 32, 142 48, 120 48 C 102 48, 92 28, 68 28 Z",
        pg: "M 96 52 C 118 52, 142 38, 162 40 C 156 56, 154 66, 154 90 C 142 98, 120 104, 102 96 C 92 86, 90 64, 96 52 Z",
    },
    jaguar: {
        body: "M 52 38 C 32 54, 38 134, 76 132 C 100 130, 108 112, 126 112 C 144 112, 154 124, 168 116 C 176 110, 170 94, 158 92 L 158 64 C 176 58, 184 36, 166 32 C 150 28, 138 46, 116 46 C 94 46, 74 22, 52 38 Z",
        pg: "M 88 52 C 115 50, 145 36, 164 38 L 156 92 C 142 104, 112 108, 92 96 Z",
    },
    mustang: {
        body: "M 62 34 C 36 42, 36 126, 72 126 C 96 126, 106 108, 124 108 C 142 108, 154 120, 166 112 C 174 106, 168 92, 156 90 L 156 64 C 172 58, 176 38, 160 34 C 144 30, 134 46, 114 46 C 96 46, 84 26, 62 34 Z",
        pg: "M 98 52 L 154 44 L 154 92 L 104 98 Z",
    },
    lespaul: {
        body: "M 74 24 C 38 24, 36 132, 74 132 C 100 132, 108 110, 126 110 C 144 110, 156 124, 168 114 C 176 106, 172 90, 160 88 L 160 62 C 168 56, 164 42, 152 44 C 140 46, 134 50, 122 50 C 104 50, 98 24, 74 24 Z",
        pg: "M 110 92 L 154 92 L 150 108 L 114 106 Z",
    },
    es335: {
        body: "M 74 20 C 36 20, 34 136, 74 136 C 102 136, 110 112, 128 112 C 146 112, 158 126, 170 114 C 178 106, 172 90, 160 88 L 160 68 C 172 66, 178 50, 170 42 C 158 30, 146 44, 128 44 C 110 44, 102 20, 74 20 Z",
    },
    sg: {
        body: "M 64 22 C 26 22, 24 134, 64 134 C 92 134, 106 116, 128 116 C 148 116, 162 124, 174 114 C 164 108, 158 98, 156 88 L 156 68 C 160 58, 168 48, 180 42 C 164 32, 146 42, 128 42 C 106 42, 92 22, 64 22 Z",
        pg: "M 102 82 L 154 82 L 156 92 C 158 100, 162 108, 170 112 C 158 118, 142 112, 126 112 C 110 112, 102 104, 102 92 Z",
    },
    explorer: {
        body: "M 52 24 L 166 56 L 162 94 L 84 138 L 36 112 L 76 78 L 36 48 Z",
        pg: "M 106 88 L 158 88 L 146 108 L 102 104 Z",
    },
    flyingv: {
        body: "M 164 62 L 38 16 L 68 78 L 38 140 L 164 94 Z",
        pg: "M 152 66 L 84 44 L 96 78 L 84 112 L 152 90 Z",
    },
    firebird: {
        body: "M 46 32 L 156 54 L 166 94 L 94 134 L 42 114 L 68 78 L 36 52 Z",
        pg: "M 104 88 L 156 88 L 148 106 L 102 104 Z",
    },
    jem: {
        body: "M 66 26 C 36 26, 36 130, 66 130 C 92 130, 104 110, 122 110 C 142 110, 158 122, 174 112 C 166 102, 160 92, 156 88 L 156 66 C 168 60, 182 40, 168 34 C 154 28, 140 46, 120 46 C 102 46, 92 26, 66 26 Z",
        pg: "M 96 52 C 118 52, 142 38, 162 40 L 154 92 C 140 102, 112 104, 98 94 Z",
    },
    warlock: {
        body: "M 22 44 L 60 34 L 84 12 L 136 52 L 184 44 L 164 62 L 156 70 L 156 86 L 164 94 L 184 112 L 136 104 L 84 144 L 60 122 L 22 112 L 58 90 L 58 66 Z",
    },
    custom24: {
        body: "M 70 26 C 36 26, 36 130, 70 130 C 96 130, 106 110, 124 110 C 142 110, 158 122, 172 112 C 166 102, 160 92, 156 88 L 156 66 C 168 60, 176 42, 162 36 C 148 30, 138 46, 120 46 C 102 46, 94 26, 70 26 Z",
    },
    acoustic: {
        body: "M 72 22 C 36 22, 34 134, 72 134 C 98 134, 106 110, 124 110 C 142 110, 150 124, 168 124 C 188 124, 190 32, 168 32 C 150 32, 142 46, 124 46 C 106 46, 98 22, 72 22 Z",
        hole: true,
    },
    bass: {
        body: "M 66 28 C 36 28, 34 128, 66 128 C 92 128, 102 108, 120 108 C 138 108, 152 122, 166 114 C 175 108, 168 92, 156 90 L 156 66 C 178 62, 192 42, 174 36 C 158 32, 144 48, 120 48 C 102 48, 92 28, 66 28 Z",
        pg: "M 98 52 C 120 50, 146 38, 164 40 L 154 92 C 140 102, 114 104, 100 94 Z",
    },
};

export function detectShape(brand: string, model: string, category?: string): string {
    const full = `${brand} ${model}`.toLowerCase();
    if (category === "Acoustic" || /j-45|hummingbird|fg800|214ce/.test(full)) return "acoustic";
    if (category === "Bass" || /bass|thunderbird|stingray|sr series|trbx/.test(full)) return "bass";
    if (/telecaster/.test(full)) return "tele";
    if (/stratocaster|pacifica|pro-mod/.test(full)) return "strat";
    if (/jaguar|jazzmaster/.test(full)) return "jaguar";
    if (/mustang/.test(full)) return "mustang";
    if (/es-335|electromatic/.test(full)) return "es335";
    if (/les paul|eclipse|ec-1000/.test(full)) return "lespaul";
    if (/\bsg\b/.test(full)) return "sg";
    if (/explorer|\bml\b/.test(full)) return "explorer";
    if (/flying v|king v|rhoads|arrow/.test(full)) return "flyingv";
    if (/firebird|kelly/.test(full)) return "firebird";
    if (/warlock|warrior/.test(full)) return "warlock";
    if (/custom 24/.test(full)) return "custom24";
    return "jem";
}
