import { useEffect } from "preact/hooks";
import { useLocation } from "preact-iso";

const pages = new Map([
  [
    "/",
    [
      "Josh Holman | Open-source Developer",
      "Meet Josh Holman, an open-source developer, RF tester and graduate student at CSU Fullerton.",
    ],
  ],
  [
    "/about",
    [
      "About Josh Holman",
      "Read about Josh Holman's background, education, and work with the ACM chapter at CSU Fullerton.",
    ],
  ],
  [
    "/portfolio",
    [
      "Project Portfolio | Josh Holman",
      "Explore Josh Holman's software projects, open-source contributions and development experience.",
    ],
  ],
  [
    "/resume",
    [
      "Résumé | Josh Holman",
      "View Josh Holman's education, technical skills and work experience or download his résumé as a PDF.",
    ],
  ],
  [
    "/tutoring",
    [
      "Math and Coding Tutoring | Josh Holman",
      "Contact Josh Holman for tutoring in programming, Linux, web development and K–12 math through calculus.",
    ],
  ],
]);

export function pageHead(path: string) {
  const page = pages.get(path);
  const [title, description] = page ?? [
    "Page Not Found | Josh Holman",
    "This page could not be found.",
  ];
  const url = `https://www.jolman.me${path}`;
  const elements = [
    { type: "meta", props: { name: "description", content: description } },
    ...(page
      ? [
          { type: "link", props: { rel: "canonical", href: url } },
          ...Object.entries({
            "og:title": title,
            "og:description": description,
            "og:url": url,
            "og:type": "website",
            "og:image": "https://www.jolman.me/android-chrome-512x512.png",
          }).map(([property, content]) => ({
            type: "meta",
            props: { property, content },
          })),
        ]
      : [{ type: "meta", props: { name: "robots", content: "noindex" } }]),
  ];
  return { title, elements: new Set(elements) };
}

// Replace only the tags owned by this site when the router changes pages.
export function Metadata() {
  const { path } = useLocation();
  useEffect(() => {
    const { title, elements } = pageHead(path);
    document.title = title;
    for (const node of document.head.querySelectorAll(
      'meta[name="description"], meta[name="robots"], meta[property^="og:"], link[rel="canonical"]',
    ))
      node.remove();
    for (const { type, props } of elements) {
      const node = document.createElement(type);
      for (const [key, value] of Object.entries(props))
        node.setAttribute(key, value);
      document.head.append(node);
    }
  }, [path]);
  return null;
}
