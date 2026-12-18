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
  "site": {
    "name": "kulitnusantara.com",
    "locale": "id",
    "tagline": "Kerajinan kulit asli buatan pengrajin lokal, dari dompet hingga sepatu.",
    "seo": {
      "title": "Kulit Nusantara — Kerajinan Kulit Asli Buatan Pengrajin Lokal",
      "description": "Kulit Nusantara menjual dompet, sepatu, dan ikat pinggang kulit asli buatan pengrajin lokal. Kualitas terjaga, harga wajar.",
      "keywords": [
        "kerajinan kulit",
        "dompet kulit asli",
        "sepatu kulit",
        "ikat pinggang kulit",
        "pengrajin lokal",
        "produk lokal"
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
              "content": "Kerajinan Kulit Asli Nusantara"
            },
            "h1.title": {
              "content": "Kulit Asli, Buatan Tangan Pengrajin Lokal"
            },
            "p.description": {
              "content": "Temukan dompet, sepatu, dan ikat pinggang kulit asli yang dikerjakan dengan teliti oleh pengrajin lokal. Setiap produk punya karakter, kuat dipakai sehari-hari, dan makin indah seiring waktu."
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
                  "content": "Lihat Koleksi"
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
                "animation": true
              },
              "content": [
                {
                  "title": "Kulit Asli Pilihan",
                  "desc": "Kami memilih kulit berkualitas dari penyamakan lokal agar produk awet, lentur, dan nyaman dipakai setiap hari.",
                  "image": ""
                },
                {
                  "title": "Buatan Tangan Pengrajin Lokal",
                  "desc": "Setiap jahitan dikerjakan dengan tangan oleh pengrajin berpengalaman, sehingga tiap potong produk unik dan teliti.",
                  "image": ""
                },
                {
                  "title": "Desain Klasik dan Awet",
                  "desc": "Model sederhana yang tidak lekang waktu, cocok untuk aktivitas harian maupun acara formal.",
                  "image": ""
                },
                {
                  "title": "Harga Adil untuk Semua",
                  "desc": "Kami memberikan harga yang wajar bagi pembeli dan upah yang layak bagi pengrajin yang membuatnya.",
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
                  "title": "Apakah semua produk terbuat dari kulit asli?",
                  "description": "Ya. Kami hanya menjual produk dari kulit asli yang dipilih langsung dari penyamakan lokal, bukan kulit sintetis."
                },
                {
                  "title": "Berapa lama proses pengiriman?",
                  "description": "Pesanan diproses dalam 1–2 hari kerja, lalu dikirim melalui kurir nasional. Estimasi tiba 2–5 hari kerja tergantung lokasi penerima."
                },
                {
                  "title": "Bagaimana cara merawat produk kulit?",
                  "description": "Cukup bersihkan dengan kain lembut dan hindari paparan air berlebih. Oleskan pelembab khusus kulit secara berkala agar tetap lentur dan tidak kering."
                },
                {
                  "title": "Apakah bisa pesan ukuran khusus?",
                  "description": "Bisa. Untuk sepatu dan ikat pinggang, silakan hubungi kami di halo@kulitnusantara.com sebelum memesan agar ukurannya pas."
                },
                {
                  "title": "Metode pembayaran apa yang tersedia?",
                  "description": "Anda dapat membayar melalui transfer bank atau pembayaran daring yang tersedia di halaman checkout."
                }
              ]
            }
          }
        },
        "section#cta": {
          "content": {
            "h2.title": {
              "content": "Siap Memilih Kulit Asli Favoritmu?"
            },
            "p.description": {
              "content": "Jelajahi koleksi dompet, sepatu, dan ikat pinggang kami, atau hubungi pengrajin kami untuk pertanyaan tentang bahan dan ukuran."
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "/produk"
                  },
                  "content": "Mulai Belanja"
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
              "title": "Koleksi Kerajinan Kulit Nusantara",
              "description": "Dompet, sepatu, dan ikat pinggang kulit asli buatan pengrajin lokal. Pilih yang sesuai kebutuhanmu, semuanya dikerjakan dengan jahitan tangan yang rapi."
            }
          ]
        },
        "div#products": {
          "builder": "product-card-grid",
          "isRoot": true,
          "content": [
            {
              "name": "Dompet Kulit Lipat Dua",
              "price": "Rp 185.000",
              "description": "Dompet kulit asli dengan dua lipatan, enam slot kartu, dan jahitan tangan yang kuat.",
              "image": ""
            },
            {
              "name": "Dompet Kulit Panjang",
              "price": "Rp 215.000",
              "description": "Dompet panjang ramping dengan ruang koin dan beberapa kompartemen kartu.",
              "image": ""
            },
            {
              "name": "Sepatu Kulit Oxford Pria",
              "price": "Rp 675.000",
              "description": "Sepatu kulit formal dengan sol karet anti selip, cocok untuk kerja dan acara resmi.",
              "image": ""
            },
            {
              "name": "Sepatu Kulit Casual Wanita",
              "price": "Rp 595.000",
              "description": "Sepatu kulit bergaya santai dengan bantalan lembut untuk pemakaian seharian.",
              "image": ""
            },
            {
              "name": "Ikat Pinggang Kulit Klasik",
              "price": "Rp 165.000",
              "description": "Ikat pinggang kulit asli dengan kepala gesper kuningan, tersedia dalam beberapa ukuran.",
              "image": ""
            },
            {
              "name": "Ikat Pinggang Kulit Anyam",
              "price": "Rp 195.000",
              "description": "Ikat pinggang dengan anyaman tangan yang lentur dan tampil kasual.",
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
              "description": "Kenali bahan, ukuran, dan cara perawatan produk sebelum memesannya."
            }
          ]
        },
        "div#product": {
          "builder": "product-detail",
          "isRoot": true,
          "content": [
            {
              "title": "Kulit Asli Pilihan",
              "description": "Produk dibuat dari kulit asli pilihan yang lentur, kuat, dan nyaman dipakai. Warna dan tekstur alami kulit membuat tiap produk sedikit berbeda."
            },
            {
              "title": "Jahitan Tangan yang Rapi",
              "description": "Setiap jahitan dikerjakan oleh pengrajin lokal berpengalaman sehingga konstruksinya kuat dan tahan lama."
            },
            {
              "title": "Cara Perawatan",
              "description": "Bersihkan dengan kain lembut, hindari air berlebih, dan oleskan pelembab kulit secara berkala agar tetap lentur."
            },
            {
              "title": "Pengiriman dan Kemasan",
              "description": "Produk dibungkus rapi dan aman sebelum dikirim melalui kurir nasional. Pesanan diproses dalam 1–2 hari kerja."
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
              "description": "Periksa kembali produk pilihanmu sebelum melanjutkan ke checkout."
            }
          ]
        },
        "div#cart": {
          "builder": "table",
          "isRoot": true,
          "content": [
            {
              "title": "Cek Ukuran dan Jumlah",
              "description": "Pastikan ukuran sepatu atau panjang ikat pinggang sudah sesuai sebelum menyelesaikan pembayaran."
            },
            {
              "title": "Kode Promo",
              "description": "Punya kode promo? Masukkan di halaman checkout sebelum menyelesaikan pembayaran."
            },
            {
              "title": "Butuh Bantuan?",
              "description": "Hubungi kami di halo@kulitnusantara.com jika ada pertanyaan tentang pesananmu."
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
              "title": "Selesaikan Pesananmu",
              "description": "Lengkapi data penerima dan pilih metode pembayaran. Total belanja akan dihitung sebelum kamu mengonfirmasi pesanan."
            },
            {
              "title": "Konfirmasi dan Pengiriman",
              "description": "Kami mengirim rincian pesanan ke email kamu setelah checkout. Pesanan diproses dalam 1–2 hari kerja lalu dikirim melalui kurir nasional."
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
      "endpoint": "https://script.google.com/macros/s/AKfycbzmMa1eLADZ-2xsHB_TWt8AwOwTKg7G6Lmn4nSI-5crVLtZ3YGcziTJ5S-IkjsZlAYRRg/exec",
      "params": {
        "apiKey": "CMSWtgcSWFmt-Cne59NoEWRApaQa3dVPEi0b"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbzmMa1eLADZ-2xsHB_TWt8AwOwTKg7G6Lmn4nSI-5crVLtZ3YGcziTJ5S-IkjsZlAYRRg/exec",
      "params": {
        "apiKey": "CMSWtgcSWFmt-Cne59NoEWRApaQa3dVPEi0b"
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
    "generatedAt": "2026-12-17T23:58:21.540Z"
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
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSWtgcSWFmt-Cne59NoEWRApaQa3dVPEi0b"};
const HOMEPAGE_SEED = {"prefix":"aio:kulitnusantara-com:0.3.4:2026-12-17T23:58:21.540Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSWtgcSWFmt-Cne59NoEWRApaQa3dVPEi0b"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"uid":"h-001","component":"menu","name":"menu"},{"uid":"h-002","name":"hero","content":"h-002-c001, h-002-c002, h-002-c003, h-002-c004, h-002-c005"},{"uid":"h-002-c001","name":"eyebrow","text":"Kerajinan Kulit Asli Nusantara"},{"uid":"h-002-c002","name":"title","text":"Kulit Asli, Buatan Tangan Pengrajin Lokal"},{"uid":"h-002-c003","name":"description","text":"Temukan dompet, sepatu, dan ikat pinggang kulit asli yang dikerjakan dengan teliti oleh pengrajin lokal. Setiap produk punya karakter, kuat dipakai sehari-hari, dan makin indah seiring waktu."},{"uid":"h-002-c004","name":"media"},{"uid":"h-002-c005","name":"actions","content":"h-002-c005-c001"},{"uid":"h-002-c005-c001","name":"action","text":"Lihat Koleksi"},{"uid":"h-003","name":"benefits","content":"h-003-c001, h-003-c002"},{"uid":"h-003-c001","name":"eyebrow","text":"Kenapa Kulit Nusantara"},{"uid":"h-003-c002","component":"carousel","name":"benefits","content":"h-003-c002-gc001, h-003-c002-gc002, h-003-c002-gc003, h-003-c002-gc004"},{"uid":"h-003-c002-gc001","component":"carousel","name":"Kulit Asli Pilihan","text":"Kami memilih kulit berkualitas dari penyamakan lokal agar produk awet, lentur, dan nyaman dipakai setiap hari."},{"uid":"h-003-c002-gc002","component":"carousel","name":"Buatan Tangan Pengrajin Lokal","text":"Setiap jahitan dikerjakan dengan tangan oleh pengrajin berpengalaman, sehingga tiap potong produk unik dan teliti."},{"uid":"h-003-c002-gc003","component":"carousel","name":"Desain Klasik dan Awet","text":"Model sederhana yang tidak lekang waktu, cocok untuk aktivitas harian maupun acara formal."},{"uid":"h-003-c002-gc004","component":"carousel","name":"Harga Adil untuk Semua","text":"Kami memberikan harga yang wajar bagi pembeli dan upah yang layak bagi pengrajin yang membuatnya."},{"uid":"h-004","name":"faq","content":"h-004-c001, h-004-c002"},{"uid":"h-004-c001","name":"title","text":"Pertanyaan yang Sering Diajukan"},{"uid":"h-004-c002","component":"accordion","name":"faq","content":"h-004-c002-gc001, h-004-c002-gc002, h-004-c002-gc003, h-004-c002-gc004, h-004-c002-gc005"},{"uid":"h-004-c002-gc001","component":"accordion","name":"Apakah semua produk terbuat dari kulit asli?","text":"Ya. Kami hanya menjual produk dari kulit asli yang dipilih langsung dari penyamakan lokal, bukan kulit sintetis."},{"uid":"h-004-c002-gc002","component":"accordion","name":"Berapa lama proses pengiriman?","text":"Pesanan diproses dalam 1–2 hari kerja, lalu dikirim melalui kurir nasional. Estimasi tiba 2–5 hari kerja tergantung lokasi penerima."},{"uid":"h-004-c002-gc003","component":"accordion","name":"Bagaimana cara merawat produk kulit?","text":"Cukup bersihkan dengan kain lembut dan hindari paparan air berlebih. Oleskan pelembab khusus kulit secara berkala agar tetap lentur dan tidak kering."},{"uid":"h-004-c002-gc004","component":"accordion","name":"Apakah bisa pesan ukuran khusus?","text":"Bisa. Untuk sepatu dan ikat pinggang, silakan hubungi kami di halo@kulitnusantara.com sebelum memesan agar ukurannya pas."},{"uid":"h-004-c002-gc005","component":"accordion","name":"Metode pembayaran apa yang tersedia?","text":"Anda dapat membayar melalui transfer bank atau pembayaran daring yang tersedia di halaman checkout."},{"uid":"h-005","name":"cta","content":"h-005-c001, h-005-c002, h-005-c003"},{"uid":"h-005-c001","name":"title","text":"Siap Memilih Kulit Asli Favoritmu?"},{"uid":"h-005-c002","name":"description","text":"Jelajahi koleksi dompet, sepatu, dan ikat pinggang kami, atau hubungi pengrajin kami untuk pertanyaan tentang bahan dan ukuran."},{"uid":"h-005-c003","name":"actions","content":"h-005-c003-c001"},{"uid":"h-005-c003-c001","name":"action","text":"Mulai Belanja"}],"fields":[{"title":"uid","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"content","type":"textarea"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":28,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:kulitnusantara-com:0.3.4:2026-12-17T23:58:21.540Z";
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
