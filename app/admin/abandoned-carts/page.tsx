"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ShoppingCart, Mail, RefreshCw, ChevronDown, ChevronUp, Clock, AlertCircle, CheckCircle } from "lucide-react";
import { api } from "@/lib/adminApi";

interface CartItem {
  productTitle: string;
  variantSize: string | null;
  variantColour: string | null;
  quantity: number;
  unitPriceMinor: number;
}

interface AbandonedCart {
  cartId: string;
  userId: string;
  email: string;
  displayName: string | null;
  cartTotalMinor: number;
  itemCount: number;
  idleHours: number;
  updatedAt: string;
  items: CartItem[];
  recoverySentAt: string | null;
}

const money = (minor: number) =>
  `₹${Math.round(minor / 100).toLocaleString("en-IN")}`;

const timeAgo = (hours: number) => {
  if (hours < 1) return "< 1 hour ago";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ${hours % 24}h ago`;
};

function CartRow({
  cart,
  onRecover,
}: {
  cart: AbandonedCart;
  onRecover: (cartId: string, opts: { sendCoupon: boolean; discountPercent: number }) => Promise<void>;
}) {
  const [expanded, setExpanded] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<{ couponCode?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sendCoupon, setSendCoupon] = useState(true);
  const [discountPercent, setDiscountPercent] = useState(10);

  const alreadySent = !!cart.recoverySentAt;

  const handleSend = async () => {
    setSending(true);
    setError(null);
    try {
      await onRecover(cart.cartId, { sendCoupon, discountPercent });
      setSent({ couponCode: sendCoupon ? `~${discountPercent}%` : undefined });
    } catch (e: any) {
      setError(e.message ?? "Failed to send");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="border border-line rounded-xl bg-canvas overflow-hidden">
      {/* Header row */}
      <div className="flex items-start gap-4 p-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-ink truncate">{cart.displayName || cart.email}</span>
            {cart.displayName && (
              <span className="text-sm text-ink-muted truncate">{cart.email}</span>
            )}
            <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
              <Clock className="w-3 h-3" />
              {timeAgo(cart.idleHours)}
            </span>
          </div>
          <div className="flex flex-wrap gap-3 mt-1">
            <span className="text-sm text-ink-secondary">{cart.itemCount} item{cart.itemCount !== 1 ? "s" : ""}</span>
            <span className="text-sm font-semibold text-ink">{money(cart.cartTotalMinor)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {sent ? (
            <span className="inline-flex items-center gap-1.5 text-sm text-success font-medium">
              <CheckCircle className="w-4 h-4" />
              Email sent{sent.couponCode ? ` (${sent.couponCode} off)` : ""}
            </span>
          ) : (
            <>
              {alreadySent && (
                <span className="inline-flex items-center gap-1 text-xs text-amber-600">
                  <AlertCircle className="w-3 h-3" />
                  Sent {new Date(cart.recoverySentAt!).toLocaleDateString("en-IN")}
                </span>
              )}
              {/* Coupon toggle */}
              <label className="flex items-center gap-1.5 text-sm text-ink-secondary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={sendCoupon}
                  onChange={(e) => setSendCoupon(e.target.checked)}
                  className="rounded"
                />
                Coupon
              </label>
              {sendCoupon && (
                <select
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Number(e.target.value))}
                  className="text-sm border border-line rounded-lg px-2 py-1 bg-canvas text-ink"
                >
                  {[5, 10, 15, 20].map((v) => (
                    <option key={v} value={v}>{v}% off</option>
                  ))}
                </select>
              )}
              <button
                onClick={handleSend}
                disabled={sending}
                className="inline-flex items-center gap-1.5 min-h-9 px-4 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-hover disabled:opacity-50 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                {sending ? "Sending…" : alreadySent ? "Resend" : "Send Email"}
              </button>
            </>
          )}
          <button
            onClick={() => setExpanded((x) => !x)}
            className="p-1.5 rounded-lg hover:bg-surface-muted text-ink-muted transition-colors"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {error && (
        <div className="px-4 pb-3 flex items-center gap-2 text-sm text-red-600">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}

      {/* Expanded items */}
      {expanded && (
        <div className="border-t border-line bg-surface-muted px-4 py-3 space-y-2">
          {cart.items.map((item, i) => (
            <div key={i} className="flex justify-between items-start text-sm">
              <div>
                <span className="text-ink font-medium">{item.productTitle}</span>
                {(item.variantSize || item.variantColour) && (
                  <span className="text-ink-muted ml-2 text-xs">
                    {[item.variantSize, item.variantColour].filter(Boolean).join(" · ")}
                  </span>
                )}
              </div>
              <span className="text-ink-secondary shrink-0 ml-4">
                {money(item.unitPriceMinor)} × {item.quantity}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const FILTERS = [2, 6, 12, 24, 48] as const;

export default function AbandonedCartsPage() {
  const [carts, setCarts] = useState<AbandonedCart[]>([]);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">("loading");
  const [minIdleHours, setMinIdleHours] = useState(2);

  const load = useCallback(async (hours: number) => {
    setLoadState("loading");
    const res = await api<{ data: AbandonedCart[]; total: number }>(`/admin/abandoned-carts?minIdleHours=${hours}`);
    if (res.ok) {
      setCarts((res.body as any)?.data ?? []);
      setLoadState("ready");
    } else {
      setLoadState("error");
    }
  }, []);

  useEffect(() => {
    load(minIdleHours);
  }, [load, minIdleHours]);

  const handleRecover = useCallback(
    async (cartId: string, opts: { sendCoupon: boolean; discountPercent: number }) => {
      const res = await api(`/admin/abandoned-carts/${cartId}/recover`, {
        method: "POST",
        json: opts,
      });
      if (!res.ok) throw new Error(res.message ?? "Failed to send recovery email");
    },
    []
  );

  const totalValue = carts.reduce((s, c) => s + c.cartTotalMinor, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-semibold text-ink flex items-center gap-2">
            <ShoppingCart className="w-6 h-6" />
            Abandoned Carts
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Logged-in users who added items but didn't checkout. Send a recovery email with an auto-generated coupon.
          </p>
        </div>
        <button
          onClick={() => load(minIdleHours)}
          disabled={loadState === "loading"}
          className="inline-flex items-center gap-1.5 min-h-9 px-4 rounded-full border border-line text-sm text-ink hover:bg-surface-muted disabled:opacity-50 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loadState === "loading" ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm text-ink-muted">Show carts idle for more than:</span>
        {FILTERS.map((h) => (
          <button
            key={h}
            onClick={() => setMinIdleHours(h)}
            className={`min-h-8 px-3 rounded-full text-sm font-medium border transition-colors ${
              minIdleHours === h
                ? "bg-primary text-on-primary border-primary"
                : "border-line text-ink-secondary hover:bg-surface-muted"
            }`}
          >
            {h}h
          </button>
        ))}
      </div>

      {/* Stats */}
      {loadState === "ready" && carts.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="border border-line rounded-xl p-4">
            <div className="text-2xl font-semibold text-ink">{carts.length}</div>
            <div className="text-sm text-ink-muted mt-0.5">Abandoned carts</div>
          </div>
          <div className="border border-line rounded-xl p-4">
            <div className="text-2xl font-semibold text-ink">{money(totalValue)}</div>
            <div className="text-sm text-ink-muted mt-0.5">Total cart value</div>
          </div>
          <div className="border border-line rounded-xl p-4">
            <div className="text-2xl font-semibold text-ink">{money(Math.round(totalValue / carts.length))}</div>
            <div className="text-sm text-ink-muted mt-0.5">Avg cart value</div>
          </div>
        </div>
      )}

      {/* List */}
      {loadState === "loading" && (
        <div className="text-center py-16 text-ink-muted">Loading abandoned carts…</div>
      )}

      {loadState === "error" && (
        <div className="text-center py-16">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
          <p className="text-ink-secondary">Failed to load abandoned carts.</p>
        </div>
      )}

      {loadState === "ready" && carts.length === 0 && (
        <div className="text-center py-16">
          <ShoppingCart className="w-10 h-10 text-ink-muted mx-auto mb-3" />
          <p className="text-ink-secondary font-medium">No abandoned carts</p>
          <p className="text-sm text-ink-muted mt-1">No carts have been idle for more than {minIdleHours} hours.</p>
        </div>
      )}

      {loadState === "ready" && carts.length > 0 && (
        <div className="space-y-3">
          {carts.map((cart) => (
            <CartRow key={cart.cartId} cart={cart} onRecover={handleRecover} />
          ))}
        </div>
      )}
    </div>
  );
}
