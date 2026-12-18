import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "kulitnusantara-com",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.4",
    "resolved": "0.3.4"
  },
  "model": "store",
  "theme": "default",
  "colorTheme": "green-bliss",
  "colorMode": "dark",
  "site": {
    "name": "kulitnusantara.com",
    "locale": "id",
    "tagline": "Kerajinan kulit asli buatan pengrajin lokal Indonesia.",
    "seo": {
      "title": "Kulit Nusantara — Kerajinan Kulit Asli Pengrajin Lokal",
      "description": "Dompet, sepatu, dan ikat pinggang kulit asli buatan pengrajin lokal. Bahan pilihan, jahitan rapi, dikirim dari Bandung ke seluruh Indonesia.",
      "keywords": [
        "kerajinan kulit",
        "dompet kulit asli",
        "sepatu kulit",
        "ikat pinggang kulit",
        "pengrajin lokal",
        "Kulit Nusantara"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "label": "Beranda",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "kulitnusantara.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Produk",
                "href": "/produk"
              },
              {
                "label": "Keranjang",
                "href": "/keranjang"
              },
              {
                "label": "Checkout",
                "href": "/checkout"
              }
            ]
          }
        },
        "section#hero": {
          "content": {
            "p.eyebrow": {
              "content": "Kerajinan kulit asli"
            },
            "h1.title": {
              "content": "Kulit asli, karya tangan pengrajin Nusantara"
            },
            "p.description": {
              "content": "Kulit Nusantara menghadirkan dompet, sepatu, dan ikat pinggang kulit asli yang dikerjakan langsung oleh pengrajin lokal. Bahan pilihan, jahitan rapi, dan bentuk yang awet dipakai setiap hari."
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": ""
              }
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "/produk"
                  },
                  "content": "Lihat koleksi"
                }
              }
            }
          }
        },
        "section#benefits": {
          "content": {
            "p.eyebrow": {
              "content": "Kenapa Kulit Nusantara"
            },
            "div#benefits": {
              "builder": "carousel",
              "isRoot": true,
              "config": {
                "animation": "slide"
              },
              "content": [
                {
                  "title": "Kulit asli pilihan",
                  "desc": "Kami memilih kulit berkualitas dari penyamakan terpercaya agar setiap produk kuat, nyaman, dan menua dengan indah.",
                  "image": ""
                },
                {
                  "title": "Dikerjakan tangan pengrajin lokal",
                  "desc": "Setiap dompet, sepatu, dan ikat pinggang dijahit dan dirapikan oleh pengrajin berpengalaman, bukan produksi massal.",
                  "image": ""
                },
                {
                  "title": "Jahitan rapi dan awet",
                  "desc": "Detail jahitan dan potongan kami periksa satu per satu supaya produk siap menemani aktivitas harian Anda bertahun-tahun.",
                  "image": ""
                },
                {
                  "title": "Dikirim dari Bandung",
                  "desc": "Pesanan Anda dikemas dengan aman dari Jl. Braga, Bandung, dan dikirim ke seluruh Indonesia.",
                  "image": ""
                }
              ]
            }
          }
        },
        "section#faq": {
          "content": {
            "h2.title": {
              "content": "Pertanyaan yang sering diajukan"
            },
            "div#faq": {
              "builder": "accordion",
              "isRoot": true,
              "config": {
                "appearance": "compact",
                "autoClose": true
              },
              "content": [
                {
                  "title": "Apakah semua produk benar-benar kulit asli?",
                  "description": "Ya, seluruh dompet, sepatu, dan ikat pinggang kami dibuat dari kulit asli. Kami menyebutkan jenis kulit pada tiap produk agar Anda bisa memilih sesuai kebutuhan."
                },
                {
                  "title": "Bagaimana cara merawat produk kulit?",
                  "description": "Cukup bersihkan dengan kain kering atau sedikit lembap, hindari terendam air, dan simpan di tempat kering. Beri pelembap kulit secara berkala agar tetap lentur."
                },
                {
                  "title": "Berapa lama pesanan sampai?",
                  "description": "Pesanan diproses setelah pembayaran terkonfirmasi, lalu dikirim dari Bandung. Estimasi pengiriman tergantung layanan kurir dan kota tujuan Anda."
                },
                {
                  "title": "Bisakah memesan dalam jumlah banyak atau desain khusus?",
                  "description": "Bisa. Untuk pesanan jumlah banyak, sablon, atau ukuran khusus, silakan hubungi kami di halo@kulitnusantara.com agar bisa kami bantu rencanakan."
                }
              ]
            }
          }
        },
        "section#cta": {
          "content": {
            "h2.title": {
              "content": "Siap memiliki produk kulit asli?"
            },
            "p.description": {
              "content": "Jelajahi koleksi dompet, sepatu, dan ikat pinggang kami, lalu pilih yang paling cocok untuk Anda atau untuk hadiah orang terdekat."
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "/produk"
                  },
                  "content": "Mulai belanja"
                }
              }
            }
          }
        }
      },
      "modules": [
        "animations",
        "http"
      ]
    },
    {
      "id": "catalog",
      "route": "/produk",
      "label": "Produk",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "kulitnusantara.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Produk",
                "href": "/produk"
              },
              {
                "label": "Keranjang",
                "href": "/keranjang"
              },
              {
                "label": "Checkout",
                "href": "/checkout"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {},
            {}
          ]
        },
        "div#products": {
          "builder": "product-card-grid",
          "isRoot": true,
          "content": [
            {
              "id": "dompet-braga",
              "title": "Dompet Braga",
              "price": "185000",
              "category": "Dompet",
              "description": "Dompet kulit sapi asli, jahitan tangan.",
              "imageUrl": "https://picsum.photos/seed/dompet/600/600"
            },
            {
              "id": "sepatu-priangan",
              "title": "Sepatu Priangan",
              "price": "420000",
              "category": "Sepatu",
              "description": "Sepatu kulit dengan sol karet.",
              "imageUrl": "https://picsum.photos/seed/sepatu/600/600"
            }
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "product",
      "route": "/produk/:id",
      "label": "Detail Produk",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "kulitnusantara.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Produk",
                "href": "/produk"
              },
              {
                "label": "Keranjang",
                "href": "/keranjang"
              },
              {
                "label": "Checkout",
                "href": "/checkout"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {},
            {}
          ]
        },
        "div#product": {
          "builder": "product-detail",
          "isRoot": true,
          "content": [
            {},
            {},
            {}
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "cart",
      "route": "/keranjang",
      "label": "Keranjang",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "kulitnusantara.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Produk",
                "href": "/produk"
              },
              {
                "label": "Keranjang",
                "href": "/keranjang"
              },
              {
                "label": "Checkout",
                "href": "/checkout"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {},
            {}
          ]
        },
        "div#cart": {
          "builder": "table",
          "isRoot": true,
          "content": [
            {},
            {}
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "checkout",
      "route": "/checkout",
      "label": "Checkout",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "kulitnusantara.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Produk",
                "href": "/produk"
              },
              {
                "label": "Keranjang",
                "href": "/keranjang"
              },
              {
                "label": "Checkout",
                "href": "/checkout"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {},
            {},
            {}
          ]
        },
        "div#checkout": {
          "builder": "form",
          "isRoot": true,
          "content": {
            "config": {
              "id": "checkout",
              "multistep": true,
              "cascading": true,
              "calculation": true
            },
            "schema": []
          }
        }
      },
      "modules": [
        "http"
      ]
    }
  ],
  "data": [
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbxCHQs9uwAytZ5gqgkEug4RscnH_uEirFiOgLURQmzNPMNhsYre-RRMUbJUN30GZVzqtQ/exec",
      "params": {
        "apiKey": "CMSjncmlcPS2uRIETtZLPnFYHRrAGuoOSZ6s"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbxCHQs9uwAytZ5gqgkEug4RscnH_uEirFiOgLURQmzNPMNhsYre-RRMUbJUN30GZVzqtQ/exec",
      "params": {
        "apiKey": "CMSjncmlcPS2uRIETtZLPnFYHRrAGuoOSZ6s"
      }
    },
    {
      "id": "products",
      "sheet": "products",
      "endpoint": "https://script.google.com/macros/s/AKfycbxCHQs9uwAytZ5gqgkEug4RscnH_uEirFiOgLURQmzNPMNhsYre-RRMUbJUN30GZVzqtQ/exec",
      "params": {
        "apiKey": "CMSjncmlcPS2uRIETtZLPnFYHRrAGuoOSZ6s"
      }
    }
  ],
  "wizard": {
    "answers": {
      "web-type": "ecommerce",
      "web-name": "kulitnusantara.com",
      "web-reason": "menjual kerajinan kulit asli buatan pengrajin lokal: dompet, sepatu, dan ikat pinggang",
      "web-author": "Budi Santoso",
      "contact-email": "halo@kulitnusantara.com",
      "contact-company": "Kulit Nusantara",
      "address-jalan": "jl. braga no.14",
      "address-propinsi": "12",
      "address-kota": "171",
      "address-kecamatan": "2037",
      "address-kelurahan": "27380",
      "address-kodepos": "16670",
      "confirmation": true
    },
    "generatedAt": "2026-12-18T23:41:48.847Z"
  }
};

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const value = record[column];
  return value === undefined || value === null ? "" : value;
}

/** Same cache key HttpService._constructCacheKey() builds for a GET query. */
function homepageCacheKey(query) {
  const parts = Object.entries(query || {})
    .filter(([, value]) => value !== undefined && value !== null)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => key + "-" + String(value));
  return (parts.join("|") || "root") + "-get";
}

/**
 * Writes the build-time envelope into localStorage under the key HttpService asks
 * for. Must run BEFORE the HttpService instance is created: its constructor clears
 * the namespace when the expiry marker is missing or stale.
 */
function homepageSeed(seed) {
  if (!seed || !seed.prefix || !Array.isArray(seed.queries)) return;
  try {
    const ttl = (seed.ttlDays || 1) * 24 * 3600 * 1000;
    const now = Date.now();
    const marker = seed.prefix + ":expired-time";
    const known = Number(localStorage.getItem(marker) || 0);
    const fresh = known > now;
    if (!fresh) localStorage.setItem(marker, String(now + ttl));
    const expire = fresh ? known : now + ttl;
    seed.queries.forEach((entry) => {
      const key = seed.prefix + ":" + homepageCacheKey(entry.query);
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, JSON.stringify({ data: entry.envelope, expire }));
    });
  } catch (error) {
    console.warn("[homepage] seed skipped", error);
  }
}

/** The CMS sometimes echoes the header labels as data[0]; never treat that as a node. */
function homepageHeaderRow(row) {
  return String(homepageRow(row, "uid")) === "uid" || String(homepageRow(row, "component")) === "component";
}

function homepageAt(root, path) {
  let current = root;
  for (const segment of path || []) {
    if (current === null || current === undefined) return null;
    current = current[segment];
  }
  return current;
}

/** Patches the AST by uid: text → node.content, imageUrl → attrs.src, item → payload fields. */
function homepageApply(page, plan, rows) {
  const byUid = {};
  (rows || []).forEach((row) => {
    if (homepageHeaderRow(row)) return;
    const uid = String(homepageRow(row, "uid") || "").trim();
    if (uid) byUid[uid] = row;
  });
  (plan || []).forEach((entry) => {
    const row = byUid[entry.uid];
    if (!row) return;
    const target = homepageAt(page, entry.path);
    if (!target || typeof target !== "object") return;
    const text = String(homepageRow(row, "text"));
    const image = String(homepageRow(row, "imageUrl"));
    if (entry.kind === "item") {
      const fields = entry.fields || { name: "title", text: "description", image: "image" };
      const name = String(homepageRow(row, "name"));
      if (name !== "" && fields.name) target[fields.name] = name;
      if (text !== "" && fields.text) target[fields.text] = text;
      if (image !== "" && fields.image) target[fields.image] = image;
      return;
    }
    if (text !== "") target.content = text;
    if (image !== "") {
      target.attrs = target.attrs || {};
      target.attrs.src = image;
    }
  });
}

async function homepageHydrate(page, plan, http, query) {
  if (!http || !query || !Array.isArray(plan) || !plan.length) return;
  let payload;
  try {
    payload = await http.get(query);
  } catch (error) {
    console.warn("[homepage]", query.sheetName, error);
    return;
  }
  if (!payload || payload.success === false || !Array.isArray(payload.data)) return;
  // An empty sheet keeps the seed copy: an owner who cleared the sheet has
  // edited the site, it has not broken it.
  homepageApply(page, plan, payload.data);
}

/** Fills one catalogue list node from its Sheet; baked rows stay on failure/empty. */
async function catalogueHydrate(pages, specs, http) {
  if (!http || !Array.isArray(specs)) return;
  for (const spec of specs) {
    let payload;
    try {
      payload = await http.get(spec.query);
    } catch (error) {
      console.warn("[catalogue]", spec.query && spec.query.sheetName, error);
      continue;
    }
    if (!payload || payload.success === false || !Array.isArray(payload.data) || !payload.data.length) continue;
    const page = pages[spec.route];
    const node = page && page[spec.node];
    if (!node || typeof node !== "object") continue;
    node.content = spec.shape === "items" ? { items: payload.data } : spec.shape === "data" ? { data: payload.data } : payload.data;
  }
}


const assets = {
  modules: {
  "@aio-ui/accordion": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/accordion.js"),
  "@aio-ui/animations": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/animations.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/base.js"),
  "@aio-ui/carousel": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/carousel.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/core.js"),
  "@aio-ui/form": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form.js"),
  "@aio-ui/form/calculation-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form/calculation-adapter.js"),
  "@aio-ui/form/cascade-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form/cascade-adapter.js"),
  "@aio-ui/form/multistep-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form/multistep-adapter.js"),
  "@aio-ui/form/validation-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form/validation-adapter.js"),
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/http-service.js"),
  "@aio-ui/input": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/input.js"),
  "@aio-ui/menu": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/menu.js"),
  "@aio-ui/message": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/message.js"),
  "@aio-ui/product": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/product.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/router.js"),
  "@aio-ui/section": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/section.js"),
  "@aio-ui/table": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/table.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("accordion", () => ({ path: "@aio-ui/accordion" }));
registry.register("carousel", () => ({ path: "@aio-ui/carousel" }));
registry.register("form", (data) => { const payload = data?.content ?? data; return { path: "@aio-ui/form", export: "FormBuilder", config: payload?.config, schema: payload?.schema ?? payload, modules: [{ id: "calculation", path: "@aio-ui/form/calculation-adapter", export: "calculationFormAdapter" }, { id: "cascade", path: "@aio-ui/form/cascade-adapter", export: "cascadeFormAdapter" }, { id: "input", path: "@aio-ui/form", export: "inputFormAdapter" }, { id: "message", path: "@aio-ui/message", export: "messageFormAdapter" }, { id: "multistep", path: "@aio-ui/form/multistep-adapter", export: "multistepFormAdapter" }, { id: "validation", path: "@aio-ui/form/validation-adapter", export: "validationFormAdapter" }] }; });
registry.register("menu", () => ({ path: "@aio-ui/menu" }));
registry.register("message", () => ({ path: "@aio-ui/message" }));
registry.register("product-card-grid", () => ({ path: "@aio-ui/product", export: "ProductGridBuilder" }));
registry.register("product-detail", () => ({ path: "@aio-ui/product", export: "ProductDetailBuilder" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));
registry.register("table", () => ({ path: "@aio-ui/table" }));
const HOMEPAGE_SEED = {"prefix":"aio:kulitnusantara-com:0.3.4:2026-12-18T23:41:48.847Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSjncmlcPS2uRIETtZLPnFYHRrAGuoOSZ6s"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"uid":"h-001","component":"menu","name":"menu"},{"uid":"h-002","name":"hero","content":"h-002-c001, h-002-c002, h-002-c003, h-002-c004, h-002-c005"},{"uid":"h-002-c001","name":"eyebrow","text":"Kerajinan kulit asli"},{"uid":"h-002-c002","name":"title","text":"Kulit asli, karya tangan pengrajin Nusantara"},{"uid":"h-002-c003","name":"description","text":"Kulit Nusantara menghadirkan dompet, sepatu, dan ikat pinggang kulit asli yang dikerjakan langsung oleh pengrajin lokal. Bahan pilihan, jahitan rapi, dan bentuk yang awet dipakai setiap hari."},{"uid":"h-002-c004","name":"media"},{"uid":"h-002-c005","name":"actions","content":"h-002-c005-c001"},{"uid":"h-002-c005-c001","name":"action","text":"Lihat koleksi"},{"uid":"h-003","name":"benefits","content":"h-003-c001, h-003-c002"},{"uid":"h-003-c001","name":"eyebrow","text":"Kenapa Kulit Nusantara"},{"uid":"h-003-c002","component":"carousel","name":"benefits","content":"h-003-c002-gc001, h-003-c002-gc002, h-003-c002-gc003, h-003-c002-gc004"},{"uid":"h-003-c002-gc001","component":"carousel","name":"Kulit asli pilihan","text":"Kami memilih kulit berkualitas dari penyamakan terpercaya agar setiap produk kuat, nyaman, dan menua dengan indah."},{"uid":"h-003-c002-gc002","component":"carousel","name":"Dikerjakan tangan pengrajin lokal","text":"Setiap dompet, sepatu, dan ikat pinggang dijahit dan dirapikan oleh pengrajin berpengalaman, bukan produksi massal."},{"uid":"h-003-c002-gc003","component":"carousel","name":"Jahitan rapi dan awet","text":"Detail jahitan dan potongan kami periksa satu per satu supaya produk siap menemani aktivitas harian Anda bertahun-tahun."},{"uid":"h-003-c002-gc004","component":"carousel","name":"Dikirim dari Bandung","text":"Pesanan Anda dikemas dengan aman dari Jl. Braga, Bandung, dan dikirim ke seluruh Indonesia."},{"uid":"h-004","name":"faq","content":"h-004-c001, h-004-c002"},{"uid":"h-004-c001","name":"title","text":"Pertanyaan yang sering diajukan"},{"uid":"h-004-c002","component":"accordion","name":"faq","content":"h-004-c002-gc001, h-004-c002-gc002, h-004-c002-gc003, h-004-c002-gc004"},{"uid":"h-004-c002-gc001","component":"accordion","name":"Apakah semua produk benar-benar kulit asli?","text":"Ya, seluruh dompet, sepatu, dan ikat pinggang kami dibuat dari kulit asli. Kami menyebutkan jenis kulit pada tiap produk agar Anda bisa memilih sesuai kebutuhan."},{"uid":"h-004-c002-gc002","component":"accordion","name":"Bagaimana cara merawat produk kulit?","text":"Cukup bersihkan dengan kain kering atau sedikit lembap, hindari terendam air, dan simpan di tempat kering. Beri pelembap kulit secara berkala agar tetap lentur."},{"uid":"h-004-c002-gc003","component":"accordion","name":"Berapa lama pesanan sampai?","text":"Pesanan diproses setelah pembayaran terkonfirmasi, lalu dikirim dari Bandung. Estimasi pengiriman tergantung layanan kurir dan kota tujuan Anda."},{"uid":"h-004-c002-gc004","component":"accordion","name":"Bisakah memesan dalam jumlah banyak atau desain khusus?","text":"Bisa. Untuk pesanan jumlah banyak, sablon, atau ukuran khusus, silakan hubungi kami di halo@kulitnusantara.com agar bisa kami bantu rencanakan."},{"uid":"h-005","name":"cta","content":"h-005-c001, h-005-c002, h-005-c003"},{"uid":"h-005-c001","name":"title","text":"Siap memiliki produk kulit asli?"},{"uid":"h-005-c002","name":"description","text":"Jelajahi koleksi dompet, sepatu, dan ikat pinggang kami, lalu pilih yang paling cocok untuk Anda atau untuk hadiah orang terdekat."},{"uid":"h-005-c003","name":"actions","content":"h-005-c003-c001"},{"uid":"h-005-c003-c001","name":"action","text":"Mulai belanja"}],"fields":[{"title":"uid","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"content","type":"textarea"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":27,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}},{"query":{"sheetName":"products","limit":100,"apiKey":"CMSjncmlcPS2uRIETtZLPnFYHRrAGuoOSZ6s"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"id":"dompet-braga","title":"Dompet Braga","price":"185000","category":"Dompet","description":"Dompet kulit sapi asli, jahitan tangan.","imageUrl":"https://picsum.photos/seed/dompet/600/600"},{"id":"sepatu-priangan","title":"Sepatu Priangan","price":"420000","category":"Sepatu","description":"Sepatu kulit dengan sol karet.","imageUrl":"https://picsum.photos/seed/sepatu/600/600"}],"fields":[{"title":"id","type":"text"},{"title":"title","type":"text"},{"title":"price","type":"number"},{"title":"category","type":"text"},{"title":"description","type":"textarea"},{"title":"imageUrl","type":"url"}],"meta":{"totalItems":2,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:kulitnusantara-com:0.3.4:2026-12-18T23:41:48.847Z";
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSjncmlcPS2uRIETtZLPnFYHRrAGuoOSZ6s"};
const CATALOGUE_PLAN = {"route":"produk","node":"div#products","shape":"list","query":{"sheetName":"products","limit":100,"apiKey":"CMSjncmlcPS2uRIETtZLPnFYHRrAGuoOSZ6s"}};
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });
const DETAIL_PLAN = {"route":"produk","node":"div#products","page":"/produk/:id","detail":"div#product","shape":"record","key":"id","open":"config"};

/** A page's hash route: its path without slashes ('/produk' to 'produk'); home falls back to its id. */
const pageRoute = (page) => (String(page.route || "").split("/").filter(Boolean).join("/") || page.id).toLowerCase();
// A template page ('/produk/:id') is cloned per record at runtime and never answers a route on
// its own, so it stays out of the page map; every other key is the router's normalised form.
const pages = Object.fromEntries(
  PRESET.pages.filter((page) => !pageRoute(page).includes(":")).map((page) => [pageRoute(page), page.content]),
);
// Menu links route through the hash router: the menu builder's default onNavigate reports
// every link as already handled by the host, so its click handler stops before navigating.
const wireMenu = (content) => {
  const menu = content && content["div#menu"];
  if (menu && menu.builder === "menu") menu.config = Object.assign({}, menu.config, { onNavigate: () => false });
};
PRESET.pages.forEach((page) => wireMenu(page.content));

/**
 * The home page AST is already straight data in PRESET. The cache is seeded
 * first, so the read is a hit until TTL; a slow or failed source keeps the seed
 * copy embedded in the AST. Rows patch nodes by uid (no marker attributes).
 */
const HOMEPAGE_PAGE_ID = "home";
const homepagePlan = [
  {
    "uid": "h-001",
    "path": [
      "div#menu"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002",
    "path": [
      "section#hero"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c001",
    "path": [
      "section#hero",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c002",
    "path": [
      "section#hero",
      "content",
      "h1.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c003",
    "path": [
      "section#hero",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c004",
    "path": [
      "section#hero",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c005",
    "path": [
      "section#hero",
      "content",
      "div.actions"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c005-c001",
    "path": [
      "section#hero",
      "content",
      "div.actions",
      "content",
      "a.action"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003",
    "path": [
      "section#benefits"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c001",
    "path": [
      "section#benefits",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002-gc001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-003-c002-gc002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-003-c002-gc003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-003-c002-gc004",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "uid": "h-004",
    "path": [
      "section#faq"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c001",
    "path": [
      "section#faq",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002",
    "path": [
      "section#faq",
      "content",
      "div#faq"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-gc001",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "uid": "h-004-c002-gc002",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      1
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "uid": "h-004-c002-gc003",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      2
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "uid": "h-004-c002-gc004",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      3
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "uid": "h-005",
    "path": [
      "section#cta"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c001",
    "path": [
      "section#cta",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c002",
    "path": [
      "section#cta",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c003",
    "path": [
      "section#cta",
      "content",
      "div.actions"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c003-c001",
    "path": [
      "section#cta",
      "content",
      "div.actions",
      "content",
      "a.action"
    ],
    "kind": "node"
  }
];
const homepageReady = homepageHydrate(pages[HOMEPAGE_PAGE_ID], homepagePlan, httpService, HOMEPAGE_QUERY);
const catalogueReady = catalogueHydrate(pages, CATALOGUE_PLAN, httpService);


/**
 * One page definition per route. A node's "builder" names the component the node IS —
 * it is not a dependency list, and a component mounted from an onCreated hook is
 * invisible to a content walk, so each page declares what it needs in "requires".
 * The page tree itself stays in source.pages; the definition owns the route contract.
 */
const pageDefinitions = [
  {
    "route": "home",
    "requires": [
      "accordion",
      "carousel",
      "menu"
    ]
  },
  {
    "route": "produk",
    "requires": [
      "menu",
      "product-card-grid",
      "section"
    ]
  },
  {
    "route": "produk/:id",
    "requires": [
      "menu",
      "product-detail",
      "section"
    ]
  },
  {
    "route": "keranjang",
    "requires": [
      "menu",
      "section",
      "table"
    ]
  },
  {
    "route": "checkout",
    "requires": [
      "form",
      "menu",
      "section"
    ]
  }
];

/**
 * A node carrying a builder name is either the component itself or a host box.
 *
 * Default: the component OWNS the element. The renderer builds the root for
 * isRoot: true and moves the key's id/classes/attrs onto it, so a generated page
 * carries no empty wrapper div per block. This is the same shape AioApp emits for
 * a page block.
 *
 * isRoot: false asks for a host: the renderer creates the key's element and the
 * bridge below mounts the component inside it. An onCreated hook also keeps the
 * host, because the hook was handed that element and owns its mount.
 */
function mount(owner) {
  if (Array.isArray(owner)) { owner.forEach(mount); return; }
  if (!owner || typeof owner !== "object") return;
  if (typeof owner.builder === "string") {
    if (owner.isRoot !== false && typeof owner.onCreated !== "function") {
      owner.isRoot = true;
      mount(owner.content);
      return;
    }
    const name = owner.builder;
    const host = owner.onCreated;
    owner.onCreated = (el, render, build) => {
      if (typeof host === "function") host(el, render, build);
      const child = build(name, owner);
      if (child && child !== el && !el.contains(child)) el.appendChild(child);
    };
    return;
  }
  for (const value of Object.values(owner)) mount(value);
}
PRESET.pages.forEach((page) => mount(page.content));

class SiteRouter extends HashRouter {
  parseUrlHash() {
    const [path, query] = window.location.hash.split("?");
    const theme = new URLSearchParams(query || "").get("theme")
      || this._normalizeTheme(localStorage.getItem("active_theme")) || this.currentThemeId || "default";
    const route = this._path(path);
    if (!route) return this.redirect(this.defaultRoute, theme);
    if (!pages[route]) return this._miss(route, theme);
    this.currentThemeId = theme;
    localStorage.setItem("active_theme", theme);
    return { route, theme, fragment: "" };
  }

  navigate(routeId, themeId, fragmentId = "") {
    const route = this._path(routeId);
    const theme = this._normalizeTheme(themeId) || this.currentThemeId || "default";
    if (!pages[route]) return this._miss(route, theme);
    const state = { route, theme, fragment: String(fragmentId || "").replace(/^#/, "") };
    this.currentThemeId = theme;
    localStorage.setItem("active_theme", theme);
    window.history.pushState(null, "", this._buildHash(state));
    this.onRouteChanged(state);
  }

  /** Hash path → route key; lower case, as AioApp normalises every route key. */
  _path(value) {
    const raw = String(value || "").trim().replace(/^#/, "");
    let decoded = raw;
    try { decoded = decodeURIComponent(raw); } catch (error) { /* keep the raw path */ }
    return decoded.split("/").filter(Boolean).join("/").toLowerCase();
  }

  /** Unknown route: a stale detail link lands on its list, a bare anchor scrolls the default page. */
  _miss(route, theme) {
    const base = route.split("/")[0];
    const target = route.includes("/") && pages[base] ? base : this.defaultRoute;
    return this.redirect(target, theme, route.includes("/") ? "" : route);
  }
}

/** The article builder reads fields the Sheet headers spell differently. */
function detailRecord(row, id) {
  return Object.assign({}, row, {
    slug: row.slug || id,
    thumbnail: row.thumbnail || row.imageUrl || "",
    largeCover: row.largeCover || row.imageUrl || "",
    body: row.body || row.description || "",
  });
}

function detailPages(pages, preset, plan) {
  if (!plan) return;
  const list = pages[plan.route];
  const node = list && list[plan.node];
  if (!node) return;
  const rows = Array.isArray(node.content) ? node.content : (node.content && (node.content.data || node.content.items)) || [];
  if (!Array.isArray(rows) || !rows.length) return;
  const template = (preset.pages || []).find((page) => page.route === plan.page);
  if (!template) return;
  if (plan.open === "actions") {
    const id = String(plan.node || "").split("#")[1];
    const styleId = "bridge-actions-" + id;
    if (id && !document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      // The grid paints its caption over the item, so the action row needs to sit above it.
      style.textContent = "#" + id + " .item .actions { position: relative; z-index: 2; }";
      document.head.appendChild(style);
    }
  }
  if (plan.open === "config") {
    node.config = Object.assign({}, node.config, {
      onOpen: (record) => {
        location.hash = "/" + plan.route + "/" + encodeURIComponent(String((record && record[plan.key]) || ""));
      },
    });
  }
  rows.forEach((row) => {
    const id = String((row && (row[plan.key] || row.id)) || "").trim();
    if (!id) return;
    // The article builder reads fields the Sheet headers spell differently, and the list row is
    // where it reads: the aliases go on the row the emitted app owns, never back to the Sheet.
    if (plan.shape === "data") {
      row.slug = row.slug || id;
      row.thumbnail = row.thumbnail || row.imageUrl || "";
    }
    const content = JSON.parse(JSON.stringify(template.content));
    const target = content[plan.detail];
    if (!target) return;
    if (plan.shape === "record") {
      target.content = Object.assign({}, row);
      target.config = Object.assign({}, target.config, { onBack: () => { location.hash = "/" + plan.route; } });
    } else {
      target.content = { data: [detailRecord(row, id)] };
      target.config = Object.assign({}, target.config, { initialView: "detail", initialSlug: id, recommendation: 0 });
    }
    wireMenu(content);
    pages[plan.route + "/" + id.toLowerCase()] = content;
    if (plan.open === "actions" && !row.actions) {
      const href = "/" + plan.route + "/" + encodeURIComponent(id);
      row.actions = [{
        label: "Detail",
        href,
        // The grid opens its lightbox from the item's own click; this stops the bubble so the
        // route change is the only thing that happens.
        onClick: (event) => { event.preventDefault(); event.stopPropagation(); location.hash = href; },
      }];
    }
  });
  // product-card-grid writes '/' + imageUrl, so a scheme would become '/https://…'. The list
  // rows get the scheme stripped ('//host/…' is already absolute); the detail copy keeps the URL.
  if (plan.open === "config" && Array.isArray(node.content)) {
    node.content = node.content.map((row) => Object.assign({}, row, {
      imageUrl: String((row && row.imageUrl) || "").replace(/^https?:/i, ""),
    }));
  }
}

/**
 * One preload pass before the first paint.
 *
 * The registry skips a component that is already loading, so two routes rendering
 * close together can build the second route before the first preload resolves — a
 * form then arrives with no modules. The preset already names every word a page
 * needs, so load that closed set once, in one call, before any route renders.
 */
const requiredComponents = [...new Set(pageDefinitions.flatMap((definition) => definition.requires))];
await registry.load(requiredComponents);
await homepageReady;
await catalogueReady;
detailPages(pages, PRESET, DETAIL_PLAN);

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0] ? pageRoute(PRESET.pages[0]) : undefined,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(SiteRouter)
  .registerModule(DOMRenderer)
  .registerModule(httpService)
  .registerModule(AnimationsService);

document.addEventListener("click", (event) => {
  const target = event.target;
  const anchor = target instanceof Element ? target.closest("a[href]") : null;
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  location.hash = href;
});

await app.render();
