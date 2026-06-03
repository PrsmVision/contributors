// src/components/contributorProfiles.ts
var contributors = {
  lyr: {
    displayName: "Lyreon",
    avatar: "/PrismaVision/static/contributors/lyr.png",
    catchphrase: "A Historia de todas as Sociedades ate aqui \xE9 a de um lobby de CoD."
  },
  gman: {
    displayName: "G-Man",
    avatar: "/PrismaVision/static/contributors/gman.png",
    catchphrase: "ImmSims ou nada. Mas como \xE9 nicho, acho que d\xE1 pra variar"
  },
  klawz: {
    displayName: "Klawz",
    avatar: "/PrismaVision/static/contributors/klawz.png",
    catchphrase: "Cyka!"
  }
};

// src/components/Contributors.tsx
import { jsx, jsxs } from "preact/jsx-runtime";
var Contributors = (props) => {
  if (!props?.fileData) return null;
  const { fileData, allFiles } = props;
  const raw = fileData?.frontmatter?.contributors;
  if (!raw) return null;
  const keys = Array.isArray(raw) ? raw : [raw];
  return /* @__PURE__ */ jsx("div", { class: "contributors popover-hint", children: keys.map((key) => {
    const profile = contributors[key];
    if (!profile) return null;
    const count = allFiles.filter((f) => {
      const c = f.frontmatter?.contributors;
      if (!c) return false;
      return Array.isArray(c) ? c.includes(key) : c === key;
    }).length;
    return /* @__PURE__ */ jsxs("div", { class: "contributor-card", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: profile.avatar,
          alt: profile.displayName,
          class: "contributor-avatar"
        }
      ),
      /* @__PURE__ */ jsxs("div", { class: "contributor-info", children: [
        /* @__PURE__ */ jsxs("div", { class: "contributor-top", children: [
          /* @__PURE__ */ jsx("span", { class: "contributor-name", children: profile.displayName }),
          /* @__PURE__ */ jsxs("span", { class: "contributor-count", children: [
            count,
            " ",
            count === 1 ? "artigo" : "artigos"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("span", { class: "contributor-catchphrase", title: profile.catchphrase, children: [
          '"',
          profile.catchphrase,
          '"'
        ] })
      ] })
    ] }, key);
  }) });
};
Contributors.css = `
  .contributors {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0.5rem 0;
  }

  .contributor-card {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    background: var(--highlight);
    border-radius: 10px;
    padding: 0.4rem 0.8rem 0.4rem 0.4rem;
    max-width: 220px;
  }

  .contributor-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    object-fit: cover;
    flex-shrink: 0;
  }

  .contributor-info {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    min-width: 0;
  }

  .contributor-top {
    display: flex;
    align-items: baseline;
    gap: 0.4rem;
  }

  .contributor-name {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--dark);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .contributor-count {
    font-size: 0.7rem;
    color: var(--gray);
    white-space: nowrap;
  }

  .contributor-catchphrase {
    font-size: 0.72rem;
    color: var(--darkgray);
    font-style: italic;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    cursor: help;
  }
`;
var Contributors_default = (() => Contributors);
export {
  Contributors_default as Contributors,
  contributors
};
//# sourceMappingURL=index.js.map