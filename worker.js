
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/home") {
      url.pathname = "/home.html";
    }

    if (url.pathname === "/index") {
      url.pathname = "/index.html";
    }

    return env.ASSETS.fetch(new Request(url, request));
  }
};

