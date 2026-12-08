import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
  DEFAULT_DESCRIPTION,
  SITE_URL,
  fullTitle as buildTitle,
} from "../data/pages.js";

function setMeta(attribute, key, value) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", value);
}

// Sets the tab title, description, link-preview text and canonical URL
// for the current page, so each page reads correctly in search results.
export default function useDocumentTitle(title, description = DEFAULT_DESCRIPTION) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = buildTitle(title);
    // Pages live in folders on GitHub Pages, so their real address ends in "/".
    const url = `${SITE_URL}${pathname.replace(/\/?$/, "/")}`;

    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);

    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);
  }, [title, description, pathname]);
}
