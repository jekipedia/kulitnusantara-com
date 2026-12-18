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
  "colorTheme": "gum",
  "site": {
    "name": "kulitnusantara.com",
    "locale": "id",
    "tagline": "Kerajinan kulit asli buatan pengrajin lokal Bandung.",
    "seo": {
      "title": "Kulit Nusantara - Kerajinan Kulit Asli Bandung",
      "description": "Dompet, sepatu, dan ikat pinggang kulit asli buatan pengrajin lokal Bandung. Jahitan rapi, bahan pilihan, harga wajar.",
      "keywords": [
        "kerajinan kulit",
        "kulit asli",
        "dompet kulit",
        "sepatu kulit",
        "ikat pinggang kulit",
        "Bandung"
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
                "label": "Detail Produk",
                "href": "/produk/:id"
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
              "content": "Kerajinan kulit asli - Bandung"
            },
            "h1.title": {
              "content": "Kerajinan Kulit Asli Buatan Pengrajin Lokal"
            },
            "p.description": {
              "content": "Kulit Nusantara menghadirkan dompet, sepatu, dan ikat pinggang kulit asli yang dikerjakan dengan teliti oleh pengrajin Bandung. Bahan pilihan, jahitan kuat, dan karakter yang makin indah seiring waktu."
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
                  "content": "Belanja Sekarang"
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
                  "title": "Kulit Asli Pilihan",
                  "desc": "Kami memakai kulit sapi asli dengan ketebalan dan tekstur yang dipilih satu per satu, bukan kulit sintetis.",
                  "image": ""
                },
                {
                  "title": "Buatan Pengrajin Lokal",
                  "desc": "Setiap produk dikerjakan oleh pengrajin di Bandung dengan teknik turun-temurun dan jahitan tangan yang rapi.",
                  "image": ""
                },
                {
                  "title": "Dirancang untuk Sehari-hari",
                  "desc": "Dompet, sepatu, dan ikat pinggang kami dibuat kuat, nyaman, dan fungsional tanpa mengikuti tren sesaat.",
                  "image": ""
                },
                {
                  "title": "Harga Wajar, Kualitas Terjaga",
                  "desc": "Kami memangkas perantara agar Anda mendapat kulit asli berkualitas dengan harga yang adil bagi pengrajin.",
                  "image": ""
                }
              ]
            }
          }
        },
        "section#faq": {
          "content": {
            "h2.title": {
              "content": "Pertanyaan yang Sering Diajukan"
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
                  "title": "Apakah semua produk menggunakan kulit asli?",
                  "description": "Ya. Kami hanya menjual produk berbahan kulit sapi asli. Kami memilih kulit dengan tekstur dan ketebalan yang sesuai untuk setiap jenis produk."
                },
                {
                  "title": "Berapa lama pengiriman pesanan?",
                  "description": "Pesanan diproses dalam 1-2 hari kerja. Pengiriman dikirim dari Bandung ke seluruh Indonesia dan biasanya tiba dalam 2-5 hari kerja tergantung lokasi."
                },
                {
                  "title": "Apakah bisa pesan dalam jumlah banyak?",
                  "description": "Bisa. Untuk pesanan keluarga, korporat, atau suvenir, hubungi kami melalui halo@kulitnusantara.com agar kami dapat menyesuaikan jumlah dan desain."
                },
                {
                  "title": "Bagaimana cara merawat produk kulit?",
                  "description": "Cukup lap dengan kain lembut setelah dipakai dan oleskan pelembap kulit secara berkala. Jauhkan produk dari paparan air dan panas berlebih agar tetap awet."
                },
                {
                  "title": "Apakah ukuran sepatu dan ikat pinggang bisa disesuaikan?",
                  "description": "Kami menyediakan beberapa ukuran standar. Untuk ukuran khusus, silakan hubungi kami dan pengrajin akan menyesuaikan dengan ukuran Anda."
                }
              ]
            }
          }
        },
        "section#cta": {
          "content": {
            "h2.title": {
              "content": "Siap memiliki kulit asli buatan pengrajin lokal?"
            },
            "p.description": {
              "content": "Kunjungi toko kami di Jl. Braga No. 14, Bandung, atau belanja online dan kami kirimkan ke seluruh Indonesia."
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "/produk"
                  },
                  "content": "Lihat Koleksi"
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
                "label": "Detail Produk",
                "href": "/produk/:id"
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
            {
              "title": "Koleksi Kulit Nusantara",
              "description": "Pilih dompet, sepatu, atau ikat pinggang yang dikerjakan langsung oleh pengrajin lokal Bandung. Setiap produk dibuat dari kulit sapi asli dengan jahitan yang kuat dan detail yang rapi."
            }
          ]
        },
        "div#products": {
          "builder": "product-card-grid",
          "isRoot": true,
          "content": [
            {
              "name": "Dompet Kulit Asli Braga",
              "description": "Dompet lipat dua dari kulit sapi asli dengan jahitan tangan, enam slot kartu, dan ruang uang kertas yang lapang.",
              "price": "Rp 245.000",
              "image": ""
            },
            {
              "name": "Sepatu Kulit Asli Bandung",
              "description": "Sepatu derby kulit asli dengan sol karet anti-selip, nyaman dipakai untuk kerja maupun acara santai.",
              "price": "Rp 785.000",
              "image": ""
            },
            {
              "name": "Ikat Pinggang Kulit Asli",
              "description": "Ikat pinggang kulit sapi tebal 3,5 cm dengan gesper kuningan, tersedia beberapa lubang untuk penyesuaian ukuran.",
              "price": "Rp 185.000",
              "image": ""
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
                "label": "Detail Produk",
                "href": "/produk/:id"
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
            {
              "title": "Detail Produk",
              "description": "Setiap produk Kulit Nusantara dibuat dengan tangan oleh pengrajin lokal. Warna dan tekstur kulit asli dapat sedikit berbeda untuk setiap potong, menjadikannya unik."
            }
          ]
        },
        "div#product": {
          "builder": "product-detail",
          "isRoot": true,
          "content": [
            {
              "name": "Dompet Kulit Asli Braga",
              "description": "Dompet lipat dua ini dibuat dari kulit sapi asli pilihan dan dijahit tangan untuk daya tahan maksimal. Dilengkapi enam slot kartu, dua ruang uang kertas, dan satu kantong koin berzipper. Pilihan tepat untuk penggunaan harian.",
              "price": "Rp 245.000",
              "image": ""
            }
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
                "label": "Detail Produk",
                "href": "/produk/:id"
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
            {
              "title": "Keranjang Belanja",
              "description": "Periksa kembali produk pilihan Anda sebelum melanjutkan ke pembayaran. Pastikan jumlah dan ukuran sudah sesuai."
            }
          ]
        },
        "div#cart": {
          "builder": "table",
          "isRoot": true,
          "content": [
            {
              "title": "Keranjang Anda",
              "description": "Produk yang Anda tambahkan akan tampil di sini. Anda dapat mengubah jumlah atau menghapus produk sebelum melanjutkan checkout."
            }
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
                "label": "Detail Produk",
                "href": "/produk/:id"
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
            {
              "title": "Checkout",
              "description": "Lengkapi nama penerima, alamat pengiriman, dan nomor telepon yang dapat dihubungi. Setelah pesanan diterima, kami akan mengonfirmasi total pembayaran dan waktu pengiriman."
            }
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
      "endpoint": "https://script.google.com/macros/s/AKfycbwgwsUIKeotGYs09O6zpwBQXtkRSencnddvFKs1G09VmuFXf6dafi7_bsWUVe5CcnA1Uw/exec",
      "params": {
        "apiKey": "CMSa1D3B7t-gXpS8CsMrcRL5lg05gIT58vLX"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbwgwsUIKeotGYs09O6zpwBQXtkRSencnddvFKs1G09VmuFXf6dafi7_bsWUVe5CcnA1Uw/exec",
      "params": {
        "apiKey": "CMSa1D3B7t-gXpS8CsMrcRL5lg05gIT58vLX"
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
      "confirmation": true,
      "detail-product": [
        {}
      ]
    },
    "generatedAt": "2026-12-18T00:17:19.293Z"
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
registry.register("product-card-grid", () => ({ path: "@aio-ui/product" }));
registry.register("product-detail", () => ({ path: "@aio-ui/product" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));
registry.register("table", () => ({ path: "@aio-ui/table" }));
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSa1D3B7t-gXpS8CsMrcRL5lg05gIT58vLX"};
const HOMEPAGE_SEED = {"prefix":"aio:kulitnusantara-com:0.3.4:2026-12-18T00:17:19.293Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSa1D3B7t-gXpS8CsMrcRL5lg05gIT58vLX"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"uid":"h-001","component":"menu","name":"menu"},{"uid":"h-002","name":"hero","content":"h-002-c001, h-002-c002, h-002-c003, h-002-c004, h-002-c005"},{"uid":"h-002-c001","name":"eyebrow","text":"Kerajinan kulit asli - Bandung"},{"uid":"h-002-c002","name":"title","text":"Kerajinan Kulit Asli Buatan Pengrajin Lokal"},{"uid":"h-002-c003","name":"description","text":"Kulit Nusantara menghadirkan dompet, sepatu, dan ikat pinggang kulit asli yang dikerjakan dengan teliti oleh pengrajin Bandung. Bahan pilihan, jahitan kuat, dan karakter yang makin indah seiring waktu."},{"uid":"h-002-c004","name":"media"},{"uid":"h-002-c005","name":"actions","content":"h-002-c005-c001"},{"uid":"h-002-c005-c001","name":"action","text":"Belanja Sekarang"},{"uid":"h-003","name":"benefits","content":"h-003-c001, h-003-c002"},{"uid":"h-003-c001","name":"eyebrow","text":"Kenapa Kulit Nusantara"},{"uid":"h-003-c002","component":"carousel","name":"benefits","content":"h-003-c002-gc001, h-003-c002-gc002, h-003-c002-gc003, h-003-c002-gc004"},{"uid":"h-003-c002-gc001","component":"carousel","name":"Kulit Asli Pilihan","text":"Kami memakai kulit sapi asli dengan ketebalan dan tekstur yang dipilih satu per satu, bukan kulit sintetis."},{"uid":"h-003-c002-gc002","component":"carousel","name":"Buatan Pengrajin Lokal","text":"Setiap produk dikerjakan oleh pengrajin di Bandung dengan teknik turun-temurun dan jahitan tangan yang rapi."},{"uid":"h-003-c002-gc003","component":"carousel","name":"Dirancang untuk Sehari-hari","text":"Dompet, sepatu, dan ikat pinggang kami dibuat kuat, nyaman, dan fungsional tanpa mengikuti tren sesaat."},{"uid":"h-003-c002-gc004","component":"carousel","name":"Harga Wajar, Kualitas Terjaga","text":"Kami memangkas perantara agar Anda mendapat kulit asli berkualitas dengan harga yang adil bagi pengrajin."},{"uid":"h-004","name":"faq","content":"h-004-c001, h-004-c002"},{"uid":"h-004-c001","name":"title","text":"Pertanyaan yang Sering Diajukan"},{"uid":"h-004-c002","component":"accordion","name":"faq","content":"h-004-c002-gc001, h-004-c002-gc002, h-004-c002-gc003, h-004-c002-gc004, h-004-c002-gc005"},{"uid":"h-004-c002-gc001","component":"accordion","name":"Apakah semua produk menggunakan kulit asli?","text":"Ya. Kami hanya menjual produk berbahan kulit sapi asli. Kami memilih kulit dengan tekstur dan ketebalan yang sesuai untuk setiap jenis produk."},{"uid":"h-004-c002-gc002","component":"accordion","name":"Berapa lama pengiriman pesanan?","text":"Pesanan diproses dalam 1-2 hari kerja. Pengiriman dikirim dari Bandung ke seluruh Indonesia dan biasanya tiba dalam 2-5 hari kerja tergantung lokasi."},{"uid":"h-004-c002-gc003","component":"accordion","name":"Apakah bisa pesan dalam jumlah banyak?","text":"Bisa. Untuk pesanan keluarga, korporat, atau suvenir, hubungi kami melalui halo@kulitnusantara.com agar kami dapat menyesuaikan jumlah dan desain."},{"uid":"h-004-c002-gc004","component":"accordion","name":"Bagaimana cara merawat produk kulit?","text":"Cukup lap dengan kain lembut setelah dipakai dan oleskan pelembap kulit secara berkala. Jauhkan produk dari paparan air dan panas berlebih agar tetap awet."},{"uid":"h-004-c002-gc005","component":"accordion","name":"Apakah ukuran sepatu dan ikat pinggang bisa disesuaikan?","text":"Kami menyediakan beberapa ukuran standar. Untuk ukuran khusus, silakan hubungi kami dan pengrajin akan menyesuaikan dengan ukuran Anda."},{"uid":"h-005","name":"cta","content":"h-005-c001, h-005-c002, h-005-c003"},{"uid":"h-005-c001","name":"title","text":"Siap memiliki kulit asli buatan pengrajin lokal?"},{"uid":"h-005-c002","name":"description","text":"Kunjungi toko kami di Jl. Braga No. 14, Bandung, atau belanja online dan kami kirimkan ke seluruh Indonesia."},{"uid":"h-005-c003","name":"actions","content":"h-005-c003-c001"},{"uid":"h-005-c003-c001","name":"action","text":"Lihat Koleksi"}],"fields":[{"title":"uid","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"content","type":"textarea"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":28,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:kulitnusantara-com:0.3.4:2026-12-18T00:17:19.293Z";
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });

const pages = Object.fromEntries(PRESET.pages.map((page) => [page.id, page.content]));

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
    "uid": "h-004-c002-gc005",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      4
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
    "route": "catalog",
    "requires": [
      "menu",
      "product-card-grid",
      "section"
    ]
  },
  {
    "route": "product",
    "requires": [
      "menu",
      "product-detail",
      "section"
    ]
  },
  {
    "route": "cart",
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

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0]?.id,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(HashRouter)
  .registerModule(DOMRenderer)
  .registerModule(httpService)
  .registerModule(AnimationsService);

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
