import { useEffect } from "react";

const SITE_NAME = "Dhruv Jha";

// Sets the browser tab title for the current page.
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Engineering, product and experiments`;
  }, [title]);
}
