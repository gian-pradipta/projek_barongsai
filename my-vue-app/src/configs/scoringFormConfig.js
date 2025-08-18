export const SCORING_FORM_CONFIG = {
    "naga" : {
        "form": {
            "pache" : {
                max: 1,
                min: 0,
                title: "PA CHE",
                input: true 
            },
            "youlong" : {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "YOU LONG",
                input: true 
            },
            "chuanten" : {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "CHUAN TEN",
                input: true 
            },
            "fanguen" : {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "FAN GUEN",
                input: true 
            },
            "zutuzaoxing" : {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "ZU TU ZAO XING",
                input: true 
            },
            "semangat" : {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "SEMANGAT, VARIASI GERAKAN, KEKOMPAKKAN, TEKNIK BAIK",
                input: true 
            },
            "peralatan" : {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "PERALATAN, SERAGAM, KEBERSIHAN, KEINDAHAN KOSTUM",
                input: true 
            },
            "keserasian" : {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "KESERASIAN MUSIK DENGAN GERAKAN NAGA",
                input: true 
            },
            "tingkat_kesulitan" : {
                max: 2,
                min: 0,
                validation: (n) => n <= 2 && n >= 0,
                title: "TAO LU (TINGKAT KESULITAN)",
                input: false
            },
        },
    },

    "normal" : {
        "form": { 
            "sopan_santun": {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "SOPAN SANTUN",
                input: true 
            },
            "judul_alur": {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "JUDUL DAN ALUR CERITA",
                input: true 
            },
            "bentuk": {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "BENTUK BARONGSAI",
                input: true 
            },
            "ekspresi": {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "EKSPRESI",
                input: true 
            },
            "musik": {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "MUSIK",
                input: true 
            },
            "tradisional": {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "CIRI KHAS TRADISIONAL",
                input: true 
            },
            "komposisi": {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "KOMPOSISI PERMAINAN",
                input: true 
            },
            "hasil_permainan": {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "HASIL DARI PERMAINAN",
                input: true 
            },
            "keterampilan": {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "TAOLU",
                input: false 
            },
            "seragam": {
                max: 1,
                min: 0,
                validation: (n) => n <= 1 && n >= 0,
                title: "SERAGAM DAN PERALATAN DEKORASI",
                input: true 
            }
        }
    }
}