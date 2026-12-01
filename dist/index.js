import { i as e, t } from "./Icon-B7G_44Kj.js";
import { Children as n, cloneElement as r, createContext as i, isValidElement as a, useCallback as o, useContext as s, useEffect as c, useId as l, useMemo as u, useState as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
import { Accordion as h, AlertDialog as g, Avatar as _, Checkbox as v, Dialog as y, DropdownMenu as b, Label as ee, Popover as x, Progress as S, RadioGroup as C, Select as w, Separator as te, Slot as T, Switch as E, Tabs as D, Tooltip as O } from "radix-ui";
import { cva as k } from "class-variance-authority";
import { Toaster as ne, toast as re } from "sonner";
import { Command as A } from "cmdk";
// src/theme/ThemeProvider.tsx
var j = i(null), ie = () => typeof window < "u" && window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
function ae(e) {
	if (!e || typeof window > "u") return null;
	try {
		let t = window.localStorage.getItem(e);
		return t === "dark" || t === "light" || t === "system" ? t : null;
	} catch {
		return null;
	}
}
function oe({ children: e, defaultTheme: t = "dark", storageKey: n = "betterone-theme" }) {
	let [r, i] = d(() => ae(n) ?? t), [a, s] = d(ie);
	c(() => {
		let e = window.matchMedia?.("(prefers-color-scheme: light)");
		if (!e) return;
		let t = () => s(e.matches ? "light" : "dark");
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let l = r === "system" ? a : r;
	c(() => {
		document.documentElement.dataset.theme = l;
	}, [l]);
	let f = o((e) => {
		if (i(e), n) try {
			window.localStorage.setItem(n, e);
		} catch {}
	}, [n]), m = u(() => ({
		theme: r,
		resolvedTheme: l,
		setTheme: f
	}), [
		r,
		l,
		f
	]);
	return /* @__PURE__ */ p(j.Provider, {
		value: m,
		children: e
	});
}
function se() {
	return s(j);
}
function ce() {
	let e = s(j);
	if (!e) throw Error("useTheme must be used inside <ThemeProvider>");
	return e;
}
// src/components/button/Button.tsx
var M = k([
	"inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md",
	"transition-colors select-none cursor-pointer",
	"focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring",
	"disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
	"[&_svg]:pointer-events-none [&_svg]:shrink-0"
], {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary-hover",
			secondary: "bg-secondary text-secondary-foreground",
			outline: "border border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:border-transparent",
			ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
			destructive: "bg-destructive text-destructive-foreground",
			link: "text-link"
		},
		size: {
			sm: "h-control-sm min-h-control-sm px-3 type-label-medium [&_svg]:size-icon-sm",
			md: "h-control-md min-h-control-md px-4 type-label-medium [&_svg]:size-icon-sm",
			lg: "h-control-lg min-h-control-lg px-6 type-body-default-medium [&_svg]:size-icon-md"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "md"
	}
});
function le({ className: t, variant: n, size: r, leadingIcon: i, trailingIcon: a, asChild: o = !1, type: s, children: c, ...l }) {
	let u = o ? T.Root : "button";
	return /* @__PURE__ */ p(u, {
		"data-slot": "button",
		"data-variant": n ?? "default",
		"data-size": r ?? "md",
		className: e(M({
			variant: n,
			size: r
		}), t),
		type: o ? void 0 : s ?? "button",
		...l,
		children: o ? c : /* @__PURE__ */ m(f, { children: [
			i,
			c,
			a
		] })
	});
}
// src/components/icon-button/IconButton.tsx
var ue = k("px-0", {
	variants: { size: {
		sm: "size-control-sm min-w-control-sm",
		md: "size-control-md min-w-control-md",
		lg: "size-control-lg min-w-control-lg"
	} },
	defaultVariants: { size: "md" }
});
function N({ className: t, variant: n, size: r, icon: i, asChild: a = !1, type: o, ...s }) {
	let c = a ? T.Root : "button";
	return /* @__PURE__ */ p(c, {
		"data-slot": "icon-button",
		"data-variant": n ?? "default",
		"data-size": r ?? "md",
		className: e(M({
			variant: n,
			size: r
		}), ue({ size: r }), t),
		type: a ? void 0 : o ?? "button",
		...s,
		children: i
	});
}
// src/components/label/Label.tsx
function P({ className: t, ...n }) {
	return /* @__PURE__ */ p(ee.Root, {
		"data-slot": "label",
		className: e("inline-flex items-center gap-2 type-label-medium text-foreground select-none", "peer-disabled:cursor-not-allowed peer-disabled:opacity-50", t),
		...n
	});
}
// src/lib/styles.ts
var F = "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring", I = [
	"w-full min-w-0 rounded-md border border-input bg-background px-3 text-foreground type-body-small",
	"placeholder:text-muted-foreground transition-colors",
	F,
	"focus-visible:border-transparent",
	"aria-invalid:border-destructive",
	"disabled:cursor-not-allowed disabled:opacity-50"
].join(" "), L = "z-dropdown overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md", R = "relative flex w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 type-body-small text-popover-foreground outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-icon-sm", z = "fixed inset-0 z-overlay bg-overlay/60 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0", B = "fixed left-1/2 top-1/2 z-modal flex w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-xl border border-border bg-background p-6 text-foreground shadow-xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", V = "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95";
// src/components/input/Input.tsx
function de({ className: t, type: n = "text", ...r }) {
	return /* @__PURE__ */ p("input", {
		"data-slot": "input",
		type: n,
		className: e(I, "flex h-control-md min-h-control-md py-1", "file:mr-3 file:border-0 file:bg-transparent file:type-label-medium file:text-foreground", t),
		...r
	});
}
// src/components/textarea/Textarea.tsx
function fe({ className: t, ...n }) {
	return /* @__PURE__ */ p("textarea", {
		"data-slot": "textarea",
		className: e(I, "flex min-h-21 resize-y pt-2 pb-1", t),
		...n
	});
}
// src/components/field/Field.tsx
function pe({ label: t, hint: i, error: o, disabled: s, required: c, children: u, className: d }) {
	let f = l(), h = `${f}-control`, g = `${f}-message`, _ = o ?? i, v = n.only(u), y = v.props, b = a(v) ? r(v, {
		id: y.id ?? h,
		"aria-describedby": _ ? g : void 0,
		"aria-invalid": o ? !0 : y["aria-invalid"],
		disabled: s ?? y.disabled,
		required: c ?? y.required
	}) : v;
	return /* @__PURE__ */ m("div", {
		"data-slot": "field",
		"data-invalid": o ? "" : void 0,
		"data-disabled": s ? "" : void 0,
		className: e("flex flex-col gap-2", d),
		children: [
			/* @__PURE__ */ m(P, {
				htmlFor: y.id ?? h,
				children: [t, c ? /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: "text-destructive",
					children: "*"
				}) : null]
			}),
			b,
			_ ? /* @__PURE__ */ p("p", {
				id: g,
				role: o ? "alert" : void 0,
				className: e("type-caption-regular", o ? "text-destructive" : "text-muted-foreground"),
				children: _
			}) : null
		]
	});
}
// src/components/checkbox/Checkbox.tsx
function me({ className: n, ...r }) {
	return /* @__PURE__ */ p(v.Root, {
		"data-slot": "checkbox",
		className: e("peer grid size-4 shrink-0 place-items-center rounded-sm border border-input bg-background transition-colors", "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground", F, "focus-visible:border-transparent aria-invalid:border-destructive", "disabled:cursor-not-allowed disabled:opacity-50", n),
		...r,
		children: /* @__PURE__ */ m(v.Indicator, {
			"data-slot": "checkbox-indicator",
			className: "group grid place-items-center",
			children: [/* @__PURE__ */ p(t, {
				name: "check",
				size: "xs",
				className: "group-data-[state=indeterminate]:hidden"
			}), /* @__PURE__ */ p(t, {
				name: "minus",
				size: "xs",
				className: "hidden group-data-[state=indeterminate]:block"
			})]
		})
	});
}
// src/components/switch/Switch.tsx
function H({ className: t, ...n }) {
	return /* @__PURE__ */ p(E.Root, {
		"data-slot": "switch",
		className: e("peer inline-flex h-5.5 w-10 shrink-0 items-center rounded-full bg-input p-0.5 transition-colors", "data-[state=checked]:bg-primary", F, "disabled:cursor-not-allowed disabled:opacity-50", t),
		...n,
		children: /* @__PURE__ */ p(E.Thumb, {
			"data-slot": "switch-thumb",
			className: "pointer-events-none block size-4.5 rounded-full bg-background transition-transform data-[state=checked]:translate-x-4.5"
		})
	});
}
// src/components/switch/SwitchField.tsx
function he({ title: t, description: n, className: r, id: i, ...a }) {
	let o = l(), s = i ?? o;
	return /* @__PURE__ */ m("div", {
		"data-slot": "switch-field",
		className: e("flex items-center gap-3 rounded-lg border border-border p-3", r),
		children: [/* @__PURE__ */ m("label", {
			htmlFor: s,
			className: "flex flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ p("span", {
				className: "type-label-medium text-foreground",
				children: t
			}), n ? /* @__PURE__ */ p("span", {
				className: "type-caption-regular text-muted-foreground",
				children: n
			}) : null]
		}), /* @__PURE__ */ p(H, {
			id: s,
			...a
		})]
	});
}
// src/components/radio-group/RadioGroup.tsx
function ge({ className: t, ...n }) {
	return /* @__PURE__ */ p(C.Root, {
		"data-slot": "radio-group",
		className: e("grid gap-3", t),
		...n
	});
}
function _e({ className: t, label: n, id: r, ...i }) {
	let a = l(), o = r ?? a, s = /* @__PURE__ */ p(C.Item, {
		"data-slot": "radio-group-item",
		id: o,
		className: e("peer grid size-4 shrink-0 place-items-center rounded-full border border-input bg-background transition-colors", "data-[state=checked]:border-primary", F, "focus-visible:border-transparent aria-invalid:border-destructive", "disabled:cursor-not-allowed disabled:opacity-50", t),
		...i,
		children: /* @__PURE__ */ p(C.Indicator, { className: "block size-2 rounded-full bg-primary" })
	});
	return n ? /* @__PURE__ */ m("div", {
		className: "flex items-center gap-2",
		children: [s, /* @__PURE__ */ p("label", {
			htmlFor: o,
			className: "type-body-small text-foreground peer-disabled:opacity-50",
			children: n
		})]
	}) : s;
}
// src/components/select/Select.tsx
function ve(e) {
	return /* @__PURE__ */ p(w.Root, {
		"data-slot": "select",
		...e
	});
}
function ye(e) {
	return /* @__PURE__ */ p(w.Group, {
		"data-slot": "select-group",
		...e
	});
}
function be(e) {
	return /* @__PURE__ */ p(w.Value, {
		"data-slot": "select-value",
		...e
	});
}
function xe({ className: n, children: r, ...i }) {
	return /* @__PURE__ */ m(w.Trigger, {
		"data-slot": "select-trigger",
		className: e(I, "flex h-control-md min-h-control-md items-center justify-between gap-2 py-1 text-left", "data-[placeholder]:text-muted-foreground [&>span]:truncate", n),
		...i,
		children: [r, /* @__PURE__ */ p(w.Icon, {
			asChild: !0,
			children: /* @__PURE__ */ p(t, {
				name: "caret-down",
				size: "sm",
				className: "text-muted-foreground"
			})
		})]
	});
}
function Se({ className: t, children: n, position: r = "popper", ...i }) {
	return /* @__PURE__ */ p(w.Portal, { children: /* @__PURE__ */ p(w.Content, {
		"data-slot": "select-content",
		position: r,
		sideOffset: 4,
		className: e(L, "max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width)", t),
		...i,
		children: /* @__PURE__ */ p(w.Viewport, {
			className: "flex flex-col gap-0.5",
			children: n
		})
	}) });
}
function Ce({ className: n, children: r, ...i }) {
	return /* @__PURE__ */ m(w.Item, {
		"data-slot": "select-item",
		className: e(R, "pr-8", n),
		...i,
		children: [/* @__PURE__ */ p(w.ItemText, { children: r }), /* @__PURE__ */ p(w.ItemIndicator, {
			className: "absolute right-2 grid place-items-center",
			children: /* @__PURE__ */ p(t, {
				name: "check",
				size: "sm"
			})
		})]
	});
}
function we({ className: t, ...n }) {
	return /* @__PURE__ */ p(w.Label, {
		"data-slot": "select-label",
		className: e("px-2 py-1.5 type-caption-default text-muted-foreground", t),
		...n
	});
}
function Te({ className: t, ...n }) {
	return /* @__PURE__ */ p(w.Separator, {
		"data-slot": "select-separator",
		className: e("-mx-1 my-1 h-px bg-border", t),
		...n
	});
}
// src/components/badge/Badge.tsx
var U = k("inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-sm px-2 py-0.5 type-caption-default [&_svg]:size-icon-xs [&_svg]:shrink-0", {
	variants: { variant: {
		default: "bg-primary text-primary-foreground",
		secondary: "bg-secondary text-secondary-foreground",
		outline: "border border-border text-foreground",
		destructive: "bg-destructive-muted text-destructive",
		success: "bg-success-muted text-success",
		warning: "bg-warning-muted text-warning-muted-foreground",
		info: "bg-info-muted text-info"
	} },
	defaultVariants: { variant: "default" }
});
function Ee({ className: t, variant: n, icon: r, asChild: i = !1, children: a, ...o }) {
	let s = i ? T.Root : "span";
	return /* @__PURE__ */ p(s, {
		"data-slot": "badge",
		"data-variant": n ?? "default",
		className: e(U({ variant: n }), t),
		...o,
		children: i ? a : /* @__PURE__ */ m(f, { children: [r, a] })
	});
}
// src/components/alert/Alert.tsx
var De = k("flex w-full items-start gap-3 rounded-lg border px-4 py-3 [&>svg]:size-icon-md", {
	variants: { variant: {
		default: "border-border bg-background text-foreground",
		destructive: "border-destructive bg-destructive-muted text-destructive",
		success: "border-success bg-success-muted text-success",
		warning: "border-warning bg-warning-muted text-warning-muted-foreground",
		info: "border-info bg-info-muted text-info"
	} },
	defaultVariants: { variant: "default" }
}), Oe = {
	default: "info",
	destructive: "warning-circle",
	success: "check-circle",
	warning: "warning",
	info: "info"
};
function ke({ variant: n = "default", title: r, description: i, icon: a, className: o, children: s, ...c }) {
	return /* @__PURE__ */ m("div", {
		"data-slot": "alert",
		"data-variant": n,
		role: n === "destructive" || n === "warning" ? "alert" : "status",
		className: e(De({ variant: n }), o),
		...c,
		children: [a === void 0 ? /* @__PURE__ */ p(t, {
			name: Oe[n],
			size: "md"
		}) : a, /* @__PURE__ */ m("div", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [
				r ? /* @__PURE__ */ p("p", {
					className: "type-label-semibold",
					children: r
				}) : null,
				i ? /* @__PURE__ */ p("div", {
					className: "type-body-small",
					children: i
				}) : null,
				s
			]
		})]
	});
}
// src/components/toast/Toaster.tsx
function Ae({ toastOptions: n, style: r, ...i }) {
	let a = se();
	return /* @__PURE__ */ p(ne, {
		theme: a?.resolvedTheme ?? "dark",
		gap: 8,
		style: {
			"--width": "22.5rem",
			...r
		},
		icons: {
			success: /* @__PURE__ */ p(t, {
				name: "check-circle",
				className: "text-success"
			}),
			error: /* @__PURE__ */ p(t, {
				name: "warning-circle",
				className: "text-destructive"
			}),
			info: /* @__PURE__ */ p(t, {
				name: "info",
				className: "text-info"
			}),
			warning: /* @__PURE__ */ p(t, {
				name: "warning",
				className: "text-warning"
			})
		},
		toastOptions: {
			...n,
			unstyled: !0,
			classNames: {
				toast: e("z-toast flex w-(--width) items-center gap-3 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-lg", n?.classNames?.toast),
				title: "type-body-small text-popover-foreground",
				description: "type-caption-regular text-muted-foreground",
				icon: "shrink-0 [&_svg]:size-icon-sm",
				content: "flex flex-1 flex-col gap-0.5",
				actionButton: "ml-auto shrink-0 cursor-pointer rounded-sm type-label-semibold text-link hover:underline focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-ring",
				cancelButton: "ml-auto shrink-0 cursor-pointer type-label-medium text-muted-foreground",
				closeButton: "text-muted-foreground",
				...n?.classNames
			}
		},
		...i
	});
}
// src/components/skeleton/Skeleton.tsx
var je = {
	line: "h-4 w-full rounded-sm",
	"line-short": "h-4 w-30 rounded-sm",
	circle: "size-10 rounded-full",
	rectangle: "h-25 w-full rounded-md"
};
function Me({ shape: t = "line", className: n, ...r }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "skeleton",
		"aria-hidden": "true",
		className: e("animate-pulse bg-muted", je[t], n),
		...r
	});
}
// src/components/spinner/Spinner.tsx
var Ne = {
	sm: "size-icon-sm",
	md: "size-icon-md",
	lg: "size-icon-lg"
};
function Pe({ size: t = "md", label: n = "Loading", className: r, ...i }) {
	return /* @__PURE__ */ p("svg", {
		"data-slot": "spinner",
		role: "status",
		"aria-label": n,
		viewBox: "0 0 24 24",
		fill: "none",
		className: e("shrink-0 animate-spin", Ne[t], r),
		...i,
		children: /* @__PURE__ */ p("circle", {
			cx: "12",
			cy: "12",
			r: "10.68",
			stroke: "currentColor",
			strokeWidth: "2.64",
			strokeDasharray: "50.33 67.1"
		})
	});
}
// src/components/progress/Progress.tsx
function Fe({ value: t, className: n, ...r }) {
	let i = Math.min(100, Math.max(0, t));
	return /* @__PURE__ */ p(S.Root, {
		"data-slot": "progress",
		value: i,
		className: e("relative h-2 w-full overflow-hidden rounded-full bg-muted", n),
		...r,
		children: /* @__PURE__ */ p(S.Indicator, {
			"data-slot": "progress-indicator",
			className: e("h-full rounded-full transition-[width]", i >= 100 ? "bg-success" : "bg-primary"),
			style: { width: `${i}%` }
		})
	});
}
// src/components/tooltip/Tooltip.tsx
function W({ delayDuration: e = 300, ...t }) {
	return /* @__PURE__ */ p(O.Provider, {
		delayDuration: e,
		...t
	});
}
function Ie({ content: t, side: n = "top", children: r, className: i, ...a }) {
	return /* @__PURE__ */ p(W, { children: /* @__PURE__ */ m(O.Root, {
		...a,
		children: [/* @__PURE__ */ p(O.Trigger, {
			asChild: !0,
			children: r
		}), /* @__PURE__ */ p(O.Portal, { children: /* @__PURE__ */ m(O.Content, {
			"data-slot": "tooltip",
			side: n,
			sideOffset: 4,
			className: e("z-popover rounded-md bg-foreground px-3 py-1.5 type-caption-default text-background shadow-md", "animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", i),
			children: [t, /* @__PURE__ */ p(O.Arrow, {
				width: 12,
				height: 6,
				className: "fill-foreground"
			})]
		}) })]
	}) });
}
// src/components/dialog/Dialog.tsx
function G(e) {
	return /* @__PURE__ */ p(y.Root, {
		"data-slot": "dialog",
		...e
	});
}
function Le(e) {
	return /* @__PURE__ */ p(y.Trigger, {
		"data-slot": "dialog-trigger",
		...e
	});
}
function Re(e) {
	return /* @__PURE__ */ p(y.Close, {
		"data-slot": "dialog-close",
		...e
	});
}
function K({ className: n, children: r, showClose: i = !0, ...a }) {
	return /* @__PURE__ */ m(y.Portal, { children: [/* @__PURE__ */ p(y.Overlay, {
		"data-slot": "dialog-overlay",
		className: z
	}), /* @__PURE__ */ m(y.Content, {
		"data-slot": "dialog-content",
		className: e(B, "max-w-120", n),
		...a,
		children: [r, i ? /* @__PURE__ */ p(y.Close, {
			asChild: !0,
			children: /* @__PURE__ */ p(N, {
				variant: "ghost",
				size: "sm",
				icon: /* @__PURE__ */ p(t, { name: "x" }),
				"aria-label": "Close",
				className: "absolute right-4 top-4"
			})
		}) : null]
	})] });
}
function ze({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "dialog-header",
		className: e("flex flex-col gap-1.5 pr-8", t),
		...n
	});
}
function Be({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "dialog-footer",
		className: e("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t),
		...n
	});
}
function q({ className: t, ...n }) {
	return /* @__PURE__ */ p(y.Title, {
		"data-slot": "dialog-title",
		className: e("type-heading-h4 text-foreground", t),
		...n
	});
}
function J({ className: t, ...n }) {
	return /* @__PURE__ */ p(y.Description, {
		"data-slot": "dialog-description",
		className: e("type-body-small text-muted-foreground", t),
		...n
	});
}
// src/components/alert-dialog/AlertDialog.tsx
function Ve(e) {
	return /* @__PURE__ */ p(g.Root, {
		"data-slot": "alert-dialog",
		...e
	});
}
function He(e) {
	return /* @__PURE__ */ p(g.Trigger, {
		"data-slot": "alert-dialog-trigger",
		...e
	});
}
function Ue({ className: t, ...n }) {
	return /* @__PURE__ */ m(g.Portal, { children: [/* @__PURE__ */ p(g.Overlay, {
		"data-slot": "alert-dialog-overlay",
		className: z
	}), /* @__PURE__ */ p(g.Content, {
		"data-slot": "alert-dialog-content",
		className: e(B, "max-w-110", t),
		...n
	})] });
}
function We({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "alert-dialog-header",
		className: e("flex flex-col gap-2", t),
		...n
	});
}
function Ge({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "alert-dialog-footer",
		className: e("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t),
		...n
	});
}
function Ke({ className: t, ...n }) {
	return /* @__PURE__ */ p(g.Title, {
		"data-slot": "alert-dialog-title",
		className: e("type-heading-h4 text-foreground", t),
		...n
	});
}
function qe({ className: t, ...n }) {
	return /* @__PURE__ */ p(g.Description, {
		"data-slot": "alert-dialog-description",
		className: e("type-body-small text-muted-foreground", t),
		...n
	});
}
function Je({ className: t, variant: n = "default", ...r }) {
	return /* @__PURE__ */ p(g.Action, {
		"data-slot": "alert-dialog-action",
		className: e(M({ variant: n }), t),
		...r
	});
}
function Ye({ className: t, ...n }) {
	return /* @__PURE__ */ p(g.Cancel, {
		"data-slot": "alert-dialog-cancel",
		className: e(M({ variant: "outline" }), t),
		...n
	});
}
// src/components/sheet/Sheet.tsx
function Xe(e) {
	return /* @__PURE__ */ p(y.Root, {
		"data-slot": "sheet",
		...e
	});
}
function Ze(e) {
	return /* @__PURE__ */ p(y.Trigger, {
		"data-slot": "sheet-trigger",
		...e
	});
}
function Qe(e) {
	return /* @__PURE__ */ p(y.Close, {
		"data-slot": "sheet-close",
		...e
	});
}
var $e = k(["fixed z-modal flex flex-col gap-6 border-border bg-background p-6 text-foreground shadow-xl", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:duration-300 data-[state=closed]:duration-200"], {
	variants: { side: {
		right: "inset-y-0 right-0 h-full w-full max-w-120 border-l data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right",
		left: "inset-y-0 left-0 h-full w-full max-w-120 border-r data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left",
		bottom: "inset-x-0 bottom-0 max-h-[85vh] rounded-t-xl border-t data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
		top: "inset-x-0 top-0 max-h-[85vh] rounded-b-xl border-b data-[state=open]:slide-in-from-top data-[state=closed]:slide-out-to-top"
	} },
	defaultVariants: { side: "right" }
});
function et({ className: n, children: r, side: i = "right", showClose: a = !0, ...o }) {
	return /* @__PURE__ */ m(y.Portal, { children: [/* @__PURE__ */ p(y.Overlay, {
		"data-slot": "sheet-overlay",
		className: z
	}), /* @__PURE__ */ m(y.Content, {
		"data-slot": "sheet-content",
		className: e($e({ side: i }), n),
		...o,
		children: [r, a ? /* @__PURE__ */ p(y.Close, {
			asChild: !0,
			children: /* @__PURE__ */ p(N, {
				variant: "ghost",
				size: "sm",
				icon: /* @__PURE__ */ p(t, { name: "x" }),
				"aria-label": "Close",
				className: "absolute right-4 top-4"
			})
		}) : null]
	})] });
}
function tt({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "sheet-header",
		className: e("flex flex-col gap-1.5 pr-8", t),
		...n
	});
}
function nt({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "sheet-footer",
		className: e("mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t),
		...n
	});
}
function rt({ className: t, ...n }) {
	return /* @__PURE__ */ p(y.Title, {
		"data-slot": "sheet-title",
		className: e("type-heading-h4 text-foreground", t),
		...n
	});
}
function it({ className: t, ...n }) {
	return /* @__PURE__ */ p(y.Description, {
		"data-slot": "sheet-description",
		className: e("type-body-small text-muted-foreground", t),
		...n
	});
}
// src/components/popover/Popover.tsx
function at(e) {
	return /* @__PURE__ */ p(x.Root, {
		"data-slot": "popover",
		...e
	});
}
function ot(e) {
	return /* @__PURE__ */ p(x.Trigger, {
		"data-slot": "popover-trigger",
		...e
	});
}
function st(e) {
	return /* @__PURE__ */ p(x.Anchor, {
		"data-slot": "popover-anchor",
		...e
	});
}
function ct({ className: t, align: n = "center", sideOffset: r = 4, ...i }) {
	return /* @__PURE__ */ p(x.Portal, { children: /* @__PURE__ */ p(x.Content, {
		"data-slot": "popover-content",
		align: n,
		sideOffset: r,
		className: e("z-popover flex w-72 flex-col gap-3 rounded-lg border border-border bg-popover p-4 text-popover-foreground shadow-md outline-none", V, t),
		...i
	}) });
}
function lt({ className: t, ...n }) {
	return /* @__PURE__ */ p("p", {
		"data-slot": "popover-title",
		className: e("type-label-semibold text-popover-foreground", t),
		...n
	});
}
function ut({ className: t, ...n }) {
	return /* @__PURE__ */ p("p", {
		"data-slot": "popover-description",
		className: e("type-body-small text-muted-foreground", t),
		...n
	});
}
// src/components/dropdown-menu/DropdownMenu.tsx
function dt(e) {
	return /* @__PURE__ */ p(b.Root, {
		"data-slot": "dropdown-menu",
		...e
	});
}
function ft(e) {
	return /* @__PURE__ */ p(b.Trigger, {
		"data-slot": "dropdown-menu-trigger",
		...e
	});
}
function pt(e) {
	return /* @__PURE__ */ p(b.Group, {
		"data-slot": "dropdown-menu-group",
		...e
	});
}
function mt({ className: t, sideOffset: n = 4, ...r }) {
	return /* @__PURE__ */ p(b.Portal, { children: /* @__PURE__ */ p(b.Content, {
		"data-slot": "dropdown-menu-content",
		sideOffset: n,
		className: e(L, "flex min-w-59 flex-col gap-0.5", V, t),
		...r
	}) });
}
function ht({ className: t, variant: n = "default", icon: r, shortcut: i, children: a, ...o }) {
	return /* @__PURE__ */ m(b.Item, {
		"data-slot": "dropdown-menu-item",
		"data-variant": n,
		className: e(R, n === "destructive" && "text-destructive data-[highlighted]:bg-destructive-muted data-[highlighted]:text-destructive", t),
		...o,
		children: [
			r,
			/* @__PURE__ */ p("span", {
				className: "flex-1",
				children: a
			}),
			i ? /* @__PURE__ */ p(Y, { children: i }) : null
		]
	});
}
function gt({ className: n, children: r, ...i }) {
	return /* @__PURE__ */ m(b.CheckboxItem, {
		"data-slot": "dropdown-menu-checkbox-item",
		className: e(R, "pl-8", n),
		...i,
		children: [/* @__PURE__ */ p(b.ItemIndicator, {
			className: "absolute left-2 grid place-items-center",
			children: /* @__PURE__ */ p(t, { name: "check" })
		}), r]
	});
}
function _t({ className: t, ...n }) {
	return /* @__PURE__ */ p(b.Label, {
		"data-slot": "dropdown-menu-label",
		className: e("px-2 py-1.5 type-caption-default text-muted-foreground", t),
		...n
	});
}
function vt({ className: t, ...n }) {
	return /* @__PURE__ */ p(b.Separator, {
		"data-slot": "dropdown-menu-separator",
		className: e("-mx-1 my-1 h-px bg-border", t),
		...n
	});
}
function Y({ className: t, ...n }) {
	return /* @__PURE__ */ p("span", {
		"data-slot": "dropdown-menu-shortcut",
		className: e("ml-auto type-caption-regular text-muted-foreground", t),
		...n
	});
}
// src/components/command/Command.tsx
function X({ className: t, ...n }) {
	return /* @__PURE__ */ p(A, {
		"data-slot": "command",
		className: e("flex w-full flex-col overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-lg", t),
		...n
	});
}
function yt({ title: e = "Command palette", children: t, ...n }) {
	return /* @__PURE__ */ p(G, {
		...n,
		children: /* @__PURE__ */ m(K, {
			showClose: !1,
			className: "max-w-110 gap-0 overflow-hidden p-0",
			children: [
				/* @__PURE__ */ p(q, {
					className: "sr-only",
					children: e
				}),
				/* @__PURE__ */ p(J, {
					className: "sr-only",
					children: "Search for a command to run."
				}),
				/* @__PURE__ */ p(X, {
					className: "rounded-none border-0 shadow-none",
					children: t
				})
			]
		})
	});
}
function bt({ className: n, ...r }) {
	return /* @__PURE__ */ m("div", {
		"data-slot": "command-input-wrapper",
		className: "flex items-center gap-2 border-b border-border p-3",
		children: [/* @__PURE__ */ p(t, {
			name: "magnifying-glass",
			className: "text-muted-foreground"
		}), /* @__PURE__ */ p(A.Input, {
			"data-slot": "command-input",
			className: e("w-full bg-transparent type-body-small text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50", n),
			...r
		})]
	});
}
function xt({ className: t, ...n }) {
	return /* @__PURE__ */ p(A.List, {
		"data-slot": "command-list",
		className: e("max-h-75 overflow-y-auto p-1", t),
		...n
	});
}
function St({ className: t, ...n }) {
	return /* @__PURE__ */ p(A.Empty, {
		"data-slot": "command-empty",
		className: e("py-6 text-center type-body-small text-muted-foreground", t),
		...n
	});
}
function Ct({ className: t, ...n }) {
	return /* @__PURE__ */ p(A.Group, {
		"data-slot": "command-group",
		className: e("flex flex-col [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:type-caption-default [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-items]]:flex [&_[cmdk-group-items]]:flex-col [&_[cmdk-group-items]]:gap-0.5", t),
		...n
	});
}
function wt({ className: t, ...n }) {
	return /* @__PURE__ */ p(A.Separator, {
		"data-slot": "command-separator",
		className: e("-mx-1 my-1 h-px bg-border", t),
		...n
	});
}
function Tt({ className: t, icon: n, shortcut: r, children: i, ...a }) {
	return /* @__PURE__ */ m(A.Item, {
		"data-slot": "command-item",
		className: e("relative flex h-10 cursor-default select-none items-center gap-2 rounded-sm p-2 type-body-small text-foreground outline-none", "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground", "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:size-icon-sm [&_svg]:shrink-0", t),
		...a,
		children: [
			n,
			/* @__PURE__ */ p("span", {
				className: "flex-1 truncate",
				children: i
			}),
			r ? /* @__PURE__ */ p(Z, { children: r }) : null
		]
	});
}
function Z({ className: t, ...n }) {
	return /* @__PURE__ */ p("span", {
		"data-slot": "command-shortcut",
		className: e("ml-auto type-caption-regular text-muted-foreground", t),
		...n
	});
}
// src/components/card/Card.tsx
function Et({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "card",
		className: e("flex flex-col gap-6 rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm", t),
		...n
	});
}
function Dt({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "card-header",
		className: e("flex flex-col gap-1.5", t),
		...n
	});
}
function Ot({ className: t, ...n }) {
	return /* @__PURE__ */ p("h3", {
		"data-slot": "card-title",
		className: e("type-heading-h4 text-card-foreground", t),
		...n
	});
}
function kt({ className: t, ...n }) {
	return /* @__PURE__ */ p("p", {
		"data-slot": "card-description",
		className: e("type-body-small text-muted-foreground", t),
		...n
	});
}
function At({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "card-content",
		className: e("flex flex-col gap-2 type-body-small", t),
		...n
	});
}
function jt({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "card-footer",
		className: e("flex items-center justify-end gap-2", t),
		...n
	});
}
// src/components/tabs/Tabs.tsx
function Mt({ className: t, ...n }) {
	return /* @__PURE__ */ p(D.Root, {
		"data-slot": "tabs",
		className: e("flex flex-col gap-3", t),
		...n
	});
}
function Nt({ className: t, ...n }) {
	return /* @__PURE__ */ p(D.List, {
		"data-slot": "tabs-list",
		className: e("inline-flex w-fit items-center gap-0.5 rounded-lg bg-muted p-1", t),
		...n
	});
}
function Pt({ className: t, ...n }) {
	return /* @__PURE__ */ p(D.Trigger, {
		"data-slot": "tabs-trigger",
		className: e("inline-flex min-h-control-sm items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-1", "type-label-medium text-muted-foreground transition-colors cursor-pointer", "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm", F, "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-icon-sm", t),
		...n
	});
}
function Ft({ className: t, ...n }) {
	return /* @__PURE__ */ p(D.Content, {
		"data-slot": "tabs-content",
		className: e("outline-none", F, t),
		...n
	});
}
// src/components/table/Table.tsx
function It({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "table-container",
		className: "relative w-full overflow-x-auto rounded-lg border border-border bg-background",
		children: /* @__PURE__ */ p("table", {
			"data-slot": "table",
			className: e("w-full caption-bottom border-collapse", t),
			...n
		})
	});
}
function Lt({ className: t, ...n }) {
	return /* @__PURE__ */ p("thead", {
		"data-slot": "table-header",
		className: e(t),
		...n
	});
}
function Rt({ className: t, ...n }) {
	return /* @__PURE__ */ p("tbody", {
		"data-slot": "table-body",
		className: e("[&_tr:last-child]:border-0", t),
		...n
	});
}
function zt({ className: t, ...n }) {
	return /* @__PURE__ */ p("tfoot", {
		"data-slot": "table-footer",
		className: e("border-t border-border bg-muted type-label-semibold [&>tr]:last:border-b-0", t),
		...n
	});
}
function Bt({ className: t, ...n }) {
	return /* @__PURE__ */ p("tr", {
		"data-slot": "table-row",
		className: e("border-b border-border transition-colors hover:bg-muted data-[state=selected]:bg-accent", t),
		...n
	});
}
function Vt({ className: t, ...n }) {
	return /* @__PURE__ */ p("th", {
		"data-slot": "table-head",
		className: e("h-10 whitespace-nowrap px-3 py-2 text-left align-middle type-label-medium text-muted-foreground", t),
		...n
	});
}
function Ht({ className: t, ...n }) {
	return /* @__PURE__ */ p("td", {
		"data-slot": "table-cell",
		className: e("h-10 px-3 py-2 align-middle type-body-small text-foreground", t),
		...n
	});
}
function Ut({ className: t, ...n }) {
	return /* @__PURE__ */ p("caption", {
		"data-slot": "table-caption",
		className: e("mt-3 type-caption-regular text-muted-foreground", t),
		...n
	});
}
// src/components/accordion/Accordion.tsx
function Wt(e) {
	return /* @__PURE__ */ p(h.Root, {
		"data-slot": "accordion",
		...e
	});
}
function Gt({ className: t, ...n }) {
	return /* @__PURE__ */ p(h.Item, {
		"data-slot": "accordion-item",
		className: e("border-b border-border", t),
		...n
	});
}
function Kt({ className: n, children: r, ...i }) {
	return /* @__PURE__ */ p(h.Header, {
		className: "flex",
		children: /* @__PURE__ */ m(h.Trigger, {
			"data-slot": "accordion-trigger",
			className: e("flex flex-1 cursor-pointer items-center justify-between gap-4 rounded-md py-4 text-left type-label-medium text-foreground", F, "disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180", n),
			...i,
			children: [r, /* @__PURE__ */ p(t, {
				name: "caret-down",
				className: "text-muted-foreground transition-transform duration-200"
			})]
		})
	});
}
function qt({ className: t, children: n, ...r }) {
	return /* @__PURE__ */ p(h.Content, {
		"data-slot": "accordion-content",
		className: "overflow-hidden type-body-small text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
		...r,
		children: /* @__PURE__ */ p("div", {
			className: e("pb-4", t),
			children: n
		})
	});
}
// src/components/breadcrumb/Breadcrumb.tsx
function Jt(e) {
	return /* @__PURE__ */ p("nav", {
		"data-slot": "breadcrumb",
		"aria-label": "Breadcrumb",
		...e
	});
}
function Yt({ className: t, ...n }) {
	return /* @__PURE__ */ p("ol", {
		"data-slot": "breadcrumb-list",
		className: e("flex flex-wrap items-center gap-1.5 type-body-small text-muted-foreground", t),
		...n
	});
}
function Xt({ className: t, ...n }) {
	return /* @__PURE__ */ p("li", {
		"data-slot": "breadcrumb-item",
		className: e("inline-flex items-center gap-1.5", t),
		...n
	});
}
function Zt({ asChild: t, className: n, ...r }) {
	let i = t ? T.Root : "a";
	return /* @__PURE__ */ p(i, {
		"data-slot": "breadcrumb-link",
		className: e("rounded-sm transition-colors hover:text-foreground", F, n),
		...r
	});
}
function Qt({ className: t, ...n }) {
	return /* @__PURE__ */ p("span", {
		"data-slot": "breadcrumb-page",
		role: "link",
		"aria-disabled": "true",
		"aria-current": "page",
		className: e("text-foreground", t),
		...n
	});
}
function $t({ children: n, className: r, ...i }) {
	return /* @__PURE__ */ p("li", {
		"data-slot": "breadcrumb-separator",
		role: "presentation",
		"aria-hidden": "true",
		className: e("[&>svg]:size-icon-xs", r),
		...i,
		children: n ?? /* @__PURE__ */ p(t, {
			name: "caret-right",
			size: "xs"
		})
	});
}
function en({ className: n, ...r }) {
	return /* @__PURE__ */ m("span", {
		"data-slot": "breadcrumb-ellipsis",
		role: "presentation",
		"aria-hidden": "true",
		className: e("flex size-6 items-center justify-center", n),
		...r,
		children: [/* @__PURE__ */ p(t, { name: "dots-three" }), /* @__PURE__ */ p("span", {
			className: "sr-only",
			children: "More"
		})]
	});
}
// src/components/pagination/Pagination.tsx
function tn({ className: t, ...n }) {
	return /* @__PURE__ */ p("nav", {
		"data-slot": "pagination",
		"aria-label": "Pagination",
		className: e("flex w-full justify-center", t),
		...n
	});
}
function Q({ className: t, ...n }) {
	return /* @__PURE__ */ p("ul", {
		"data-slot": "pagination-content",
		className: e("flex items-center gap-1", t),
		...n
	});
}
function nn(e) {
	return /* @__PURE__ */ p("li", {
		"data-slot": "pagination-item",
		...e
	});
}
var $ = [
	"inline-flex h-control-md min-h-control-md items-center justify-center gap-1 rounded-md type-label-medium text-foreground transition-colors",
	"hover:bg-accent hover:text-accent-foreground",
	F,
	"aria-disabled:pointer-events-none aria-disabled:opacity-50"
].join(" ");
function rn({ className: t, isActive: n, ...r }) {
	return /* @__PURE__ */ p("a", {
		"data-slot": "pagination-link",
		"aria-current": n ? "page" : void 0,
		className: e($, "min-w-control-md px-1", n && "border border-input type-label-semibold", t),
		...r
	});
}
function an({ className: n, children: r = "Previous", ...i }) {
	return /* @__PURE__ */ m("a", {
		"data-slot": "pagination-previous",
		"aria-label": "Go to previous page",
		className: e($, "px-2", n),
		...i,
		children: [/* @__PURE__ */ p(t, { name: "caret-left" }), /* @__PURE__ */ p("span", { children: r })]
	});
}
function on({ className: n, children: r = "Next", ...i }) {
	return /* @__PURE__ */ m("a", {
		"data-slot": "pagination-next",
		"aria-label": "Go to next page",
		className: e($, "px-2", n),
		...i,
		children: [/* @__PURE__ */ p("span", { children: r }), /* @__PURE__ */ p(t, { name: "caret-right" })]
	});
}
function sn({ className: n, ...r }) {
	return /* @__PURE__ */ m("span", {
		"data-slot": "pagination-ellipsis",
		"aria-hidden": "true",
		className: e("flex size-control-md items-center justify-center text-foreground", n),
		...r,
		children: [/* @__PURE__ */ p(t, { name: "dots-three" }), /* @__PURE__ */ p("span", {
			className: "sr-only",
			children: "More pages"
		})]
	});
}
// src/components/sidebar/Sidebar.tsx
function cn({ className: t, ...n }) {
	return /* @__PURE__ */ p("aside", {
		"data-slot": "sidebar",
		className: e("flex h-full w-62 shrink-0 flex-col gap-1 border-r border-sidebar-border bg-sidebar p-3 text-sidebar-foreground", t),
		...n
	});
}
function ln({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "sidebar-header",
		className: e("flex items-center gap-2 p-2", t),
		...n
	});
}
function un({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "sidebar-footer",
		className: e("mt-auto flex flex-col gap-1 p-2", t),
		...n
	});
}
function dn({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "sidebar-group",
		role: "group",
		className: e("flex flex-col gap-1", t),
		...n
	});
}
function fn({ className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		"data-slot": "sidebar-group-label",
		className: e("px-2 py-1.5 type-caption-default text-muted-foreground", t),
		...n
	});
}
function pn({ className: t, ...n }) {
	return /* @__PURE__ */ p("ul", {
		"data-slot": "sidebar-menu",
		className: e("flex flex-col gap-1", t),
		...n
	});
}
function mn(e) {
	return /* @__PURE__ */ p("li", {
		"data-slot": "sidebar-menu-item",
		...e
	});
}
function hn({ className: t, icon: n, active: r, count: i, asChild: a, children: o, ...s }) {
	let c = a ? T.Root : "button", l = e("flex w-full min-h-control-sm items-center gap-2 rounded-md px-2 py-1.5 text-left type-label-medium text-muted-foreground transition-colors cursor-pointer", "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground", "aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground aria-[current=page]:type-label-semibold", F, "focus-visible:outline-sidebar-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-icon-sm [&_svg]:shrink-0", t), u = i === void 0 ? null : /* @__PURE__ */ p("span", {
		className: "ml-auto type-caption-default",
		children: i
	});
	return a ? /* @__PURE__ */ m(T.Root, {
		"data-slot": "sidebar-menu-button",
		"aria-current": r ? "page" : void 0,
		className: l,
		...s,
		children: [
			n,
			/* @__PURE__ */ p(T.Slottable, { children: o }),
			u
		]
	}) : /* @__PURE__ */ m(c, {
		"data-slot": "sidebar-menu-button",
		type: "button",
		"aria-current": r ? "page" : void 0,
		className: l,
		...s,
		children: [
			n,
			/* @__PURE__ */ p("span", {
				className: "flex-1 truncate",
				children: o
			}),
			u
		]
	});
}
// src/components/avatar/Avatar.tsx
var gn = k("relative flex shrink-0 overflow-hidden rounded-full bg-muted text-foreground", {
	variants: { size: {
		sm: "size-6 type-caption-default",
		md: "size-8 type-caption-default",
		lg: "size-12 type-label-semibold"
	} },
	defaultVariants: { size: "md" }
});
function _n({ size: t, src: n, alt: r, initials: i, className: a, ...o }) {
	return /* @__PURE__ */ m(_.Root, {
		"data-slot": "avatar",
		className: e(gn({ size: t }), a),
		...o,
		children: [n ? /* @__PURE__ */ p(_.Image, {
			src: n,
			alt: r,
			className: "aspect-square size-full object-cover"
		}) : null, /* @__PURE__ */ p(_.Fallback, {
			"aria-label": r,
			role: "img",
			className: "flex size-full items-center justify-center uppercase",
			delayMs: n ? 300 : void 0,
			children: i ?? r.slice(0, 2)
		})]
	});
}
// src/components/separator/Separator.tsx
function vn({ className: t, orientation: n = "horizontal", decorative: r = !0, ...i }) {
	return /* @__PURE__ */ p(te.Root, {
		"data-slot": "separator",
		decorative: r,
		orientation: n,
		className: e("shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px", t),
		...i
	});
}
export { Wt as Accordion, qt as AccordionContent, Gt as AccordionItem, Kt as AccordionTrigger, ke as Alert, Ve as AlertDialog, Je as AlertDialogAction, Ye as AlertDialogCancel, Ue as AlertDialogContent, qe as AlertDialogDescription, Ge as AlertDialogFooter, We as AlertDialogHeader, Ke as AlertDialogTitle, He as AlertDialogTrigger, _n as Avatar, Ee as Badge, Jt as Breadcrumb, en as BreadcrumbEllipsis, Xt as BreadcrumbItem, Zt as BreadcrumbLink, Yt as BreadcrumbList, Qt as BreadcrumbPage, $t as BreadcrumbSeparator, le as Button, Et as Card, At as CardContent, kt as CardDescription, jt as CardFooter, Dt as CardHeader, Ot as CardTitle, me as Checkbox, X as Command, yt as CommandDialog, St as CommandEmpty, Ct as CommandGroup, bt as CommandInput, Tt as CommandItem, xt as CommandList, wt as CommandSeparator, Z as CommandShortcut, G as Dialog, Re as DialogClose, K as DialogContent, J as DialogDescription, Be as DialogFooter, ze as DialogHeader, q as DialogTitle, Le as DialogTrigger, dt as DropdownMenu, gt as DropdownMenuCheckboxItem, mt as DropdownMenuContent, pt as DropdownMenuGroup, ht as DropdownMenuItem, _t as DropdownMenuLabel, vt as DropdownMenuSeparator, Y as DropdownMenuShortcut, ft as DropdownMenuTrigger, pe as Field, N as IconButton, de as Input, P as Label, tn as Pagination, Q as PaginationContent, sn as PaginationEllipsis, nn as PaginationItem, rn as PaginationLink, on as PaginationNext, an as PaginationPrevious, at as Popover, st as PopoverAnchor, ct as PopoverContent, ut as PopoverDescription, lt as PopoverTitle, ot as PopoverTrigger, Fe as Progress, ge as RadioGroup, _e as RadioGroupItem, ve as Select, Se as SelectContent, ye as SelectGroup, Ce as SelectItem, we as SelectLabel, Te as SelectSeparator, xe as SelectTrigger, be as SelectValue, vn as Separator, Xe as Sheet, Qe as SheetClose, et as SheetContent, it as SheetDescription, nt as SheetFooter, tt as SheetHeader, rt as SheetTitle, Ze as SheetTrigger, cn as Sidebar, un as SidebarFooter, dn as SidebarGroup, fn as SidebarGroupLabel, ln as SidebarHeader, pn as SidebarMenu, hn as SidebarMenuButton, mn as SidebarMenuItem, Me as Skeleton, Pe as Spinner, H as Switch, he as SwitchField, It as Table, Rt as TableBody, Ut as TableCaption, Ht as TableCell, zt as TableFooter, Vt as TableHead, Lt as TableHeader, Bt as TableRow, Mt as Tabs, Ft as TabsContent, Nt as TabsList, Pt as TabsTrigger, fe as Textarea, oe as ThemeProvider, Ae as Toaster, Ie as Tooltip, W as TooltipProvider, U as badgeVariants, M as buttonVariants, e as cn, re as toast, ce as useTheme };
