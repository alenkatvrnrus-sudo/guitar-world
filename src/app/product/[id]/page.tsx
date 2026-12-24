"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, Trash2, CheckCircle2, LogOut, UserPlus, LogIn, UserCheck } from "lucide-react";
import { createBrowserClient } from "@supabase/ssr";
import { products, money } from "@/lib/products";
import { GuitarPhoto } from "@/components/guitar-photo";

type OrderRecord = {
    id: string;
    date: string;
    total: number;
    items: Array<{ id: string; brand: string; model: string; qty: number; price: number }>;
};

export default function AccountPage() {
    const supabase = useMemo(() => {
        const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        if (!url || !key) return null;
        return createBrowserClient(url, key);
    }, []);

    const [userLabel, setUserLabel] = useState<string | null>(null);
    const [isGuest, setIsGuest] = useState(false);
    const [authMode, setAuthMode] = useState<"login" | "signup">("signup");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [authMsg, setAuthMsg] = useState("");
    const [loading, setLoading] = useState(false);

    const [cartIds, setCartIds] = useState<string[]>([]);
    const [orders, setOrders] = useState<OrderRecord[]>([]);
    const [orderSuccess, setOrderSuccess] = useState(false);

    useEffect(() => {
        try {
            setCartIds(JSON.parse(localStorage.getItem("gw-cart") || "[]"));
            setOrders(JSON.parse(localStorage.getItem("gw-orders") || "[]"));
            const savedGuest = localStorage.getItem("gw-guest");
            if (savedGuest) {
                setUserLabel(savedGuest);
                setIsGuest(true);
            }
        } catch {}

        if (supabase) {
            supabase.auth.getUser().then(({ data }) => {
                if (data?.user?.email) {
                    setUserLabel(data.user.email);
                    setIsGuest(false);
                } else if (data?.user?.is_anonymous) {
                    setUserLabel(`Гость #${data.user.id.slice(0, 6).toUpperCase()}`);
                    setIsGuest(true);
                }
            });
        }
    }, [supabase]);

    const handleGuestLogin = async () => {
        setAuthMsg("");
        setLoading(true);
        const fallbackName = `Гость #${Math.floor(100000 + Math.random() * 900000)}`;
        try {
            if (supabase && typeof supabase.auth.signInAnonymously === "function") {
                const { data, error } = await supabase.auth.signInAnonymously();
                if (!error && data?.user) {
                    const label = `Гость #${data.user.id.slice(0, 6).toUpperCase()}`;
                    setUserLabel(label);
                    setIsGuest(true);
                    localStorage.setItem("gw-guest", label);
                    setLoading(false);
                    return;
                }
            }
        } catch {}
        setUserLabel(fallbackName);
        setIsGuest(true);
        localStorage.setItem("gw-guest", fallbackName);
        setLoading(false);
    };

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setAuthMsg("");
        if (!email.trim() || password.length < 6) {
            setAuthMsg("Введите email и пароль (минимум 6 символов).");
            return;
        }
        setLoading(true);
        try {
            if (!supabase) {
                setUserLabel(email.trim());
                setIsGuest(false);
                localStorage.removeItem("gw-guest");
                setLoading(false);
                return;
            }
            if (authMode === "signup") {
                const { data, error } = await supabase.auth.signUp({
                    email: email.trim(),
                    password,
                });
                if (error) {
                    setAuthMsg(error.message);
                } else if (data?.user?.email) {
                    setUserLabel(data.user.email);
                    setIsGuest(false);
                    localStorage.removeItem("gw-guest");
                    setAuthMsg("Аккаунт успешно создан!");
                }
            } else {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email: email.trim(),
                    password,
                });
                if (error) {
                    setAuthMsg(error.message);
                } else if (data?.user?.email) {
                    setUserLabel(data.user.email);
                    setIsGuest(false);
                    localStorage.removeItem("gw-guest");
                }
            }
        } catch {
            setAuthMsg("Ошибка соединения с сервером авторизации.");
        }
        setLoading(false);
    };

    const handleLogout = async () => {
        if (supabase) await supabase.auth.signOut();
        localStorage.removeItem("gw-guest");
        setUserLabel(null);
        setIsGuest(false);
        setAuthMsg("");
    };

    const cartItems = useMemo(() => {
        const counts: Record<string, number> = {};
        cartIds.forEach((id) => {
            counts[id] = (counts[id] || 0) + 1;
        });
        return Object.entries(counts)
            .map(([id, qty]) => {
                const product = products.find((p) => p.id === id);
                return product ? { product, qty } : null;
            })
            .filter(Boolean) as Array<{ product: (typeof products)[number]; qty: number }>;
    }, [cartIds]);

    const totalPrice = useMemo(
        () => cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0),
        [cartItems]
    );

    const changeQty = (id: string, delta: number) => {
        const next = [...cartIds];
        if (delta > 0) {
            next.push(id);
        } else {
            const idx = next.indexOf(id);
            if (idx !== -1) next.splice(idx, 1);
        }
        setCartIds(next);
        localStorage.setItem("gw-cart", JSON.stringify(next));
    };

    const removeItem = (id: string) => {
        const next = cartIds.filter((x) => x !== id);
        setCartIds(next);
        localStorage.setItem("gw-cart", JSON.stringify(next));
    };

    const placeOrder = () => {
        if (!cartItems.length) return;
        if (!userLabel) {
            setAuthMsg("Войдите по почте или как анонимный гость, чтобы оформить заказ.");
            return;
        }
        const newOrder: OrderRecord = {
            id: "GW-" + Math.floor(100000 + Math.random() * 900000),
            date: new Date().toLocaleDateString("ru-RU"),
            total: totalPrice,
            items: cartItems.map((c) => ({
                id: c.product.id,
                brand: c.product.brand,
                model: c.product.model,
                qty: c.qty,
                price: c.product.price,
            })),
        };
        const updatedOrders = [newOrder, ...orders];
        setOrders(updatedOrders);
        localStorage.setItem("gw-orders", JSON.stringify(updatedOrders));
        setCartIds([]);
        localStorage.setItem("gw-cart", "[]");
        setOrderSuccess(true);
        setTimeout(() => setOrderSuccess(false), 5000);
    };
    const h = React.createElement;

    const inputStyle: React.CSSProperties = {
        width: "100%",
        padding: "12px 14px",
        borderRadius: "10px",
        border: "1px solid rgba(255,255,255,0.16)",
        background: "#0d0d10",
        color: "#ffffff",
        fontSize: "14px",
        marginBottom: "12px",
        outline: "none",
    };

    const cardBoxStyle: React.CSSProperties = {
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "16px",
        padding: "24px",
    };

    const authSection = userLabel
        ? h(
            "div",
            { style: cardBoxStyle },
            h("span", { className: "eyebrow" }, isGuest ? "GUEST SESSION" : "MEMBER PROFILE"),
            h("h3", { style: { margin: "8px 0" } }, userLabel),
            h(
                "p",
                { className: "muted", style: { marginBottom: "18px" } },
                isGuest
                    ? "Вы вошли анонимно. Корзина и оформление заказов полностью доступны в этой сессии."
                    : "Вы авторизованы. Вы можете оформлять заказы и просматривать историю покупок."
            ),
            h(
                "button",
                {
                    className: "btn ghost",
                    onClick: handleLogout,
                    style: { display: "inline-flex", alignItems: "center", gap: "8px" },
                },
                h(LogOut, { size: 15 }),
                "ВЫЙТИ"
            )
        )
        : h(
            "form",
            { onSubmit: handleAuth, style: cardBoxStyle },
            h(
                "div",
                { style: { display: "flex", gap: "8px", marginBottom: "16px" } },
                h(
                    "button",
                    {
                        type: "button",
                        className: authMode === "signup" ? "chip active" : "chip",
                        onClick: () => {
                            setAuthMode("signup");
                            setAuthMsg("");
                        },
                    },
                    "Регистрация"
                ),
                h(
                    "button",
                    {
                        type: "button",
                        className: authMode === "login" ? "chip active" : "chip",
                        onClick: () => {
                            setAuthMode("login");
                            setAuthMsg("");
                        },
                    },
                    "Вход"
                )
            ),
            h("h3", { style: { marginBottom: "6px" } }, authMode === "signup" ? "Создать аккаунт" : "Войти в аккаунт"),
            h("p", { className: "muted", style: { marginBottom: "16px", fontSize: "13px" } }, "Укажите почту и пароль или зайдите анонимно в один клик."),
            h("input", {
                type: "email",
                placeholder: "Ваш Email",
                value: email,
                onChange: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
                style: inputStyle,
            }),
            h("input", {
                type: "password",
                placeholder: "Пароль (от 6 символов)",
                value: password,
                onChange: (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value),
                style: inputStyle,
            }),
            authMsg &&
            h(
                "div",
                { style: { color: "#f87171", fontSize: "13px", marginBottom: "12px" } },
                authMsg
            ),
            h(
                "button",
                {
                    type: "submit",
                    className: "btn primary",
                    disabled: loading,
                    style: { width: "100%", justifyContent: "center" },
                },
                authMode === "signup" ? h(UserPlus, { size: 16 }) : h(LogIn, { size: 16 }),
                loading ? " ПОДОЖДИТЕ..." : authMode === "signup" ? " ЗАРЕГИСТРИРОВАТЬСЯ" : " ВОЙТИ"
            ),
            h(
                "div",
                { style: { textAlign: "center", margin: "12px 0", fontSize: "12px", opacity: 0.5 } },
                "ИЛИ"
            ),
            h(
                "button",
                {
                    type: "button",
                    className: "btn ghost",
                    disabled: loading,
                    onClick: handleGuestLogin,
                    style: { width: "100%", justifyContent: "center" },
                },
                h(UserCheck, { size: 16 }),
                " ВОЙТИ АНОНИМНО (ГОСТЬ)"
            )
        );

    const cartSection = h(
        "div",
        { style: cardBoxStyle },
        h(
            "div",
            { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" } },
            h("h3", { style: { margin: 0, display: "flex", alignItems: "center", gap: "8px" } }, h(ShoppingBag, { size: 18 }), `Корзина (${cartIds.length})`),
            cartItems.length > 0 && h("strong", { style: { fontSize: "18px" } }, money(totalPrice))
        ),
        orderSuccess &&
        h(
            "div",
            {
                style: {
                    padding: "12px 14px",
                    borderRadius: "10px",
                    background: "rgba(34,197,94,0.15)",
                    border: "1px solid rgba(34,197,94,0.4)",
                    color: "#86efac",
                    marginBottom: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                },
            },
            h(CheckCircle2, { size: 18 }),
            "Заказ успешно оформлен! Он добавлен в историю ниже."
        ),
        !cartItems.length
            ? h(
                "div",
                { style: { padding: "24px 0", textAlign: "center" } },
                h("p", { className: "muted", style: { marginBottom: "16px" } }, "В корзине пока пусто. Добавьте гитары из каталога."),
                h(Link, { href: "/#catalog", className: "btn ghost" }, "ПЕРЕЙТИ В КАТАЛОГ")
            )
            : h(
                "div",
                null,
                ...cartItems.map(({ product, qty }) =>
                    h(
                        "div",
                        {
                            key: product.id,
                            style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "12px",
                                padding: "12px 0",
                                borderBottom: "1px solid rgba(255,255,255,0.08)",
                            },
                        },
                        h(
                            "div",
                            { style: { width: "90px", height: "44px", flexShrink: 0 } },
                            h(GuitarPhoto, { brand: product.brand, model: product.model, finish: product.finish, category: product.category })
                        ),
                        h(
                            "div",
                            { style: { flex: 1, minWidth: 0 } },
                            h("div", { style: { fontSize: "11px", opacity: 0.6 } }, product.brand),
                            h(Link, { href: `/product/${product.id}`, style: { fontWeight: 600, fontSize: "14px" } }, product.model),
                            h("div", { style: { fontSize: "12px", opacity: 0.7 } }, money(product.price * qty))
                        ),
                        h(
                            "div",
                            { style: { display: "flex", alignItems: "center", gap: "6px" } },
                            h("button", { className: "chip", onClick: () => changeQty(product.id, -1), style: { padding: "4px 10px" } }, "−"),
                            h("span", { style: { minWidth: "20px", textAlign: "center", fontSize: "14px" } }, String(qty)),
                            h("button", { className: "chip", onClick: () => changeQty(product.id, 1), style: { padding: "4px 10px" } }, "+"),
                            h(
                                "button",
                                {
                                    onClick: () => removeItem(product.id),
                                    title: "Удалить",
                                    style: { background: "none", border: "none", color: "#f87171", cursor: "pointer", padding: "6px" },
                                },
                                h(Trash2, { size: 16 })
                            )
                        )
                    )
                ),
                h(
                    "div",
                    { style: { marginTop: "18px", display: "flex", justifyContent: "space-between", alignItems: "center" } },
                    h("span", { className: "muted" }, "Итого к оплате:"),
                    h("strong", { style: { fontSize: "20px" } }, money(totalPrice))
                ),
                h(
                    "button",
                    {
                        className: "btn primary",
                        onClick: placeOrder,
                        style: { width: "100%", justifyContent: "center", marginTop: "16px" },
                    },
                    "ОФОРМИТЬ ЗАКАЗ"
                )
            )
    );

    const ordersSection =
        orders.length > 0 &&
        h(
            "div",
            { style: { ...cardBoxStyle, marginTop: "24px" } },
            h("h3", { style: { marginBottom: "14px" } }, "История заказов"),
            ...orders.map((ord) =>
                h(
                    "div",
                    {
                        key: ord.id,
                        style: {
                            padding: "12px",
                            borderRadius: "10px",
                            background: "rgba(255,255,255,0.02)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            marginBottom: "10px",
                        },
                    },
                    h(
                        "div",
                        { style: { display: "flex", justifyContent: "space-between", marginBottom: "6px" } },
                        h("strong", null, `Заказ #${ord.id} от ${ord.date}`),
                        h("strong", { style: { color: "#4ade80" } }, money(ord.total))
                    ),
                    h(
                        "div",
                        { className: "muted", style: { fontSize: "13px" } },
                        ord.items.map((i) => `${i.brand} ${i.model} × ${i.qty}`).join(", ")
                    )
                )
            )
        );

    return h(
        "main",
        { className: "detail-page" },
        h(Link, { href: "/#catalog", className: "back" }, h(ArrowLeft, { size: 16 }), " BACK TO CATALOG"),
        h("span", { className: "eyebrow", style: { display: "block", marginTop: "16px" } }, "YOUR GUITAR WORLD"),
        h("h1", { style: { marginBottom: "24px" } }, "ACCOUNT ", h("em", null, "SPACE.")),
        h(
            "div",
            {
                style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                    gap: "24px",
                    alignItems: "start",
                },
            },
            authSection,
            cartSection
        ),
        ordersSection
    );
}
