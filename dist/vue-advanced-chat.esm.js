import { openBlock as a, createElementBlock as c, withDirectives as G, createElementVNode as d, renderSlot as y, vShow as se, createCommentVNode as h, createBlock as C, Transition as Z, withCtx as M, normalizeClass as R, resolveComponent as w, Fragment as W, renderList as L, resolveDynamicComponent as ss, mergeProps as nt, normalizeStyle as U, toDisplayString as k, normalizeProps as N, guardReactiveProps as P, createVNode as f, createTextVNode as Q, createSlots as H, resolveDirective as Tt, withModifiers as ze, vModelText as lt, TransitionGroup as ct, withKeys as os } from "vue";
const j = (e, s) => {
  const t = e.__vccOpts || e;
  for (const [r, i] of s)
    t[r] = i;
  return t;
}, Be = "ready", et = "loading", Mt = "complete", is = {
  name: "InfiniteLoading",
  props: {
    distance: { type: Number, default: 100 },
    direction: { type: String, default: "bottom" },
    // CSS selector of the scroll container, looked up from this component's ancestors.
    forceUseInfiniteWrapper: { type: String, default: "" }
  },
  emits: ["infinite"],
  data() {
    return {
      status: Be,
      isFirstLoad: !0,
      scrollParent: null,
      savedScrollHeight: null
    };
  },
  mounted() {
    this.scrollParent = this.getScrollParent(), this.stateChanger = {
      loaded: this.onLoaded,
      complete: this.onComplete,
      reset: this.onReset
    }, this.listenTimer = setTimeout(() => {
      this.onScroll(), this.scrollParent.addEventListener("scroll", this.onScroll, { passive: !0 });
    });
  },
  beforeUnmount() {
    clearTimeout(this.listenTimer), clearTimeout(this.throttleTimer), this.scrollParent && this.scrollParent.removeEventListener("scroll", this.onScroll);
  },
  methods: {
    getScrollParent() {
      const e = this.forceUseInfiniteWrapper && this.$el.closest(this.forceUseInfiniteWrapper);
      if (e) return e;
      let s = this.$el.parentElement;
      for (; s && s !== document.body; ) {
        if (["scroll", "auto"].includes(getComputedStyle(s).overflowY)) return s;
        s = s.parentElement;
      }
      return window;
    },
    isVisible() {
      return this.$el.offsetWidth + this.$el.offsetHeight > 0;
    },
    currentDistance() {
      if (this.direction === "top")
        return this.scrollParent === window ? window.pageYOffset : this.scrollParent.scrollTop;
      const e = this.$el.getBoundingClientRect().top, s = this.scrollParent === window ? window.innerHeight : this.scrollParent.getBoundingClientRect().bottom;
      return e - s;
    },
    onScroll() {
      this.status !== Be || this.throttleTimer || (this.throttleTimer = setTimeout(() => {
        this.throttleTimer = null;
      }, 50), this.attemptLoad());
    },
    attemptLoad() {
      if (this.status !== Mt) {
        if (!this.isVisible() || this.currentDistance() > this.distance) {
          this.status === et && (this.status = Be);
          return;
        }
        this.status = et, this.direction === "top" && this.$nextTick(() => {
          this.savedScrollHeight = this.scrollElement().scrollHeight;
        }), this.$emit("infinite", this.stateChanger);
      }
    },
    scrollElement() {
      return this.scrollParent === window ? document.documentElement : this.scrollParent;
    },
    onLoaded() {
      this.isFirstLoad = !1, this.direction === "top" && this.$nextTick(() => {
        const e = this.scrollElement();
        typeof this.savedScrollHeight == "number" && (e.scrollTop = e.scrollHeight - this.savedScrollHeight + e.scrollTop), this.savedScrollHeight = null;
      }), this.status === et && this.$nextTick(() => this.attemptLoad());
    },
    onComplete() {
      this.status = Mt, this.scrollParent.removeEventListener("scroll", this.onScroll);
    },
    onReset() {
      this.status = Be, this.isFirstLoad = !0, this.savedScrollHeight = null, this.scrollParent.addEventListener("scroll", this.onScroll, { passive: !0 }), setTimeout(() => this.onScroll());
    }
  }
}, rs = { class: "vac-infinite-loader" }, as = { key: 0 }, ns = { key: 1 };
function ls(e, s, t, r, i, o) {
  return a(), c("div", rs, [
    G(d("div", null, [
      y(e.$slots, "spinner")
    ], 512), [
      [se, i.status === "loading"]
    ]),
    i.status === "complete" && i.isFirstLoad ? (a(), c("div", as, [
      y(e.$slots, "no-results")
    ])) : h("", !0),
    i.status === "complete" && !i.isFirstLoad ? (a(), c("div", ns, [
      y(e.$slots, "no-more")
    ])) : h("", !0)
  ]);
}
const Ot = /* @__PURE__ */ j(is, [["render", ls]]), cs = {
  name: "Loader",
  props: {
    show: { type: Boolean, default: !1 },
    infinite: { type: Boolean, default: !1 }
  }
};
function ds(e, s, t, r, i, o) {
  return a(), C(Z, {
    name: "vac-fade-spinner",
    appear: ""
  }, {
    default: M(() => [
      t.show ? (a(), c("div", {
        key: 0,
        class: R(["vac-loader-wrapper", {
          "vac-container-center": !t.infinite,
          "vac-container-top": t.infinite
        }])
      }, [...s[0] || (s[0] = [
        d("div", { id: "vac-circle" }, null, -1)
      ])], 2)) : h("", !0)
    ]),
    _: 1
  });
}
const dt = /* @__PURE__ */ j(cs, [["render", ds]]), ms = {
  name: "SvgIcon",
  props: {
    name: { type: String, default: null },
    param: { type: String, default: null }
  },
  data() {
    return {
      svgItem: {
        search: {
          path: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"
        },
        add: {
          path: "M17,13H13V17H11V13H7V11H11V7H13V11H17M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"
        },
        toggle: {
          size: "custom",
          path: "M8.32026 16.4795L1.01296 9.31186C0.613297 8.91984 0.613295 8.2761 1.01296 7.88407L8.32026 0.716373"
        },
        menu: {
          path: "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z"
        },
        close: {
          path: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z"
        },
        file: {
          path: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z"
        },
        paperclip: {
          size: "custom",
          path: "M12.9926 5.11493L5.56802 12.5395C3.81066 14.2969 3.81066 17.1461 5.56802 18.9035C7.32537 20.6608 10.1746 20.6608 11.932 18.9035L20.7708 10.0647C21.9424 8.8931 21.9424 6.9936 20.7708 5.82205C19.5992 4.65046 17.6997 4.65046 16.5282 5.82205L7.68932 14.6608C7.10357 15.2466 7.10357 16.1964 7.68932 16.7822C8.27512 17.368 9.22488 17.368 9.81068 16.7822L17.2353 9.35755"
        },
        "close-outline": {
          path: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"
        },
        send: {
          size: "custom",
          path: "M15.9883 2.94824L2.00238 10.5406L9.59473 11.3398L13.5928 18.1329L15.9883 2.94824Z",
          path2: "M9.67969 11.5647L15.4464 3.70117"
        },
        emoji: {
          path: "M12 3.121C7.235 3.121 3.121 7.235 3.121 12C3.121 16.765 7.235 20.879 12 20.879C16.765 20.879 20.879 16.765 20.879 12C20.879 7.235 16.765 3.121 12 3.121ZM1.273 12C1.273 6.486 6.486 1.273 12 1.273C17.514 1.273 22.727 6.486 22.727 12C22.727 17.514 17.514 22.727 12 22.727C6.486 22.727 1.273 17.514 1.273 12ZM8.193 15.202C8.432 14.88 8.887 14.812 9.209 15.051C9.914 15.573 10.765 15.876 11.727 15.876C12.689 15.876 13.54 15.573 14.245 15.051C14.567 14.812 15.022 14.88 15.261 15.202C15.5 15.524 15.432 15.979 15.11 16.218C14.076 16.915 12.927 17.328 11.727 17.328C10.527 17.328 9.378 16.915 8.344 16.218C8.022 15.979 7.954 15.524 8.193 15.202ZM16.553 11.009C16.553 11.811 16.127 12.527 15.537 12.527C14.947 12.527 14.521 11.811 14.521 11.009C14.521 10.207 14.947 9.491 15.537 9.491C16.127 9.491 16.553 10.207 16.553 11.009ZM9.744 11.009C9.744 11.811 9.318 12.527 8.728 12.527C8.138 12.527 7.712 11.811 7.712 11.009C7.712 10.207 8.138 9.491 8.728 9.491C9.318 9.491 9.744 10.207 9.744 11.009Z"
        },
        document: {
          path: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z"
        },
        pencil: {
          path: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"
        },
        checkmark: {
          path: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"
        },
        "double-checkmark": {
          path: "M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z"
        },
        eye: {
          path: "M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"
        },
        dropdown: {
          path: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"
        },
        dropup: {
          path: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
          transform: "rotate(180 12 12)"
        },
        deleted: {
          path: "M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12C4,13.85 4.63,15.55 5.68,16.91L16.91,5.68C15.55,4.63 13.85,4 12,4M12,20A8,8 0 0,0 20,12C20,10.15 19.37,8.45 18.32,7.09L7.09,18.32C8.45,19.37 10.15,20 12,20Z"
        },
        microphone: {
          size: "large",
          path: "M432.8,216.4v39.2c0,45.2-15.3,84.3-45.2,118.4c-29.8,33.2-67.3,52.8-111.6,57.9v40.9h78.4c5.1,0,10.2,1.7,13.6,6c4.3,4.3,6,8.5,6,13.6c0,5.1-1.7,10.2-6,13.6c-4.3,4.3-8.5,6-13.6,6H157.6c-5.1,0-10.2-1.7-13.6-6c-4.3-4.3-6-8.5-6-13.6c0-5.1,1.7-10.2,6-13.6c4.3-4.3,8.5-6,13.6-6H236v-40.9c-44.3-5.1-81.8-23.9-111.6-57.9s-45.2-73.3-45.2-118.4v-39.2c0-5.1,1.7-10.2,6-13.6c4.3-4.3,8.5-6,13.6-6s10.2,1.7,13.6,6c4.3,4.3,6,8.5,6,13.6v39.2c0,37.5,13.6,70.7,40,97.1s59.6,40,97.1,40s70.7-13.6,97.1-40c26.4-26.4,40-59.6,40-97.1v-39.2c0-5.1,1.7-10.2,6-13.6c4.3-4.3,8.5-6,13.6-6c5.1,0,10.2,1.7,13.6,6C430.2,206.2,432.8,211.3,432.8,216.4z M353.5,98v157.6c0,27.3-9.4,50.3-29,69c-19.6,19.6-42.6,29-69,29s-50.3-9.4-69-29c-19.6-19.6-29-42.6-29-69V98c0-27.3,9.4-50.3,29-69c19.6-19.6,42.6-29,69-29s50.3,9.4,69,29C344.2,47.7,353.5,71.6,353.5,98z"
        },
        "audio-play": {
          size: "medium",
          path: "M43.331,21.237L7.233,0.397c-0.917-0.529-2.044-0.529-2.96,0c-0.916,0.528-1.48,1.505-1.48,2.563v41.684   c0,1.058,0.564,2.035,1.48,2.563c0.458,0.268,0.969,0.397,1.48,0.397c0.511,0,1.022-0.133,1.48-0.397l36.098-20.84   c0.918-0.529,1.479-1.506,1.479-2.564S44.247,21.767,43.331,21.237z"
        },
        "audio-pause": {
          size: "medium",
          path: "M17.991,40.976c0,3.662-2.969,6.631-6.631,6.631l0,0c-3.662,0-6.631-2.969-6.631-6.631V6.631C4.729,2.969,7.698,0,11.36,0l0,0c3.662,0,6.631,2.969,6.631,6.631V40.976z",
          path2: "M42.877,40.976c0,3.662-2.969,6.631-6.631,6.631l0,0c-3.662,0-6.631-2.969-6.631-6.631V6.631C29.616,2.969,32.585,0,36.246,0l0,0c3.662,0,6.631,2.969,6.631,6.631V40.976z"
        },
        clock: {
          size: "custom",
          path: "M12 7V12H15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
        }
      }
    };
  },
  computed: {
    svgId() {
      const e = this.param ? "-" + this.param : "";
      return `vac-icon-${this.name}${e}`;
    },
    svgClass() {
      const e = this.param ? "-" + this.param : "";
      return `${this.name}${e}-styles`;
    },
    size() {
      const e = this.svgItem[this.name];
      return e.size === "large" ? 512 : e.size === "medium" ? 48 : e.size === "custom" ? 22 : 24;
    },
    stroke() {
      return this.name === "close" ? "black" : null;
    }
  }
}, us = ["viewBox"], gs = ["id", "d", "stroke", "transform"], hs = ["id", "d"];
function fs(e, s, t, r, i, o) {
  return a(), c("svg", {
    class: R(o.svgClass),
    xmlns: "http://www.w3.org/2000/svg",
    "xmlns:xlink": "http://www.w3.org/1999/xlink",
    version: "1.1",
    width: "24",
    height: "24",
    viewBox: `0 0 ${o.size} ${o.size}`
  }, [
    d("path", {
      id: o.svgId,
      d: i.svgItem[t.name].path,
      stroke: o.stroke,
      strokeWidth: "{1}",
      transform: i.svgItem[t.name].transform
    }, null, 8, gs),
    i.svgItem[t.name].path2 ? (a(), c("path", {
      key: 0,
      id: o.svgId,
      d: i.svgItem[t.name].path2
    }, null, 8, hs)) : h("", !0)
  ], 10, us);
}
const X = /* @__PURE__ */ j(ms, [["render", fs]]);
var B = {}, ke = {};
ke.__esModule = !0;
ke.inherits = ps;
function ps(e, s) {
  var t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = Object.create(e.prototype);
  for (var i in t)
    r[i] = t[i];
  return r.constructor = s, s.prototype = r, s;
}
var Ae = {};
Ae.__esModule = !0;
var vs = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
  return typeof e;
} : function(e) {
  return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
}, Y = {
  defaultProtocol: "http",
  events: null,
  format: wt,
  formatHref: wt,
  nl2br: !1,
  tagName: "a",
  target: bs,
  validate: !0,
  ignoreTags: [],
  attributes: null,
  className: "linkified"
  // Deprecated value - no default class will be provided in the future
};
Ae.defaults = Y;
Ae.Options = Lt;
Ae.contains = ys;
function Lt(e) {
  e = e || {}, this.defaultProtocol = e.hasOwnProperty("defaultProtocol") ? e.defaultProtocol : Y.defaultProtocol, this.events = e.hasOwnProperty("events") ? e.events : Y.events, this.format = e.hasOwnProperty("format") ? e.format : Y.format, this.formatHref = e.hasOwnProperty("formatHref") ? e.formatHref : Y.formatHref, this.nl2br = e.hasOwnProperty("nl2br") ? e.nl2br : Y.nl2br, this.tagName = e.hasOwnProperty("tagName") ? e.tagName : Y.tagName, this.target = e.hasOwnProperty("target") ? e.target : Y.target, this.validate = e.hasOwnProperty("validate") ? e.validate : Y.validate, this.ignoreTags = [], this.attributes = e.attributes || e.linkAttributes || Y.attributes, this.className = e.hasOwnProperty("className") ? e.className : e.linkClass || Y.className;
  for (var s = e.hasOwnProperty("ignoreTags") ? e.ignoreTags : Y.ignoreTags, t = 0; t < s.length; t++)
    this.ignoreTags.push(s[t].toUpperCase());
}
Lt.prototype = {
  /**
   * Given the token, return all options for how it should be displayed
   */
  resolve: function(s) {
    var t = s.toHref(this.defaultProtocol);
    return {
      formatted: this.get("format", s.toString(), s),
      formattedHref: this.get("formatHref", t, s),
      tagName: this.get("tagName", t, s),
      className: this.get("className", t, s),
      target: this.get("target", t, s),
      events: this.getObject("events", t, s),
      attributes: this.getObject("attributes", t, s)
    };
  },
  /**
   * Returns true or false based on whether a token should be displayed as a
   * link based on the user options. By default,
   */
  check: function(s) {
    return this.get("validate", s.toString(), s);
  },
  // Private methods
  /**
   * Resolve an option's value based on the value of the option and the given
   * params.
   * @param {String} key Name of option to use
   * @param operator will be passed to the target option if it's method
   * @param {MultiToken} token The token from linkify.tokenize
   */
  get: function(s, t, r) {
    var i = void 0, o = this[s];
    if (!o)
      return o;
    switch (typeof o > "u" ? "undefined" : vs(o)) {
      case "function":
        return o(t, r.type);
      case "object":
        return i = o.hasOwnProperty(r.type) ? o[r.type] : Y[s], typeof i == "function" ? i(t, r.type) : i;
    }
    return o;
  },
  getObject: function(s, t, r) {
    var i = this[s];
    return typeof i == "function" ? i(t, r.type) : i;
  }
};
function ys(e, s) {
  for (var t = 0; t < e.length; t++)
    if (e[t] === s)
      return !0;
  return !1;
}
function wt(e) {
  return e;
}
function bs(e, s) {
  return s === "url" ? "_blank" : null;
}
var $ = {}, oe = {};
oe.__esModule = !0;
oe.stateify = oe.TokenState = oe.CharacterState = void 0;
var Et = ke;
function mt() {
  return function(e) {
    this.j = [], this.T = e || null;
  };
}
var ut = mt();
ut.prototype = {
  defaultTransition: !1,
  /**
  	@method constructor
  	@param {Class} tClass Pass in the kind of token to emit if there are
  		no jumps after this state and the state is accepting.
  */
  /**
  	On the given symbol(s), this machine should go to the given state
  		@method on
  	@param {Array|Mixed} symbol
  	@param {BaseState} state Note that the type of this state should be the
  		same as the current instance (i.e., don't pass in a different
  		subclass)
  */
  on: function(s, t) {
    if (s instanceof Array) {
      for (var r = 0; r < s.length; r++)
        this.j.push([s[r], t]);
      return this;
    }
    return this.j.push([s, t]), this;
  },
  /**
  	Given the next item, returns next state for that item
  	@method next
  	@param {Mixed} item Should be an instance of the symbols handled by
  		this particular machine.
  	@return {State} state Returns false if no jumps are available
  */
  next: function(s) {
    for (var t = 0; t < this.j.length; t++) {
      var r = this.j[t], i = r[0], o = r[1];
      if (this.test(s, i))
        return o;
    }
    return this.defaultTransition;
  },
  /**
  	Does this state accept?
  	`true` only of `this.T` exists
  		@method accepts
  	@return {Boolean}
  */
  accepts: function() {
    return !!this.T;
  },
  /**
  	Determine whether a given item "symbolizes" the symbol, where symbol is
  	a class of items handled by this state machine.
  		This method should be overriden in extended classes.
  		@method test
  	@param {Mixed} item Does this item match the given symbol?
  	@param {Mixed} symbol
  	@return {Boolean}
  */
  test: function(s, t) {
    return s === t;
  },
  /**
  	Emit the token for this State (just return it in this case)
  	If this emits a token, this instance is an accepting state
  	@method emit
  	@return {Class} T
  */
  emit: function() {
    return this.T;
  }
};
var ot = (0, Et.inherits)(ut, mt(), {
  /**
  	Does the given character match the given character or regular
  	expression?
  		@method test
  	@param {String} char
  	@param {String|RegExp} charOrRegExp
  	@return {Boolean}
  */
  test: function(s, t) {
    return s === t || t instanceof RegExp && t.test(s);
  }
}), _s = (0, Et.inherits)(ut, mt(), {
  /**
   * Similar to `on`, but returns the state the results in the transition from
   * the given item
   * @method jump
   * @param {Mixed} item
   * @param {Token} [token]
   * @return state
   */
  jump: function(s) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null, r = this.next(new s(""));
    return r === this.defaultTransition ? (r = new this.constructor(t), this.on(s, r)) : t && (r.T = t), r;
  },
  /**
  	Is the given token an instance of the given token class?
  		@method test
  	@param {TextToken} token
  	@param {Class} tokenClass
  	@return {Boolean}
  */
  test: function(s, t) {
    return s instanceof t;
  }
});
function ks(e, s, t, r) {
  for (var i = 0, o = e.length, l = s, n = [], u = void 0; i < o && (u = l.next(e[i])); )
    l = u, i++;
  if (i >= o)
    return [];
  for (; i < o - 1; )
    u = new ot(r), n.push(u), l.on(e[i], u), l = u, i++;
  return u = new ot(t), n.push(u), l.on(e[o - 1], u), n;
}
oe.CharacterState = ot;
oe.TokenState = _s;
oe.stateify = ks;
var v = {}, Ge = {};
Ge.__esModule = !0;
function Ms() {
  return function(e) {
    e && (this.v = e);
  };
}
Ge.createTokenClass = Ms;
v.__esModule = !0;
v.AMPERSAND = v.CLOSEPAREN = v.CLOSEANGLEBRACKET = v.CLOSEBRACKET = v.CLOSEBRACE = v.OPENPAREN = v.OPENANGLEBRACKET = v.OPENBRACKET = v.OPENBRACE = v.WS = v.TLD = v.SYM = v.UNDERSCORE = v.SLASH = v.MAILTO = v.PROTOCOL = v.QUERY = v.POUND = v.PLUS = v.NUM = v.NL = v.LOCALHOST = v.PUNCTUATION = v.DOT = v.COLON = v.AT = v.DOMAIN = v.Base = void 0;
var At = Ge, ws = ke, gt = (0, At.createTokenClass)();
gt.prototype = {
  toString: function() {
    return this.v + "";
  }
};
function E(e) {
  var s = e ? { v: e } : {};
  return (0, ws.inherits)(gt, (0, At.createTokenClass)(), s);
}
var xs = E(), Rs = E("@"), Ss = E(":"), Ts = E("."), Os = E(), Ls = E(), Es = E(`
`), As = E(), Cs = E("+"), Is = E("#"), Fs = E(), Ns = E("mailto:"), Ps = E("?"), js = E("/"), Us = E("_"), Hs = E(), Bs = E(), Ds = E(), qs = E("{"), zs = E("["), Ks = E("<"), Gs = E("("), Vs = E("}"), Ys = E("]"), Ws = E(">"), Zs = E(")"), Qs = E("&");
v.Base = gt;
v.DOMAIN = xs;
v.AT = Rs;
v.COLON = Ss;
v.DOT = Ts;
v.PUNCTUATION = Os;
v.LOCALHOST = Ls;
v.NL = Es;
v.NUM = As;
v.PLUS = Cs;
v.POUND = Is;
v.QUERY = Ps;
v.PROTOCOL = Fs;
v.MAILTO = Ns;
v.SLASH = js;
v.UNDERSCORE = Us;
v.SYM = Hs;
v.TLD = Bs;
v.WS = Ds;
v.OPENBRACE = qs;
v.OPENBRACKET = zs;
v.OPENANGLEBRACKET = Ks;
v.OPENPAREN = Gs;
v.CLOSEBRACE = Vs;
v.CLOSEBRACKET = Ys;
v.CLOSEANGLEBRACKET = Ws;
v.CLOSEPAREN = Zs;
v.AMPERSAND = Qs;
$.__esModule = !0;
$.start = $.run = $.TOKENS = $.State = void 0;
var ne = oe, x = v, Xs = Js(x);
function Js(e) {
  if (e && e.__esModule)
    return e;
  var s = {};
  if (e != null)
    for (var t in e)
      Object.prototype.hasOwnProperty.call(e, t) && (s[t] = e[t]);
  return s.default = e, s;
}
var xt = "aaa|aarp|abarth|abb|abbott|abbvie|abc|able|abogado|abudhabi|ac|academy|accenture|accountant|accountants|aco|active|actor|ad|adac|ads|adult|ae|aeg|aero|aetna|af|afamilycompany|afl|africa|ag|agakhan|agency|ai|aig|aigo|airbus|airforce|airtel|akdn|al|alfaromeo|alibaba|alipay|allfinanz|allstate|ally|alsace|alstom|am|americanexpress|americanfamily|amex|amfam|amica|amsterdam|analytics|android|anquan|anz|ao|aol|apartments|app|apple|aq|aquarelle|ar|arab|aramco|archi|army|arpa|art|arte|as|asda|asia|associates|at|athleta|attorney|au|auction|audi|audible|audio|auspost|author|auto|autos|avianca|aw|aws|ax|axa|az|azure|ba|baby|baidu|banamex|bananarepublic|band|bank|bar|barcelona|barclaycard|barclays|barefoot|bargains|baseball|basketball|bauhaus|bayern|bb|bbc|bbt|bbva|bcg|bcn|bd|be|beats|beauty|beer|bentley|berlin|best|bestbuy|bet|bf|bg|bh|bharti|bi|bible|bid|bike|bing|bingo|bio|biz|bj|black|blackfriday|blanco|blockbuster|blog|bloomberg|blue|bm|bms|bmw|bn|bnl|bnpparibas|bo|boats|boehringer|bofa|bom|bond|boo|book|booking|boots|bosch|bostik|boston|bot|boutique|box|br|bradesco|bridgestone|broadway|broker|brother|brussels|bs|bt|budapest|bugatti|build|builders|business|buy|buzz|bv|bw|by|bz|bzh|ca|cab|cafe|cal|call|calvinklein|cam|camera|camp|cancerresearch|canon|capetown|capital|capitalone|car|caravan|cards|care|career|careers|cars|cartier|casa|case|caseih|cash|casino|cat|catering|catholic|cba|cbn|cbre|cbs|cc|cd|ceb|center|ceo|cern|cf|cfa|cfd|cg|ch|chanel|channel|chase|chat|cheap|chintai|chloe|christmas|chrome|chrysler|church|ci|cipriani|circle|cisco|citadel|citi|citic|city|cityeats|ck|cl|claims|cleaning|click|clinic|clinique|clothing|cloud|club|clubmed|cm|cn|co|coach|codes|coffee|college|cologne|com|comcast|commbank|community|company|compare|computer|comsec|condos|construction|consulting|contact|contractors|cooking|cookingchannel|cool|coop|corsica|country|coupon|coupons|courses|cr|credit|creditcard|creditunion|cricket|crown|crs|cruise|cruises|csc|cu|cuisinella|cv|cw|cx|cy|cymru|cyou|cz|dabur|dad|dance|data|date|dating|datsun|day|dclk|dds|de|deal|dealer|deals|degree|delivery|dell|deloitte|delta|democrat|dental|dentist|desi|design|dev|dhl|diamonds|diet|digital|direct|directory|discount|discover|dish|diy|dj|dk|dm|dnp|do|docs|doctor|dodge|dog|doha|domains|dot|download|drive|dtv|dubai|duck|dunlop|duns|dupont|durban|dvag|dvr|dz|earth|eat|ec|eco|edeka|edu|education|ee|eg|email|emerck|energy|engineer|engineering|enterprises|epost|epson|equipment|er|ericsson|erni|es|esq|estate|esurance|et|etisalat|eu|eurovision|eus|events|everbank|exchange|expert|exposed|express|extraspace|fage|fail|fairwinds|faith|family|fan|fans|farm|farmers|fashion|fast|fedex|feedback|ferrari|ferrero|fi|fiat|fidelity|fido|film|final|finance|financial|fire|firestone|firmdale|fish|fishing|fit|fitness|fj|fk|flickr|flights|flir|florist|flowers|fly|fm|fo|foo|food|foodnetwork|football|ford|forex|forsale|forum|foundation|fox|fr|free|fresenius|frl|frogans|frontdoor|frontier|ftr|fujitsu|fujixerox|fun|fund|furniture|futbol|fyi|ga|gal|gallery|gallo|gallup|game|games|gap|garden|gb|gbiz|gd|gdn|ge|gea|gent|genting|george|gf|gg|ggee|gh|gi|gift|gifts|gives|giving|gl|glade|glass|gle|global|globo|gm|gmail|gmbh|gmo|gmx|gn|godaddy|gold|goldpoint|golf|goo|goodhands|goodyear|goog|google|gop|got|gov|gp|gq|gr|grainger|graphics|gratis|green|gripe|grocery|group|gs|gt|gu|guardian|gucci|guge|guide|guitars|guru|gw|gy|hair|hamburg|hangout|haus|hbo|hdfc|hdfcbank|health|healthcare|help|helsinki|here|hermes|hgtv|hiphop|hisamitsu|hitachi|hiv|hk|hkt|hm|hn|hockey|holdings|holiday|homedepot|homegoods|homes|homesense|honda|honeywell|horse|hospital|host|hosting|hot|hoteles|hotels|hotmail|house|how|hr|hsbc|ht|htc|hu|hughes|hyatt|hyundai|ibm|icbc|ice|icu|id|ie|ieee|ifm|ikano|il|im|imamat|imdb|immo|immobilien|in|industries|infiniti|info|ing|ink|institute|insurance|insure|int|intel|international|intuit|investments|io|ipiranga|iq|ir|irish|is|iselect|ismaili|ist|istanbul|it|itau|itv|iveco|iwc|jaguar|java|jcb|jcp|je|jeep|jetzt|jewelry|jio|jlc|jll|jm|jmp|jnj|jo|jobs|joburg|jot|joy|jp|jpmorgan|jprs|juegos|juniper|kaufen|kddi|ke|kerryhotels|kerrylogistics|kerryproperties|kfh|kg|kh|ki|kia|kim|kinder|kindle|kitchen|kiwi|km|kn|koeln|komatsu|kosher|kp|kpmg|kpn|kr|krd|kred|kuokgroup|kw|ky|kyoto|kz|la|lacaixa|ladbrokes|lamborghini|lamer|lancaster|lancia|lancome|land|landrover|lanxess|lasalle|lat|latino|latrobe|law|lawyer|lb|lc|lds|lease|leclerc|lefrak|legal|lego|lexus|lgbt|li|liaison|lidl|life|lifeinsurance|lifestyle|lighting|like|lilly|limited|limo|lincoln|linde|link|lipsy|live|living|lixil|lk|loan|loans|locker|locus|loft|lol|london|lotte|lotto|love|lpl|lplfinancial|lr|ls|lt|ltd|ltda|lu|lundbeck|lupin|luxe|luxury|lv|ly|ma|macys|madrid|maif|maison|makeup|man|management|mango|map|market|marketing|markets|marriott|marshalls|maserati|mattel|mba|mc|mckinsey|md|me|med|media|meet|melbourne|meme|memorial|men|menu|meo|merckmsd|metlife|mg|mh|miami|microsoft|mil|mini|mint|mit|mitsubishi|mk|ml|mlb|mls|mm|mma|mn|mo|mobi|mobile|mobily|moda|moe|moi|mom|monash|money|monster|mopar|mormon|mortgage|moscow|moto|motorcycles|mov|movie|movistar|mp|mq|mr|ms|msd|mt|mtn|mtr|mu|museum|mutual|mv|mw|mx|my|mz|na|nab|nadex|nagoya|name|nationwide|natura|navy|nba|nc|ne|nec|net|netbank|netflix|network|neustar|new|newholland|news|next|nextdirect|nexus|nf|nfl|ng|ngo|nhk|ni|nico|nike|nikon|ninja|nissan|nissay|nl|no|nokia|northwesternmutual|norton|now|nowruz|nowtv|np|nr|nra|nrw|ntt|nu|nyc|nz|obi|observer|off|office|okinawa|olayan|olayangroup|oldnavy|ollo|om|omega|one|ong|onl|online|onyourside|ooo|open|oracle|orange|org|organic|origins|osaka|otsuka|ott|ovh|pa|page|panasonic|panerai|paris|pars|partners|parts|party|passagens|pay|pccw|pe|pet|pf|pfizer|pg|ph|pharmacy|phd|philips|phone|photo|photography|photos|physio|piaget|pics|pictet|pictures|pid|pin|ping|pink|pioneer|pizza|pk|pl|place|play|playstation|plumbing|plus|pm|pn|pnc|pohl|poker|politie|porn|post|pr|pramerica|praxi|press|prime|pro|prod|productions|prof|progressive|promo|properties|property|protection|pru|prudential|ps|pt|pub|pw|pwc|py|qa|qpon|quebec|quest|qvc|racing|radio|raid|re|read|realestate|realtor|realty|recipes|red|redstone|redumbrella|rehab|reise|reisen|reit|reliance|ren|rent|rentals|repair|report|republican|rest|restaurant|review|reviews|rexroth|rich|richardli|ricoh|rightathome|ril|rio|rip|rmit|ro|rocher|rocks|rodeo|rogers|room|rs|rsvp|ru|rugby|ruhr|run|rw|rwe|ryukyu|sa|saarland|safe|safety|sakura|sale|salon|samsclub|samsung|sandvik|sandvikcoromant|sanofi|sap|sapo|sarl|sas|save|saxo|sb|sbi|sbs|sc|sca|scb|schaeffler|schmidt|scholarships|school|schule|schwarz|science|scjohnson|scor|scot|sd|se|search|seat|secure|security|seek|select|sener|services|ses|seven|sew|sex|sexy|sfr|sg|sh|shangrila|sharp|shaw|shell|shia|shiksha|shoes|shop|shopping|shouji|show|showtime|shriram|si|silk|sina|singles|site|sj|sk|ski|skin|sky|skype|sl|sling|sm|smart|smile|sn|sncf|so|soccer|social|softbank|software|sohu|solar|solutions|song|sony|soy|space|spiegel|spot|spreadbetting|sr|srl|srt|st|stada|staples|star|starhub|statebank|statefarm|statoil|stc|stcgroup|stockholm|storage|store|stream|studio|study|style|su|sucks|supplies|supply|support|surf|surgery|suzuki|sv|swatch|swiftcover|swiss|sx|sy|sydney|symantec|systems|sz|tab|taipei|talk|taobao|target|tatamotors|tatar|tattoo|tax|taxi|tc|tci|td|tdk|team|tech|technology|tel|telecity|telefonica|temasek|tennis|teva|tf|tg|th|thd|theater|theatre|tiaa|tickets|tienda|tiffany|tips|tires|tirol|tj|tjmaxx|tjx|tk|tkmaxx|tl|tm|tmall|tn|to|today|tokyo|tools|top|toray|toshiba|total|tours|town|toyota|toys|tr|trade|trading|training|travel|travelchannel|travelers|travelersinsurance|trust|trv|tt|tube|tui|tunes|tushu|tv|tvs|tw|tz|ua|ubank|ubs|uconnect|ug|uk|unicom|university|uno|uol|ups|us|uy|uz|va|vacations|vana|vanguard|vc|ve|vegas|ventures|verisign|versicherung|vet|vg|vi|viajes|video|vig|viking|villas|vin|vip|virgin|visa|vision|vista|vistaprint|viva|vivo|vlaanderen|vn|vodka|volkswagen|volvo|vote|voting|voto|voyage|vu|vuelos|wales|walmart|walter|wang|wanggou|warman|watch|watches|weather|weatherchannel|webcam|weber|website|wed|wedding|weibo|weir|wf|whoswho|wien|wiki|williamhill|win|windows|wine|winners|wme|wolterskluwer|woodside|work|works|world|wow|ws|wtc|wtf|xbox|xerox|xfinity|xihuan|xin|xn--11b4c3d|xn--1ck2e1b|xn--1qqw23a|xn--2scrj9c|xn--30rr7y|xn--3bst00m|xn--3ds443g|xn--3e0b707e|xn--3hcrj9c|xn--3oq18vl8pn36a|xn--3pxu8k|xn--42c2d9a|xn--45br5cyl|xn--45brj9c|xn--45q11c|xn--4gbrim|xn--54b7fta0cc|xn--55qw42g|xn--55qx5d|xn--5su34j936bgsg|xn--5tzm5g|xn--6frz82g|xn--6qq986b3xl|xn--80adxhks|xn--80ao21a|xn--80aqecdr1a|xn--80asehdb|xn--80aswg|xn--8y0a063a|xn--90a3ac|xn--90ae|xn--90ais|xn--9dbq2a|xn--9et52u|xn--9krt00a|xn--b4w605ferd|xn--bck1b9a5dre4c|xn--c1avg|xn--c2br7g|xn--cck2b3b|xn--cg4bki|xn--clchc0ea0b2g2a9gcd|xn--czr694b|xn--czrs0t|xn--czru2d|xn--d1acj3b|xn--d1alf|xn--e1a4c|xn--eckvdtc9d|xn--efvy88h|xn--estv75g|xn--fct429k|xn--fhbei|xn--fiq228c5hs|xn--fiq64b|xn--fiqs8s|xn--fiqz9s|xn--fjq720a|xn--flw351e|xn--fpcrj9c3d|xn--fzc2c9e2c|xn--fzys8d69uvgm|xn--g2xx48c|xn--gckr3f0f|xn--gecrj9c|xn--gk3at1e|xn--h2breg3eve|xn--h2brj9c|xn--h2brj9c8c|xn--hxt814e|xn--i1b6b1a6a2e|xn--imr513n|xn--io0a7i|xn--j1aef|xn--j1amh|xn--j6w193g|xn--jlq61u9w7b|xn--jvr189m|xn--kcrx77d1x4a|xn--kprw13d|xn--kpry57d|xn--kpu716f|xn--kput3i|xn--l1acc|xn--lgbbat1ad8j|xn--mgb9awbf|xn--mgba3a3ejt|xn--mgba3a4f16a|xn--mgba7c0bbn0a|xn--mgbaakc7dvf|xn--mgbaam7a8h|xn--mgbab2bd|xn--mgbai9azgqp6j|xn--mgbayh7gpa|xn--mgbb9fbpob|xn--mgbbh1a|xn--mgbbh1a71e|xn--mgbc0a9azcg|xn--mgbca7dzdo|xn--mgberp4a5d4ar|xn--mgbgu82a|xn--mgbi4ecexp|xn--mgbpl2fh|xn--mgbt3dhd|xn--mgbtx2b|xn--mgbx4cd0ab|xn--mix891f|xn--mk1bu44c|xn--mxtq1m|xn--ngbc5azd|xn--ngbe9e0a|xn--ngbrx|xn--node|xn--nqv7f|xn--nqv7fs00ema|xn--nyqy26a|xn--o3cw4h|xn--ogbpf8fl|xn--p1acf|xn--p1ai|xn--pbt977c|xn--pgbs0dh|xn--pssy2u|xn--q9jyb4c|xn--qcka1pmc|xn--qxam|xn--rhqv96g|xn--rovu88b|xn--rvc1e0am3e|xn--s9brj9c|xn--ses554g|xn--t60b56a|xn--tckwe|xn--tiq49xqyj|xn--unup4y|xn--vermgensberater-ctb|xn--vermgensberatung-pwb|xn--vhquv|xn--vuq861b|xn--w4r85el8fhu5dnra|xn--w4rs40l|xn--wgbh1c|xn--wgbl6a|xn--xhq521b|xn--xkc2al3hye2a|xn--xkc2dl3a5ee0h|xn--y9a3aq|xn--yfro4i67o|xn--ygbi2ammx|xn--zfr164b|xperia|xxx|xyz|yachts|yahoo|yamaxun|yandex|ye|yodobashi|yoga|yokohama|you|youtube|yt|yun|za|zappos|zara|zero|zip|zippo|zm|zone|zuerich|zw".split("|"), ht = "0123456789".split(""), Ve = "0123456789abcdefghijklmnopqrstuvwxyz".split(""), Ct = [" ", "\f", "\r", "	", "\v", " ", " ", "᠎"], z = [], O = function(s) {
  return new ne.CharacterState(s);
}, J = O(), it = O(x.NUM), be = O(x.DOMAIN), xe = O(), rt = O(x.WS);
J.on("@", O(x.AT)).on(".", O(x.DOT)).on("+", O(x.PLUS)).on("#", O(x.POUND)).on("?", O(x.QUERY)).on("/", O(x.SLASH)).on("_", O(x.UNDERSCORE)).on(":", O(x.COLON)).on("{", O(x.OPENBRACE)).on("[", O(x.OPENBRACKET)).on("<", O(x.OPENANGLEBRACKET)).on("(", O(x.OPENPAREN)).on("}", O(x.CLOSEBRACE)).on("]", O(x.CLOSEBRACKET)).on(">", O(x.CLOSEANGLEBRACKET)).on(")", O(x.CLOSEPAREN)).on("&", O(x.AMPERSAND)).on([",", ";", "!", '"', "'"], O(x.PUNCTUATION));
J.on(`
`, O(x.NL)).on(Ct, rt);
rt.on(Ct, rt);
for (var tt = 0; tt < xt.length; tt++) {
  var $s = (0, ne.stateify)(xt[tt], J, x.TLD, x.DOMAIN);
  z.push.apply(z, $s);
}
var It = (0, ne.stateify)("file", J, x.DOMAIN, x.DOMAIN), Ft = (0, ne.stateify)("ftp", J, x.DOMAIN, x.DOMAIN), Nt = (0, ne.stateify)("http", J, x.DOMAIN, x.DOMAIN), Pt = (0, ne.stateify)("mailto", J, x.DOMAIN, x.DOMAIN);
z.push.apply(z, It);
z.push.apply(z, Ft);
z.push.apply(z, Nt);
z.push.apply(z, Pt);
var eo = It.pop(), to = Ft.pop(), so = Nt.pop(), oo = Pt.pop(), Ye = O(x.DOMAIN), We = O(x.PROTOCOL), io = O(x.MAILTO);
to.on("s", Ye).on(":", We);
so.on("s", Ye).on(":", We);
z.push(Ye);
eo.on(":", We);
Ye.on(":", We);
oo.on(":", io);
var ro = (0, ne.stateify)("localhost", J, x.LOCALHOST, x.DOMAIN);
z.push.apply(z, ro);
J.on(ht, it);
it.on("-", xe).on(ht, it).on(Ve, be);
be.on("-", xe).on(Ve, be);
for (var st = 0; st < z.length; st++)
  z[st].on("-", xe).on(Ve, be);
xe.on("-", xe).on(ht, be).on(Ve, be);
J.defaultTransition = O(x.SYM);
var ao = function(s) {
  for (var t = s.replace(/[A-Z]/g, function(I) {
    return I.toLowerCase();
  }), r = s.length, i = [], o = 0; o < r; ) {
    for (var l = J, n = null, u = 0, _ = null, b = -1; o < r && (n = l.next(t[o])); )
      l = n, l.accepts() ? (b = 0, _ = l) : b >= 0 && b++, u++, o++;
    if (!(b < 0)) {
      o -= b, u -= b;
      var p = _.emit();
      i.push(new p(s.substr(o - u, u)));
    }
  }
  return i;
}, no = J;
$.State = ne.CharacterState;
$.TOKENS = Xs;
$.run = ao;
$.start = no;
var ee = {}, K = {};
K.__esModule = !0;
K.URL = K.TEXT = K.NL = K.EMAIL = K.MAILTOEMAIL = K.Base = void 0;
var Me = Ge, Ce = ke, we = v;
function lo(e) {
  return e instanceof we.DOMAIN || e instanceof we.TLD;
}
var fe = (0, Me.createTokenClass)();
fe.prototype = {
  /**
  	String representing the type for this token
  	@property type
  	@default 'TOKEN'
  */
  type: "token",
  /**
  	Is this multitoken a link?
  	@property isLink
  	@default false
  */
  isLink: !1,
  /**
  	Return the string this token represents.
  	@method toString
  	@return {String}
  */
  toString: function() {
    for (var s = [], t = 0; t < this.v.length; t++)
      s.push(this.v[t].toString());
    return s.join("");
  },
  /**
  	What should the value for this token be in the `href` HTML attribute?
  	Returns the `.toString` value by default.
  		@method toHref
  	@return {String}
  */
  toHref: function() {
    return this.toString();
  },
  /**
  	Returns a hash of relevant values for this token, which includes keys
  	* type - Kind of token ('url', 'email', etc.)
  	* value - Original text
  	* href - The value that should be added to the anchor tag's href
  		attribute
  		@method toObject
  	@param {String} [protocol] `'http'` by default
  	@return {Object}
  */
  toObject: function() {
    var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "http";
    return {
      type: this.type,
      value: this.toString(),
      href: this.toHref(s)
    };
  }
};
var co = (0, Ce.inherits)(fe, (0, Me.createTokenClass)(), {
  type: "email",
  isLink: !0
}), mo = (0, Ce.inherits)(fe, (0, Me.createTokenClass)(), {
  type: "email",
  isLink: !0,
  toHref: function() {
    return "mailto:" + this.toString();
  }
}), uo = (0, Ce.inherits)(fe, (0, Me.createTokenClass)(), { type: "text" }), go = (0, Ce.inherits)(fe, (0, Me.createTokenClass)(), { type: "nl" }), ho = (0, Ce.inherits)(fe, (0, Me.createTokenClass)(), {
  type: "url",
  isLink: !0,
  /**
  	Lowercases relevant parts of the domain and adds the protocol if
  	required. Note that this will not escape unsafe HTML characters in the
  	URL.
  		@method href
  	@param {String} protocol
  	@return {String}
  */
  toHref: function() {
    for (var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "http", t = !1, r = !1, i = this.v, o = [], l = 0; i[l] instanceof we.PROTOCOL; )
      t = !0, o.push(i[l].toString().toLowerCase()), l++;
    for (; i[l] instanceof we.SLASH; )
      r = !0, o.push(i[l].toString()), l++;
    for (; lo(i[l]); )
      o.push(i[l].toString().toLowerCase()), l++;
    for (; l < i.length; l++)
      o.push(i[l].toString());
    return o = o.join(""), t || r || (o = s + "://" + o), o;
  },
  hasProtocol: function() {
    return this.v[0] instanceof we.PROTOCOL;
  }
});
K.Base = fe;
K.MAILTOEMAIL = co;
K.EMAIL = mo;
K.NL = go;
K.TEXT = uo;
K.URL = ho;
ee.__esModule = !0;
ee.start = ee.run = ee.TOKENS = ee.State = void 0;
var jt = oe, V = K, fo = po(V), m = v;
function po(e) {
  if (e && e.__esModule)
    return e;
  var s = {};
  if (e != null)
    for (var t in e)
      Object.prototype.hasOwnProperty.call(e, t) && (s[t] = e[t]);
  return s.default = e, s;
}
var S = function(s) {
  return new jt.TokenState(s);
}, Ze = S(), Ut = S(), Ht = S(), ft = S(), Bt = S(), ae = S(), Qe = S(), Ie = S(V.URL), Dt = S(), qt = S(V.URL), F = S(V.URL), Re = S(), Fe = S(), Ne = S(), Pe = S(), je = S(), de = S(V.URL), me = S(V.URL), ue = S(V.URL), ge = S(V.URL), Se = S(), Te = S(), Oe = S(), Le = S(), ye = S(), pt = S(), Xe = S(V.EMAIL), zt = S(), vo = S(V.EMAIL), ce = S(V.MAILTOEMAIL), at = S(), _e = S(), Je = S(), Kt = S(), yo = S(V.NL);
Ze.on(m.NL, yo).on(m.PROTOCOL, Ut).on(m.MAILTO, Ht).on(m.SLASH, ft);
Ut.on(m.SLASH, ft);
ft.on(m.SLASH, Bt);
Ze.on(m.TLD, ae).on(m.DOMAIN, ae).on(m.LOCALHOST, Ie).on(m.NUM, ae);
Bt.on(m.TLD, F).on(m.DOMAIN, F).on(m.NUM, F).on(m.LOCALHOST, F);
ae.on(m.DOT, Qe);
ye.on(m.DOT, pt);
Qe.on(m.TLD, Ie).on(m.DOMAIN, ae).on(m.NUM, ae).on(m.LOCALHOST, ae);
pt.on(m.TLD, Xe).on(m.DOMAIN, ye).on(m.NUM, ye).on(m.LOCALHOST, ye);
Ie.on(m.DOT, Qe);
Xe.on(m.DOT, pt);
Ie.on(m.COLON, Dt).on(m.SLASH, F);
Dt.on(m.NUM, qt);
qt.on(m.SLASH, F);
Xe.on(m.COLON, zt);
zt.on(m.NUM, vo);
var D = [m.DOMAIN, m.AT, m.LOCALHOST, m.NUM, m.PLUS, m.POUND, m.PROTOCOL, m.SLASH, m.TLD, m.UNDERSCORE, m.SYM, m.AMPERSAND], q = [m.COLON, m.DOT, m.QUERY, m.PUNCTUATION, m.CLOSEBRACE, m.CLOSEBRACKET, m.CLOSEANGLEBRACKET, m.CLOSEPAREN, m.OPENBRACE, m.OPENBRACKET, m.OPENANGLEBRACKET, m.OPENPAREN];
F.on(m.OPENBRACE, Fe).on(m.OPENBRACKET, Ne).on(m.OPENANGLEBRACKET, Pe).on(m.OPENPAREN, je);
Re.on(m.OPENBRACE, Fe).on(m.OPENBRACKET, Ne).on(m.OPENANGLEBRACKET, Pe).on(m.OPENPAREN, je);
Fe.on(m.CLOSEBRACE, F);
Ne.on(m.CLOSEBRACKET, F);
Pe.on(m.CLOSEANGLEBRACKET, F);
je.on(m.CLOSEPAREN, F);
de.on(m.CLOSEBRACE, F);
me.on(m.CLOSEBRACKET, F);
ue.on(m.CLOSEANGLEBRACKET, F);
ge.on(m.CLOSEPAREN, F);
Se.on(m.CLOSEBRACE, F);
Te.on(m.CLOSEBRACKET, F);
Oe.on(m.CLOSEANGLEBRACKET, F);
Le.on(m.CLOSEPAREN, F);
Fe.on(D, de);
Ne.on(D, me);
Pe.on(D, ue);
je.on(D, ge);
Fe.on(q, Se);
Ne.on(q, Te);
Pe.on(q, Oe);
je.on(q, Le);
de.on(D, de);
me.on(D, me);
ue.on(D, ue);
ge.on(D, ge);
de.on(q, de);
me.on(q, me);
ue.on(q, ue);
ge.on(q, ge);
Se.on(D, de);
Te.on(D, me);
Oe.on(D, ue);
Le.on(D, ge);
Se.on(q, Se);
Te.on(q, Te);
Oe.on(q, Oe);
Le.on(q, Le);
F.on(D, F);
Re.on(D, F);
F.on(q, Re);
Re.on(q, Re);
Ht.on(m.TLD, ce).on(m.DOMAIN, ce).on(m.NUM, ce).on(m.LOCALHOST, ce);
ce.on(D, ce).on(q, at);
at.on(D, ce).on(q, at);
var Ue = [m.DOMAIN, m.NUM, m.PLUS, m.POUND, m.QUERY, m.UNDERSCORE, m.SYM, m.AMPERSAND, m.TLD];
ae.on(Ue, _e).on(m.AT, Je);
Ie.on(Ue, _e).on(m.AT, Je);
Qe.on(Ue, _e);
_e.on(Ue, _e).on(m.AT, Je).on(m.DOT, Kt);
Kt.on(Ue, _e);
Je.on(m.TLD, ye).on(m.DOMAIN, ye).on(m.LOCALHOST, Xe);
var bo = function(s) {
  for (var t = s.length, r = 0, i = [], o = []; r < t; ) {
    for (var l = Ze, n = null, u = null, _ = 0, b = null, p = -1; r < t && !(n = l.next(s[r])); )
      o.push(s[r++]);
    for (; r < t && (u = n || l.next(s[r])); )
      n = null, l = u, l.accepts() ? (p = 0, b = l) : p >= 0 && p++, r++, _++;
    if (p < 0)
      for (var I = r - _; I < r; I++)
        o.push(s[I]);
    else {
      o.length > 0 && (i.push(new V.TEXT(o)), o = []), r -= p, _ -= p;
      var te = b.emit();
      i.push(new te(s.slice(r - _, r)));
    }
  }
  return o.length > 0 && i.push(new V.TEXT(o)), i;
};
ee.State = jt.TokenState;
ee.TOKENS = fo;
ee.run = bo;
ee.start = Ze;
B.__esModule = !0;
B.tokenize = B.test = B.scanner = B.parser = B.options = B.inherits = B.find = void 0;
var _o = ke, ko = Ae, Mo = vt(ko), wo = $, Gt = vt(wo), xo = ee, Vt = vt(xo);
function vt(e) {
  if (e && e.__esModule)
    return e;
  var s = {};
  if (e != null)
    for (var t in e)
      Object.prototype.hasOwnProperty.call(e, t) && (s[t] = e[t]);
  return s.default = e, s;
}
Array.isArray || (Array.isArray = function(e) {
  return Object.prototype.toString.call(e) === "[object Array]";
});
var yt = function(s) {
  return Vt.run(Gt.run(s));
}, Ro = function(s) {
  for (var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null, r = yt(s), i = [], o = 0; o < r.length; o++) {
    var l = r[o];
    l.isLink && (!t || l.type === t) && i.push(l.toObject());
  }
  return i;
}, So = function(s) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null, r = yt(s);
  return r.length === 1 && r[0].isLink && (!t || r[0].type === t);
};
B.find = Ro;
B.inherits = _o.inherits;
B.options = Mo;
B.parser = Vt;
B.scanner = Gt;
B.test = So;
B.tokenize = yt;
var Yt = B;
const To = (e, s) => {
  const t = qe(e), r = Oo(t), i = [].concat.apply([], r);
  return s && Lo(i), i;
}, re = {
  bold: "*",
  italic: "_",
  strike: "~",
  underline: "°"
}, le = {
  [re.bold]: {
    end: "\\" + [re.bold],
    allowed_chars: ".",
    type: "bold"
  },
  [re.italic]: {
    end: [re.italic],
    allowed_chars: ".",
    type: "italic"
  },
  [re.strike]: {
    end: [re.strike],
    allowed_chars: ".",
    type: "strike"
  },
  [re.underline]: {
    end: [re.underline],
    allowed_chars: ".",
    type: "underline"
  },
  "```": {
    end: "```",
    allowed_chars: `(.|
)`,
    type: "multiline-code"
  },
  "`": {
    end: "`",
    allowed_chars: ".",
    type: "inline-code"
  },
  "<usertag>": {
    allowed_chars: ".",
    end: "</usertag>",
    type: "tag"
  }
};
function qe(e) {
  let s = [], t = -1, r = null;
  const i = Yt.find(e);
  let o = !1;
  if (i.length > 0 && (t = e.indexOf(i[0].value), o = !0), Object.keys(le).forEach((l) => {
    const n = e.indexOf(l);
    n >= 0 && (t < 0 || n < t) && (t = n, r = l, o = !1);
  }), o && r !== -1) {
    const l = e.substr(0, t), n = e.substr(t, i[0].value.length), u = e.substr(t + i[0].value.length);
    return s.push(l), s.push(n), s = s.concat(qe(u)), s;
  }
  if (r) {
    let l = e.substr(0, t);
    const n = r;
    let u = e.substr(t + n.length);
    if (e.replace(/\s/g, "").length === n.length * 2)
      return [e];
    const _ = u.match(
      new RegExp(
        "^(" + (le[n].allowed_chars || ".") + "*" + (le[n].end ? "?" : "") + ")" + (le[n].end ? "(" + le[n].end + ")" : ""),
        "m"
      )
    );
    if (!_ || !_[1])
      l = l + n, s.push(l);
    else {
      l && s.push(l);
      const b = {
        start: n,
        content: qe(_[1]),
        end: _[2],
        type: le[n].type
      };
      s.push(b), u = u.substr(_[0].length);
    }
    return s = s.concat(qe(u)), s;
  } else
    return e ? [e] : [];
}
function Oo(e) {
  const s = [];
  return e.forEach((t) => {
    typeof t == "string" ? s.push({ types: [], value: t }) : le[t.start] && s.push(Wt(t));
  }), s;
}
function Wt(e) {
  const s = [];
  return e.content.forEach((t) => {
    typeof t == "string" ? s.push({
      types: [e.type],
      value: t
    }) : t.content.forEach((r) => {
      typeof r == "string" ? s.push({
        types: [t.type].concat([e.type]),
        value: r
      }) : s.push({
        types: [r.type].concat([t.type]).concat([e.type]),
        value: Wt(r)
      });
    });
  }), s;
}
function Lo(e) {
  const s = [];
  return e.forEach((t) => {
    const r = Yt.find(t.value);
    if (r.length) {
      const i = t.value.replace(r[0].value, "");
      s.push({ types: t.types, value: i }), t.types = ["url"].concat(t.types), t.href = r[0].href, t.value = r[0].value;
    }
    s.push(t);
  }), s;
}
const Zt = ["png", "jpg", "jpeg", "webp", "svg", "gif"], Eo = ["mp4", "video/ogg", "webm", "quicktime"], Ao = ["mp3", "audio/ogg", "wav", "mpeg"], Co = {
  name: "FormatMessage",
  components: { SvgIcon: X },
  props: {
    content: { type: [String, Number], required: !0 },
    deleted: { type: Boolean, default: !1 },
    users: { type: Array, default: () => [] },
    linkify: { type: Boolean, default: !0 },
    singleLine: { type: Boolean, default: !1 },
    reply: { type: Boolean, default: !1 },
    textFormatting: { type: Boolean, required: !0 },
    linkOptions: { type: Object, required: !0 }
  },
  emits: [
    "open-user-tag"
  ],
  computed: {
    linkifiedMessage() {
      const e = To(
        this.formatTags(this.content),
        this.linkify && !this.linkOptions.disabled,
        this.linkOptions
      );
      return e.forEach((s) => {
        s.url = this.checkType(s, "url"), s.bold = this.checkType(s, "bold"), s.italic = this.checkType(s, "italic"), s.strike = this.checkType(s, "strike"), s.underline = this.checkType(s, "underline"), s.inline = this.checkType(s, "inline-code"), s.multiline = this.checkType(s, "multiline-code"), s.tag = this.checkType(s, "tag"), s.image = this.checkImageType(s);
      }), e;
    },
    formattedContent() {
      return this.formatTags(this.content);
    }
  },
  methods: {
    checkType(e, s) {
      return e.types.indexOf(s) !== -1;
    },
    checkImageType(e) {
      let s = e.value.lastIndexOf(".");
      e.value.lastIndexOf("/") > s && (s = -1);
      const r = e.value.substring(s + 1, e.value.length), i = s > 0 && Zt.some((o) => r.toLowerCase().includes(o));
      return i && this.setImageSize(e), i;
    },
    setImageSize(e) {
      const s = new Image();
      s.src = e.value, s.addEventListener("load", t);
      function t(r) {
        const i = r.path[0].width / 150;
        e.height = Math.round(r.path[0].height / i) + "px", s.removeEventListener("load", t);
      }
    },
    formatTags(e) {
      return this.users.forEach((s) => {
        const t = new RegExp(`<usertag>${s._id}</usertag>`, "g");
        e = e.replace(t, `@${s.username}`);
      }), e;
    },
    openTag(e) {
      if (!this.singleLine && this.checkType(e, "tag")) {
        const s = this.users.find(
          (t) => e.value.indexOf(t.username) !== -1
        );
        this.$emit("open-user-tag", s);
      }
    }
  }
}, Io = { class: "vac-image-link-container" }, Fo = { class: "vac-image-link-message" }, No = { key: 1 }, Po = { key: 1 };
function jo(e, s, t, r, i, o) {
  const l = w("svg-icon");
  return a(), c("div", {
    class: R(["vac-format-message-wrapper", { "vac-text-ellipsis": t.singleLine }])
  }, [
    t.textFormatting ? (a(), c("div", {
      key: 0,
      class: R({ "vac-text-ellipsis": t.singleLine })
    }, [
      (a(!0), c(W, null, L(o.linkifiedMessage, (n, u) => (a(), C(ss(n.url ? "a" : "span"), {
        key: u,
        class: R({
          "vac-text-ellipsis": t.singleLine,
          "vac-text-bold": n.bold,
          "vac-text-italic": t.deleted || n.italic,
          "vac-text-strike": n.strike,
          "vac-text-underline": n.underline,
          "vac-text-inline-code": !t.singleLine && n.inline,
          "vac-text-multiline-code": !t.singleLine && n.multiline,
          "vac-text-tag": !t.singleLine && !t.reply && n.tag
        }),
        href: n.href,
        target: n.href ? t.linkOptions.target : null,
        onClick: (_) => o.openTag(n)
      }, {
        default: M(() => [
          y(e.$slots, "deleted-icon", nt({ ref_for: !0 }, { deleted: t.deleted }), () => [
            t.deleted ? (a(), C(l, {
              key: 0,
              name: "deleted",
              class: "vac-icon-deleted"
            })) : h("", !0)
          ]),
          n.url && n.image ? (a(), c(W, { key: 0 }, [
            d("div", Io, [
              d("div", {
                class: "vac-image-link",
                style: U({
                  "background-image": `url('${n.value}')`,
                  height: n.height
                })
              }, null, 4)
            ]),
            d("div", Fo, [
              d("span", null, k(n.value), 1)
            ])
          ], 64)) : (a(), c("span", No, k(n.value), 1))
        ]),
        _: 2
      }, 1032, ["class", "href", "target", "onClick"]))), 128))
    ], 2)) : (a(), c("div", Po, k(o.formattedContent), 1))
  ], 2);
}
const He = /* @__PURE__ */ j(Co, [["render", jo]]), Qt = (e, s, t) => {
  if (e.typingUsers && e.typingUsers.length) {
    const r = e.users.filter((i) => !(i._id === s || e.typingUsers.indexOf(i._id) === -1 || i.status && i.status.state === "offline"));
    return r.length ? e.users.length === 2 ? t.IS_TYPING : r.map((i) => i.username).join(", ") + " " + t.IS_TYPING : void 0;
  }
};
function bt(e, s) {
  if (!(!s || !s.type))
    return e.some((t) => s.type.toLowerCase().includes(t));
}
function he(e) {
  return bt(Zt, e);
}
function Ee(e) {
  return bt(Eo, e);
}
function $e(e) {
  return bt(Ao, e);
}
const Uo = {
  name: "RoomsContent",
  components: {
    SvgIcon: X,
    FormatMessage: He
  },
  props: {
    currentUserId: { type: [String, Number], required: !0 },
    room: { type: Object, required: !0 },
    textFormatting: { type: Boolean, required: !0 },
    linkOptions: { type: Object, required: !0 },
    textMessages: { type: Object, required: !0 }
  },
  computed: {
    getLastMessage() {
      const e = this.typingUsers;
      if (e) return e;
      const s = this.room.lastMessage.deleted ? this.textMessages.MESSAGE_DELETED : this.room.lastMessage.content;
      if (this.room.users.length <= 2)
        return s;
      const t = this.room.users.find(
        (r) => r._id === this.room.lastMessage.senderId
      );
      return this.room.lastMessage.username ? `${this.room.lastMessage.username} - ${s}` : !t || t._id === this.currentUserId ? s : `${t.username} - ${s}`;
    },
    userStatus() {
      if (!this.room.users || this.room.users.length !== 2) return;
      const e = this.room.users.find((s) => s._id !== this.currentUserId);
      return e && e.status ? e.status.state : null;
    },
    typingUsers() {
      return Qt(this.room, this.currentUserId, this.textMessages);
    },
    isMessageCheckmarkVisible() {
      return !this.typingUsers && this.room.lastMessage && !this.room.lastMessage.deleted && this.room.lastMessage.senderId === this.currentUserId && (this.room.lastMessage.saved || this.room.lastMessage.distributed || this.room.lastMessage.seen);
    },
    formattedDuration() {
      const e = this.room.lastMessage.file;
      if (!e.duration)
        return `${e.name}.${e.extension}`;
      let s = Math.floor(e.duration);
      return (s - (s %= 60)) / 60 + (s > 9 ? ":" : ":0") + s;
    },
    isAudio() {
      return $e(this.room.lastMessage.file);
    }
  }
}, Ho = { class: "vac-room-container" }, Bo = { class: "vac-name-container vac-text-ellipsis" }, Do = { class: "vac-title-container" }, qo = { class: "vac-room-name vac-text-ellipsis" }, zo = {
  key: 1,
  class: "vac-badge-counter vac-room-badge"
}, Ko = { key: 0 }, Go = {
  key: 1,
  class: "vac-text-ellipsis"
}, Vo = {
  key: 3,
  class: "vac-text-ellipsis"
}, Yo = { class: "vac-room-last-message-timestamp" }, Wo = { class: "vac-text-date" };
function Zo(e, s, t, r, i, o) {
  const l = w("svg-icon"), n = w("format-message");
  return a(), c("div", Ho, [
    y(e.$slots, "room-list-item", N(P({ room: t.room })), () => [
      t.room.avatar ? (a(), c("div", {
        key: 0,
        class: "vac-avatar",
        style: U({ "background-image": `url('${t.room.avatar}')` })
      }, null, 4)) : h("", !0),
      d("div", Bo, [
        d("div", Do, [
          o.userStatus ? (a(), c("div", {
            key: 0,
            class: R(["vac-state-circle", { "vac-state-online": o.userStatus === "online" }])
          }, null, 2)) : h("", !0),
          d("div", qo, k(t.room.roomName), 1),
          t.room.unreadCount ? (a(), c("div", zo, k(t.room.unreadCount), 1)) : h("", !0)
        ]),
        d("div", {
          class: R(["vac-text-last", {
            "vac-message-new": t.room.lastMessage && t.room.lastMessage.new && !o.typingUsers
          }])
        }, [
          o.isMessageCheckmarkVisible ? (a(), c("span", Ko, [
            y(e.$slots, "checkmark-icon", N(P(t.room.lastMessage)), () => [
              f(l, {
                name: t.room.lastMessage.distributed ? "double-checkmark" : "checkmark",
                param: t.room.lastMessage.seen ? "seen" : "",
                class: "vac-icon-check"
              }, null, 8, ["name", "param"])
            ])
          ])) : h("", !0),
          t.room.lastMessage && !t.room.lastMessage.deleted && o.isAudio ? (a(), c("div", Go, [
            y(e.$slots, "microphone-icon", {}, () => [
              f(l, {
                name: "microphone",
                class: "vac-icon-microphone"
              })
            ]),
            Q(" " + k(o.formattedDuration), 1)
          ])) : t.room.lastMessage ? (a(), C(n, {
            key: 2,
            content: o.getLastMessage,
            deleted: !!t.room.lastMessage.deleted && !o.typingUsers,
            users: t.room.users,
            linkify: !1,
            "text-formatting": t.textFormatting,
            "link-options": t.linkOptions,
            "single-line": !0
          }, {
            "deleted-icon": M((u) => [
              y(e.$slots, "deleted-icon", N(P(u)))
            ]),
            _: 3
          }, 8, ["content", "deleted", "users", "text-formatting", "link-options"])) : h("", !0),
          !t.room.lastMessage && o.typingUsers ? (a(), c("div", Vo, k(o.typingUsers), 1)) : h("", !0),
          d("div", Yo, [
            d("div", Wo, k(t.room.lastMessage && t.room.lastMessage.timestamp), 1)
          ])
        ], 2)
      ])
    ])
  ]);
}
const Qo = /* @__PURE__ */ j(Uo, [["render", Zo]]), Xo = {
  name: "RoomsList",
  components: {
    InfiniteLoading: Ot,
    Loader: dt,
    RoomContent: Qo,
    SvgIcon: X
  },
  props: {
    currentUserId: { type: [String, Number], required: !0 },
    textMessages: { type: Object, required: !0 },
    showRoomsList: { type: Boolean, required: !0 },
    textFormatting: { type: Boolean, required: !0 },
    linkOptions: { type: Object, required: !0 },
    isMobile: { type: Boolean, required: !0 },
    rooms: { type: Array, required: !0 },
    loadingRooms: { type: Boolean, required: !0 },
    roomsLoaded: { type: Boolean, required: !0 },
    room: { type: Object, required: !0 },
    roomTypes: { type: Array, required: !0 }
  },
  emits: [
    "add-room",
    "fetch-more-rooms",
    "fetch-room",
    "loading-more-rooms",
    "room-action-handler"
  ],
  data() {
    return {
      groupRooms: [],
      infiniteState: null,
      loadingMoreRooms: !1,
      selectedRoomId: "",
      expandedGroups: []
    };
  },
  watch: {
    rooms: {
      handler(e, s) {
        this.filteredRooms = this.extractRooms(e), this.infiniteState && (e.length !== s.length || this.roomsLoaded) && (this.infiniteState.loaded(), this.loadingMoreRooms = !1);
      },
      // Vue 2 fired array watchers on push/splice; deep: 1 keeps that without watching changes inside items.
      deep: 1,
      immediate: !0
    },
    roomTypes: {
      handler(e) {
        this.filteredRooms = this.extractGroups(e);
      },
      immediate: !0,
      deep: !0
    },
    loadingRooms(e) {
      e && (this.infiniteState = null);
    },
    loadingMoreRooms(e) {
      this.$emit("loading-more-rooms", e);
    },
    roomsLoaded(e) {
      e && this.infiniteState && (this.loadingMoreRooms = !1, this.infiniteState.complete());
    },
    room: {
      immediate: !0,
      handler(e) {
        e && !this.isMobile && (this.selectedRoomId = e.roomId);
      }
    },
    selectedRoomId: {
      immediate: !0,
      handler(e) {
        if (e) {
          const s = this.groupRooms.find(
            (t) => t.rooms.find((r) => r.roomId === e)
          );
          s && !this.expandedGroups.includes(s.id) && this.expandedGroups.push(s.id);
        }
      }
    }
  },
  methods: {
    openRoom(e) {
      e.roomId === this.room.roomId && !this.isMobile || (this.isMobile || (this.selectedRoomId = e.roomId), this.$emit("fetch-room", { room: e }));
    },
    toggleGroupExpand(e) {
      this.expandedGroups.includes(e) ? this.expandedGroups = this.expandedGroups.filter((s) => s !== e) : this.expandedGroups.push(e);
    },
    loadMoreRooms(e) {
      if (!this.loadingMoreRooms) {
        if (this.roomsLoaded)
          return this.loadingMoreRooms = !1, e.complete();
        this.infiniteState = e, this.$emit("fetch-more-rooms"), this.loadingMoreRooms = !0;
      }
    },
    extractRooms(e) {
      this.groupRooms = this.roomTypes.map((s) => {
        const t = e.filter((r) => r.type === s.type);
        return { ...s, rooms: t };
      });
    },
    extractGroups(e) {
      this.groupRooms = e.map((s) => {
        const t = this.rooms.filter((r) => r.type === s.type);
        return { ...s, rooms: t };
      });
    }
  }
}, Jo = { class: "vac-rooms-container-parent" }, $o = {
  key: 0,
  class: "vac-room-header-container"
}, ei = { class: "vac-room-details-container" }, ti = ["onClick"], si = ["onClick"], oi = {
  key: 0,
  class: "vac-badge-counter vac-room-badge"
}, ii = {
  key: 1,
  class: "vac-room-list"
}, ri = {
  key: 0,
  class: "vac-rooms-empty"
}, ai = ["id", "onClick"];
function ni(e, s, t, r, i, o) {
  const l = w("loader"), n = w("svg-icon"), u = w("room-content"), _ = w("infinite-loading");
  return a(), c("div", Jo, [
    G(d("div", {
      class: R(["vac-rooms-container vac-app-border-r", { "vac-rooms-container-full": t.isMobile }])
    }, [
      f(l, { show: t.loadingRooms }, null, 8, ["show"]),
      (a(!0), c(W, null, L(i.groupRooms, (b, p) => (a(), c("div", {
        key: b.id,
        class: R(["vac-room-group-container", {
          "vac-room-group-container-expanded": i.expandedGroups.includes(b.id)
        }])
      }, [
        t.loadingRooms ? h("", !0) : (a(), c("div", $o, [
          d("div", ei, [
            d("div", {
              class: "vac-room-name",
              onClick: (I) => o.toggleGroupExpand(b.id)
            }, k(b.name), 9, ti),
            d("div", {
              class: "vac-group-expand",
              onClick: (I) => o.toggleGroupExpand(b.id)
            }, [
              i.expandedGroups.includes(b.id) ? (a(), C(n, {
                key: 0,
                name: "dropup"
              })) : (a(), C(n, {
                key: 1,
                name: "dropdown"
              }))
            ], 8, si),
            b.unreadCount ? (a(), c("div", oi, k(b.unreadCount), 1)) : h("", !0)
          ]),
          b.showAddRoom ? (a(), c("div", {
            key: 0,
            class: "vac-svg-button vac-add-icon",
            onClick: s[0] || (s[0] = (I) => e.$emit("add-room"))
          }, [
            y(e.$slots, "add-icon", {}, () => [
              f(n, { name: "add" })
            ])
          ])) : h("", !0)
        ])),
        !t.loadingRooms && i.expandedGroups.includes(b.id) ? (a(), c("div", ii, [
          !t.loadingRooms && !i.groupRooms[p].rooms.length ? (a(), c("div", ri, [
            y(e.$slots, "rooms-empty", {}, () => [
              Q(k(t.textMessages.ROOMS_EMPTY), 1)
            ])
          ])) : h("", !0),
          (a(!0), c(W, null, L(i.groupRooms[p].rooms, (I) => (a(), c("div", {
            id: I.roomId,
            key: I.roomId,
            class: R(["vac-room-item", { "vac-room-selected": i.selectedRoomId === I.roomId }]),
            onClick: (te) => o.openRoom(I)
          }, [
            f(u, {
              "current-user-id": t.currentUserId,
              room: I,
              "text-formatting": t.textFormatting,
              "link-options": t.linkOptions,
              "text-messages": t.textMessages,
              onRoomActionHandler: s[1] || (s[1] = (te) => e.$emit("room-action-handler", te))
            }, H({ _: 2 }, [
              L(e.$slots, (te, pe) => ({
                name: pe,
                fn: M((T) => [
                  y(e.$slots, pe, nt({ ref_for: !0 }, T))
                ])
              }))
            ]), 1032, ["current-user-id", "room", "text-formatting", "link-options", "text-messages"])
          ], 10, ai))), 128)),
          f(Z, { name: "vac-fade-message" }, {
            default: M(() => [
              t.rooms.length && !t.loadingRooms ? (a(), C(_, {
                key: 0,
                "force-use-infinite-wrapper": ".vac-room-list",
                onInfinite: o.loadMoreRooms
              }, {
                spinner: M(() => [
                  f(l, {
                    show: !0,
                    infinite: !0
                  })
                ]),
                _: 1
              }, 8, ["onInfinite"])) : h("", !0)
            ]),
            _: 1
          })
        ])) : h("", !0)
      ], 2))), 128))
    ], 2), [
      [se, t.showRoomsList]
    ])
  ]);
}
const li = /* @__PURE__ */ j(Xo, [["render", ni]]), ve = {
  "Frequently used": {
    thumbs_up: "👍",
    "-1": "👎",
    sob: "😭",
    confused: "😕",
    neutral_face: "😐",
    blush: "😊",
    heart_eyes: "😍"
  },
  People: {
    smile: "😄",
    smiley: "😃",
    grinning: "😀",
    blush: "😊",
    wink: "😉",
    heart_eyes: "😍",
    kissing_heart: "😘",
    kissing_closed_eyes: "😚",
    kissing: "😗",
    kissing_smiling_eyes: "😙",
    stuck_out_tongue_winking_eye: "😜",
    stuck_out_tongue_closed_eyes: "😝",
    stuck_out_tongue: "😛",
    flushed: "😳",
    grin: "😁",
    pensive: "😔",
    relieved: "😌",
    unamused: "😒",
    disappointed: "😞",
    persevere: "😣",
    cry: "😢",
    joy: "😂",
    sob: "😭",
    sleepy: "😪",
    disappointed_relieved: "😥",
    cold_sweat: "😰",
    sweat_smile: "😅",
    sweat: "😓",
    weary: "😩",
    tired_face: "😫",
    fearful: "😨",
    scream: "😱",
    angry: "😠",
    rage: "😡",
    triumph: "😤",
    confounded: "😖",
    laughing: "😆",
    yum: "😋",
    mask: "😷",
    sunglasses: "😎",
    sleeping: "😴",
    dizzy_face: "😵",
    astonished: "😲",
    worried: "😟",
    frowning: "😦",
    anguished: "😧",
    imp: "👿",
    open_mouth: "😮",
    grimacing: "😬",
    neutral_face: "😐",
    confused: "😕",
    hushed: "😯",
    smirk: "😏",
    expressionless: "😑",
    man_with_gua_pi_mao: "👲",
    man_with_turban: "👳",
    cop: "👮",
    construction_worker: "👷",
    guardsman: "💂",
    baby: "👶",
    boy: "👦",
    girl: "👧",
    man: "👨",
    woman: "👩",
    older_man: "👴",
    older_woman: "👵",
    person_with_blond_hair: "👱",
    angel: "👼",
    princess: "👸",
    smiley_cat: "😺",
    smile_cat: "😸",
    heart_eyes_cat: "😻",
    kissing_cat: "😽",
    smirk_cat: "😼",
    scream_cat: "🙀",
    crying_cat_face: "😿",
    joy_cat: "😹",
    pouting_cat: "😾",
    japanese_ogre: "👹",
    japanese_goblin: "👺",
    see_no_evil: "🙈",
    hear_no_evil: "🙉",
    speak_no_evil: "🙊",
    skull: "💀",
    alien: "👽",
    hankey: "💩",
    fire: "🔥",
    sparkles: "✨",
    star2: "🌟",
    dizzy: "💫",
    boom: "💥",
    anger: "💢",
    sweat_drops: "💦",
    droplet: "💧",
    zzz: "💤",
    dash: "💨",
    ear: "👂",
    eyes: "👀",
    nose: "👃",
    tongue: "👅",
    lips: "👄",
    thumbs_up: "👍",
    "-1": "👎",
    ok_hand: "👌",
    facepunch: "👊",
    fist: "✊",
    wave: "👋",
    hand: "✋",
    open_hands: "👐",
    point_up_2: "👆",
    point_down: "👇",
    point_right: "👉",
    point_left: "👈",
    raised_hands: "🙌",
    pray: "🙏",
    clap: "👏",
    muscle: "💪",
    walking: "🚶",
    runner: "🏃",
    dancer: "💃",
    couple: "👫",
    family: "👪",
    couplekiss: "💏",
    couple_with_heart: "💑",
    dancers: "👯",
    ok_woman: "🙆",
    no_good: "🙅",
    information_desk_person: "💁",
    raising_hand: "🙋",
    massage: "💆",
    haircut: "💇",
    nail_care: "💅",
    bride_with_veil: "👰",
    person_with_pouting_face: "🙎",
    person_frowning: "🙍",
    bow: "🙇",
    tophat: "🎩",
    crown: "👑",
    womans_hat: "👒",
    athletic_shoe: "👟",
    mans_shoe: "👞",
    sandal: "👡",
    high_heel: "👠",
    boot: "👢",
    shirt: "👕",
    necktie: "👔",
    womans_clothes: "👚",
    dress: "👗",
    running_shirt_with_sash: "🎽",
    jeans: "👖",
    kimono: "👘",
    bikini: "👙",
    briefcase: "💼",
    handbag: "👜",
    pouch: "👝",
    purse: "👛",
    eyeglasses: "👓",
    ribbon: "🎀",
    closed_umbrella: "🌂",
    lipstick: "💄",
    yellow_heart: "💛",
    blue_heart: "💙",
    purple_heart: "💜",
    green_heart: "💚",
    broken_heart: "💔",
    heartpulse: "💗",
    heartbeat: "💓",
    two_hearts: "💕",
    sparkling_heart: "💖",
    revolving_hearts: "💞",
    cupid: "💘",
    love_letter: "💌",
    kiss: "💋",
    ring: "💍",
    gem: "💎",
    bust_in_silhouette: "👤",
    speech_balloon: "💬",
    footprints: "👣"
  },
  Nature: {
    dog: "🐶",
    wolf: "🐺",
    cat: "🐱",
    mouse: "🐭",
    hamster: "🐹",
    rabbit: "🐰",
    frog: "🐸",
    tiger: "🐯",
    koala: "🐨",
    bear: "🐻",
    pig: "🐷",
    pig_nose: "🐽",
    cow: "🐮",
    boar: "🐗",
    monkey_face: "🐵",
    monkey: "🐒",
    horse: "🐴",
    sheep: "🐑",
    elephant: "🐘",
    panda_face: "🐼",
    penguin: "🐧",
    bird: "🐦",
    baby_chick: "🐤",
    hatched_chick: "🐥",
    hatching_chick: "🐣",
    chicken: "🐔",
    snake: "🐍",
    turtle: "🐢",
    bug: "🐛",
    bee: "🐝",
    ant: "🐜",
    beetle: "🐞",
    snail: "🐌",
    octopus: "🐙",
    shell: "🐚",
    tropical_fish: "🐠",
    fish: "🐟",
    dolphin: "🐬",
    whale: "🐳",
    racehorse: "🐎",
    dragon_face: "🐲",
    blowfish: "🐡",
    camel: "🐫",
    poodle: "🐩",
    feet: "🐾",
    bouquet: "💐",
    cherry_blossom: "🌸",
    tulip: "🌷",
    four_leaf_clover: "🍀",
    rose: "🌹",
    sunflower: "🌻",
    hibiscus: "🌺",
    maple_leaf: "🍁",
    leaves: "🍃",
    fallen_leaf: "🍂",
    herb: "🌿",
    ear_of_rice: "🌾",
    mushroom: "🍄",
    cactus: "🌵",
    palm_tree: "🌴",
    chestnut: "🌰",
    seedling: "🌱",
    blossom: "🌼",
    new_moon: "🌑",
    first_quarter_moon: "🌓",
    moon: "🌔",
    full_moon: "🌕",
    first_quarter_moon_with_face: "🌛",
    crescent_moon: "🌙",
    earth_asia: "🌏",
    volcano: "🌋",
    milky_way: "🌌",
    stars: "🌠",
    partly_sunny: "⛅",
    snowman: "⛄",
    cyclone: "🌀",
    foggy: "🌁",
    rainbow: "🌈",
    ocean: "🌊"
  },
  Objects: {
    bamboo: "🎍",
    gift_heart: "💝",
    dolls: "🎎",
    school_satchel: "🎒",
    mortar_board: "🎓",
    flags: "🎏",
    fireworks: "🎆",
    sparkler: "🎇",
    wind_chime: "🎐",
    rice_scene: "🎑",
    jack_o_lantern: "🎃",
    ghost: "👻",
    santa: "🎅",
    christmas_tree: "🎄",
    gift: "🎁",
    tanabata_tree: "🎋",
    tada: "🎉",
    confetti_ball: "🎊",
    balloon: "🎈",
    crossed_flags: "🎌",
    crystal_ball: "🔮",
    movie_camera: "🎥",
    camera: "📷",
    video_camera: "📹",
    vhs: "📼",
    cd: "💿",
    dvd: "📀",
    minidisc: "💽",
    floppy_disk: "💾",
    computer: "💻",
    iphone: "📱",
    telephone_receiver: "📞",
    pager: "📟",
    fax: "📠",
    satellite: "📡",
    tv: "📺",
    radio: "📻",
    loud_sound: "🔊",
    bell: "🔔",
    loudspeaker: "📢",
    mega: "📣",
    hourglass_flowing_sand: "⏳",
    hourglass: "⌛",
    alarm_clock: "⏰",
    watch: "⌚",
    unlock: "🔓",
    lock: "🔒",
    lock_with_ink_pen: "🔏",
    closed_lock_with_key: "🔐",
    key: "🔑",
    mag_right: "🔎",
    bulb: "💡",
    flashlight: "🔦",
    electric_plug: "🔌",
    battery: "🔋",
    mag: "🔍",
    bath: "🛀",
    toilet: "🚽",
    wrench: "🔧",
    nut_and_bolt: "🔩",
    hammer: "🔨",
    door: "🚪",
    smoking: "🚬",
    bomb: "💣",
    gun: "🔫",
    hocho: "🔪",
    pill: "💊",
    syringe: "💉",
    moneybag: "💰",
    yen: "💴",
    dollar: "💵",
    credit_card: "💳",
    money_with_wings: "💸",
    calling: "📲",
    "e-mail": "📧",
    inbox_tray: "📥",
    outbox_tray: "📤",
    envelope_with_arrow: "📩",
    incoming_envelope: "📨",
    mailbox: "📫",
    mailbox_closed: "📪",
    postbox: "📮",
    package: "📦",
    memo: "📝",
    page_facing_up: "📄",
    page_with_curl: "📃",
    bookmark_tabs: "📑",
    bar_chart: "📊",
    chart_with_upwards_trend: "📈",
    chart_with_downwards_trend: "📉",
    scroll: "📜",
    clipboard: "📋",
    date: "📅",
    calendar: "📆",
    card_index: "📇",
    file_folder: "📁",
    open_file_folder: "📂",
    pushpin: "📌",
    paperclip: "📎",
    straight_ruler: "📏",
    triangular_ruler: "📐",
    closed_book: "📕",
    green_book: "📗",
    blue_book: "📘",
    orange_book: "📙",
    notebook: "📓",
    notebook_with_decorative_cover: "📔",
    ledger: "📒",
    books: "📚",
    book: "📖",
    bookmark: "🔖",
    name_badge: "📛",
    newspaper: "📰",
    art: "🎨",
    clapper: "🎬",
    microphone: "🎤",
    headphones: "🎧",
    musical_score: "🎼",
    musical_note: "🎵",
    notes: "🎶",
    musical_keyboard: "🎹",
    violin: "🎻",
    trumpet: "🎺",
    saxophone: "🎷",
    guitar: "🎸",
    space_invader: "👾",
    video_game: "🎮",
    black_joker: "🃏",
    flower_playing_cards: "🎴",
    mahjong: "🀄",
    game_die: "🎲",
    dart: "🎯",
    football: "🏈",
    basketball: "🏀",
    soccer: "⚽",
    baseball: "⚾",
    tennis: "🎾",
    "8ball": "🎱",
    bowling: "🎳",
    golf: "⛳",
    checkered_flag: "🏁",
    trophy: "🏆",
    ski: "🎿",
    snowboarder: "🏂",
    swimmer: "🏊",
    surfer: "🏄",
    fishing_pole_and_fish: "🎣",
    tea: "🍵",
    sake: "🍶",
    beer: "🍺",
    beers: "🍻",
    cocktail: "🍸",
    tropical_drink: "🍹",
    wine_glass: "🍷",
    fork_and_knife: "🍴",
    pizza: "🍕",
    hamburger: "🍔",
    fries: "🍟",
    poultry_leg: "🍗",
    meat_on_bone: "🍖",
    spaghetti: "🍝",
    curry: "🍛",
    fried_shrimp: "🍤",
    bento: "🍱",
    sushi: "🍣",
    fish_cake: "🍥",
    rice_ball: "🍙",
    rice_cracker: "🍘",
    rice: "🍚",
    ramen: "🍜",
    stew: "🍲",
    oden: "🍢",
    dango: "🍡",
    egg: "🍳",
    bread: "🍞",
    doughnut: "🍩",
    custard: "🍮",
    icecream: "🍦",
    ice_cream: "🍨",
    shaved_ice: "🍧",
    birthday: "🎂",
    cake: "🍰",
    cookie: "🍪",
    chocolate_bar: "🍫",
    candy: "🍬",
    lollipop: "🍭",
    honey_pot: "🍯",
    apple: "🍎",
    green_apple: "🍏",
    tangerine: "🍊",
    cherries: "🍒",
    grapes: "🍇",
    watermelon: "🍉",
    strawberry: "🍓",
    peach: "🍑",
    melon: "🍈",
    banana: "🍌",
    pineapple: "🍍",
    sweet_potato: "🍠",
    eggplant: "🍆",
    tomato: "🍅",
    corn: "🌽"
  },
  Places: {
    house: "🏠",
    house_with_garden: "🏡",
    school: "🏫",
    office: "🏢",
    post_office: "🏣",
    hospital: "🏥",
    bank: "🏦",
    convenience_store: "🏪",
    love_hotel: "🏩",
    hotel: "🏨",
    wedding: "💒",
    church: "⛪",
    department_store: "🏬",
    city_sunrise: "🌇",
    city_sunset: "🌆",
    japanese_castle: "🏯",
    european_castle: "🏰",
    tent: "⛺",
    factory: "🏭",
    tokyo_tower: "🗼",
    japan: "🗾",
    mount_fuji: "🗻",
    sunrise_over_mountains: "🌄",
    sunrise: "🌅",
    night_with_stars: "🌃",
    statue_of_liberty: "🗽",
    bridge_at_night: "🌉",
    carousel_horse: "🎠",
    ferris_wheel: "🎡",
    fountain: "⛲",
    roller_coaster: "🎢",
    ship: "🚢",
    boat: "⛵",
    speedboat: "🚤",
    rocket: "🚀",
    seat: "💺",
    station: "🚉",
    bullettrain_side: "🚄",
    bullettrain_front: "🚅",
    metro: "🚇",
    railway_car: "🚃",
    bus: "🚌",
    blue_car: "🚙",
    car: "🚗",
    taxi: "🚕",
    truck: "🚚",
    rotating_light: "🚨",
    police_car: "🚓",
    fire_engine: "🚒",
    ambulance: "🚑",
    bike: "🚲",
    barber: "💈",
    busstop: "🚏",
    ticket: "🎫",
    traffic_light: "🚥",
    construction: "🚧",
    beginner: "🔰",
    fuelpump: "⛽",
    izakaya_lantern: "🏮",
    slot_machine: "🎰",
    moyai: "🗿",
    circus_tent: "🎪",
    performing_arts: "🎭",
    round_pushpin: "📍",
    triangular_flag_on_post: "🚩"
  },
  Symbols: {
    keycap_ten: "🔟",
    1234: "🔢",
    symbols: "🔣",
    capital_abcd: "🔠",
    abcd: "🔡",
    abc: "🔤",
    arrow_up_small: "🔼",
    arrow_down_small: "🔽",
    rewind: "⏪",
    fast_forward: "⏩",
    arrow_double_up: "⏫",
    arrow_double_down: "⏬",
    ok: "🆗",
    new: "🆕",
    up: "🆙",
    cool: "🆒",
    free: "🆓",
    ng: "🆖",
    signal_strength: "📶",
    cinema: "🎦",
    koko: "🈁",
    u6307: "🈯",
    u7a7a: "🈳",
    u6e80: "🈵",
    u5408: "🈴",
    u7981: "🈲",
    ideograph_advantage: "🉐",
    u5272: "🈹",
    u55b6: "🈺",
    u6709: "🈶",
    u7121: "🈚",
    restroom: "🚻",
    mens: "🚹",
    womens: "🚺",
    baby_symbol: "🚼",
    wc: "🚾",
    no_smoking: "🚭",
    u7533: "🈸",
    accept: "🉑",
    cl: "🆑",
    sos: "🆘",
    id: "🆔",
    no_entry_sign: "🚫",
    underage: "🔞",
    no_entry: "⛔",
    negative_squared_cross_mark: "❎",
    white_check_mark: "✅",
    heart_decoration: "💟",
    vs: "🆚",
    vibration_mode: "📳",
    mobile_phone_off: "📴",
    ab: "🆎",
    diamond_shape_with_a_dot_inside: "💠",
    ophiuchus: "⛎",
    six_pointed_star: "🔯",
    atm: "🏧",
    chart: "💹",
    heavy_dollar_sign: "💲",
    currency_exchange: "💱",
    x: "❌",
    exclamation: "❗",
    question: "❓",
    grey_exclamation: "❕",
    grey_question: "❔",
    o: "⭕",
    top: "🔝",
    end: "🔚",
    back: "🔙",
    on: "🔛",
    soon: "🔜",
    arrows_clockwise: "🔃",
    clock12: "🕛",
    clock1: "🕐",
    clock2: "🕑",
    clock3: "🕒",
    clock4: "🕓",
    clock5: "🕔",
    clock6: "🕕",
    clock7: "🕖",
    clock8: "🕗",
    clock9: "🕘",
    clock10: "🕙",
    clock11: "🕚",
    heavy_plus_sign: "➕",
    heavy_minus_sign: "➖",
    heavy_division_sign: "➗",
    white_flower: "💮",
    100: "💯",
    radio_button: "🔘",
    link: "🔗",
    curly_loop: "➰",
    trident: "🔱",
    small_red_triangle: "🔺",
    black_square_button: "🔲",
    white_square_button: "🔳",
    red_circle: "🔴",
    large_blue_circle: "🔵",
    small_red_triangle_down: "🔻",
    white_large_square: "⬜",
    black_large_square: "⬛",
    large_orange_diamond: "🔶",
    large_blue_diamond: "🔷",
    small_orange_diamond: "🔸",
    small_blue_diamond: "🔹"
  }
}, Xt = {
  mounted(e, s) {
    e.__vacClickOutside__ = (t) => {
      typeof s.value == "function" && (e === t.target || e.contains(t.target) || s.value(t));
    }, e.__vacClickOutsideTimer__ = setTimeout(() => {
      document.documentElement.addEventListener("click", e.__vacClickOutside__);
    });
  },
  unmounted(e) {
    clearTimeout(e.__vacClickOutsideTimer__), document.documentElement.removeEventListener("click", e.__vacClickOutside__), delete e.__vacClickOutside__, delete e.__vacClickOutsideTimer__;
  }
}, ci = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), di = {
  components: {
    SvgIcon: X
  },
  directives: {
    clickOutside: Xt
  },
  props: {
    emojiOpened: { type: Boolean, default: !1 },
    emojiReaction: { type: Boolean, default: !1 },
    roomFooterRef: { type: HTMLDivElement, default: null },
    positionTop: { type: Boolean, default: !1 },
    textMessages: { type: Object, required: !0 }
  },
  emits: ["add-emoji", "open-emoji"],
  data() {
    return {
      search: "",
      visible: !1,
      emojiPickerHeight: 320,
      emojiPickerTop: 0
    };
  },
  computed: {
    // Same search as vue-emoji-picker: emoji names containing the search text, empty categories dropped.
    emojis() {
      if (!this.search) return ve;
      const e = new RegExp(`.*${ci(this.search)}.*`), s = {};
      return Object.keys(ve).forEach((t) => {
        const r = {};
        Object.keys(ve[t]).forEach((i) => {
          e.test(i) && (r[i] = ve[t][i]);
        }), Object.keys(r).length && (s[t] = r);
      }), s;
    }
  },
  mounted() {
    document.addEventListener("keyup", this.escape);
  },
  beforeUnmount() {
    document.removeEventListener("keyup", this.escape);
  },
  methods: {
    toggle() {
      this.visible = !this.visible;
    },
    hide() {
      this.visible = !1;
    },
    escape(e) {
      this.visible && e.key === "Escape" && (this.visible = !1);
    },
    append({ emoji: e, emojiName: s }) {
      this.$emit("add-emoji", { icon: e, name: s });
    },
    openEmoji(e) {
      this.$emit("open-emoji", !0), this.setEmojiPickerPosition(
        e.clientY,
        e.view.innerWidth,
        e.view.innerHeight
      );
    },
    setEmojiPickerPosition(e, s, t) {
      setTimeout(() => {
        const r = s < 500 || t < 700;
        this.roomFooterRef && (r ? (this.emojiPickerTop = 100, this.emojiPickerHeight = t - 200) : this.roomFooterRef.getBoundingClientRect().top - e > this.emojiPickerHeight - 50 ? this.emojiPickerTop = e + 10 : this.emojiPickerTop = e - this.emojiPickerHeight - 10);
      });
    }
  }
}, mi = { class: "vac-wrapper" }, ui = { key: 0 }, gi = { key: 0 }, hi = { class: "vac-emoji-picker__search" }, fi = ["placeholder"], pi = { key: 0 }, vi = {
  key: 1,
  class: "vac-emojis"
}, yi = ["title", "onClick"];
function bi(e, s, t, r, i, o) {
  const l = w("svg-icon"), n = Tt("click-outside");
  return a(), c("div", mi, [
    d("div", null, [
      d("div", {
        class: R(["vac-svg-button", { "vac-emoji-reaction": t.emojiReaction }]),
        style: { "margin-right": "-3px" },
        onClick: [
          s[0] || (s[0] = ze((...u) => o.toggle && o.toggle(...u), ["stop"])),
          s[1] || (s[1] = (...u) => o.openEmoji && o.openEmoji(...u))
        ]
      }, [
        y(e.$slots, "emoji-picker-icon", {}, () => [
          f(l, {
            name: "emoji",
            param: t.emojiReaction ? "reaction" : ""
          }, null, 8, ["param"])
        ])
      ], 2),
      i.visible ? G((a(), c("div", ui, [
        t.emojiOpened ? (a(), c("div", gi, [
          f(Z, {
            name: "vac-slide-up",
            appear: ""
          }, {
            default: M(() => [
              d("div", {
                class: R(["vac-emoji-picker", { "vac-picker-reaction": t.emojiReaction }]),
                style: U({
                  height: `${i.emojiPickerHeight}px`,
                  top: t.positionTop ? i.emojiPickerHeight : `${i.emojiPickerTop}px`,
                  display: i.emojiPickerTop || !t.emojiReaction ? "initial" : "none"
                })
              }, [
                d("div", hi, [
                  G(d("input", {
                    "onUpdate:modelValue": s[2] || (s[2] = (u) => i.search = u),
                    type: "text",
                    placeholder: t.textMessages.SEARCH_EMOJI
                  }, null, 8, fi), [
                    [lt, i.search]
                  ])
                ]),
                d("div", null, [
                  (a(!0), c(W, null, L(o.emojis, (u, _) => (a(), c("div", { key: _ }, [
                    _ !== "Frequently used" ? (a(), c("h5", pi, k(_), 1)) : h("", !0),
                    _ !== "Frequently used" ? (a(), c("div", vi, [
                      (a(!0), c(W, null, L(u, (b, p) => (a(), c("span", {
                        key: p,
                        title: p,
                        onClick: (I) => o.append({ emoji: b, emojiName: p })
                      }, k(b), 9, yi))), 128))
                    ])) : h("", !0)
                  ]))), 128))
                ])
              ], 6)
            ]),
            _: 1
          })
        ])) : h("", !0)
      ])), [
        [n, o.hide]
      ]) : h("", !0)
    ])
  ]);
}
const Jt = /* @__PURE__ */ j(di, [["render", bi]]), _i = {
  name: "RoomHeader",
  props: {
    currentUserId: { type: [String, Number], required: !0 },
    textMessages: { type: Object, required: !0 },
    roomInfo: { type: Function, default: null },
    room: { type: Object, required: !0 },
    activeTab: { type: String, default: "chat" },
    tabs: { type: Object, required: !0 }
  },
  emits: [
    "change-tab",
    "rename-room",
    "room-info"
  ],
  data() {
    return {
      temporaryRoomName: this.room.roomName,
      roomNameEditing: !1
    };
  },
  computed: {
    typingUsers() {
      return Qt(this.room, this.currentUserId, this.textMessages);
    },
    userStatus() {
      if (!this.room.users || this.room.users.length !== 2) return;
      const e = this.room.users.find((t) => t._id !== this.currentUserId);
      if (!e.status) return;
      let s = "";
      return e.status.state === "online" ? s = this.textMessages.IS_ONLINE : e.status.lastChanged && (s = this.textMessages.LAST_SEEN + e.status.lastChanged), s;
    }
  },
  watch: {
    room: {
      handler() {
        this.roomNameEditing = !1, this.temporaryRoomName = this.room.roomName;
      },
      deep: !0
    }
  },
  methods: {
    changeRoomName() {
      this.roomNameEditing = !1, this.temporaryRoomName !== this.room.roomName && (this.$emit("rename-room", this.temporaryRoomName), this.temporaryRoomName = this.room.roomName);
    }
  }
}, ki = { class: "vac-room-header" }, Mi = { class: "vac-room-wrapper" }, wi = { class: "vac-text-ellipsis" }, xi = {
  key: 0,
  class: "vac-room-name vac-text-ellipsis"
}, Ri = {
  key: 1,
  class: "vac-room-name vac-text-ellipsis"
}, Si = {
  key: 2,
  class: "vac-room-info vac-text-ellipsis"
}, Ti = {
  key: 3,
  class: "vac-room-info vac-text-ellipsis"
}, Oi = {
  key: 0,
  class: "vac-tabs-container"
}, Li = { class: "vac-tabs" };
function Ei(e, s, t, r, i, o) {
  return a(), c("div", null, [
    d("div", ki, [
      y(e.$slots, "room-header", N(P({ room: t.room, typingUsers: o.typingUsers, userStatus: o.userStatus })), () => [
        d("div", Mi, [
          d("div", {
            class: R(["vac-info-wrapper", { "vac-item-clickable": t.roomInfo }]),
            onClick: s[4] || (s[4] = (l) => e.$emit("room-info"))
          }, [
            y(e.$slots, "room-header-info", N(P({ room: t.room, typingUsers: o.typingUsers, userStatus: o.userStatus })), () => [
              d("div", wi, [
                t.room.isEditable ? (a(), c("div", Ri, [
                  i.roomNameEditing ? G((a(), c("input", {
                    key: 0,
                    "onUpdate:modelValue": s[0] || (s[0] = (l) => i.temporaryRoomName = l),
                    type: "text",
                    placeholder: "Room name",
                    autocomplete: "off",
                    class: "vac-room-name-input",
                    onKeypress: s[1] || (s[1] = (l) => l.key === "Enter" && o.changeRoomName()),
                    onBlur: s[2] || (s[2] = (...l) => o.changeRoomName && o.changeRoomName(...l))
                  }, null, 544)), [
                    [lt, i.temporaryRoomName]
                  ]) : (a(), c("div", {
                    key: 1,
                    class: "vac-room-name-preview",
                    onClick: s[3] || (s[3] = (l) => i.roomNameEditing = !0)
                  }, k(t.room.roomName), 1))
                ])) : (a(), c("div", xi, k(t.room.roomName), 1)),
                o.typingUsers ? (a(), c("div", Si, k(o.typingUsers), 1)) : (a(), c("div", Ti, k(o.userStatus), 1))
              ])
            ])
          ], 2),
          t.room.roomId ? y(e.$slots, "room-members", {}, void 0, void 0, 0) : h("", !0)
        ])
      ])
    ]),
    t.room.roomId ? (a(), c("div", Oi, [
      d("div", Li, [
        d("div", {
          class: R(["vac-tab", { active: t.activeTab === t.tabs.CHAT }]),
          onClick: s[5] || (s[5] = (l) => e.$emit("change-tab", t.tabs.CHAT))
        }, " Chat ", 2),
        d("div", {
          class: R(["vac-tab", { active: t.activeTab === t.tabs.FILES }]),
          onClick: s[6] || (s[6] = (l) => e.$emit("change-tab", t.tabs.FILES))
        }, " Files ", 2),
        d("div", {
          class: R(["vac-tab", { active: t.activeTab === t.tabs.PINNED }]),
          onClick: s[7] || (s[7] = (l) => e.$emit("change-tab", t.tabs.PINNED))
        }, " Pinned ", 2)
      ]),
      y(e.$slots, "message-search")
    ])) : h("", !0)
  ]);
}
const Ai = /* @__PURE__ */ j(_i, [["render", Ei]]), Ci = {
  name: "RoomMessageReply",
  components: {
    SvgIcon: X,
    FormatMessage: He
  },
  props: {
    room: { type: Object, required: !0 },
    messageReply: { type: Object, default: null },
    textFormatting: { type: Boolean, required: !0 },
    linkOptions: { type: Object, required: !0 }
  },
  emits: [
    "reset-message"
  ],
  computed: {
    isImageFile() {
      return he(this.messageReply.file);
    },
    isVideoFile() {
      return Ee(this.messageReply.file);
    },
    isAudioFile() {
      return $e(this.messageReply.file);
    }
  }
}, Ii = { class: "vac-reply-box" }, Fi = ["src"], Ni = {
  key: 1,
  class: "vac-non-preview-reply"
}, Pi = { class: "vac-non-preview-icon" }, ji = { class: "vac-non-preview-content" }, Ui = { class: "vac-reply-info" }, Hi = { class: "vac-reply-username" }, Bi = { class: "vac-reply-content" }, Di = { class: "vac-icon-reply" };
function qi(e, s, t, r, i, o) {
  const l = w("svg-icon"), n = w("center"), u = w("format-message");
  return a(), C(Z, { name: "vac-slide-up" }, {
    default: M(() => [
      t.messageReply ? (a(), c("div", {
        key: 0,
        class: "vac-reply-container",
        style: U({ bottom: `${e.$parent.$refs.roomFooter.clientHeight}px` })
      }, [
        d("div", Ii, [
          o.isImageFile ? (a(), c("img", {
            key: 0,
            src: t.messageReply.file.url,
            class: "vac-image-reply"
          }, null, 8, Fi)) : !o.isImageFile && !o.isVideoFile && !o.isAudioFile && t.messageReply.file ? (a(), c("div", Ni, [
            d("div", Pi, [
              f(l, { name: "file" })
            ]),
            d("div", ji, [
              d("div", null, [
                f(n, null, {
                  default: M(() => [
                    Q(k(t.messageReply.file.name), 1)
                  ]),
                  _: 1
                })
              ]),
              d("div", null, [
                f(n, null, {
                  default: M(() => [
                    Q(k(t.messageReply.file.extension), 1)
                  ]),
                  _: 1
                })
              ])
            ])
          ])) : h("", !0),
          d("div", Ui, [
            d("div", Hi, k(t.messageReply.username), 1),
            d("div", Bi, [
              f(u, {
                content: t.messageReply.content,
                users: t.room.users,
                "text-formatting": t.textFormatting,
                "link-options": t.linkOptions,
                reply: !0
              }, H({ _: 2 }, [
                L(e.$slots, (_, b) => ({
                  name: b,
                  fn: M((p) => [
                    y(e.$slots, b, N(P(p)))
                  ])
                }))
              ]), 1032, ["content", "users", "text-formatting", "link-options"])
            ])
          ])
        ]),
        d("div", Di, [
          d("div", {
            class: "vac-svg-button",
            onClick: s[0] || (s[0] = (_) => e.$emit("reset-message"))
          }, [
            y(e.$slots, "reply-close-icon", {}, () => [
              f(l, { name: "close-outline" })
            ])
          ])
        ])
      ], 4)) : h("", !0)
    ]),
    _: 3
  });
}
const zi = /* @__PURE__ */ j(Ci, [["render", qi]]), Ki = {
  name: "RoomUsersTag",
  props: {
    height: { type: String, required: !0 },
    filteredUsersTag: { type: Array, required: !0 }
  },
  emits: [
    "select-user-tag"
  ]
}, Gi = ["onClick"], Vi = { class: "vac-tags-info" }, Yi = { class: "vac-tags-username" };
function Wi(e, s, t, r, i, o) {
  return a(), C(Z, { name: "vac-slide-up" }, {
    default: M(() => [
      t.filteredUsersTag.length ? (a(), c("div", {
        key: 0,
        class: "vac-tags-container vac-app-box-shadow",
        style: U({
          maxHeight: `calc(${t.height} - 190px)`
        })
      }, [
        (a(!0), c(W, null, L(t.filteredUsersTag, (l) => (a(), c("div", {
          key: l._id,
          class: "vac-tags-box",
          onClick: (n) => e.$emit("select-user-tag", l)
        }, [
          d("div", Vi, [
            l.avatar ? (a(), c("div", {
              key: 0,
              class: "vac-avatar vac-tags-avatar",
              style: U({ "background-image": `url('${l.avatar}')` })
            }, null, 4)) : h("", !0),
            d("div", Yi, k(l.username), 1)
          ])
        ], 8, Gi))), 128))
      ], 4)) : h("", !0)
    ]),
    _: 1
  });
}
const Zi = /* @__PURE__ */ j(Ki, [["render", Wi]]), Qi = {
  name: "RoomEmojis",
  props: {
    filteredEmojis: { type: Array, required: !0 }
  },
  emits: [
    "select-emoji"
  ]
}, Xi = ["onClick"];
function Ji(e, s, t, r, i, o) {
  return a(), C(Z, { name: "vac-slide-up" }, {
    default: M(() => [
      t.filteredEmojis.length ? (a(), c("div", {
        key: 0,
        class: "vac-emojis-container vac-app-box-shadow",
        style: U({ bottom: `${e.$parent.$refs.roomFooter.clientHeight}px` })
      }, [
        (a(!0), c(W, null, L(t.filteredEmojis, (l) => (a(), c("div", {
          key: l,
          class: "vac-emoji-element",
          onClick: (n) => e.$emit("select-emoji", l)
        }, k(l), 9, Xi))), 128))
      ], 4)) : h("", !0)
    ]),
    _: 1
  });
}
const $i = /* @__PURE__ */ j(Qi, [["render", Ji]]), er = {
  props: {
    percentage: { type: Number, default: 0 }
  },
  emits: [
    "change-linehead",
    "hover-audio-progress"
  ],
  data() {
    return {
      isMouseDown: !1
    };
  },
  methods: {
    onMouseDown(e) {
      this.isMouseDown = !0;
      const s = this.calculateLineHeadPosition(e, this.$refs.progress);
      this.$emit("change-linehead", s), document.addEventListener("mousemove", this.onMouseMove), document.addEventListener("mouseup", this.onMouseUp);
    },
    onMouseUp(e) {
      this.isMouseDown = !1, document.removeEventListener("mouseup", this.onMouseUp), document.removeEventListener("mousemove", this.onMouseMove);
      const s = this.calculateLineHeadPosition(e, this.$refs.progress);
      this.$emit("change-linehead", s);
    },
    onMouseMove(e) {
      const s = this.calculateLineHeadPosition(e, this.$refs.progress);
      this.$emit("change-linehead", s);
    },
    calculateLineHeadPosition(e, s) {
      const t = s.getBoundingClientRect().width, r = s.getBoundingClientRect().left;
      let i = (e.clientX - r) / t;
      return i = i < 0 ? 0 : i, i = i > 1 ? 1 : i, i;
    }
  }
}, tr = { class: "vac-player-progress" }, sr = { class: "vac-line-container" };
function or(e, s, t, r, i, o) {
  return a(), c("div", {
    ref: "progress",
    class: "vac-player-bar",
    onMousedown: s[0] || (s[0] = (...l) => o.onMouseDown && o.onMouseDown(...l)),
    onMouseover: s[1] || (s[1] = (l) => e.$emit("hover-audio-progress", !0)),
    onMouseout: s[2] || (s[2] = (l) => e.$emit("hover-audio-progress", !1))
  }, [
    d("div", tr, [
      d("div", sr, [
        d("div", {
          class: "vac-line-progress",
          style: U({ width: `${t.percentage}%` })
        }, null, 4),
        d("div", {
          class: R(["vac-line-dot", { "vac-line-dot__active": i.isMouseDown }]),
          style: U({ left: `${t.percentage}%` })
        }, null, 6)
      ])
    ])
  ], 544);
}
const ir = /* @__PURE__ */ j(er, [["render", or]]), rr = {
  name: "AudioPlayer",
  components: {
    SvgIcon: X,
    AudioControl: ir
  },
  props: {
    src: { type: String, default: null }
  },
  emits: [
    "hover-audio-progress",
    "update-progress-time"
  ],
  data() {
    return {
      isPlaying: !1,
      duration: this.convertTimeMMSS(0),
      playedTime: this.convertTimeMMSS(0),
      progress: 0
    };
  },
  computed: {
    playerUniqId() {
      return `audio-player${this._uid}`;
    },
    audioSource() {
      return this.src ? this.src : (this.resetProgress(), null);
    }
  },
  mounted() {
    this.player = document.getElementById(this.playerUniqId), this.player.addEventListener("ended", () => {
      this.isPlaying = !1;
    }), this.player.addEventListener("loadeddata", () => {
      this.resetProgress(), this.duration = this.convertTimeMMSS(this.player.duration), this.updateProgressTime();
    }), this.player.addEventListener("timeupdate", this.onTimeUpdate);
  },
  methods: {
    convertTimeMMSS(e) {
      return new Date(e * 1e3).toISOString().substr(14, 5);
    },
    playback() {
      this.audioSource && (this.isPlaying ? this.player.pause() : setTimeout(() => this.player.play()), this.isPlaying = !this.isPlaying);
    },
    resetProgress() {
      this.isPlaying && this.player.pause(), this.duration = this.convertTimeMMSS(0), this.playedTime = this.convertTimeMMSS(0), this.progress = 0, this.isPlaying = !1, this.updateProgressTime();
    },
    onTimeUpdate() {
      this.playedTime = this.convertTimeMMSS(this.player.currentTime), this.progress = this.player.currentTime / this.player.duration * 100, this.updateProgressTime();
    },
    onUpdateProgress(e) {
      e && (this.player.currentTime = e * this.player.duration);
    },
    updateProgressTime() {
      this.$emit(
        "update-progress-time",
        this.progress > 1 ? this.playedTime : this.duration
      );
    }
  }
}, ar = { class: "vac-audio-player" }, nr = ["id", "src"];
function lr(e, s, t, r, i, o) {
  const l = w("svg-icon"), n = w("audio-control");
  return a(), c("div", null, [
    d("div", ar, [
      d("div", {
        class: "vac-svg-button",
        onClick: s[0] || (s[0] = (...u) => o.playback && o.playback(...u))
      }, [
        i.isPlaying ? y(e.$slots, "audio-pause-icon", {}, () => [
          f(l, { name: "audio-pause" })
        ], void 0, 0) : y(e.$slots, "audio-play-icon", {}, () => [
          f(l, { name: "audio-play" })
        ], void 0, 1)
      ]),
      f(n, {
        percentage: i.progress,
        onChangeLinehead: o.onUpdateProgress,
        onHoverAudioProgress: s[1] || (s[1] = (u) => e.$emit("hover-audio-progress", u))
      }, null, 8, ["percentage", "onChangeLinehead"]),
      d("audio", {
        id: o.playerUniqId,
        src: o.audioSource
      }, null, 8, nr)
    ])
  ]);
}
const $t = /* @__PURE__ */ j(rr, [["render", lr]]), cr = {
  name: "MessageReply",
  components: { SvgIcon: X, AudioPlayer: $t, FormatMessage: He },
  props: {
    message: { type: Object, required: !0 },
    textFormatting: { type: Boolean, required: !0 },
    linkOptions: { type: Object, required: !0 },
    roomUsers: { type: Array, required: !0 },
    currentUserId: { type: [String, Number], required: !0 }
  },
  emits: [
    "show-reply-message"
  ],
  computed: {
    replyUsername() {
      const { senderId: e } = this.message.replyMessage, s = this.roomUsers.find((t) => t._id === e);
      return s ? s.username : "";
    },
    isAudio() {
      return $e(this.message.replyMessage.file);
    },
    isImage() {
      return he(this.message.replyMessage.file);
    },
    isVideo() {
      return Ee(this.message.replyMessage.file);
    }
  },
  methods: {
    showReplyMessage(e) {
      this.$emit("show-reply-message", e);
    }
  }
}, dr = { class: "vac-reply-username" }, mr = {
  key: 0,
  class: "vac-image-reply-container"
}, ur = {
  key: 1,
  class: "vac-video-reply-container"
}, gr = {
  width: "100%",
  height: "100%",
  controls: ""
}, hr = ["src"], fr = {
  key: 3,
  class: "vac-image-reply-container"
}, pr = { style: { "text-align": "center" } }, vr = { style: { "white-space": "nowrap", overflow: "hidden" } }, yr = { key: 0 };
function br(e, s, t, r, i, o) {
  const l = w("audio-player"), n = w("svg-icon"), u = w("center"), _ = w("format-message");
  return a(), c("div", {
    class: "vac-reply-message",
    onClick: s[2] || (s[2] = (b) => o.showReplyMessage(t.message.replyMessage))
  }, [
    d("div", {
      class: R(["vac-reply-message vac-reply-message-container", {
        "vac-reply-message-container-me": t.message.senderId === t.currentUserId
      }])
    }, [
      d("div", dr, k(o.replyUsername), 1),
      o.isImage ? (a(), c("div", mr, [
        d("div", {
          class: "vac-message-image vac-message-image-reply",
          style: U({
            "background-image": `url('${t.message.replyMessage.file.url}')`
          })
        }, null, 4)
      ])) : o.isVideo ? (a(), c("div", ur, [
        d("video", gr, [
          d("source", {
            src: t.message.replyMessage.file.url
          }, null, 8, hr)
        ])
      ])) : o.isAudio ? (a(), C(l, {
        key: 2,
        src: t.message.replyMessage.file.url,
        onUpdateProgressTime: s[0] || (s[0] = (b) => e.progressTime = b),
        onHoverAudioProgress: s[1] || (s[1] = (b) => e.hoverAudioProgress = b)
      }, H({ _: 2 }, [
        L(e.$slots, (b, p) => ({
          name: p,
          fn: M((I) => [
            y(e.$slots, p, N(P(I)))
          ])
        }))
      ]), 1032, ["src"])) : t.message.replyMessage.file ? (a(), c("div", fr, [
        d("div", {
          class: R(["vac-reply-content", {
            "vac-reply-content-me": t.message.senderId === t.currentUserId
          }])
        }, [
          d("div", null, [
            d("div", pr, [
              f(n, { name: "file" })
            ]),
            d("div", vr, [
              f(u, null, {
                default: M(() => [
                  Q(k(t.message.replyMessage.file.name), 1)
                ]),
                _: 1
              })
            ]),
            d("div", null, [
              f(u, null, {
                default: M(() => [
                  Q(k(t.message.replyMessage.file.extension), 1)
                ]),
                _: 1
              })
            ]),
            t.message.replyMessage.content ? (a(), c("hr", yr)) : h("", !0)
          ])
        ], 2)
      ])) : h("", !0),
      d("div", {
        class: R(["vac-reply-content", { "vac-reply-content-me": t.message.senderId === t.currentUserId }])
      }, [
        f(_, {
          content: t.message.replyMessage.content,
          users: t.roomUsers,
          "text-formatting": t.textFormatting,
          "link-options": t.linkOptions,
          reply: !0
        }, H({ _: 2 }, [
          L(e.$slots, (b, p) => ({
            name: p,
            fn: M((I) => [
              y(e.$slots, p, N(P(I)))
            ])
          }))
        ]), 1032, ["content", "users", "text-formatting", "link-options"])
      ], 2)
    ], 2)
  ]);
}
const _r = /* @__PURE__ */ j(cr, [["render", br]]), kr = {
  name: "MessageImage",
  components: { SvgIcon: X, Loader: dt, FormatMessage: He },
  props: {
    currentUserId: { type: [String, Number], required: !0 },
    message: { type: Object, required: !0 },
    roomUsers: { type: Array, required: !0 },
    textFormatting: { type: Boolean, required: !0 },
    linkOptions: { type: Object, required: !0 },
    imageHover: { type: Boolean, required: !0 }
  },
  emits: [
    "open-file",
    "open-user-tag"
  ],
  data() {
    return {
      imageLoading: !1,
      imageResponsive: ""
    };
  },
  computed: {
    isImageLoading() {
      return this.message.file.url.indexOf("blob:http") !== -1 || this.imageLoading;
    },
    imageBackground() {
      return this.isImageLoading ? this.message.file.preview || this.message.file.url : this.message.file.url;
    }
  },
  watch: {
    message: {
      immediate: !0,
      handler() {
        this.checkImgLoad();
      }
    }
  },
  mounted() {
    this.imageResponsive = {
      maxHeight: this.$refs.imageRef.clientWidth - 18,
      loaderTop: this.$refs.imageRef.clientWidth / 2
    };
  },
  methods: {
    checkImgLoad() {
      if (!he(this.message.file)) return;
      this.imageLoading = !0;
      const e = new Image();
      e.src = this.message.file.url, e.addEventListener("load", () => this.imageLoading = !1);
    }
  }
}, Mr = {
  ref: "imageRef",
  class: "vac-image-container"
}, wr = {
  key: 0,
  class: "vac-image-buttons"
};
function xr(e, s, t, r, i, o) {
  const l = w("loader"), n = w("svg-icon"), u = w("format-message");
  return a(), c("div", Mr, [
    f(l, {
      style: U({ top: `${i.imageResponsive.loaderTop}px` }),
      show: o.isImageLoading
    }, null, 8, ["style", "show"]),
    d("div", {
      class: R(["vac-message-image", {
        "vac-image-loading": o.isImageLoading && t.message.senderId === t.currentUserId
      }]),
      style: U({
        "background-image": `url('${o.imageBackground}')`,
        "max-height": `${i.imageResponsive.maxHeight}px`
      })
    }, [
      f(Z, { name: "vac-fade-image" }, {
        default: M(() => [
          t.imageHover && !o.isImageLoading ? (a(), c("div", wr, [
            d("div", {
              class: "vac-svg-button vac-button-view",
              onClick: s[0] || (s[0] = ze((_) => e.$emit("open-file", "preview"), ["stop"]))
            }, [
              y(e.$slots, "eye-icon", {}, () => [
                f(n, { name: "eye" })
              ])
            ]),
            d("div", {
              class: "vac-svg-button vac-button-download",
              onClick: s[1] || (s[1] = ze((_) => e.$emit("open-file", "download"), ["stop"]))
            }, [
              y(e.$slots, "document-icon", {}, () => [
                f(n, { name: "document" })
              ])
            ])
          ])) : h("", !0)
        ]),
        _: 3
      })
    ], 6),
    f(u, {
      content: t.message.content,
      users: t.roomUsers,
      "text-formatting": t.textFormatting,
      "link-options": t.linkOptions,
      onOpenUserTag: s[2] || (s[2] = (_) => e.$emit("open-user-tag"))
    }, H({ _: 2 }, [
      L(e.$slots, (_, b) => ({
        name: b,
        fn: M((p) => [
          y(e.$slots, b, N(P(p)))
        ])
      }))
    ]), 1032, ["content", "users", "text-formatting", "link-options"])
  ], 512);
}
const Rr = /* @__PURE__ */ j(kr, [["render", xr]]), Sr = {
  name: "MessageActions",
  components: { SvgIcon: X, EmojiPicker: Jt },
  directives: {
    clickOutside: Xt
  },
  props: {
    currentUserId: { type: [String, Number], required: !0 },
    message: { type: Object, required: !0 },
    messageActions: { type: Array, required: !0 },
    roomFooterRef: { type: HTMLDivElement, default: null },
    showReactionEmojis: { type: Boolean, required: !0 },
    hideOptions: { type: Boolean, required: !0 },
    messageHover: { type: Boolean, required: !0 },
    hoverMessageId: { type: [String, Number], default: null },
    hoverAudioProgress: { type: Boolean, required: !0 }
  },
  emits: [
    "hide-options",
    "message-action-handler",
    "send-message-reaction",
    "update-emoji-opened",
    "update-message-hover",
    "update-options-opened"
  ],
  data() {
    return {
      menuOptionsTop: 0,
      optionsOpened: !1,
      optionsClosing: !1,
      emojiOpened: !1
    };
  },
  computed: {
    isImage() {
      return he(this.message.file);
    },
    isMessageActions() {
      return this.filteredMessageActions.length && this.messageHover && !this.message.deleted && !this.message.disableActions && !this.hoverAudioProgress;
    },
    isMessageReactions() {
      return this.showReactionEmojis && this.messageHover && !this.message.deleted && !this.message.disableReactions && !this.hoverAudioProgress;
    },
    filteredMessageActions() {
      return (this.message.senderId === this.currentUserId ? this.messageActions : this.messageActions.filter((s) => !s.onlyMe)).filter(
        (s) => !s.disappearAfter || !this.message.createdAt || Math.floor(Date.now() - new Date(this.message.createdAt).getTime()) < s.disappearAfter
      );
    }
  },
  watch: {
    emojiOpened(e) {
      this.$emit("update-emoji-opened", e), e && (this.optionsOpened = !1);
    },
    hideOptions(e) {
      e && (this.closeEmoji(), this.closeOptions());
    },
    optionsOpened(e) {
      this.$emit("update-options-opened", e);
    }
  },
  methods: {
    openOptions() {
      this.optionsClosing || (this.optionsOpened = !this.optionsOpened, this.optionsOpened && (this.$emit("hide-options", !1), setTimeout(() => {
        if (!this.roomFooterRef || !this.$refs.menuOptions || !this.$refs.actionIcon)
          return;
        const e = this.$refs.menuOptions.getBoundingClientRect().height, s = this.$refs.actionIcon.getBoundingClientRect().top;
        this.roomFooterRef.getBoundingClientRect().top - s > e + 50 ? this.menuOptionsTop = 30 : this.menuOptionsTop = -e;
      })));
    },
    closeOptions() {
      this.optionsOpened = !1, this.optionsClosing = !0, this.updateMessageHover(), setTimeout(() => this.optionsClosing = !1, 100);
    },
    openEmoji() {
      this.emojiOpened = !this.emojiOpened, this.$emit("hide-options", !1);
    },
    closeEmoji() {
      this.emojiOpened = !1, this.updateMessageHover();
    },
    updateMessageHover() {
      this.hoverMessageId !== this.message._id && this.$emit("update-message-hover", !1);
    },
    messageActionHandler(e) {
      this.closeOptions(), this.$emit("message-action-handler", e);
    },
    sendMessageReaction(e, s) {
      this.$emit("send-message-reaction", { emoji: e, reaction: s }), this.closeEmoji();
    }
  }
}, Tr = { class: "vac-message-actions-wrapper" }, Or = { class: "vac-menu-list" }, Lr = ["onClick"];
function Er(e, s, t, r, i, o) {
  const l = w("svg-icon"), n = w("emoji-picker"), u = Tt("click-outside");
  return a(), c("div", Tr, [
    d("div", {
      class: R(["vac-options-container", { "vac-options-image": o.isImage && !t.message.replyMessage }]),
      style: U({
        display: t.hoverAudioProgress ? "none" : "initial",
        width: o.filteredMessageActions.length && t.showReactionEmojis ? "70px" : "45px"
      })
    }, [
      f(ct, {
        tag: "span",
        name: "vac-slide-left"
      }, {
        default: M(() => [
          o.isMessageActions || o.isMessageReactions ? (a(), c("div", {
            key: "1",
            class: R(["vac-blur-container", {
              "vac-options-me": t.message.senderId === t.currentUserId
            }])
          }, null, 2)) : h("", !0),
          o.isMessageActions ? (a(), c("div", {
            ref: "actionIcon",
            key: "2",
            class: "vac-svg-button vac-message-options",
            onClick: s[0] || (s[0] = (..._) => o.openOptions && o.openOptions(..._))
          }, [
            y(e.$slots, "dropdown-icon", {}, () => [
              f(l, {
                name: "dropdown",
                param: "message"
              })
            ])
          ], 512)) : h("", !0),
          o.isMessageReactions ? G((a(), C(n, {
            key: "3",
            class: "vac-message-emojis",
            style: U({ right: o.isMessageActions ? "30px" : "5px" }),
            "emoji-opened": i.emojiOpened,
            "emoji-reaction": !0,
            "room-footer-ref": t.roomFooterRef,
            onAddEmoji: o.sendMessageReaction,
            onOpenEmoji: o.openEmoji
          }, {
            "emoji-picker-icon": M(() => [
              y(e.$slots, "emoji-picker-reaction-icon")
            ]),
            _: 3
          }, 8, ["style", "emoji-opened", "room-footer-ref", "onAddEmoji", "onOpenEmoji"])), [
            [u, o.closeEmoji]
          ]) : h("", !0)
        ]),
        _: 3
      })
    ], 6),
    o.filteredMessageActions.length ? (a(), C(Z, {
      key: 0,
      name: t.message.senderId === t.currentUserId ? "vac-slide-left" : "vac-slide-right"
    }, {
      default: M(() => [
        i.optionsOpened ? G((a(), c("div", {
          key: 0,
          ref: "menuOptions",
          class: R(["vac-menu-options", {
            "vac-menu-left": t.message.senderId !== t.currentUserId
          }]),
          style: U({ top: `${i.menuOptionsTop}px` })
        }, [
          d("div", Or, [
            (a(!0), c(W, null, L(o.filteredMessageActions, (_) => (a(), c("div", {
              key: _.name
            }, [
              d("div", {
                class: "vac-menu-item",
                onClick: (b) => o.messageActionHandler(_)
              }, k(_.title), 9, Lr)
            ]))), 128))
          ])
        ], 6)), [
          [u, o.closeOptions]
        ]) : h("", !0)
      ]),
      _: 1
    }, 8, ["name"])) : h("", !0)
  ]);
}
const Ar = /* @__PURE__ */ j(Sr, [["render", Er]]), Cr = {
  name: "MessageReactions",
  props: {
    currentUserId: { type: [String, Number], required: !0 },
    message: { type: Object, required: !0 },
    emojisList: { type: Object, required: !0 }
  },
  emits: [
    "send-message-reaction"
  ],
  methods: {
    getEmojiByName(e) {
      return this.emojisList[e];
    },
    sendMessageReaction(e, s) {
      this.$emit("send-message-reaction", { emoji: e, reaction: s });
    }
  }
}, Ir = ["onClick"];
function Fr(e, s, t, r, i, o) {
  return t.message.deleted ? h("", !0) : (a(), C(ct, {
    key: 0,
    tag: "span",
    name: "vac-slide-left"
  }, {
    default: M(() => [
      (a(!0), c(W, null, L(t.message.reactions, (l, n) => G((a(), c("button", {
        key: n + 0,
        class: R(["vac-button-reaction", {
          "vac-reaction-me": l.indexOf(t.currentUserId) !== -1
        }]),
        style: U({
          float: t.message.senderId === t.currentUserId ? "right" : "left"
        }),
        onClick: (u) => o.sendMessageReaction({ name: n }, l)
      }, [
        Q(k(o.getEmojiByName(n)), 1),
        d("span", null, k(l.length), 1)
      ], 14, Ir)), [
        [se, l.length]
      ])), 128))
    ]),
    _: 1
  }));
}
const Nr = /* @__PURE__ */ j(Cr, [["render", Fr]]), Pr = {
  name: "ProgressCircle",
  props: {
    completedSteps: { type: Number, default: 0 },
    totalSteps: { type: Number, default: 100 },
    diameter: { type: Number, default: 50 },
    circleWidth: { type: Number, default: 5 },
    circleColor: { type: String, default: "#f3f3f3" },
    color: { type: String, default: "#442D65" }
  },
  computed: {
    center() {
      return this.diameter / 2;
    },
    radius() {
      return (this.diameter - this.circleWidth) / 2;
    },
    circumference() {
      return 2 * Math.PI * this.radius;
    },
    dashOffset() {
      const e = this.totalSteps ? Math.min(Math.max(this.completedSteps / this.totalSteps, 0), 1) : 0;
      return this.circumference * (1 - e);
    }
  }
}, jr = ["width", "height", "viewBox"], Ur = ["cx", "cy", "r", "stroke", "stroke-width"], Hr = ["cx", "cy", "r", "stroke", "stroke-width", "stroke-dasharray", "stroke-dashoffset", "transform"], Br = { class: "vac-progress-circle-inner" };
function Dr(e, s, t, r, i, o) {
  return a(), c("div", {
    class: "vac-progress-circle",
    style: U({ width: `${t.diameter}px`, height: `${t.diameter}px` })
  }, [
    (a(), c("svg", {
      width: t.diameter,
      height: t.diameter,
      viewBox: `0 0 ${t.diameter} ${t.diameter}`
    }, [
      d("circle", {
        cx: o.center,
        cy: o.center,
        r: o.radius,
        fill: "none",
        stroke: t.circleColor,
        "stroke-width": t.circleWidth
      }, null, 8, Ur),
      d("circle", {
        cx: o.center,
        cy: o.center,
        r: o.radius,
        fill: "none",
        stroke: t.color,
        "stroke-width": t.circleWidth,
        "stroke-linecap": "round",
        "stroke-dasharray": o.circumference,
        "stroke-dashoffset": o.dashOffset,
        transform: `rotate(-90 ${o.center} ${o.center})`
      }, null, 8, Hr)
    ], 8, jr)),
    d("div", Br, [
      y(e.$slots, "default")
    ])
  ], 4);
}
const qr = /* @__PURE__ */ j(Pr, [["render", Dr]]);
function zr(e) {
  if (!((r, i) => i.every((o) => {
    let l = !1;
    return (o.type.includes("array") && Array.isArray(r[o.key]) || o.type.includes(typeof r[o.key])) && (l = !0), l && _t(r, o.key);
  }))(e, [
    { key: "roomId", type: ["string", "number"] },
    { key: "roomName", type: ["string"] },
    { key: "users", type: ["array"] }
  ]))
    throw new Error(
      "Rooms object is not valid! Must contain roomId[String, Number], roomName[String] and users[Array]"
    );
}
function Kr(e) {
  if (!((r, i) => i.every((o) => o.type.find((n) => n === typeof r[o.key]) && _t(r, o.key)))(e, [
    { key: "_id", type: ["string", "number"] },
    { key: "username", type: ["string"] }
  ]))
    throw new Error(
      "Participants object is not valid! Must contain _id[String, Number] and username[String]"
    );
}
function Gr(e) {
  if (!((r, i) => i.every((o) => o.type.find((n) => n === typeof r[o.key]) && _t(r, o.key)))(e, [
    { key: "_id", type: ["string", "number"] },
    { key: "content", type: ["string", "number"] },
    { key: "senderId", type: ["string", "number"] }
  ]))
    throw new Error(
      "Messages object is not valid! Must contain _id[String, Number], content[String, Number] and senderId[String, Number]"
    );
}
function _t(e, s) {
  return Object.prototype.hasOwnProperty.call(e, s) && e[s] !== null && e[s] !== void 0;
}
const Vr = {
  name: "Message",
  components: {
    SvgIcon: X,
    FormatMessage: He,
    AudioPlayer: $t,
    MessageReply: _r,
    MessageImage: Rr,
    MessageActions: Ar,
    MessageReactions: Nr,
    ProgressCircle: qr
  },
  props: {
    currentUserId: { type: [String, Number], required: !0 },
    textMessages: { type: Object, required: !0 },
    index: { type: Number, required: !0 },
    message: { type: Object, required: !0 },
    messages: { type: Array, required: !0 },
    editedMessage: { type: Object, required: !0 },
    roomUsers: { type: Array, default: () => [] },
    messageActions: { type: Array, required: !0 },
    roomFooterRef: { type: HTMLDivElement, default: null },
    newMessages: { type: Array, default: () => [] },
    showReactionEmojis: { type: Boolean, required: !0 },
    showNewMessagesDivider: { type: Boolean, required: !0 },
    textFormatting: { type: Boolean, required: !0 },
    linkOptions: { type: Object, required: !0 },
    emojisList: { type: Object, required: !0 },
    hideOptions: { type: Boolean, required: !0 },
    showMessageOption: { type: Boolean, default: !0 }
  },
  emits: [
    "hide-options",
    "message-action-handler",
    "message-added",
    "open-file",
    "open-user-tag",
    "send-message-reaction",
    "show-reply-message"
  ],
  data() {
    return {
      hoverMessageId: null,
      imageHover: !1,
      messageHover: !1,
      optionsOpened: !1,
      emojiOpened: !1,
      newMessage: {},
      progressTime: "- : -",
      hoverAudioProgress: !1
    };
  },
  computed: {
    showDate() {
      return this.index > 0 && this.message.date !== this.messages[this.index - 1].date;
    },
    showSender() {
      return this.showDate || this.index === 0 || this.message.senderId !== this.messages[this.index - 1].senderId;
    },
    isMessageHover() {
      return this.editedMessage._id === this.message._id || this.hoverMessageId === this.message._id;
    },
    isImage() {
      return he(this.message.file);
    },
    isVideo() {
      return Ee(this.message.file);
    },
    isAudio() {
      return $e(this.message.file);
    },
    isUploading() {
      return this.message.uploading;
    },
    isCheckmarkVisible() {
      return this.message.senderId === this.currentUserId && !this.message.deleted && (this.message.saved || this.message.distributed || this.message.seen);
    }
  },
  watch: {
    newMessages: {
      // Vue 2 fired array watchers on push/splice; deep: 1 keeps that without watching changes inside items.
      deep: 1,
      immediate: !0,
      handler(e) {
        if (!e.length || !this.showNewMessagesDivider)
          return this.newMessage = {};
        this.newMessage = e.reduce(
          (s, t) => t.index < s.index ? t : s
        );
      }
    }
  },
  mounted() {
    Gr(this.message), this.$emit("message-added", {
      message: this.message,
      index: this.index,
      ref: this.$refs[this.message._id]
    });
  },
  methods: {
    onHoverMessage() {
      this.imageHover = !0, this.messageHover = !0, this.canEditMessage() && (this.hoverMessageId = this.message._id);
    },
    canEditMessage() {
      return !this.message.deleted;
    },
    onLeaveMessage() {
      this.imageHover = !1, !this.optionsOpened && !this.emojiOpened && (this.messageHover = !1), this.hoverMessageId = null;
    },
    openFile(e) {
      this.$emit("open-file", { message: this.message, action: e });
    },
    openUserTag(e) {
      this.$emit("open-user-tag", { user: e });
    },
    messageActionHandler(e) {
      this.messageHover = !1, this.hoverMessageId = null, setTimeout(() => {
        this.$emit("message-action-handler", { action: e, message: this.message });
      }, 300);
    },
    sendMessageReaction({ emoji: e, reaction: s }) {
      this.$emit("send-message-reaction", {
        messageId: this.message._id,
        reaction: e,
        remove: s && s.indexOf(this.currentUserId) !== -1
      }), this.messageHover = !1;
    },
    showReplyMessage(e) {
      this.$emit("show-reply-message", e);
    }
  }
}, Yr = ["id"], Wr = {
  key: 0,
  class: "vac-card-info vac-card-date"
}, Zr = {
  key: 1,
  class: "vac-line-new"
}, Qr = {
  key: 3,
  class: "vac-card-info vac-card-system"
}, Xr = { class: "vac-message-container" }, Jr = {
  key: 0,
  class: "vac-file-message"
}, $r = { key: 2 }, ea = {
  key: 5,
  class: "vac-video-container"
}, ta = {
  width: "100%",
  height: "100%",
  controls: ""
}, sa = ["src"], oa = { key: 7 }, ia = { class: "vac-non-preview-container" }, ra = { class: "text-container" }, aa = { class: "vac-text-ellipsis" }, na = { class: "vac-text-extension" }, la = { key: 0 }, ca = { class: "vac-file-message" }, da = {
  key: 8,
  class: "vac-progress-time"
}, ma = {
  key: 0,
  class: "vac-icon-edited"
}, ua = { key: 1 }, ga = { key: 2 }, ha = { key: 3 };
function fa(e, s, t, r, i, o) {
  const l = w("progress-circle"), n = w("message-reply"), u = w("svg-icon"), _ = w("format-message"), b = w("message-image"), p = w("audio-player"), I = w("center"), te = w("message-actions"), pe = w("message-reactions");
  return a(), c("div", {
    id: t.message._id,
    ref: t.message._id,
    class: "vac-message-wrapper"
  }, [
    o.showDate ? (a(), c("div", Wr, k(t.message.date), 1)) : h("", !0),
    i.newMessage._id === t.message._id ? (a(), c("div", Zr, k(t.textMessages.NEW_MESSAGES), 1)) : h("", !0),
    o.showSender ? (a(), c("div", {
      key: 2,
      class: R({
        "vac-offset-current": t.message.senderId === t.currentUserId,
        "vac-offset-center": !t.message.senderId
      })
    }, [
      d("div", {
        class: R(["vac-sender-container", {
          "vac-sender-container-offset": t.message.senderId === t.currentUserId,
          "vac-sender-container-center": !t.message.senderId
        }])
      }, [
        t.message.avatar ? (a(), c("div", {
          key: 0,
          class: "vac-avatar",
          style: U({ "background-image": `url('${t.message.avatar}')` })
        }, null, 4)) : h("", !0),
        d("div", {
          class: R(["vac-text-username", {
            "vac-username-reply": !t.message.deleted && t.message.replyMessage
          }])
        }, [
          d("span", null, k(t.message.username), 1)
        ], 2)
      ], 2)
    ], 2)) : h("", !0),
    t.message.system ? (a(), c("div", Qr, k(t.message.content), 1)) : (a(), c("div", {
      key: 4,
      class: R(["vac-message-box", {
        "vac-offset-current": t.message.senderId === t.currentUserId,
        "vac-offset-center": !t.message.senderId
      }])
    }, [
      y(e.$slots, "message", N(P({ message: t.message })), () => [
        d("div", Xr, [
          d("div", {
            class: R(["vac-message-card", {
              "vac-message-highlight": o.isMessageHover,
              "vac-message-current": t.message.senderId === t.currentUserId,
              "vac-message-deleted": t.message.deleted,
              "vac-message-center": !t.message.senderId
            }]),
            onMouseover: s[8] || (s[8] = (...T) => o.onHoverMessage && o.onHoverMessage(...T)),
            onMouseleave: s[9] || (s[9] = (...T) => o.onLeaveMessage && o.onLeaveMessage(...T))
          }, [
            o.isUploading ? (a(), c("div", Jr, [
              f(l, {
                "completed-steps": t.message.uploadingScore,
                "total-steps": 100,
                diameter: 50,
                "circle-color": "#f3f3f3",
                color: "#442D65",
                "circle-width": 5
              }, {
                default: M(() => [
                  d("div", null, k(t.message.uploadingScore + "%"), 1)
                ]),
                _: 1
              }, 8, ["completed-steps"]),
              d("span", null, k(t.message.fileId), 1)
            ])) : h("", !0),
            !t.message.deleted && t.message.replyMessage ? (a(), C(n, {
              key: 1,
              message: t.message,
              "room-users": t.roomUsers,
              "text-formatting": t.textFormatting,
              "link-options": t.linkOptions,
              "current-user-id": t.currentUserId,
              onShowReplyMessage: o.showReplyMessage
            }, H({ _: 2 }, [
              L(e.$slots, (T, g) => ({
                name: g,
                fn: M((A) => [
                  y(e.$slots, g, N(P(A)))
                ])
              }))
            ]), 1032, ["message", "room-users", "text-formatting", "link-options", "current-user-id", "onShowReplyMessage"])) : h("", !0),
            t.message.deleted ? (a(), c("div", $r, [
              y(e.$slots, "deleted-icon", {}, () => [
                f(u, {
                  name: "deleted",
                  class: "vac-icon-deleted"
                })
              ]),
              d("span", null, k(t.textMessages.MESSAGE_DELETED), 1)
            ])) : t.message.file ? o.isImage ? (a(), C(b, {
              key: 4,
              "current-user-id": t.currentUserId,
              message: t.message,
              "room-users": t.roomUsers,
              "text-formatting": t.textFormatting,
              "link-options": t.linkOptions,
              "image-hover": i.imageHover,
              onOpenFile: o.openFile
            }, H({ _: 2 }, [
              L(e.$slots, (T, g) => ({
                name: g,
                fn: M((A) => [
                  y(e.$slots, g, N(P(A)))
                ])
              }))
            ]), 1032, ["current-user-id", "message", "room-users", "text-formatting", "link-options", "image-hover", "onOpenFile"])) : o.isVideo ? (a(), c("div", ea, [
              d("video", ta, [
                d("source", {
                  src: t.message.file.url
                }, null, 8, sa)
              ]),
              f(_, {
                content: t.message.content,
                users: t.roomUsers,
                "text-formatting": t.textFormatting,
                "link-options": t.linkOptions,
                onOpenUserTag: o.openUserTag
              }, H({ _: 2 }, [
                L(e.$slots, (T, g) => ({
                  name: g,
                  fn: M((A) => [
                    y(e.$slots, g, N(P(A)))
                  ])
                }))
              ]), 1032, ["content", "users", "text-formatting", "link-options", "onOpenUserTag"])
            ])) : o.isAudio ? (a(), C(p, {
              key: 6,
              src: t.message.file.url,
              onUpdateProgressTime: s[0] || (s[0] = (T) => i.progressTime = T),
              onHoverAudioProgress: s[1] || (s[1] = (T) => i.hoverAudioProgress = T)
            }, H({ _: 2 }, [
              L(e.$slots, (T, g) => ({
                name: g,
                fn: M((A) => [
                  y(e.$slots, g, N(P(A)))
                ])
              }))
            ]), 1032, ["src"])) : (a(), c("div", oa, [
              d("div", ia, [
                d("div", {
                  class: R(["vac-svg-button", {
                    "vac-download-button-me": t.message.senderId === t.currentUserId
                  }]),
                  onClick: s[2] || (s[2] = ze((T) => o.openFile("download"), ["stop"]))
                }, [
                  y(e.$slots, "document-icon", {}, () => [
                    f(u, { name: "document" })
                  ])
                ], 2),
                d("div", {
                  class: R(["doc-svg-icon", {
                    "vac-file-icon-me": t.message.senderId === t.currentUserId
                  }])
                }, [
                  f(u, {
                    class: "doc-svg-button",
                    name: "file"
                  })
                ], 2),
                d("div", ra, [
                  d("div", aa, [
                    f(I, null, {
                      default: M(() => [
                        Q(k(t.message.file.name), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  d("div", na, [
                    f(I, null, {
                      default: M(() => [
                        Q(k(t.message.file.extension), 1)
                      ]),
                      _: 1
                    })
                  ])
                ]),
                t.message.content ? (a(), c("hr", la)) : h("", !0)
              ]),
              d("div", ca, [
                d("span", null, k(t.message.content), 1)
              ])
            ])) : (a(), C(_, {
              key: 3,
              content: t.message.content,
              users: t.roomUsers,
              "text-formatting": t.textFormatting,
              "link-options": t.linkOptions,
              onOpenUserTag: o.openUserTag
            }, H({ _: 2 }, [
              L(e.$slots, (T, g) => ({
                name: g,
                fn: M((A) => [
                  y(e.$slots, g, N(P(A)))
                ])
              }))
            ]), 1032, ["content", "users", "text-formatting", "link-options", "onOpenUserTag"])),
            o.isAudio && !t.message.deleted ? (a(), c("div", da, k(i.progressTime), 1)) : h("", !0),
            d("div", {
              class: R(["vac-text-timestamp", {
                "vac-text-timestamp-me": t.message.senderId === t.currentUserId,
                "vac-message-timestamp-deleted": t.message.deleted
              }])
            }, [
              t.message.edited && !t.message.deleted ? (a(), c("div", ma, [
                y(e.$slots, "pencil-icon", {}, () => [
                  f(u, { name: "pencil" })
                ])
              ])) : h("", !0),
              t.message.sending ? (a(), c("span", ga, [
                y(e.$slots, "clock-icon", {}, () => [
                  f(u, {
                    name: "clock",
                    class: "vac-icon-clock"
                  })
                ])
              ])) : (a(), c("span", ua, k(t.message.timestamp), 1)),
              o.isCheckmarkVisible ? (a(), c("span", ha, [
                y(e.$slots, "checkmark-icon", N(P({ message: t.message })), () => [
                  f(u, {
                    name: t.message.distributed ? "double-checkmark" : "checkmark",
                    param: t.message.seen ? "seen" : "",
                    class: "vac-icon-check"
                  }, null, 8, ["name", "param"])
                ])
              ])) : h("", !0)
            ], 2),
            !o.isUploading && !t.message.sending && t.showMessageOption ? (a(), C(te, {
              key: 9,
              "current-user-id": t.currentUserId,
              message: t.message,
              "message-actions": t.messageActions,
              "room-footer-ref": t.roomFooterRef,
              "show-reaction-emojis": t.showReactionEmojis,
              "hide-options": t.hideOptions,
              "message-hover": i.messageHover,
              "hover-message-id": i.hoverMessageId,
              "hover-audio-progress": i.hoverAudioProgress,
              onHideOptions: s[3] || (s[3] = (T) => e.$emit("hide-options", !1)),
              onUpdateMessageHover: s[4] || (s[4] = (T) => i.messageHover = T),
              onUpdateOptionsOpened: s[5] || (s[5] = (T) => i.optionsOpened = T),
              onUpdateEmojiOpened: s[6] || (s[6] = (T) => i.emojiOpened = T),
              onMessageActionHandler: o.messageActionHandler,
              onSendMessageReaction: s[7] || (s[7] = (T) => o.sendMessageReaction(T))
            }, H({ _: 2 }, [
              L(e.$slots, (T, g) => ({
                name: g,
                fn: M((A) => [
                  y(e.$slots, g, N(P(A)))
                ])
              }))
            ]), 1032, ["current-user-id", "message", "message-actions", "room-footer-ref", "show-reaction-emojis", "hide-options", "message-hover", "hover-message-id", "hover-audio-progress", "onMessageActionHandler"])) : h("", !0)
          ], 34),
          f(pe, {
            "current-user-id": t.currentUserId,
            message: t.message,
            "emojis-list": t.emojisList,
            onSendMessageReaction: s[10] || (s[10] = (T) => o.sendMessageReaction(T))
          }, null, 8, ["current-user-id", "message", "emojis-list"])
        ])
      ])
    ], 2))
  ], 8, Yr);
}
const pa = /* @__PURE__ */ j(Vr, [["render", fa]]), va = {
  name: "FileUpload",
  components: { SvgIcon: X },
  props: {
    index: { type: Number, default: null },
    file: { type: Object, default: null }
  },
  emits: [
    "close-single-file"
  ],
  computed: {
    style() {
      return this.file.isNotDoc ? `background-image: url("${this.file.localUrl}");` : null;
    }
  },
  methods: {
    closeFile() {
      this.$emit("close-single-file", this.index);
    }
  }
}, ya = { class: "file-list" }, ba = { class: "doc-svg" }, _a = { class: "text-container" }, ka = { class: "vac-text-ellipsis" }, Ma = { class: "vac-text-extension" };
function wa(e, s, t, r, i, o) {
  const l = w("svg-icon"), n = w("center");
  return a(), c("div", ya, [
    d("div", {
      class: "vac-file-image",
      style: U(o.style)
    }, [
      d("div", {
        class: "vac-svg-button close-button vac-icon-remove",
        onClick: s[0] || (s[0] = (...u) => o.closeFile && o.closeFile(...u))
      }, [
        f(l, {
          name: "close",
          param: "image",
          style: { width: "20px" }
        })
      ]),
      G(d("div", ba, [
        f(l, {
          class: "doc-svg-button",
          name: "file"
        })
      ], 512), [
        [se, !t.file.isNotDoc]
      ]),
      G(d("div", _a, [
        d("div", ka, [
          f(n, null, {
            default: M(() => [
              Q(k(t.file.name), 1)
            ]),
            _: 1
          })
        ]),
        d("div", Ma, [
          f(n, null, {
            default: M(() => [
              Q(k(t.file.extension), 1)
            ]),
            _: 1
          })
        ])
      ], 512), [
        [se, !t.file.isNotDoc]
      ])
    ], 4)
  ]);
}
const xa = /* @__PURE__ */ j(va, [["render", wa]]), Ra = (e, s, t, r = !1) => !t || t === "" ? e : e.filter((i) => r ? De(i[s]).startsWith(De(t)) : De(i[s]).includes(De(t)));
function De(e) {
  return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
let Ke = null;
const es = 'You must add lamejs in your dependencies to use the audio recorder. Please run "npm install lamejs --save"';
function Sa() {
  return Ke ? Promise.resolve() : import("lamejs").then((e) => {
    Ke = e.Mp3Encoder ? e : e.default;
  }).catch(() => {
    throw new Error(es);
  });
}
class Ta {
  constructor(s) {
    if (!Ke)
      throw new Error(es);
    this.bitRate = s.bitRate, this.sampleRate = s.sampleRate, this.dataBuffer = [], this.encoder = new Ke.Mp3Encoder(1, this.sampleRate, this.bitRate);
  }
  encode(s) {
    const r = this._convertBuffer(s);
    let i = r.length;
    for (let o = 0; i >= 0; o += 1152) {
      const l = r.subarray(o, o + 1152), n = this.encoder.encodeBuffer(l);
      this.dataBuffer.push(new Int8Array(n)), i -= 1152;
    }
  }
  finish() {
    this.dataBuffer.push(this.encoder.flush());
    const s = new Blob(this.dataBuffer, { type: "audio/mp3" });
    return this.dataBuffer = [], {
      id: Date.now(),
      blob: s,
      url: URL.createObjectURL(s)
    };
  }
  _floatTo16BitPCM(s, t) {
    for (let r = 0; r < s.length; r++) {
      const i = Math.max(-1, Math.min(1, s[r]));
      t[r] = i < 0 ? i * 32768 : i * 32767;
    }
  }
  _convertBuffer(s) {
    const t = new Float32Array(s), r = new Int16Array(s.length);
    return this._floatTo16BitPCM(t, r), r;
  }
}
class Oa {
  constructor(s = {}) {
    this.beforeRecording = s.beforeRecording, this.pauseRecording = s.pauseRecording, this.afterRecording = s.afterRecording, this.micFailed = s.micFailed, this.encoderOptions = {
      bitRate: 128,
      sampleRate: 44100
    }, this.bufferSize = 4096, this.records = [], this.isPause = !1, this.isRecording = !1, this.duration = 0, this.volume = 0, this._duration = 0;
  }
  start() {
    const s = {
      video: !1,
      audio: {
        channelCount: 1,
        echoCancellation: !1
      }
    };
    this.beforeRecording && this.beforeRecording("start recording"), this.isPause = !1, this.isRecording = !0, Sa().then(() => (this.lameEncoder || (this.lameEncoder = new Ta(this.encoderOptions)), navigator.mediaDevices.getUserMedia(s))).then(this._micCaptured.bind(this)).catch(this._micError.bind(this));
  }
  stop() {
    this.stream.getTracks().forEach((t) => t.stop()), this.input.disconnect(), this.processor.disconnect(), this.context.close();
    let s = null;
    s = this.lameEncoder.finish(), s.duration = this.duration, this.records.push(s), this._duration = 0, this.duration = 0, this.isPause = !1, this.isRecording = !1, this.afterRecording && this.afterRecording(s);
  }
  pause() {
    this.stream.getTracks().forEach((s) => s.stop()), this.input.disconnect(), this.processor.disconnect(), this._duration = this.duration, this.isPause = !0, this.pauseRecording && this.pauseRecording("pause recording");
  }
  _micCaptured(s) {
    this.context = new (window.AudioContext || window.webkitAudioContext)(), this.duration = this._duration, this.input = this.context.createMediaStreamSource(s), this.processor = this.context.createScriptProcessor(this.bufferSize, 1, 1), this.stream = s, this.processor.onaudioprocess = (t) => {
      const r = t.inputBuffer.getChannelData(0);
      let i = 0;
      this.lameEncoder && this.lameEncoder.encode(r);
      for (let o = 0; o < r.length; ++o)
        i += r[o] * r[o];
      this.duration = parseFloat(this._duration) + parseFloat(this.context.currentTime.toFixed(2)), this.volume = Math.sqrt(i / r.length).toFixed(2);
    }, this.input.connect(this.processor), this.processor.connect(this.context.destination);
  }
  _micError(s) {
    this.micFailed && this.micFailed(s);
  }
}
function Rt() {
  const e = La(), s = e.substr(0, 4);
  return /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(
    e
  ) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw(n|u)|c55\/|capi|ccwa|cdm|cell|chtm|cldc|cmd|co(mp|nd)|craw|da(it|ll|ng)|dbte|dcs|devi|dica|dmob|do(c|p)o|ds(12|d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(|_)|g1 u|g560|gene|gf5|gmo|go(\.w|od)|gr(ad|un)|haie|hcit|hd(m|p|t)|hei|hi(pt|ta)|hp( i|ip)|hsc|ht(c(| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i(20|go|ma)|i230|iac( ||\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|[a-w])|libw|lynx|m1w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|mcr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|([1-8]|c))|phil|pire|pl(ay|uc)|pn2|po(ck|rt|se)|prox|psio|ptg|qaa|qc(07|12|21|32|60|[2-7]|i)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h|oo|p)|sdk\/|se(c(|0|1)|47|mc|nd|ri)|sgh|shar|sie(|m)|sk0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h|v|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl|tdg|tel(i|m)|tim|tmo|to(pl|sh)|ts(70|m|m3|m5)|tx9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas|your|zeto|zte/i.test(
    s
  );
}
function La() {
  const e = navigator.userAgent || navigator.vendor || window.opera || null;
  if (!e) throw new Error("Failed to look for user agent information.");
  return e;
}
function Ea() {
  return ["iPad", "iPhone", "iPod"].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
const Aa = {
  name: "Room",
  components: {
    InfiniteLoading: Ot,
    Loader: dt,
    SvgIcon: X,
    EmojiPicker: Jt,
    RoomHeader: Ai,
    RoomMessageReply: zi,
    RoomUsersTag: Zi,
    RoomEmojis: $i,
    Message: pa,
    FileUpload: xa
  },
  props: {
    height: { type: String, required: !0 },
    currentUserId: { type: [String, Number], required: !0 },
    textMessages: { type: Object, required: !0 },
    singleRoom: { type: Boolean, required: !0 },
    showRoomsList: { type: Boolean, required: !0 },
    isMobile: { type: Boolean, required: !0 },
    rooms: { type: Array, required: !0 },
    roomId: { type: [String, Number], required: !0 },
    loadFirstRoom: { type: Boolean, required: !0 },
    messages: { type: Array, required: !0 },
    roomMessage: { type: String, default: null },
    messagesLoaded: { type: Boolean, required: !0 },
    messageActions: { type: Array, required: !0 },
    showSendIcon: { type: Boolean, required: !0 },
    showFiles: { type: Boolean, required: !0 },
    showAudio: { type: Boolean, required: !0 },
    showEmojis: { type: Boolean, required: !0 },
    showReactionEmojis: { type: Boolean, required: !0 },
    showNewMessagesDivider: { type: Boolean, required: !0 },
    showFooter: { type: Boolean, required: !0 },
    acceptedFiles: { type: String, required: !0 },
    maxFileSize: { type: Number, required: !0 },
    maxFilesSumSize: { type: Number, required: !0 },
    textFormatting: { type: Boolean, required: !0 },
    linkOptions: { type: Object, required: !0 },
    loadingRooms: { type: Boolean, required: !0 },
    roomInfo: { type: Function, default: null },
    textareaAction: { type: Function, default: null },
    activeTab: { type: String, default: "chat" }
  },
  emits: [
    "change-tab",
    "delete-message",
    "edit-message",
    "fetch-messages",
    "limit-size-exceeded",
    "menu-action-handler",
    "message-action-handler",
    "open-file",
    "open-user-tag",
    "rename-room",
    "room-info",
    "send-message",
    "send-message-reaction",
    "show-reply-message",
    "textarea-action-handler",
    "toggle-rooms-list",
    "typing-message"
  ],
  data() {
    return {
      typedMessages: {},
      message: "",
      editedMessage: {},
      messageReply: null,
      infiniteState: null,
      loadingMessages: !1,
      loadingMoreMessages: !1,
      files: [],
      file: null,
      selectedFilesSize: 0,
      imageFile: null,
      videoFile: null,
      mediaDimensions: null,
      fileDialog: !1,
      emojiOpened: !1,
      hideOptions: !0,
      scrollIcon: !1,
      scrollMessagesCount: 0,
      newMessages: [],
      keepKeyboardOpen: !1,
      filteredEmojis: [],
      filteredUsersTag: [],
      selectedUsersTag: [],
      textareaCursorPosition: null,
      cursorRangePosition: null,
      recorder: this.initRecorder(),
      isRecording: !1,
      format: "mp3",
      tabs: {
        CHAT: "chat",
        FILES: "files",
        PINNED: "pinned"
      }
    };
  },
  computed: {
    emojisList() {
      const e = Object.keys(ve).map((s) => ve[s]);
      return Object.assign({}, ...e);
    },
    room() {
      return this.rooms.find((e) => e.roomId === this.roomId) || {};
    },
    showNoMessages() {
      return this.room.roomId && !this.messages.length && !this.loadingMessages && !this.loadingRooms;
    },
    showNoRoom() {
      const e = !this.rooms.length && !this.loadingRooms || !this.room.roomId && !this.loadFirstRoom;
      return e && (this.loadingMessages = !1), e;
    },
    showMessagesStarted() {
      return this.messages.length && this.messagesLoaded;
    },
    isMessageEmpty() {
      return !this.files.length && !this.message.trim();
    },
    recordedTime() {
      return new Date(this.recorder.duration * 1e3).toISOString().substr(14, 5);
    }
  },
  watch: {
    loadingMessages(e) {
      e ? this.infiniteState = null : (this.infiniteState && this.infiniteState.loaded(), this.focusTextarea(!0));
    },
    room: {
      immediate: !0,
      handler(e, s) {
        e.roomId && (!s || e.roomId !== s.roomId) && this.onRoomChanged();
      }
    },
    roomMessage: {
      immediate: !0,
      handler(e) {
        e && (this.message = this.roomMessage);
      }
    },
    messages: {
      // Vue 2 fired array watchers on push/splice; deep: 1 keeps that without watching changes inside items.
      deep: 1,
      handler(e, s) {
        e.forEach((t, r) => {
          this.showNewMessagesDivider && !t.seen && t.senderId !== this.currentUserId && this.newMessages.push({
            _id: t._id,
            index: r
          });
        }), (s == null ? void 0 : s.length) === (e == null ? void 0 : e.length) - 1 && (this.newMessages = []), this.infiniteState && this.infiniteState.loaded(), setTimeout(() => this.loadingMoreMessages = !1);
      }
    },
    messagesLoaded(e) {
      e && (this.loadingMessages = !1), this.infiniteState && this.infiniteState.complete();
    }
  },
  mounted() {
    this.newMessages = [];
    const e = Rt();
    window.addEventListener("keyup", (s) => {
      s.key === "Enter" && s.ctrlKey && !this.fileDialog && this.sendMessage(), this.updateFooterList("@"), this.updateFooterList(":");
    }), this.$refs.roomTextarea.addEventListener("click", () => {
      e && (this.keepKeyboardOpen = !0), this.updateFooterList("@"), this.updateFooterList(":");
    }), this.$refs.roomTextarea.addEventListener("blur", () => {
      e && setTimeout(() => this.keepKeyboardOpen = !1);
    });
  },
  beforeUnmount() {
    this.stopRecorder();
  },
  methods: {
    onRoomChanged() {
      this.loadingMessages = !0, this.scrollIcon = !1, this.scrollMessagesCount = 0, this.resetMessage(!0, null, !0);
      const e = this.room.roomId;
      this.message = this.typedMessages[e] || "", this.typedMessage = this.message, delete this.typedMessages[e], this.typedMessage && (this.message = this.typedMessage, this.typedMessage = "", this.onChangeInput()), this.roomMessage && (this.message = this.roomMessage, setTimeout(() => this.onChangeInput())), !this.messages.length && this.messagesLoaded && (this.loadingMessages = !1);
      const s = this.$watch(
        () => this.messages,
        (t) => {
          if (!t || !t.length) return;
          const r = this.$refs.scrollContainer;
          r && (s(), setTimeout(() => {
            r.scrollTo({ top: r.scrollHeight }), this.loadingMessages = !1;
          }));
        },
        // The parent adds messages into the same array; Vue 3 only sees that with deep: 1.
        { deep: 1 }
      );
    },
    onMessageAdded({ message: e, index: s, ref: t }) {
      if (s !== this.messages.length - 1) return;
      const r = t.offsetHeight + 60;
      setTimeout(() => {
        this.getBottomScroll(this.$refs.scrollContainer) < r ? this.scrollToBottom() : e.senderId === this.currentUserId ? this.scrollToBottom() : (this.scrollIcon = !0, this.scrollMessagesCount++);
      });
    },
    onContainerScroll(e) {
      if (this.hideOptions = !0, !e.target) return;
      const s = this.getBottomScroll(e.target);
      s < 60 && (this.scrollMessagesCount = 0), this.scrollIcon = s > 500 || this.scrollMessagesCount;
    },
    updateFooterList(e) {
      if (!this.$refs.roomTextarea || e === "@" && (!this.room.users || this.room.users.length < 2) || this.textareaCursorPosition === this.$refs.roomTextarea.selectionStart)
        return;
      this.textareaCursorPosition = this.$refs.roomTextarea.selectionStart;
      let s = this.textareaCursorPosition;
      for (; s > 0 && this.message.charAt(s - 1) !== e && this.message.charAt(s - 1) !== " "; )
        s--;
      const t = this.message.charAt(s - 2), r = !t.match(/^[0-9a-zA-Z]+$/);
      if (this.message.charAt(s - 1) === e && (!t || t === " " || r)) {
        const i = this.message.substring(
          s,
          this.textareaCursorPosition
        );
        e === ":" ? this.updateEmojis(i) : e === "@" && this.updateShowUsersTag(i);
      } else
        this.resetFooterList();
    },
    getCharPosition(e) {
      let t = this.$refs.roomTextarea.selectionStart;
      for (; t > 0 && this.message.charAt(t - 1) !== e; )
        t--;
      let r = t;
      for (; this.message.charAt(r) && this.message.charAt(r).trim(); )
        r++;
      return { position: t, endPosition: r };
    },
    updateEmojis(e) {
      if (!e) return;
      const t = Object.keys(this.emojisList).filter((r) => r.startsWith(e));
      this.filteredEmojis = t.map((r) => this.emojisList[r]);
    },
    selectEmoji(e) {
      const { position: s, endPosition: t } = this.getCharPosition(":");
      this.message = this.message.substr(0, s - 1) + e + this.message.substr(t, this.message.length - 1), this.cursorRangePosition = s, this.focusTextarea();
    },
    updateShowUsersTag(e) {
      this.filteredUsersTag = Ra(
        this.room.users,
        "username",
        e,
        !0
      ).filter((s) => s._id !== this.currentUserId);
    },
    selectUserTag(e) {
      const { position: s, endPosition: t } = this.getCharPosition("@"), r = this.message.substr(t, t).length ? "" : " ";
      this.message = this.message.substr(0, s) + e.username + r + this.message.substr(t, this.message.length - 1), this.selectedUsersTag = [...this.selectedUsersTag, { ...e }], this.cursorRangePosition = s + e.username.length + r.length + 1, this.resetFooterList(), this.focusTextarea();
    },
    resetFooterList() {
      this.filteredEmojis = [], this.filteredUsersTag = [], this.textareaCursorPosition = null;
    },
    onMediaLoad() {
      this.$refs.mediaFile.clientHeight, this.mediaDimensions = {
        height: this.$refs.mediaFile.clientHeight - 10,
        width: this.$refs.mediaFile.clientWidth + 26
      };
    },
    escapeTextarea() {
      this.filteredEmojis.length ? this.filteredEmojis = [] : this.filteredUsersTag.length ? this.filteredUsersTag = [] : this.resetMessage();
    },
    resetMessage(e = !1, s = !1, t = !1) {
      if (t || this.$emit("typing-message", null), s) {
        this.file = null, this.message = "", this.preventKeyboardFromClosing(), setTimeout(() => this.focusTextarea(e));
        return;
      }
      this.selectedUsersTag = [], this.resetFooterList(), this.resetTextareaSize(), this.message = "", this.editedMessage = {}, this.messageReply = null, this.file = null, this.mediaDimensions = null, this.imageFile = null, this.videoFile = null, this.emojiOpened = !1, this.preventKeyboardFromClosing(), setTimeout(() => this.focusTextarea(e));
    },
    resetTextareaSize() {
      this.$refs.roomTextarea && (this.$refs.roomTextarea.style.height = "20px");
    },
    focusTextarea(e) {
      Rt() && e || this.$refs.roomTextarea && (this.$refs.roomTextarea.focus(), this.cursorRangePosition && setTimeout(() => {
        this.$refs.roomTextarea.setSelectionRange(
          this.cursorRangePosition,
          this.cursorRangePosition
        ), this.cursorRangePosition = null;
      }));
    },
    preventKeyboardFromClosing() {
      this.keepKeyboardOpen && this.$refs.roomTextarea.focus();
    },
    sendMessage() {
      let e = this.message.trim();
      const s = this.room.roomId;
      if (this.message = this.typedMessages[s] || "", this.typedMessage = this.message, delete this.typedMessages[s], !(!this.files.length && !e)) {
        if (this.selectedUsersTag.forEach((t) => {
          e = e.replace(
            `@${t.username}`,
            `<usertag>${t._id}</usertag>`
          );
        }), this.editedMessage._id)
          (this.editedMessage.content !== e || this.file) && this.$emit("edit-message", {
            messageId: this.editedMessage._id,
            newContent: e,
            file: this.file,
            replyMessage: this.messageReply,
            usersTag: this.selectedUsersTag
          });
        else if (this.files.length)
          for (let t = 0; t < this.files.length; t++)
            this.$emit("send-message", {
              content: t === 0 ? e : "",
              file: this.files[t],
              replyMessage: this.messageReply,
              usersTag: this.selectedUsersTag
            });
        else
          this.$emit("send-message", {
            content: e,
            file: this.file,
            replyMessage: this.messageReply,
            usersTag: this.selectedUsersTag
          });
        this.files = [], this.selectedFilesSize = 0, this.resetMessage(!0);
      }
    },
    loadMoreMessages(e) {
      if (this.loadingMessages) {
        this.infiniteState = e;
        return;
      }
      setTimeout(
        () => {
          if (!this.loadingMoreMessages) {
            if (this.messagesLoaded || !this.room.roomId)
              return e.complete();
            this.infiniteState = e, this.$emit("fetch-messages"), this.loadingMoreMessages = !0;
          }
        },
        // prevent scroll bouncing issue on iOS devices
        Ea() ? 500 : 0
      );
    },
    messageActionHandler({ action: e, message: s }) {
      switch (e.name) {
        case "replyMessage":
          return this.replyMessage(s);
        case "editMessage":
          return this.editMessage(s);
        case "deleteMessage":
          return this.$emit("delete-message", s);
        default:
          return this.$emit("message-action-handler", { action: e, message: s });
      }
    },
    sendMessageReaction(e) {
      this.$emit("send-message-reaction", e);
    },
    replyMessage(e) {
      this.messageReply = e, this.focusTextarea();
    },
    editMessage(e) {
      this.resetMessage(), this.editedMessage = { ...e }, this.file = e.file, he(this.file) ? (this.imageFile = e.file.url, setTimeout(() => this.onMediaLoad())) : Ee(this.file) && (this.videoFile = e.file.url, setTimeout(() => this.onMediaLoad(), 50)), this.message = e.content;
    },
    getBottomScroll(e) {
      const { scrollHeight: s, clientHeight: t, scrollTop: r } = e;
      return s - t - r;
    },
    scrollToBottom() {
      setTimeout(() => {
        const e = this.$refs.scrollContainer;
        e.classList.add("vac-scroll-smooth"), e.scrollTo({ top: e.scrollHeight, behavior: "smooth" }), setTimeout(() => e.classList.remove("vac-scroll-smooth"));
      }, 50);
    },
    onChangeInput() {
      const e = this.room.roomId;
      this.typedMessages[e] = this.message, this.keepKeyboardOpen = !0, this.resizeTextarea(), this.$emit("typing-message", this.message);
    },
    resizeTextarea() {
      const e = this.$refs.roomTextarea;
      if (!e) return;
      const s = window.getComputedStyle(e, null).getPropertyValue("padding-top").replace("px", "");
      e.style.height = 0, e.style.height = e.scrollHeight - s * 2 + "px";
    },
    addEmoji(e) {
      this.message += e.icon, this.focusTextarea(!0);
    },
    launchFilePicker() {
      this.$refs.file.value = "", this.$refs.file.click();
    },
    async onFileChange(e) {
      this.fileDialog = !0;
      for (let s = 0; s < e.length; s++) {
        const t = e[s], r = this.selectedFilesSize + t.size;
        if (this.maxFilesSumSize && this.maxFileSize && (r > this.maxFilesSumSize || t.size > this.maxFileSize)) {
          this.$emit("limit-size-exceeded"), this.closeUploadedFiles();
          return;
        }
        const i = URL.createObjectURL(t), o = await fetch(i).then((u) => u.blob()), l = t.name.lastIndexOf("."), n = he(t) || Ee(t);
        this.file = {
          blob: o,
          name: t.name.substring(0, l),
          size: t.size,
          type: t.type,
          extension: t.name.substring(l + 1),
          localUrl: i,
          isNotDoc: n
        }, this.files.push(this.file), this.selectedFilesSize = r, this.file = null;
      }
      setTimeout(() => this.fileDialog = !1, 500);
    },
    initRecorder() {
      return this.isRecording = !1, new Oa({
        beforeRecording: null,
        afterRecording: null,
        pauseRecording: null,
        micFailed: this.micFailed
      });
    },
    micFailed() {
      this.isRecording = !1, this.recorder = this.initRecorder();
    },
    toggleRecorder(e) {
      if (this.isRecording = e, !this.recorder.isRecording)
        setTimeout(() => this.recorder.start(), 200);
      else
        try {
          this.recorder.stop();
          const s = this.recorder.records[0];
          this.file = {
            blob: s.blob,
            name: `audio.${this.format}`,
            size: s.blob.size,
            duration: s.duration,
            type: s.blob.type,
            audio: !0,
            localUrl: URL.createObjectURL(s.blob)
          }, this.recorder = this.initRecorder(), this.sendMessage();
        } catch {
          setTimeout(() => this.stopRecorder(), 100);
        }
    },
    stopRecorder() {
      if (this.recorder.isRecording)
        try {
          this.recorder.stop(), this.recorder = this.initRecorder();
        } catch {
          setTimeout(() => this.stopRecorder(), 100);
        }
    },
    openFile({ message: e, action: s }) {
      this.$emit("open-file", { message: e, action: s });
    },
    openUserTag(e) {
      this.$emit("open-user-tag", e);
    },
    textareaActionHandler() {
      this.$emit("textarea-action-handler", this.message);
    },
    removeSingleFile(e) {
      const s = this.files.splice(e, 1);
      this.selectedFilesSize -= s[0].size;
    },
    closeUploadedFiles() {
      this.files = [], this.selectedFilesSize = 0;
    },
    showReplyMessage(e) {
      this.$emit("show-reply-message", e);
    }
  }
}, Ca = { class: "vac-col-messages" }, Ia = { class: "vac-container-center vac-room-empty" }, Fa = {
  key: 2,
  class: "vac-tab-chats-content"
}, Na = {
  ref: "scrollContainer",
  class: "vac-container-scroll"
}, Pa = {
  key: 3,
  class: "vac-tab-chats-content"
}, ja = {
  ref: "scrollContainer",
  class: "vac-container-scroll"
}, Ua = {
  key: 4,
  class: "vac-tab-chats-content"
}, Ha = { class: "vac-messages-container" }, Ba = {
  key: 0,
  class: "vac-text-started"
}, Da = {
  key: 1,
  class: "vac-text-started"
}, qa = { key: 0 }, za = {
  key: 0,
  class: "vac-badge-counter vac-messages-count"
}, Ka = {
  class: "vac-app-box-shadow files-list",
  style: { bottom: "66px" }
}, Ga = { class: "vac-files-box" }, Va = {
  key: 1,
  ref: "roomFooter",
  class: "vac-room-footer"
}, Ya = { class: "vac-icon-textarea-left" }, Wa = { key: 0 }, Za = { class: "vac-dot-audio-record-time" }, Qa = ["accept"], Xa = ["placeholder"], Ja = { class: "vac-icon-textarea" };
function $a(e, s, t, r, i, o) {
  const l = w("room-header"), n = w("loader"), u = w("infinite-loading"), _ = w("message"), b = w("svg-icon"), p = w("file-upload"), I = w("room-message-reply"), te = w("room-emojis"), pe = w("room-users-tag"), T = w("emoji-picker");
  return G((a(), c("div", Ca, [
    o.showNoRoom ? y(e.$slots, "no-room-selected", {}, () => [
      d("div", Ia, [
        d("div", null, k(t.textMessages.ROOM_EMPTY), 1)
      ])
    ], void 0, 0) : (a(), C(l, {
      key: 1,
      "current-user-id": t.currentUserId,
      "active-tab": t.activeTab,
      "text-messages": t.textMessages,
      "room-info": t.roomInfo,
      room: o.room,
      tabs: i.tabs,
      onChangeTab: s[0] || (s[0] = (g) => e.$emit("change-tab", g)),
      onToggleRoomsList: s[1] || (s[1] = (g) => e.$emit("toggle-rooms-list")),
      onRoomInfo: s[2] || (s[2] = (g) => e.$emit("room-info")),
      onMenuActionHandler: s[3] || (s[3] = (g) => e.$emit("menu-action-handler", g)),
      onRenameRoom: s[4] || (s[4] = (g) => e.$emit("rename-room", g))
    }, H({ _: 2 }, [
      L(e.$slots, (g, A) => ({
        name: A,
        fn: M((ie) => [
          y(e.$slots, A, N(P(ie)))
        ])
      }))
    ]), 1032, ["current-user-id", "active-tab", "text-messages", "room-info", "room", "tabs"])),
    t.activeTab === i.tabs.FILES ? (a(), c("div", Fa, [
      d("div", Na, [
        y(e.$slots, "files-tab-content")
      ], 512)
    ])) : t.activeTab === i.tabs.PINNED ? (a(), c("div", Pa, [
      d("div", ja, [
        y(e.$slots, "pinned-tab-content")
      ], 512)
    ])) : t.activeTab === i.tabs.CHAT ? (a(), c("div", Ua, [
      d("div", {
        ref: "scrollContainer",
        class: "vac-container-scroll",
        onScroll: s[6] || (s[6] = (...g) => o.onContainerScroll && o.onContainerScroll(...g))
      }, [
        f(n, { show: i.loadingMessages }, null, 8, ["show"]),
        d("div", Ha, [
          d("div", {
            class: R({ "vac-messages-hidden": i.loadingMessages })
          }, [
            f(Z, { name: "vac-fade-message" }, {
              default: M(() => [
                o.showNoMessages ? (a(), c("div", Ba, [
                  y(e.$slots, "messages-empty", {}, () => [
                    Q(k(t.textMessages.MESSAGES_EMPTY), 1)
                  ])
                ])) : h("", !0),
                o.showMessagesStarted ? (a(), c("div", Da, k(t.textMessages.CONVERSATION_STARTED) + " " + k(t.messages[0].date), 1)) : h("", !0)
              ]),
              _: 3
            }),
            f(Z, { name: "vac-fade-message" }, {
              default: M(() => [
                t.messages.length ? (a(), C(u, {
                  key: 0,
                  class: R({ "vac-infinite-loading": !t.messagesLoaded }),
                  "force-use-infinite-wrapper": ".vac-container-scroll",
                  direction: "top",
                  distance: 40,
                  onInfinite: o.loadMoreMessages
                }, {
                  spinner: M(() => [
                    f(n, {
                      show: !0,
                      infinite: !0
                    })
                  ]),
                  _: 1
                }, 8, ["class", "onInfinite"])) : h("", !0)
              ]),
              _: 1
            }),
            (a(), C(ct, {
              key: t.roomId,
              tag: "span",
              name: "vac-fade-message"
            }, {
              default: M(() => [
                (a(!0), c(W, null, L(t.messages, (g, A) => (a(), c("div", {
                  key: g._id
                }, [
                  f(_, {
                    "current-user-id": t.currentUserId,
                    message: g,
                    index: A,
                    messages: t.messages,
                    "edited-message": i.editedMessage,
                    "message-actions": t.messageActions,
                    "room-users": o.room.users,
                    "text-messages": t.textMessages,
                    "room-footer-ref": e.$refs.roomFooter,
                    "new-messages": i.newMessages,
                    "show-reaction-emojis": t.showReactionEmojis,
                    "show-new-messages-divider": t.showNewMessagesDivider,
                    "text-formatting": t.textFormatting,
                    "link-options": t.linkOptions,
                    "emojis-list": o.emojisList,
                    "hide-options": i.hideOptions,
                    "show-message-option": !o.room.removedRoomStatus,
                    onMessageAdded: o.onMessageAdded,
                    onMessageActionHandler: o.messageActionHandler,
                    onOpenFile: o.openFile,
                    onOpenUserTag: o.openUserTag,
                    onSendMessageReaction: o.sendMessageReaction,
                    onHideOptions: s[5] || (s[5] = (ie) => i.hideOptions = ie),
                    onShowReplyMessage: o.showReplyMessage
                  }, H({ _: 2 }, [
                    L(e.$slots, (ie, kt) => ({
                      name: kt,
                      fn: M((ts) => [
                        y(e.$slots, kt, nt({ ref_for: !0 }, ts))
                      ])
                    }))
                  ]), 1032, ["current-user-id", "message", "index", "messages", "edited-message", "message-actions", "room-users", "text-messages", "room-footer-ref", "new-messages", "show-reaction-emojis", "show-new-messages-divider", "text-formatting", "link-options", "emojis-list", "hide-options", "show-message-option", "onMessageAdded", "onMessageActionHandler", "onOpenFile", "onOpenUserTag", "onSendMessageReaction", "onShowReplyMessage"])
                ]))), 128))
              ]),
              _: 3
            }))
          ], 2)
        ])
      ], 544),
      i.loadingMessages ? h("", !0) : (a(), c("div", qa, [
        f(Z, { name: "vac-bounce" }, {
          default: M(() => [
            i.scrollIcon ? (a(), c("div", {
              key: 0,
              class: "vac-icon-scroll",
              onClick: s[7] || (s[7] = (...g) => o.scrollToBottom && o.scrollToBottom(...g))
            }, [
              f(Z, { name: "vac-bounce" }, {
                default: M(() => [
                  i.scrollMessagesCount ? (a(), c("div", za, k(i.scrollMessagesCount), 1)) : h("", !0)
                ]),
                _: 1
              }),
              y(e.$slots, "scroll-icon", {}, () => [
                f(b, {
                  name: "dropdown",
                  param: "scroll"
                })
              ])
            ])) : h("", !0)
          ]),
          _: 3
        })
      ])),
      G(d("div", Ka, [
        d("div", Ga, [
          (a(!0), c(W, null, L(i.files, (g, A) => (a(), C(p, {
            key: A,
            index: A,
            file: g,
            onCloseSingleFile: o.removeSingleFile
          }, null, 8, ["index", "file", "onCloseSingleFile"]))), 128))
        ]),
        d("div", {
          class: "vac-svg-button vac-close-all-files",
          onClick: s[8] || (s[8] = (...g) => o.closeUploadedFiles && o.closeUploadedFiles(...g))
        }, [
          f(b, { name: "close-outline" })
        ])
      ], 512), [
        [se, !!i.files.length]
      ]),
      o.room.removedRoomStatus ? h("", !0) : G((a(), c("div", Va, [
        f(I, {
          room: o.room,
          "message-reply": i.messageReply,
          "text-formatting": t.textFormatting,
          "link-options": t.linkOptions,
          onResetMessage: o.resetMessage
        }, H({ _: 2 }, [
          L(e.$slots, (g, A) => ({
            name: A,
            fn: M((ie) => [
              y(e.$slots, A, N(P(ie)))
            ])
          }))
        ]), 1032, ["room", "message-reply", "text-formatting", "link-options", "onResetMessage"]),
        f(te, {
          "filtered-emojis": i.filteredEmojis,
          onSelectEmoji: s[9] || (s[9] = (g) => o.selectEmoji(g))
        }, null, 8, ["filtered-emojis"]),
        f(pe, {
          "filtered-users-tag": i.filteredUsersTag,
          height: t.height,
          style: { "background-color": "white !important", "overflow-y": "auto !important" },
          onSelectUserTag: s[10] || (s[10] = (g) => o.selectUserTag(g))
        }, null, 8, ["filtered-users-tag", "height"]),
        d("div", {
          class: R(["vac-box-footer", {
            "vac-app-box-shadow": i.filteredEmojis.length || i.filteredUsersTag.length
          }])
        }, [
          d("div", Ya, [
            t.showAudio && !i.imageFile && !i.videoFile ? (a(), c("div", Wa, [
              i.isRecording ? (a(), c(W, { key: 0 }, [
                d("div", {
                  class: "vac-svg-button vac-icon-audio-stop",
                  onClick: s[11] || (s[11] = (...g) => o.stopRecorder && o.stopRecorder(...g))
                }, [
                  y(e.$slots, "audio-stop-icon", {}, () => [
                    f(b, { name: "close-outline" })
                  ])
                ]),
                s[23] || (s[23] = d("div", { class: "vac-dot-audio-record" }, null, -1)),
                d("div", Za, k(o.recordedTime), 1),
                d("div", {
                  class: "vac-svg-button vac-icon-audio-confirm",
                  onClick: s[12] || (s[12] = (g) => o.toggleRecorder(!1))
                }, [
                  y(e.$slots, "audio-stop-icon", {}, () => [
                    f(b, { name: "checkmark" })
                  ])
                ])
              ], 64)) : (a(), c("div", {
                key: 1,
                class: "vac-svg-button",
                onClick: s[13] || (s[13] = (g) => o.toggleRecorder(!0))
              }, [
                y(e.$slots, "microphone-icon", {}, () => [
                  f(b, {
                    name: "microphone",
                    class: "vac-icon-microphone"
                  })
                ])
              ]))
            ])) : h("", !0),
            t.showFiles ? (a(), c("div", {
              key: 1,
              class: "vac-svg-button",
              onClick: s[14] || (s[14] = (...g) => o.launchFilePicker && o.launchFilePicker(...g))
            }, [
              y(e.$slots, "paperclip-icon", {}, () => [
                f(b, { name: "paperclip" })
              ])
            ])) : h("", !0),
            t.showFiles ? (a(), c("input", {
              key: 2,
              ref: "file",
              type: "file",
              multiple: "multiple",
              accept: t.acceptedFiles,
              style: { display: "none" },
              onChange: s[15] || (s[15] = (g) => o.onFileChange(g.target.files))
            }, null, 40, Qa)) : h("", !0),
            t.showEmojis && (!i.file || i.imageFile || i.videoFile) ? (a(), C(T, {
              key: 3,
              "emoji-opened": i.emojiOpened,
              "position-top": !0,
              "text-messages": t.textMessages,
              onAddEmoji: o.addEmoji,
              onOpenEmoji: s[16] || (s[16] = (g) => i.emojiOpened = g)
            }, H({ _: 2 }, [
              L(e.$slots, (g, A) => ({
                name: A,
                fn: M((ie) => [
                  y(e.$slots, A, N(P(ie)))
                ])
              }))
            ]), 1032, ["emoji-opened", "text-messages", "onAddEmoji"])) : h("", !0)
          ]),
          G(d("textarea", {
            ref: "roomTextarea",
            "onUpdate:modelValue": s[17] || (s[17] = (g) => i.message = g),
            placeholder: t.textMessages.TYPE_MESSAGE,
            class: R(["vac-textarea", {
              "vac-textarea-outline": i.editedMessage._id
            }]),
            style: U({
              "min-height": "20px",
              "padding-left": "12px",
              "max-height": i.files.length || i.messageReply ? "calc(40vh - 100px)" : "40vh",
              overflow: "auto"
            }),
            onInput: s[18] || (s[18] = (...g) => o.onChangeInput && o.onChangeInput(...g)),
            onKeydown: s[19] || (s[19] = os((...g) => o.escapeTextarea && o.escapeTextarea(...g), ["esc"]))
          }, null, 46, Xa), [
            [se, !i.file || i.imageFile || i.videoFile],
            [lt, i.message]
          ]),
          d("div", Ja, [
            i.editedMessage._id ? (a(), c("div", {
              key: 0,
              class: "vac-svg-button",
              onClick: s[20] || (s[20] = (...g) => o.resetMessage && o.resetMessage(...g))
            }, [
              y(e.$slots, "edit-close-icon", {}, () => [
                f(b, { name: "close-outline" })
              ])
            ])) : h("", !0),
            t.textareaAction ? (a(), c("div", {
              key: 1,
              class: "vac-svg-button",
              onClick: s[21] || (s[21] = (...g) => o.textareaActionHandler && o.textareaActionHandler(...g))
            }, [
              y(e.$slots, "custom-action-icon", {}, () => [
                f(b, { name: "deleted" })
              ])
            ])) : h("", !0),
            t.showSendIcon ? (a(), c("div", {
              key: 2,
              class: R(["vac-send-button", { "vac-send-disabled": o.isMessageEmpty }]),
              onClick: s[22] || (s[22] = (...g) => o.sendMessage && o.sendMessage(...g))
            }, " Send ", 2)) : h("", !0)
          ])
        ], 2)
      ], 512)), [
        [se, Object.keys(o.room).length && t.showFooter]
      ])
    ])) : h("", !0)
  ], 512)), [
    [se, t.isMobile && !t.showRoomsList || !t.isMobile || t.singleRoom]
  ]);
}
const en = /* @__PURE__ */ j(Aa, [["render", $a]]), tn = {
  ROOMS_EMPTY: "No rooms",
  ROOM_EMPTY: "No room selected",
  NEW_MESSAGES: "New Messages",
  MESSAGE_DELETED: "This message was deleted",
  MESSAGES_EMPTY: "No messages",
  CONVERSATION_STARTED: "Conversation started on:",
  SEARCH_EMOJI: "Search emoji",
  TYPE_MESSAGE: "Type a new message here",
  SEARCH: "Search",
  SEARCH_MESSAGES: "Search Messages",
  IS_ONLINE: "is online",
  LAST_SEEN: "last seen ",
  IS_TYPING: "is writing..."
}, sn = {
  light: {
    general: {
      color: "#473068",
      backgroundInput: "#fff",
      colorPlaceholder: "rgba(71, 48, 104, 0.6)",
      colorCaret: "#1976d2",
      colorSpinner: "#333",
      borderStyle: "1px solid #F8F9FA",
      backgroundScrollIcon: "#fff",
      searchBgColor: "#FAF7FF"
    },
    container: {
      border: "5px solid #fff",
      borderRadius: "7px",
      boxShadow: "0px 3px 6px rgba(71, 48, 104, 0.06), 0px 3px 6px rgba(71, 48, 104, 0.06)"
    },
    header: {
      background: "#F2F1F4",
      border: "rgba(71, 48, 104, 0.09)",
      colorRoomName: "#473068",
      colorRoomInfo: "#9ca6af",
      backgroundTabs: "#fff"
    },
    footer: {
      background: "#FFFFFF",
      borderStyleInput: "1px solid #e1e4e8",
      borderInputSelected: "#1976d2",
      backgroundReply: "#EDEBF2",
      backgroundTagActive: "#e5e5e6"
    },
    content: {
      background: "#F2F1F4"
    },
    sidemenu: {
      background: "#fff",
      backgroundRoom: "#F7F6F8",
      backgroundRoomActive: "rgba(227, 222, 235, 0.46)",
      roomActiveBorder: "rgba(71, 48, 104, 0.4)",
      backgroundHover: "#f6f6f6",
      backgroundActive: "#F6F1FE",
      colorActive: "#1976d2",
      borderColorSearch: "#442D65",
      leftBorderColor: "#9176BA"
    },
    dropdown: {
      background: "#fff",
      backgroundHover: "#F6F1FE"
    },
    message: {
      background: "#FFFFFF",
      backgroundMe: "#6C5A86",
      color: "#473068",
      colorMe: "#FFFFFF",
      colorStarted: "#9ca6af",
      backgroundDeleted: "#dadfe2",
      colorDeleted: "#757e85",
      colorUsername: "#442D65",
      colorTimestamp: "#473068",
      colorTimestampMe: "#FFFFFF",
      backgroundDate: "#e5effa",
      colorDate: "#505a62",
      backgroundSystem: "#FFFFFF",
      colorSystem: "#473068",
      backgroundMedia: "rgba(0, 0, 0, 0.15)",
      backgroundReply: "#5D497B",
      backgroundReplyMe: "#EDEBF2",
      colorReplyUsername: "#0a0a0a",
      colorReply: "#FFFFFF",
      colorReplyMe: "#473068",
      colorTag: "#0d579c",
      backgroundImage: "#ddd",
      colorNewMessages: "#442d65",
      backgroundScrollCounter: "#0696c7",
      colorScrollCounter: "#fff",
      backgroundReaction: "#eee",
      borderStyleReaction: "1px solid #eee",
      backgroundReactionHover: "#fff",
      borderStyleReactionHover: "1px solid #ddd",
      colorReactionCounter: "#0a0a0a",
      backgroundReactionMe: "#cfecf5",
      borderStyleReactionMe: "1px solid #3b98b8",
      backgroundReactionHoverMe: "#cfecf5",
      borderStyleReactionHoverMe: "1px solid #3b98b8",
      colorReactionCounterMe: "#0b59b3",
      backgroundAudioRecord: "#eb4034",
      backgroundAudioLine: "rgba(0, 0, 0, 0.15)",
      backgroundAudioProgress: "#455247",
      backgroundAudioProgressSelector: "#455247"
    },
    markdown: {
      background: "rgba(239, 239, 239, 0.7)",
      border: "rgba(212, 212, 212, 0.9)",
      color: "#e01e5a",
      colorMulti: "#0a0a0a"
    },
    room: {
      colorUsername: "#442D65",
      colorLastMessage: "rgba(68, 45, 101, 0.68)",
      colorMessage: "#67717a",
      colorTimestamp: "#a2aeb8",
      colorStateOnline: "#4caf50",
      colorStateOffline: "#9ca6af",
      backgroundCounterBadge: "#FFFFFF",
      colorCounterBadge: "#473068"
    },
    emoji: {
      background: "#fff"
    },
    icons: {
      search: "#9ca6af",
      add: "#70D0CE",
      toggle: "#5D3F89",
      menu: "#0a0a0a",
      close: "#9ca6af",
      closeImage: "#fff",
      file: "#442d65",
      paperclip: "#442d65",
      closeOutline: "#000",
      send: "#FFFFFF",
      sendDisabled: "#9ca6af",
      emoji: "#473068",
      emojiReaction: "rgba(0, 0, 0, 0.3)",
      document: "#442d65",
      pencil: "#9e9e9e",
      clock: "#FFFFFF",
      checkmark: "#FFFFFF",
      checkmarkSeen: "#FFFFFF",
      eye: "#fff",
      dropdown: "#473068",
      dropup: "#473068",
      dropdownMessage: "#fff",
      dropdownMessageBackground: "rgba(0, 0, 0, 0.25)",
      dropdownRoom: "#9e9e9e",
      dropdownScroll: "#0a0a0a",
      microphone: "#442d65",
      audioPlay: "#455247",
      audioPause: "#455247",
      audioCancel: "#eb4034",
      audioConfirm: "#1ba65b"
    }
  },
  dark: {
    general: {
      color: "#473068",
      backgroundInput: "#202223",
      colorPlaceholder: "rgba(71, 48, 104, 0.6)",
      colorCaret: "#fff",
      colorSpinner: "#fff",
      borderStyle: "none",
      backgroundScrollIcon: "#fff"
    },
    container: {
      border: "none",
      borderRadius: "4px",
      boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12)"
    },
    header: {
      background: "#181a1b",
      border: "rgba(71, 48, 104, 0.09)",
      colorRoomName: "#473068",
      colorRoomInfo: "#9ca6af"
    },
    footer: {
      background: "#FFFFFF",
      borderStyleInput: "none",
      borderInputSelected: "#1976d2",
      backgroundReply: "#1b1c1c",
      backgroundTagActive: "#1b1c1c"
    },
    content: {
      background: "#131415"
    },
    sidemenu: {
      background: "#181a1b",
      backgroundRoom: "#F7F6F8",
      backgroundRoomActive: "rgba(227, 222, 235, 0.46)",
      roomActiveBorder: "rgba(71, 48, 104, 0.4)",
      backgroundHover: "#202224",
      backgroundActive: "#151617",
      colorActive: "#fff",
      borderColorSearch: "#181a1b"
    },
    dropdown: {
      background: "#2a2c33",
      backgroundHover: "#26282e"
    },
    message: {
      background: "#22242a",
      backgroundMe: "#1f7e80",
      color: "#fff",
      colorStarted: "#9ca6af",
      backgroundDeleted: "#1b1c21",
      colorDeleted: "#a2a5a8",
      colorUsername: "#442D65",
      colorTimestamp: "#473068",
      colorTimestampMe: "#FFFFFF",
      backgroundDate: "rgba(0, 0, 0, 0.3)",
      colorDate: "#bec5cc",
      backgroundSystem: "#FFFFFF",
      colorSystem: "#473068",
      backgroundMedia: "rgba(0, 0, 0, 0.18)",
      backgroundReply: "#5D497B",
      backgroundReplyMe: "#EDEBF2",
      colorReplyUsername: "#fff",
      colorReply: "#FFFFFF",
      colorReplyMe: "#473068",
      colorTag: "#f0c60a",
      backgroundImage: "#ddd",
      colorNewMessages: "#fff",
      backgroundScrollCounter: "#1976d2",
      colorScrollCounter: "#fff",
      backgroundReaction: "none",
      borderStyleReaction: "none",
      backgroundReactionHover: "#202223",
      borderStyleReactionHover: "none",
      colorReactionCounter: "#fff",
      backgroundReactionMe: "#4e9ad1",
      borderStyleReactionMe: "none",
      backgroundReactionHoverMe: "#4e9ad1",
      borderStyleReactionHoverMe: "none",
      colorReactionCounterMe: "#fff",
      backgroundAudioRecord: "#eb4034",
      backgroundAudioLine: "rgba(255, 255, 255, 0.15)",
      backgroundAudioProgress: "#b7d4d3",
      backgroundAudioProgressSelector: "#b7d4d3"
    },
    markdown: {
      background: "rgba(239, 239, 239, 0.7)",
      border: "rgba(212, 212, 212, 0.9)",
      color: "#e01e5a",
      colorMulti: "#0a0a0a"
    },
    room: {
      colorUsername: "#fff",
      colorLastMessage: "rgba(68, 45, 101, 0.68)",
      colorMessage: "#6c7278",
      colorTimestamp: "#6c7278",
      colorStateOnline: "#4caf50",
      colorStateOffline: "#596269",
      backgroundCounterBadge: "#FFFFFF",
      colorCounterBadge: "#473068"
    },
    emoji: {
      background: "#343740"
    },
    icons: {
      search: "#596269",
      add: "#fff",
      toggle: "#fff",
      menu: "#fff",
      close: "#9ca6af",
      closeImage: "#fff",
      file: "#1976d2",
      paperclip: "#fff",
      closeOutline: "#fff",
      send: "#fff",
      sendDisabled: "#646a70",
      emoji: "#473068",
      emojiReaction: "#fff",
      document: "#1976d2",
      clock: "#FFFFFF",
      pencil: "#ebedf2",
      checkmark: "#FFFFFF",
      checkmarkSeen: "#FFFFFF",
      eye: "#fff",
      dropdown: "#473068",
      dropup: "#473068",
      dropdownMessage: "#fff",
      dropdownMessageBackground: "rgba(0, 0, 0, 0.25)",
      dropdownRoom: "#fff",
      dropdownScroll: "#0a0a0a",
      microphone: "#fff",
      audioPlay: "#b7d4d3",
      audioPause: "#b7d4d3",
      audioCancel: "#eb4034",
      audioConfirm: "#1ba65b"
    }
  }
}, on = ({
  general: e,
  container: s,
  header: t,
  footer: r,
  sidemenu: i,
  content: o,
  dropdown: l,
  message: n,
  markdown: u,
  room: _,
  emoji: b,
  icons: p
}) => ({
  // general
  "--chat-color": e.color,
  "--chat-search-color": e.searchBgColor,
  "--chat-bg-color-input": e.backgroundInput,
  "--chat-color-spinner": e.colorSpinner,
  "--chat-color-placeholder": e.colorPlaceholder,
  "--chat-color-caret": e.colorCaret,
  "--chat-border-style": e.borderStyle,
  "--chat-bg-scroll-icon": e.backgroundScrollIcon,
  // container
  "--chat-container-border": s.border,
  "--chat-container-border-radius": s.borderRadius,
  "--chat-container-box-shadow": s.boxShadow,
  // header
  "--chat-header-bg-color": t.background,
  "--chat-header-border-color": t.border,
  "--chat-tabs-bg-color": t.backgroundTabs,
  "--chat-header-color-name": t.colorRoomName,
  "--chat-header-color-info": t.colorRoomInfo,
  // footer
  "--chat-footer-bg-color": r.background,
  "--chat-border-style-input": r.borderStyleInput,
  "--chat-border-color-input-selected": r.borderInputSelected,
  "--chat-footer-bg-color-reply": r.backgroundReply,
  "--chat-footer-bg-color-tag-active": r.backgroundTagActive,
  // content
  "--chat-content-bg-color": o.background,
  // sidemenu
  "--chat-sidemenu-bg-color": i.background,
  "--chat-sidemenu-room-bg": i.backgroundRoom,
  "--chat-sidemenu-room-bg-active": i.backgroundRoomActive,
  "--chat-sidemenu-room-bg-active-border": i.roomActiveBorder,
  "--chat-sidemenu-bg-color-hover": i.backgroundHover,
  "--chat-sidemenu-border-color-selected": i.leftBorderColor,
  "--chat-sidemenu-bg-color-active": i.backgroundActive,
  "--chat-sidemenu-color-active": i.colorActive,
  "--chat-sidemenu-border-color-search": i.borderColorSearch,
  // dropdown
  "--chat-dropdown-bg-color": l.background,
  "--chat-dropdown-bg-color-hover": l.backgroundHover,
  // message
  "--chat-message-bg-color": n.background,
  "--chat-message-bg-color-me": n.backgroundMe,
  "--chat-message-color-started": n.colorStarted,
  "--chat-message-bg-color-deleted": n.backgroundDeleted,
  "--chat-message-color-deleted": n.colorDeleted,
  "--chat-message-color-username": n.colorUsername,
  "--chat-message-color-timestamp": n.colorTimestamp,
  "--chat-message-color-timestamp-me": n.colorTimestampMe,
  "--chat-message-bg-color-date": n.backgroundDate,
  "--chat-message-color-date": n.colorDate,
  "--chat-message-bg-color-system": n.backgroundSystem,
  "--chat-message-color-system": n.colorSystem,
  "--chat-message-color": n.color,
  "--chat-message-color-me": n.colorMe,
  "--chat-message-bg-color-media": n.backgroundMedia,
  "--chat-message-bg-color-reply": n.backgroundReplyMe,
  "--chat-message-bg-color-reply-me": n.backgroundReply,
  "--chat-message-color-reply-username": n.colorReplyUsername,
  "--chat-message-color-reply-content": n.colorReplyMe,
  "--chat-message-color-reply-content-me": n.colorReply,
  "--chat-message-color-tag": n.colorTag,
  "--chat-message-bg-color-image": n.backgroundImage,
  "--chat-message-color-new-messages": n.colorNewMessages,
  "--chat-message-bg-color-scroll-counter": n.backgroundScrollCounter,
  "--chat-message-color-scroll-counter": n.colorScrollCounter,
  "--chat-message-bg-color-reaction": n.backgroundReaction,
  "--chat-message-border-style-reaction": n.borderStyleReaction,
  "--chat-message-bg-color-reaction-hover": n.backgroundReactionHover,
  "--chat-message-border-style-reaction-hover": n.borderStyleReactionHover,
  "--chat-message-color-reaction-counter": n.colorReactionCounter,
  "--chat-message-bg-color-reaction-me": n.backgroundReactionMe,
  "--chat-message-border-style-reaction-me": n.borderStyleReactionMe,
  "--chat-message-bg-color-reaction-hover-me": n.backgroundReactionHoverMe,
  "--chat-message-border-style-reaction-hover-me": n.borderStyleReactionHoverMe,
  "--chat-message-color-reaction-counter-me": n.colorReactionCounterMe,
  "--chat-message-bg-color-audio-record": n.backgroundAudioRecord,
  "--chat-message-bg-color-audio-line": n.backgroundAudioLine,
  "--chat-message-bg-color-audio-progress": n.backgroundAudioProgress,
  "--chat-message-bg-color-audio-progress-selector": n.backgroundAudioProgressSelector,
  // markdown
  "--chat-markdown-bg": u.background,
  "--chat-markdown-border": u.border,
  "--chat-markdown-color": u.color,
  "--chat-markdown-color-multi": u.colorMulti,
  // room
  "--chat-room-color-username": _.colorUsername,
  "--chat-room-color-last-message": _.colorLastMessage,
  "--chat-room-color-message": _.colorMessage,
  "--chat-room-color-timestamp": _.colorTimestamp,
  "--chat-room-color-online": _.colorStateOnline,
  "--chat-room-color-offline": _.colorStateOffline,
  "--chat-room-bg-color-badge": _.backgroundCounterBadge,
  "--chat-room-color-badge": _.colorCounterBadge,
  // emoji
  "--chat-emoji-bg-color": b.background,
  // icons
  "--chat-icon-color-search": p.search,
  "--chat-icon-color-add": p.add,
  "--chat-icon-color-toggle": p.toggle,
  "--chat-icon-color-menu": p.menu,
  "--chat-icon-color-close": p.close,
  "--chat-icon-color-close-image": p.closeImage,
  "--chat-icon-color-file": p.file,
  "--chat-icon-color-paperclip": p.paperclip,
  "--chat-icon-color-close-outline": p.closeOutline,
  "--chat-icon-color-send": p.send,
  "--chat-icon-color-send-disabled": p.sendDisabled,
  "--chat-icon-color-emoji": p.emoji,
  "--chat-icon-color-emoji-reaction": p.emojiReaction,
  "--chat-icon-color-document": p.document,
  "--chat-icon-color-pencil": p.pencil,
  "--chat-icon-color-clock": p.clock,
  "--chat-icon-color-checkmark": p.checkmark,
  "--chat-icon-color-checkmark-seen": p.checkmarkSeen,
  "--chat-icon-color-eye": p.eye,
  "--chat-icon-color-dropdown": p.dropdown,
  "--chat-icon-color-dropup": p.dropup,
  "--chat-icon-color-dropdown-message": p.dropdownMessage,
  "--chat-icon-bg-dropdown-message": p.dropdownMessageBackground,
  "--chat-icon-color-dropdown-room": p.dropdownRoom,
  "--chat-icon-color-dropdown-scroll": p.dropdownScroll,
  "--chat-icon-color-microphone": p.microphone,
  "--chat-icon-color-audio-play": p.audioPlay,
  "--chat-icon-color-audio-pause": p.audioPause,
  "--chat-icon-color-audio-cancel": p.audioCancel,
  "--chat-icon-color-audio-confirm": p.audioConfirm
}), rn = {
  name: "ChatContainer",
  components: {
    RoomsList: li,
    Room: en
  },
  props: {
    height: { type: String, default: "600px" },
    theme: { type: String, default: "light" },
    styles: { type: Object, default: () => ({}) },
    responsiveBreakpoint: { type: Number, default: 900 },
    singleRoom: { type: Boolean, default: !1 },
    textMessages: { type: Object, default: null },
    currentUserId: { type: [String, Number], default: "" },
    rooms: { type: Array, default: () => [] },
    roomTypes: { type: Array, required: !0 },
    loadingRooms: { type: Boolean, default: !1 },
    roomsLoaded: { type: Boolean, default: !1 },
    roomId: { type: [String, Number], default: null },
    loadFirstRoom: { type: Boolean, default: !0 },
    messages: { type: Array, default: () => [] },
    messagesLoaded: { type: Boolean, default: !1 },
    messageActions: {
      type: Array,
      default: () => [
        { name: "replyMessage", title: "Reply" },
        { name: "editMessage", title: "Edit Message", onlyMe: !0 },
        { name: "deleteMessage", title: "Delete Message", onlyMe: !0 }
      ]
    },
    showSendIcon: { type: Boolean, default: !0 },
    showFiles: { type: Boolean, default: !0 },
    showAudio: { type: Boolean, default: !0 },
    showEmojis: { type: Boolean, default: !0 },
    showReactionEmojis: { type: Boolean, default: !0 },
    showNewMessagesDivider: { type: Boolean, default: !0 },
    showFooter: { type: Boolean, default: !0 },
    textFormatting: { type: Boolean, default: !0 },
    linkOptions: {
      type: Object,
      default: () => ({ disabled: !1, target: "_blank" })
    },
    newMessage: { type: Object, default: null },
    roomMessage: { type: String, default: "" },
    acceptedFiles: { type: String, default: "*" },
    maxFileSize: { type: Number, default: null },
    maxFilesSumSize: { type: Number, default: null },
    activeTab: { type: String, default: "chat" }
  },
  emits: [
    "add-room",
    "change-tab",
    "delete-message",
    "edit-message",
    "fetch-messages",
    "fetch-more-rooms",
    "limit-size-exceeded",
    "menu-action-handler",
    "message-action-handler",
    "open-file",
    "open-user-tag",
    "rename-room",
    "room-action-handler",
    "room-info",
    "send-message",
    "send-message-reaction",
    "show-reply-message",
    "textarea-action-handler",
    "toggle-rooms-list",
    "typing-message"
  ],
  data() {
    return {
      room: {},
      loadingMoreRooms: !1,
      showRoomsList: !0,
      isMobile: !1
    };
  },
  computed: {
    t() {
      return {
        ...tn,
        ...this.textMessages
      };
    },
    cssVars() {
      const e = sn[this.theme], s = {};
      return Object.keys(e).forEach((t) => {
        s[t] = {
          ...e[t],
          ...this.styles[t] || {}
        };
      }), on(s);
    },
    orderedRooms() {
      return this.rooms.slice().sort((e, s) => {
        const t = e.index || 0, r = s.index || 0;
        return t > r ? -1 : r > t ? 1 : 0;
      });
    }
  },
  watch: {
    rooms: {
      // Vue 2 fired array watchers on push/splice; deep: 1 keeps that without watching changes inside items.
      deep: 1,
      immediate: !0,
      handler(e, s) {
        if ((!e[0] || !e.find((t) => t.roomId === this.room.roomId)) && (this.showRoomsList = !0), !this.loadingMoreRooms && this.loadFirstRoom && e[0] && (!s || e.length !== s.length))
          if (this.roomId) {
            const t = e.find((r) => r.roomId === this.roomId);
            this.fetchRoom({ room: t });
          } else !this.isMobile || this.singleRoom ? this.fetchRoom({ room: this.orderedRooms[0] }) : this.showRoomsList = !0;
      }
    },
    loadingRooms(e) {
      e && (this.room = {});
    },
    roomId: {
      immediate: !0,
      handler(e, s) {
        if (e && !this.loadingRooms && this.rooms.length) {
          const t = this.rooms.find((r) => r.roomId === e);
          this.fetchRoom({ room: t });
        } else s && !e && (this.room = {});
      }
    },
    room(e) {
      !e || Object.entries(e).length === 0 || (zr(e), e.users.forEach((s) => {
        Kr(s);
      }));
    },
    newMessage(e) {
      this.messages[e.index] = e.message;
    }
  },
  created() {
    this.updateResponsive(), window.addEventListener("resize", (e) => {
      e.isTrusted && this.updateResponsive();
    });
  },
  methods: {
    /**
     * The parent's listener for an event, or null. Vue 2's $listeners gave this directly; in Vue 3 listeners for
     * declared events live on the component's vnode props (e.g. room-info -> onRoomInfo).
     */
    parentListener(e) {
      const s = "on" + e.split("-").map((t) => t.charAt(0).toUpperCase() + t.slice(1)).join("");
      return (this.$.vnode.props || {})[s] || null;
    },
    updateResponsive() {
      this.isMobile = window.innerWidth < this.responsiveBreakpoint;
    },
    toggleRoomsList() {
      this.showRoomsList = !this.showRoomsList, this.isMobile && (this.room = {}), this.$emit("toggle-rooms-list", { opened: this.showRoomsList });
    },
    fetchRoom({ room: e }) {
      this.room = e, this.fetchMessages({ reset: !0 }), this.isMobile && (this.showRoomsList = !1);
    },
    fetchMoreRooms() {
      this.$emit("fetch-more-rooms");
    },
    roomInfo() {
      this.$emit("room-info", this.room);
    },
    addRoom() {
      this.$emit("add-room");
    },
    fetchMessages(e) {
      this.$emit("fetch-messages", { room: this.room, options: e });
    },
    sendMessage(e) {
      this.$emit("send-message", { ...e, roomId: this.room.roomId });
    },
    editMessage(e) {
      this.$emit("edit-message", { ...e, roomId: this.room.roomId });
    },
    deleteMessage(e) {
      this.$emit("delete-message", { message: e, roomId: this.room.roomId });
    },
    openFile({ message: e, action: s }) {
      this.$emit("open-file", { message: e, action: s });
    },
    limitSizeExceeded() {
      this.$emit("limit-size-exceeded");
    },
    openUserTag({ user: e }) {
      this.$emit("open-user-tag", { user: e });
    },
    menuActionHandler(e) {
      this.$emit("menu-action-handler", {
        action: e,
        roomId: this.room.roomId
      });
    },
    renameRoomActionHandler(e) {
      this.$emit("rename-room", {
        name: e,
        roomId: this.room.roomId
      });
    },
    roomActionHandler({ action: e, roomId: s }) {
      this.$emit("room-action-handler", {
        action: e,
        roomId: s
      });
    },
    messageActionHandler(e) {
      this.$emit("message-action-handler", {
        ...e,
        roomId: this.room.roomId
      });
    },
    sendMessageReaction(e) {
      this.$emit("send-message-reaction", {
        ...e,
        roomId: this.room.roomId
      });
    },
    typingMessage(e) {
      this.$emit("typing-message", {
        message: e,
        roomId: this.room.roomId
      });
    },
    textareaActionHandler(e) {
      this.$emit("textarea-action-handler", {
        message: e,
        roomId: this.room.roomId
      });
    },
    showReplyMessage(e) {
      this.$emit("show-reply-message", e);
    },
    changeTab(e) {
      this.$emit("change-tab", e);
    }
  }
}, an = { class: "vac-chat-container" };
function nn(e, s, t, r, i, o) {
  const l = w("rooms-list"), n = w("room");
  return a(), c("div", {
    class: "vac-card-window",
    style: U([{ height: t.height }, o.cssVars])
  }, [
    d("div", an, [
      t.singleRoom ? h("", !0) : (a(), C(l, {
        key: 0,
        "current-user-id": t.currentUserId,
        rooms: o.orderedRooms,
        "room-types": t.roomTypes,
        "loading-rooms": t.loadingRooms,
        "rooms-loaded": t.roomsLoaded,
        room: i.room,
        "text-messages": o.t,
        "show-rooms-list": i.showRoomsList,
        "text-formatting": t.textFormatting,
        "link-options": t.linkOptions,
        "is-mobile": i.isMobile,
        onFetchRoom: o.fetchRoom,
        onFetchMoreRooms: o.fetchMoreRooms,
        onLoadingMoreRooms: s[0] || (s[0] = (u) => i.loadingMoreRooms = u),
        onAddRoom: o.addRoom,
        onRoomActionHandler: o.roomActionHandler
      }, H({ _: 2 }, [
        L(e.$slots, (u, _) => ({
          name: _,
          fn: M((b) => [
            y(e.$slots, _, N(P(b)))
          ])
        }))
      ]), 1032, ["current-user-id", "rooms", "room-types", "loading-rooms", "rooms-loaded", "room", "text-messages", "show-rooms-list", "text-formatting", "link-options", "is-mobile", "onFetchRoom", "onFetchMoreRooms", "onAddRoom", "onRoomActionHandler"])),
      f(n, {
        "current-user-id": t.currentUserId,
        rooms: t.rooms,
        height: t.height,
        "room-id": i.room.roomId || "",
        "load-first-room": t.loadFirstRoom,
        messages: t.messages,
        "room-message": t.roomMessage,
        "messages-loaded": t.messagesLoaded,
        "message-actions": t.messageActions,
        "show-send-icon": t.showSendIcon,
        "show-files": t.showFiles,
        "show-audio": t.showAudio,
        "show-emojis": t.showEmojis,
        "show-reaction-emojis": t.showReactionEmojis,
        "show-new-messages-divider": t.showNewMessagesDivider,
        "show-footer": t.showFooter,
        "text-messages": o.t,
        "single-room": t.singleRoom,
        "show-rooms-list": i.showRoomsList,
        "text-formatting": t.textFormatting,
        "link-options": t.linkOptions,
        "is-mobile": i.isMobile,
        "loading-rooms": t.loadingRooms,
        "room-info": o.parentListener("room-info"),
        "textarea-action": o.parentListener("textarea-action-handler"),
        "accepted-files": t.acceptedFiles,
        "max-file-size": t.maxFileSize,
        "max-files-sum-size": t.maxFilesSumSize,
        "active-tab": t.activeTab,
        onToggleRoomsList: o.toggleRoomsList,
        onRoomInfo: o.roomInfo,
        onFetchMessages: o.fetchMessages,
        onSendMessage: o.sendMessage,
        onEditMessage: o.editMessage,
        onDeleteMessage: o.deleteMessage,
        onOpenFile: o.openFile,
        onLimitSizeExceeded: o.limitSizeExceeded,
        onOpenUserTag: o.openUserTag,
        onMenuActionHandler: o.menuActionHandler,
        onRenameRoom: o.renameRoomActionHandler,
        onMessageActionHandler: o.messageActionHandler,
        onSendMessageReaction: o.sendMessageReaction,
        onTypingMessage: o.typingMessage,
        onTextareaActionHandler: o.textareaActionHandler,
        onShowReplyMessage: o.showReplyMessage,
        onChangeTab: o.changeTab
      }, H({ _: 2 }, [
        L(e.$slots, (u, _) => ({
          name: _,
          fn: M((b) => [
            y(e.$slots, _, N(P(b)))
          ])
        }))
      ]), 1032, ["current-user-id", "rooms", "height", "room-id", "load-first-room", "messages", "room-message", "messages-loaded", "message-actions", "show-send-icon", "show-files", "show-audio", "show-emojis", "show-reaction-emojis", "show-new-messages-divider", "show-footer", "text-messages", "single-room", "show-rooms-list", "text-formatting", "link-options", "is-mobile", "loading-rooms", "room-info", "textarea-action", "accepted-files", "max-file-size", "max-files-sum-size", "active-tab", "onToggleRoomsList", "onRoomInfo", "onFetchMessages", "onSendMessage", "onEditMessage", "onDeleteMessage", "onOpenFile", "onLimitSizeExceeded", "onOpenUserTag", "onMenuActionHandler", "onRenameRoom", "onMessageActionHandler", "onSendMessageReaction", "onTypingMessage", "onTextareaActionHandler", "onShowReplyMessage", "onChangeTab"])
    ])
  ], 4);
}
const St = /* @__PURE__ */ j(rn, [["render", nn]]);
Object.defineProperty(St, "install", {
  configurable: !1,
  enumerable: !1,
  value(e) {
    e.component("ChatWindow", St);
  }
});
export {
  St as default
};
//# sourceMappingURL=vue-advanced-chat.esm.js.map
