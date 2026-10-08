/**
 * Demo-only order flow switch. Demo pages are static, so the chosen flow
 * lives in the URL (?flow=checkout) and in sessionStorage, and changes are
 * broadcast with a window event. Client websites use `commerce.flow` instead.
 */
import { useSyncExternalStore } from "react";
import type { OrderFlow } from "@/lib/types";

export const FLOW_EVENT = "bwf:flow";
const STORAGE_KEY = "bwf-demo-flow";

function isFlow(value: unknown): value is OrderFlow {
  return value === "whatsapp" || value === "checkout";
}

/** The flow chosen in the demo switcher (URL first, then this tab's storage), or `fallback`. */
function readDemoFlow(fallback: OrderFlow): OrderFlow {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("flow");
    if (isFlow(fromUrl)) return fromUrl;
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return isFlow(stored) ? stored : fallback;
  } catch {
    return fallback;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(FLOW_EVENT, onChange);
  return () => window.removeEventListener(FLOW_EVENT, onChange);
}

/**
 * The active order flow. On demo pages it follows the demo switcher; on a
 * client website (`demo` false) it is always the configured flow.
 */
export function useOrderFlow(configured: OrderFlow, demo = true): OrderFlow {
  const flow = useSyncExternalStore(
    subscribe,
    () => (demo ? readDemoFlow(configured) : configured),
    () => configured,
  );
  return flow;
}

/** Remember a flow picked through the URL (?flow=…), so it survives moving to inner pages. */
export function persistFlowFromUrl() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("flow");
    if (isFlow(fromUrl)) sessionStorage.setItem(STORAGE_KEY, fromUrl);
  } catch {
    // Storage can be blocked (private mode).
  }
}

/** Switch the demo's order flow: remembered for this tab, reflected in the URL, applied at once. */
export function setDemoFlow(flow: OrderFlow) {
  try {
    sessionStorage.setItem(STORAGE_KEY, flow);
    const url = new URL(window.location.href);
    url.searchParams.set("flow", flow);
    window.history.replaceState(window.history.state, "", url);
  } catch {
    // Storage can be blocked (private mode); the event below still updates this page.
  }
  window.dispatchEvent(new CustomEvent<OrderFlow>(FLOW_EVENT, { detail: flow }));
}
