import { clsx as e } from "clsx";
import { extendTailwindMerge as t } from "tailwind-merge";
import { ArrowSquareOutIcon as n, ArrowUUpLeftIcon as r, ArrowsLeftRightIcon as i, BackspaceIcon as a, BellIcon as o, CalendarIcon as ee, CaretDownIcon as te, CaretLeftIcon as s, CaretRightIcon as c, CheckCircleIcon as l, CheckIcon as u, ClipboardTextIcon as d, ClockCounterClockwiseIcon as f, CopyIcon as p, CreditCardIcon as m, DotsThreeIcon as h, EnvelopeSimpleIcon as g, EyeIcon as _, FloppyDiskIcon as v, HandbagIcon as y, InfoIcon as b, LeafIcon as x, ListBulletsIcon as S, ListIcon as C, LockIcon as w, LockOpenIcon as T, MagnifyingGlassIcon as E, MapPinIcon as D, MinusIcon as O, MoneyIcon as k, MoonIcon as A, PackageIcon as ne, PencilSimpleIcon as j, PhoneIcon as M, PlusIcon as N, PrinterIcon as P, ReceiptIcon as F, ShieldCheckIcon as I, ShoppingCartIcon as L, SignOutIcon as R, SlidersHorizontalIcon as z, SquaresFourIcon as B, StorefrontIcon as V, SunIcon as H, TagIcon as U, TrashIcon as W, TrendUpIcon as G, TruckIcon as K, UserPlusIcon as q, UsersIcon as J, WarehouseIcon as Y, WarningCircleIcon as X, WarningIcon as Z, XIcon as re } from "@phosphor-icons/react";
import { jsx as ie } from "react/jsx-runtime";
// src/lib/utils.ts
var ae = t({ extend: { classGroups: {
	"type-style": [{ type: [(e) => /^[a-z0-9-]+$/.test(e)] }],
	z: [{ z: [
		"base",
		"raised",
		"sticky",
		"dropdown",
		"overlay",
		"modal",
		"popover",
		"toast"
	] }]
} } });
function Q(...t) {
	return ae(e(t));
}
// src/icons/registry.ts
var $ = {
	"arrow-square-out": n,
	"arrow-u-up-left": r,
	"arrows-left-right": i,
	backspace: a,
	bell: o,
	calendar: ee,
	"caret-down": te,
	"caret-left": s,
	"caret-right": c,
	check: u,
	"check-circle": l,
	"clipboard-text": d,
	"clock-counter-clockwise": f,
	copy: p,
	"credit-card": m,
	"dots-three": h,
	"envelope-simple": g,
	eye: _,
	"floppy-disk": v,
	handbag: y,
	info: b,
	leaf: x,
	list: C,
	"list-bullets": S,
	lock: w,
	"lock-open": T,
	"magnifying-glass": E,
	"map-pin": D,
	minus: O,
	money: k,
	moon: A,
	package: ne,
	"pencil-simple": j,
	phone: M,
	plus: N,
	printer: P,
	receipt: F,
	"shield-check": I,
	"shopping-cart": L,
	"sign-out": R,
	"sliders-horizontal": z,
	"squares-four": B,
	storefront: V,
	sun: H,
	tag: U,
	trash: W,
	"trend-up": G,
	truck: K,
	"user-plus": q,
	users: J,
	warehouse: Y,
	warning: Z,
	"warning-circle": X,
	x: re
}, oe = Object.keys($), se = {
	xs: "size-icon-xs",
	sm: "size-icon-sm",
	md: "size-icon-md",
	lg: "size-icon-lg"
};
function ce({ name: e, size: t = "sm", label: n, className: r, ...i }) {
	let a = $[e];
	return /* @__PURE__ */ ie(a, {
		weight: "regular",
		className: Q("shrink-0", se[t], r),
		"aria-hidden": !n || void 0,
		"aria-label": n,
		role: n ? "img" : void 0,
		focusable: "false",
		...i
	});
}
export { Q as i, oe as n, $ as r, ce as t };
