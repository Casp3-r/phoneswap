document.addEventListener('DOMContentLoaded', function () {
    // Add click event to all WhatsApp buttons
    document.querySelectorAll('.whatsapp-btn').forEach(button => {
        button.addEventListener('click', function () {
            const sellerName = this.getAttribute('data-seller-name');
            const sellerNumber = this.getAttribute('data-whatsapp-number');
            openWhatsAppPopup(sellerName, sellerNumber);
        });
    });
});

// Your existing functions
window.openWhatsAppPopup = function (sellerName, sellerNumber) {
    const nameEl = document.getElementById("popupSellerName");
    const numberEl = document.getElementById("popupSellerNumber");
    const linkEl = document.getElementById("popupSellerLink");
    const popup = document.getElementById("whatsappPopup");

    if (nameEl) nameEl.innerText = sellerName || "";
    if (numberEl) numberEl.innerText = sellerNumber ? "📞 " + sellerNumber : "";
    if (linkEl)
        linkEl.href = sellerNumber
            ? "https://wa.me/" + sellerNumber.replace("+", "").replace(/\s/g, "")
            : "#";
    if (popup) popup.classList.remove("hidden");
};

window.togglePopup = function () {
    const popup = document.getElementById("whatsappPopup");
    if (popup) popup.classList.add("hidden");
};

function getPhoneDatabase() {
    return {
        iPhone: {
            "iPhone 7": ["32GB", "128GB", "256GB"],
            "iPhone 7 Plus": ["32GB", "128GB", "256GB"],

            "iPhone 8": ["64GB", "128GB", "256GB"],
            "iPhone 8 Plus": ["64GB", "128GB", "256GB"],

            "iPhone X": ["64GB", "256GB"],
            "iPhone XR": ["64GB", "128GB", "256GB"],
            "iPhone XS": ["64GB", "256GB", "512GB"],
            "iPhone XS Max": ["64GB", "256GB", "512GB"],

            "iPhone 11": ["64GB", "128GB", "256GB"],
            "iPhone 11 Pro": ["64GB", "256GB", "512GB"],
            "iPhone 11 Pro Max": ["64GB", "256GB", "512GB"],

            "iPhone SE (2nd generation)": ["64GB", "128GB", "256GB"], // 2020

            "iPhone 12 mini": ["64GB", "128GB", "256GB"],
            "iPhone 12": ["64GB", "128GB", "256GB"],
            "iPhone 12 Pro": ["128GB", "256GB", "512GB"],
            "iPhone 12 Pro Max": ["128GB", "256GB", "512GB"],

            "iPhone 13 mini": ["128GB", "256GB", "512GB"],
            "iPhone 13": ["128GB", "256GB", "512GB"],
            "iPhone 13 Pro": ["128GB", "256GB", "512GB", "1TB"],
            "iPhone 13 Pro Max": ["128GB", "256GB", "512GB", "1TB"],

            "iPhone SE (3rd generation)": ["64GB", "128GB", "256GB"], // 2022

            "iPhone 14": ["128GB", "256GB", "512GB"],
            "iPhone 14 Plus": ["128GB", "256GB", "512GB"],
            "iPhone 14 Pro": ["128GB", "256GB", "512GB", "1TB"],
            "iPhone 14 Pro Max": ["128GB", "256GB", "512GB", "1TB"],

            "iPhone 15": ["128GB", "256GB", "512GB"],
            "iPhone 15 Plus": ["128GB", "256GB", "512GB"],
            "iPhone 15 Pro": ["128GB", "256GB", "512GB", "1TB"],
            "iPhone 15 Pro Max": ["256GB", "512GB", "1TB"], // No 128GB option

            "iPhone 16": ["128GB", "256GB", "512GB"], // 2024 models
            "iPhone 16 Plus": ["128GB", "256GB", "512GB"],
            "iPhone 16 Pro": ["128GB", "256GB", "512GB", "1TB"],
            "iPhone 16 Pro Max": ["256GB", "512GB", "1TB"], // Same as 15 Pro Max
        },
        Samsung: {
            S: {
                "Galaxy S7": ["32GB"],
                "Galaxy S7 Edge": ["32GB"],
                "Galaxy S8": ["64GB"],
                "Galaxy S8+": ["64GB"],
                "Galaxy S8 Active": ["64GB"],
                "Galaxy S9": ["64GB", "128GB", "256GB"],
                "Galaxy S9+": ["64GB", "128GB", "256GB"],
                "Galaxy S10e": ["128GB", "256GB"],
                "Galaxy S10": ["128GB", "512GB"],
                "Galaxy S10+": ["128GB", "512GB", "1TB"],
                "Galaxy S10 5G": ["256GB", "512GB"],
                "Galaxy S20": ["128GB"],
                "Galaxy S20+": ["128GB", "512GB"],
                "Galaxy S20 Ultra": ["128GB", "256GB", "512GB"],
                "Galaxy S20 FE": ["128GB", "256GB"],
                "Galaxy S21": ["128GB", "256GB"],
                "Galaxy S21+": ["128GB", "256GB"],
                "Galaxy S21 Ultra": ["128GB", "256GB", "512GB"],
                "Galaxy S21 FE": ["128GB", "256GB"],
                "Galaxy S22": ["128GB", "256GB"],
                "Galaxy S22+": ["128GB", "256GB"],
                "Galaxy S22 Ultra": ["128GB", "256GB", "512GB", "1TB"],
                "Galaxy S23": ["128GB", "256GB"],
                "Galaxy S23+": ["256GB", "512GB"],
                "Galaxy S23 Ultra": ["256GB", "512GB", "1TB"],
                "Galaxy S24": ["128GB", "256GB"],
                "Galaxy S24+": ["256GB", "512GB"],
                "Galaxy S24 Ultra": ["256GB", "512GB", "1TB"],
            },
            Z: {
                "Galaxy Z Fold": ["512GB"],
                "Galaxy Z Flip": ["256GB"],
                "Galaxy Z Fold2": ["256GB", "512GB"],
                "Galaxy Z Flip 5G": ["256GB"],
                "Galaxy Z Fold3": ["256GB", "512GB"],
                "Galaxy Z Flip3": ["128GB", "256GB"],
                "Galaxy Z Fold4": ["256GB", "512GB", "1TB"],
                "Galaxy Z Flip4": ["128GB", "256GB", "512GB"],
                "Galaxy Z Fold5": ["256GB", "512GB", "1TB"],
                "Galaxy Z Flip5": ["256GB", "512GB"],
                "Galaxy Z Fold6": ["256GB", "512GB", "1TB"],
                "Galaxy Z Flip6": ["256GB", "512GB"],
            },
            A: {
                "Galaxy A3": ["16GB"],
                "Galaxy A5": ["32GB"],
                "Galaxy A7": ["32GB", "64GB"],
                "Galaxy A8": ["32GB", "64GB"],
                "Galaxy A8+": ["32GB", "64GB"],
                "Galaxy A9": ["64GB", "128GB"],
                "Galaxy A10": ["32GB"],
                "Galaxy A20": ["32GB", "64GB"],
                "Galaxy A30": ["32GB", "64GB"],
                "Galaxy A40": ["64GB"],
                "Galaxy A50": ["64GB", "128GB"],
                "Galaxy A60": ["64GB", "128GB"],
                "Galaxy A70": ["64GB", "128GB"],
                "Galaxy A80": ["128GB"],
                "Galaxy A90": ["128GB"],
                "Galaxy A11": ["32GB", "64GB"],
                "Galaxy A21": ["32GB", "64GB"],
                "Galaxy A31": ["64GB", "128GB"],
                "Galaxy A41": ["64GB", "128GB"],
                "Galaxy A51": ["64GB", "128GB", "256GB"],
                "Galaxy A71": ["128GB", "256GB"],
                "Galaxy A12": ["32GB", "64GB", "128GB"],
                "Galaxy A22": ["64GB", "128GB"],
                "Galaxy A32": ["64GB", "128GB"],
                "Galaxy A42": ["128GB"],
                "Galaxy A52": ["128GB", "256GB"],
                "Galaxy A72": ["128GB", "256GB"],
                "Galaxy A13": ["32GB", "64GB", "128GB"],
                "Galaxy A23": ["64GB", "128GB"],
                "Galaxy A33": ["128GB"],
                "Galaxy A53": ["128GB", "256GB"],
                "Galaxy A73": ["128GB", "256GB"],
                "Galaxy A14": ["64GB", "128GB"],
                "Galaxy A24": ["128GB", "256GB"],
                "Galaxy A34": ["128GB", "256GB"],
                "Galaxy A54": ["128GB", "256GB"],
                "Galaxy A15": ["64GB", "128GB"],
                "Galaxy A25": ["128GB", "256GB"],
                "Galaxy A35": ["128GB", "256GB"],
                "Galaxy A55": ["128GB", "256GB"],
            },
        },
        Pixel: {
            "Pixel 5": ["128GB"],
            "Pixel 5a 5G": ["128GB"],
            "Pixel 6": ["128GB", "256GB"],
            "Pixel 6 Pro": ["128GB", "256GB", "512GB"],
            "Pixel 6a": ["128GB"],
            "Pixel 7": ["128GB", "256GB"],
            "Pixel 7 Pro": ["128GB", "256GB", "512GB"],
            "Pixel 7a": ["128GB"],
            "Pixel 8": ["128GB", "256GB"],
            "Pixel 8 Pro": ["128GB", "256GB", "512GB"],
            "Pixel 8a": ["128GB"],
            "Pixel 9": ["128GB", "256GB"],
            "Pixel 9 Pro": ["128GB", "256GB", "512GB"],
            "Pixel 9 Pro XL": ["256GB", "512GB"],
            "Pixel 9 Pro Fold": ["256GB", "512GB", "1TB"],
        },
        Infinix: {
            Note: {
                "Infinix Note 7": ["64GB", "128GB"],
                "Infinix Note 8": ["64GB", "128GB"],
                "Infinix Note 10": ["64GB", "128GB", "256GB"],
                "Infinix Note 11": ["64GB", "128GB", "256GB"],
                "Infinix Note 12": ["64GB", "128GB", "256GB"],
                "Infinix Note 40": ["128GB", "256GB"],
                "Infinix Note 40 Pro": ["256GB"],
                "Infinix Note 50": ["128GB", "256GB"],
                "Infinix Note 50 Pro": ["256GB"],
            },

            Hot: {
                "Infinix Hot 9 Pro": ["64GB", "128GB"],
                "Infinix Hot 40 Pro": ["128GB", "256GB"],
                "Infinix Hot 50i": ["128GB"],
                "Infinix Hot 50 Pro+": ["128GB", "256GB"],
                "Infinix Hot 50": ["128GB"],
            },
            GT: {
                "Infinix GT 10 Pro": ["256GB"],
                "Infinix GT 20 Pro": ["256GB"],
                "Infinix GT 30 Pro": ["256GB"],
            },
            Smart: {
                "Infinix Smart 6": ["32GB", "64GB"],
                "Infinix Smart 7": ["64GB"],
                "Infinix Smart 8": ["64GB", "128GB"],
                "Infinix Smart 8 Pro": ["128GB"],
                "Infinix Smart 9": ["128GB"],
            },
        },
        Oppo: {
            Reno: {
                "Oppo Reno 4": ["128GB"],
                "Oppo Reno 4 Pro": ["128GB", "256GB"],
                "Oppo Reno 5": ["128GB"],
                "Oppo Reno 5 Pro": ["128GB", "256GB"],
                "Oppo Reno 6": ["128GB"],
                "Oppo Reno 6 Pro": ["128GB", "256GB"],
            },

            FindX: {
                "Oppo Find X2": ["128GB", "256GB"],
                "Oppo Find X2 Pro": ["256GB", "512GB"],
                "Oppo Find X3": ["128GB", "256GB"],
                "Oppo Find X3 Pro": ["256GB", "512GB"],
                "Oppo Find X5": ["256GB"],
                "Oppo Find X5 Pro": ["256GB", "512GB"],
            },
        },
        Tecno: {
            Spark: {
                "Tecno Spark 8": ["64GB"],
                "Tecno Spark 9": ["64GB", "128GB"],
                "Tecno Spark 10": ["64GB", "128GB"],
            },

            Camon: {
                "Tecno Camon 18": ["128GB"],
                "Tecno Camon 19": ["128GB"],
                "Tecno Camon 19 Pro": ["128GB", "256GB"],
                "Tecno Camon 20": ["128GB"],
                "Tecno Camon 20 Pro": ["128GB", "256GB"],
                "Tecno Camon 20 Premier": ["256GB"],
            },
        },
        itel: {
            A: {
                "itel A58": ["32GB", "64GB"],
                "itel A60": ["32GB", "64GB"],
                "itel A70": ["64GB", "128GB"],
            },

            S: {
                "itel S16": ["32GB"],
                "itel S17": ["32GB", "64GB"],
                "itel S18": ["64GB"],
                "itel S23": ["128GB", "256GB"],
            },

            P: {
                "itel P37": ["32GB", "64GB"],
                "itel P38": ["32GB", "64GB"],
                "itel P40": ["64GB", "128GB"],
            },

            Vision: {
                "itel Vision 1": ["32GB"],
                "itel Vision 2": ["32GB", "64GB"],
                "itel Vision 3": ["32GB", "64GB"],
            },
        },
        Huawei: {
            P: {
                "Huawei P30": ["128GB", "256GB"],
                "Huawei P30 Pro": ["128GB", "256GB", "512GB"],
                "Huawei P40": ["128GB"],
                "Huawei P40 Pro": ["128GB", "256GB", "512GB"],
                "Huawei P50": ["128GB", "256GB"],
                "Huawei P50 Pro": ["128GB", "256GB", "512GB"],
                "Huawei P60": ["128GB", "256GB", "512GB"],
                "Huawei P60 Pro": ["256GB", "512GB"],
            },

            Mate: {
                "Huawei Mate 30": ["128GB", "256GB"],
                "Huawei Mate 30 Pro": ["128GB", "256GB", "512GB"],
                "Huawei Mate 40": ["128GB", "256GB"],
                "Huawei Mate 40 Pro": ["256GB", "512GB"],
                "Huawei Mate 50": ["128GB", "256GB"],
                "Huawei Mate 50 Pro": ["256GB", "512GB"],
                "Huawei Mate 60": ["256GB", "512GB"],
                "Huawei Mate 60 Pro": ["256GB", "512GB", "1TB"],
            },

            Nova: {
                "Huawei Nova 7": ["128GB", "256GB"],
                "Huawei Nova 8": ["128GB", "256GB"],
                "Huawei Nova 9": ["128GB", "256GB"],
                "Huawei Nova 10": ["128GB", "256GB"],
                "Huawei Nova 11": ["128GB", "256GB"],
            },

            Y: {
                "Huawei Y6p": ["32GB", "64GB"],
                "Huawei Y7a": ["64GB", "128GB"],
                "Huawei Y8p": ["128GB"],
                "Huawei Y9a": ["128GB"],
            },
        },
        Xiaomi: {
            Mi: {
                "Xiaomi Mi 10": ["128GB", "256GB"],
                "Xiaomi Mi 10 Pro": ["256GB", "512GB"],
                "Xiaomi Mi 11": ["128GB", "256GB"],
                "Xiaomi Mi 11 Ultra": ["256GB", "512GB"],
                "Xiaomi Mi 12": ["128GB", "256GB"],
                "Xiaomi Mi 12 Pro": ["256GB", "512GB"],
                "Xiaomi Mi 13": ["128GB", "256GB", "512GB"],
                "Xiaomi Mi 13 Pro": ["256GB", "512GB", "1TB"],
                "Xiaomi Mi 14": ["256GB", "512GB", "1TB"],
            },

            Redmi: {
                "Redmi Note 10": ["64GB", "128GB"],
                "Redmi Note 10 Pro": ["64GB", "128GB"],
                "Redmi Note 11": ["64GB", "128GB"],
                "Redmi Note 11 Pro": ["128GB", "256GB"],
                "Redmi Note 12": ["128GB", "256GB"],
                "Redmi Note 12 Pro": ["128GB", "256GB"],
                "Redmi Note 13": ["128GB", "256GB", "512GB"],
                "Redmi K40": ["128GB", "256GB"],
                "Redmi K40 Pro": ["128GB", "256GB", "512GB"],
                "Redmi K50": ["128GB", "256GB", "512GB"],
                "Redmi K60": ["128GB", "256GB", "512GB"],
                "Redmi K60 Pro": ["256GB", "512GB"],
                "Redmi A1": ["32GB"],
                "Redmi A2": ["32GB", "64GB"],
                "Redmi A3": ["64GB", "128GB"],
            },

            Poco: {
                "Poco X3": ["64GB", "128GB"],
                "Poco X3 Pro": ["128GB", "256GB"],
                "Poco X4 Pro": ["128GB", "256GB"],
                "Poco X5": ["128GB", "256GB"],
                "Poco X5 Pro": ["128GB", "256GB"],
                "Poco F3": ["128GB", "256GB"],
                "Poco F4": ["128GB", "256GB"],
                "Poco F5": ["128GB", "256GB"],
                "Poco M3": ["64GB", "128GB"],
                "Poco M4 Pro": ["64GB", "128GB"],
                "Poco M5": ["64GB", "128GB"],
                "Poco M5s": ["64GB", "128GB"],
            },
        },
    };
}

function getSeriesLabels() {
    return {
        Samsung: {
            S: "S Series",
            Z: "Z Series",
            A: "A Series",
            M: "M Series",
        },
        Infinix: {
            Hot: "Hot Series",
            Note: "Note Series",
            Zero: "Zero Series",
            GT: "GT Series",
            Smart: "Smart Series",
        },
        Oppo: {
            FindX: "Find X Series",
            Reno: "Reno Series",
            A: "A Series",
            F: "F Series",
            K: "K Series",
        },
        Tecno: {
            Spark: "Spark Series",
            Camon: "Camon Series",
            Pova: "Pova Series",
        },
        Itel: {
            S: "S Series",
            P: "P Series",
            A: "A Series",
            Vision: "Vision Series",
        },
        Huawei: {
            P: "P Series",
            Mate: "Mate Series",
            Nova: "Nova Series",
        },
        Xiaomi: {
            Redmi: "Note Series",
            Poco: "Poco Series",
            Mi: "Mi Series",
        },
        Redmi: {
            Note: "Redmi Note Series",
            K: "Redmi K Series",
            A: "Redmi A Series",
        },
    };
}

document.addEventListener("alpine:init", () => {
    // Global store
    Alpine.store("phoneData", {
        finalValue: { min: 0, max: 0 },
    });

    // DEDUCTION CONFIGURATION (Scalable & Maintainable)
    const DEDUCTION_CONFIG = {
        // Price Tiers for Android & Pixel
        PRICE_TIERS: {
            1: { min: 0, max: 20000, deduction: 10000 },
            2: { min: 21000, max: 50000, deduction: 20000 },
            3: { min: 51000, max: 90000, deduction: 30000 },
            4: { min: 91000, max: 120000, deduction: 40000 },
            5: { min: 121000, max: 180000, deduction: 50000 },
            6: { min: 181000, max: 300000, deduction: 60000 },
            7: { min: 301000, max: Infinity, deduction: 70000 }
        },

        // iPhone Screen Deduction Groups
        IPHONE_SCREEN_GROUPS: {
            GROUP_A: {
                models: ["iPhone X", "iPhone XR", "iPhone XS", "iPhone XS Max", "iPhone 11", "iPhone 11 Pro", "iPhone 11 Pro Max", "iPhone 12", "iPhone 12 Mini"],
                deduction: 50000
            },
            GROUP_B: {
                models: ["iPhone 12 Pro", "iPhone 13", "iPhone 14", "iPhone 15", "iPhone 13 Mini", "iPhone 14 Plus", "iPhone 15 Plus"],
                deduction: 80000
            },
            GROUP_C: {
                models: ["iPhone 12 Pro Max", "iPhone 13 Pro"],
                deduction: 100000
            },
            GROUP_D: {
                models: ["iPhone 13 Pro Max"],
                deduction: 180000
            },
            GROUP_E: {
                models: ["iPhone 15 Pro", "iPhone 14 Pro Max"],
                deduction: 300000
            },
            GROUP_F: {
                models: ["iPhone 14 Pro"],
                deduction: 250000
            },
            GROUP_G: {
                models: ["iPhone 15 Pro Max"],
                deduction: 350000
            }
        },

        // iPhone Camera Deduction Groups
        IPHONE_CAMERA_GROUPS: {
            GROUP_1: {
                models: ["iPhone X", "iPhone XR", "iPhone XS", "iPhone XS Max"],
                deduction: 25000
            },
            GROUP_2: {
                models: ["iPhone 11", "iPhone 11 Pro", "iPhone 11 Pro Max", "iPhone 12", "iPhone 12 Mini"],
                deduction: 40000
            },
            GROUP_3: {
                models: ["iPhone 12 Pro", "iPhone 13 Pro"],
                deduction: 60000
            },
            GROUP_4: {
                models: ["iPhone 13 Pro Max", "iPhone 14", "iPhone 15"],
                deduction: 80000
            },
            GROUP_5: {
                models: ["iPhone 15 Pro"],
                deduction: 150000
            },
            GROUP_6: {
                models: ["iPhone 16 Pro Max"],
                deduction: 200000
            }
        },

        // Battery-specific deductions
        BATTERY_DEDUCTIONS: {
            LOW_BATTERY_HEALTH: 50000, // Fixed ₦50,000 for iPhones below 80%
            CHANGED_BATTERY_PERCENTAGE: 0.6, // 60% of battery health deduction
        },

        // Universal Percentage Deductions
        PERCENTAGE_DEDUCTIONS: {
            IC_DAMAGE: 0.8,
            ICLOUD_LOCKED: 0.8,
            PASSWORD_LOCKED: 0.8,
            WIFI_BLUETOOTH_ISSUE: 0.7,
            CHARGING_ISSUE: 0.7,
            ESIM_SIM_LOCKED: 0.3,
            TOUCH_ID_ANDROID: 0.4,
            CHANGED_COMPONENT_SCREEN: 0.6, // 60% of screen deduction
            CHANGED_COMPONENT_CAMERA: 0.6, // 60% of camera deduction
            DAMAGED_INNER_OUTER_SCREEN: 0.6,
            NO_FACE_ID: 0.4
        },

        // Fixed Deductions
        FIXED_DEDUCTIONS: {
            NO_TRUE_TONE: 50000,
            TOUCH_ID_IPHONE: 20000,
            UNSPECIFIED_DAMAGE: 50000,
            INFINIX_GENERAL_SCREEN: 35000,
            INFINIX_NOTE_40_SCREEN: 150000
        },

        // Brand-Specific Screen Percentage Deductions
        BRAND_SCREEN_PERCENTAGES: {
            SAMSUNG_S_Z_SERIES: 0.8,
            SAMSUNG_A_SERIES: 0.5
        }
    };

    // DEDUCTION ENGINE CLASS
    class DeductionEngine {
        constructor(baseValue, brand, model) {
            this.baseValue = baseValue;
            this.brand = brand;
            this.model = model;
            this.cache = new Map(); // Add caching for performance
        }

        // PRICE TIER SYSTEM
        getPriceTier() {
            for (const [tier, range] of Object.entries(DEDUCTION_CONFIG.PRICE_TIERS)) {
                if (this.baseValue >= range.min && this.baseValue <= range.max) {
                    return parseInt(tier);
                }
            }
            return 7;
        }

        getTierDeduction(tier = null) {
            const targetTier = tier || this.getPriceTier();
            return DEDUCTION_CONFIG.PRICE_TIERS[targetTier]?.deduction || 70000;
        }

        // BRAND-SPECIFIC DEDUCTION METHODS
        calculateIPhoneScreenDeduction() {
            for (const group of Object.values(DEDUCTION_CONFIG.IPHONE_SCREEN_GROUPS)) {
                if (group.models.includes(this.model)) {
                    return group.deduction;
                }
            }
            return this.getTierDeduction();
        }

        calculateIPhoneCameraDeduction() {
            for (const group of Object.values(DEDUCTION_CONFIG.IPHONE_CAMERA_GROUPS)) {
                if (group.models.includes(this.model)) {
                    return group.deduction;
                }
            }
            return this.getTierDeduction();
        }

        calculateAndroidScreenDeduction() {
            // Samsung specific rules
            if (this.brand.toLowerCase().includes('samsung')) {
                if (this.model.toLowerCase().includes('s') || this.model.toLowerCase().includes('z')) {
                    return this.baseValue * DEDUCTION_CONFIG.BRAND_SCREEN_PERCENTAGES.SAMSUNG_S_Z_SERIES;
                }
                if (this.model.toLowerCase().includes('a')) {
                    return this.baseValue * DEDUCTION_CONFIG.BRAND_SCREEN_PERCENTAGES.SAMSUNG_A_SERIES;
                }
            }

            // Infinix specific rules
            if (this.brand.toLowerCase().includes('infinix')) {
                if (this.model.toLowerCase().includes('note 40')) {
                    return DEDUCTION_CONFIG.FIXED_DEDUCTIONS.INFINIX_NOTE_40_SCREEN;
                }
                return DEDUCTION_CONFIG.FIXED_DEDUCTIONS.INFINIX_GENERAL_SCREEN;
            }

            // Generic Android tier system
            return this.getTierDeduction();
        }

        calculatePixelDeduction() {
            return this.getTierDeduction();
        }

        // ISSUE-SPECIFIC DEDUCTION CALCULATORS
        calculateBatteryDeduction(issueType) {
            if (this.brand !== 'iPhone') return 0;

            const baseBatteryDeduction = DEDUCTION_CONFIG.BATTERY_DEDUCTIONS.LOW_BATTERY_HEALTH;

            if (issueType === 'changedBattery' || issueType === 'changedBattery_8') {
                return baseBatteryDeduction * DEDUCTION_CONFIG.BATTERY_DEDUCTIONS.CHANGED_BATTERY_PERCENTAGE;
            }

            return 0;
        }

        calculateScreenDeduction(issueType) {
            switch (this.brand) {
                case 'iPhone':
                    const baseScreenDeduction = this.calculateIPhoneScreenDeduction();

                    if (issueType === 'changedScreen' || issueType === 'changedScreen_8') {
                        return baseScreenDeduction * DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.CHANGED_COMPONENT_SCREEN;
                    }
                    if (issueType === 'screenCracked' || issueType === 'screenCracked_8') {
                        return baseScreenDeduction;
                    }
                    if (issueType === 'zDamagedInnerScreen' || issueType === 'zDamagedOuterScreen') {
                        return this.baseValue * DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.DAMAGED_INNER_OUTER_SCREEN;
                    }
                    break;

                case 'Pixel':
                    return this.calculatePixelDeduction();

                default:
                    if (issueType === 'screenCracked_android' || issueType === 'screenCracked_fold') {
                        return this.calculateAndroidScreenDeduction();
                    }
                    if (issueType === 'changedScreen') {
                        return this.calculateAndroidScreenDeduction() * DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.CHANGED_COMPONENT_SCREEN;
                    }
            }
            return 0;
        }

        calculateCameraDeduction(issueType) {
            if (this.brand === 'iPhone') {
                const baseCameraDeduction = this.calculateIPhoneCameraDeduction();

                if (issueType.includes('changedCamera')) {
                    return baseCameraDeduction * DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.CHANGED_COMPONENT_CAMERA;
                }
                if (issueType.includes('damagedCamera')) {
                    return baseCameraDeduction;
                }
            } else {
                // Android cameras use tier system
                if (issueType.includes('changedCamera')) {
                    return this.getTierDeduction() * DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.CHANGED_COMPONENT_CAMERA;
                }
                if (issueType.includes('damagedCamera')) {
                    return this.getTierDeduction();
                }
            }
            return 0;
        }

        calculateBodyDeduction(issueType) {
            return this.getTierDeduction();
        }

        calculatePercentageDeduction(issueType) {
            const percentageMap = {
                'icDamaged': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.IC_DAMAGE,
                'changedIc': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.IC_DAMAGE,
                'icDamaged_8': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.IC_DAMAGE,
                'changedIc_8': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.IC_DAMAGE,
                'icDamaged_android': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.IC_DAMAGE,
                'icDamaged_fold': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.IC_DAMAGE,
                'icloudLocked': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.ICLOUD_LOCKED,
                'icloudLocked_8': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.ICLOUD_LOCKED,
                'passcodeLocked': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.PASSWORD_LOCKED,
                'passcodeLocked_8': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.PASSWORD_LOCKED,
                'esimLocked': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.ESIM_SIM_LOCKED,
                'noFaceId': DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.NO_FACE_ID
            };

            const percentage = percentageMap[issueType];
            return percentage ? this.baseValue * percentage : 0;
        }

        calculateFixedDeduction(issueType) {
            const fixedMap = {
                'noTrueTone': DEDUCTION_CONFIG.FIXED_DEDUCTIONS.NO_TRUE_TONE,
                'touchIdBad': this.brand === 'iPhone' ?
                    DEDUCTION_CONFIG.FIXED_DEDUCTIONS.TOUCH_ID_IPHONE :
                    this.baseValue * DEDUCTION_CONFIG.PERCENTAGE_DEDUCTIONS.TOUCH_ID_ANDROID
            };

            return fixedMap[issueType] || 0;
        }

        // MAIN DEDUCTION CALCULATOR
        calculateDeduction(issueType) {
            // Special case for "noIssues" - no deductions
            if (issueType === 'noIssues') {
                return 0;
            }

            const cacheKey = `${issueType}_${this.brand}_${this.model}`;
            if (this.cache.has(cacheKey)) {
                return this.cache.get(cacheKey);
            }

            const issueCategories = {
                battery: ['changedBattery', 'changedBattery_8'],
                screen: ['screenCracked', 'changedScreen', 'zDamagedInnerScreen', 'zDamagedOuterScreen',
                    'screenCracked_8', 'changedScreen_8', 'screenCracked_android', 'screenCracked_fold'],
                camera: ['damagedCameraFront', 'damagedCameraBack', 'changedCameraFront', 'changedCameraBack',
                    'damagedCameraFront_8', 'damagedCameraBack_8', 'changedCameraFront_8', 'changedCameraBack_8',
                    'damagedCameraFront_android', 'damagedCameraBack_android',
                    'damagedCameraFront_fold', 'damagedCameraBack_fold'],
                body: ['backCracked', 'bodyScratches', 'backCracked_android', 'bodyScratches_android',
                    'backCracked_fold', 'bodyScratches_fold'],
                percentage: ['icDamaged', 'changedIc', 'icloudLocked', 'passcodeLocked', 'esimLocked', 'noFaceId',
                    'icDamaged_8', 'changedIc_8', 'icloudLocked_8', 'passcodeLocked_8',
                    'icDamaged_android', 'icDamaged_fold'],
                fixed: ['noTrueTone', 'touchIdBad'],
                speaker: ['speakerTopBad', 'speakerBottomBad', 'speakerTopBad_android', 'speakerBottomBad_android',
                    'speakerTopBad_fold', 'speakerBottomBad_fold']
            };

            let result = 0;
            for (const [category, issues] of Object.entries(issueCategories)) {
                if (issues.includes(issueType)) {
                    switch (category) {
                        case 'battery': result = this.calculateBatteryDeduction(issueType); break;
                        case 'screen': result = this.calculateScreenDeduction(issueType); break;
                        case 'camera': result = this.calculateCameraDeduction(issueType); break;
                        case 'body': result = this.calculateBodyDeduction(issueType); break;
                        case 'percentage': result = this.calculatePercentageDeduction(issueType); break;
                        case 'fixed': result = this.calculateFixedDeduction(issueType); break;
                        case 'speaker': result = this.getTierDeduction(); break;
                    }
                    break;
                }
            }

            if (result === 0 && issueType !== 'noIssues') {
                result = DEDUCTION_CONFIG.FIXED_DEDUCTIONS.UNSPECIFIED_DAMAGE;
            }

            this.cache.set(cacheKey, result);
            return result;
        }
    }

    Alpine.data("phoneSwap", () => ({
        // Basic selection state
        step: 1,
        brand: "",
        series: "",
        model: "",
        storage: "",
        battery: 85,

        // NEW: No issues state
        noIssues: false,
        staticLogoUrl: '/static/myapp/images/logo.png',

        // Results state
        chart: null,
        health: { battery: 0, screen: 0, speaker: 0, camera: 0 },
        tips: [],
        finalValue: { min: 0, max: 0 },
        score: 0,
        baseValue: null,
        deduction: { min: 0, max: 0 },
        modelBasePrices: {},
        formattedTargetPrice: '',

        // ========== SWAP CALCULATOR PROPERTIES ==========
        targetPrice: null,
        swapResult: null,
        swapHistory: [],
        showHistory: false,
        // Update your popularPhones to track clicks
        popularPhones: [
            {
                name: 'iPhone 15 Pro',
                price: 850000,
                description: 'Latest iPhone',
                onClick: () => this.setQuickPrice(850000)
            },
            {
                name: 'Samsung S24',
                price: 700000,
                description: 'Flagship Android',
                onClick: () => this.setQuickPrice(700000)
            },
            {
                name: 'Google Pixel 8',
                price: 600000,
                description: 'Best Camera',
                onClick: () => this.setQuickPrice(600000)
            },
            {
                name: 'iPhone 14',
                price: 450000,
                description: 'Previous Gen',
                onClick: () => this.setQuickPrice(450000)
            }
        ],

        // UPDATED ISSUES LIST WITH "NO ISSUES" OPTION
        issuesList: [
            // ========== NO ISSUES OPTION ==========
            { key: "noIssues", label: "No Issues - My phone is in perfect condition", category: "all", state: false },

            // ========== iPHONE X AND ABOVE ==========
            { key: "noFaceId", label: "No Face ID", category: "iphone_x_plus", state: false },
            { key: "noTrueTone", label: "No True Tone", category: "iphone_x_plus", state: false },
            { key: "icloudLocked", label: "iCloud Locked", category: "iphone_x_plus", state: false },
            { key: "changedIc", label: "Changed IC", category: "iphone_x_plus", state: false },
            { key: "changedCameraFront", label: "Changed Front Camera", category: "iphone_x_plus", state: false },
            { key: "changedCameraBack", label: "Changed Back Camera", category: "iphone_x_plus", state: false },
            { key: "passcodeLocked", label: "Passcode Locked", category: "iphone_x_plus", state: false },
            { key: "esimLocked", label: "eSIM Locked", category: "iphone_x_plus", state: false },
            { key: "icDamaged", label: "Charging Issues", category: "iphone_x_plus", state: false },
            { key: "speakerTopBad", label: "Earpiece Speaker Issues", category: "iphone_x_plus", state: false },
            { key: "speakerBottomBad", label: "Loud Speaker Issues", category: "iphone_x_plus", state: false },
            { key: "changedScreen", label: "Changed Screen", category: "iphone_x_plus", state: false },
            { key: "changedBattery", label: "Changed Battery", category: "iphone_x_plus", state: false },
            { key: "screenCracked", label: "Damaged Screen", category: "iphone_x_plus", state: false },
            { key: "backCracked", label: "Cracked Back", category: "iphone_x_plus", state: false },
            { key: "bodyScratches", label: "Scratches/Dents on Body", category: "iphone_x_plus", state: false },
            { key: "damagedCameraFront", label: "Damaged Front Camera", category: "iphone_x_plus", state: false },
            { key: "damagedCameraBack", label: "Damaged Back Camera", category: "iphone_x_plus", state: false },

            // ========== iPHONE 8 AND BELOW ==========
            { key: "touchIdBad", label: "Touch ID Not Working", category: "iphone_8_below", state: false },
            { key: "changedIc_8", label: "Changed IC", category: "iphone_8_below", state: false },
            { key: "icDamaged_8", label: "Charging Issues", category: "iphone_8_below", state: false },
            { key: "changedCameraFront_8", label: "Changed Front Camera", category: "iphone_8_below", state: false },
            { key: "changedCameraBack_8", label: "Changed Back Camera", category: "iphone_8_below", state: false },
            { key: "damagedCameraFront_8", label: "Damaged Front Camera", category: "iphone_8_below", state: false },
            { key: "damagedCameraBack_8", label: "Damaged Back Camera", category: "iphone_8_below", state: false },
            { key: "changedScreen_8", label: "Changed Screen", category: "iphone_8_below", state: false },
            { key: "changedBattery_8", label: "Changed Battery", category: "iphone_8_below", state: false },
            { key: "screenCracked_8", label: "Damaged Screen", category: "iphone_8_below", state: false },
            { key: "icloudLocked_8", label: "iCloud Locked", category: "iphone_8_below", state: false },
            { key: "passcodeLocked_8", label: "Passcode Locked", category: "iphone_8_below", state: false },

            // ========== REGULAR ANDROIDS ==========
            { key: "icDamaged_android", label: "Charging Issues", category: "android_regular", state: false },
            { key: "speakerTopBad_android", label: "Earpiece Speaker Issues", category: "android_regular", state: false },
            { key: "speakerBottomBad_android", label: "Loud Speaker Issues", category: "android_regular", state: false },
            { key: "screenCracked_android", label: "Damaged Screen", category: "android_regular", state: false },
            { key: "backCracked_android", label: "Cracked Back", category: "android_regular", state: false },
            { key: "bodyScratches_android", label: "Scratches/Dents on Body", category: "android_regular", state: false },
            { key: "damagedCameraFront_android", label: "Damaged Front Camera", category: "android_regular", state: false },
            { key: "damagedCameraBack_android", label: "Damaged Back Camera", category: "android_regular", state: false },

            // ========== ANDROID FOLDABLES (Z-FOLD) ==========
            { key: "icDamaged_fold", label: "Charging Issues", category: "android_fold", state: false },
            { key: "speakerTopBad_fold", label: "Earpiece Speaker Issues", category: "android_fold", state: false },
            { key: "speakerBottomBad_fold", label: "Loud Speaker Issues", category: "android_fold", state: false },
            { key: "screenCracked_fold", label: "Damaged Screen", category: "android_fold", state: false },
            { key: "backCracked_fold", label: "Cracked Back", category: "android_fold", state: false },
            { key: "bodyScratches_fold", label: "Scratches/Dents on Body", category: "android_fold", state: false },
            { key: "damagedCameraFront_fold", label: "Damaged Front Camera", category: "android_fold", state: false },
            { key: "damagedCameraBack_fold", label: "Damaged Back Camera", category: "android_fold", state: false },
            { key: "zDamagedInnerScreen", label: "Damaged Inner Screen", category: "android_fold", state: false },
            { key: "zDamagedOuterScreen", label: "Damaged Outer Screen", category: "android_fold", state: false }
        ],

        // UPDATED FILTERED ISSUES METHOD WITH "NO ISSUES" LOGIC
        filteredIssues() {
            if (!this.brand) return [];

            const isIPhone = this.brand === "iPhone";
            const isAndroid = this.brand && this.brand !== "iPhone";
            const isFoldable = this.model?.toLowerCase().includes("fold") ||
                this.model?.toLowerCase().includes("flip") ||
                this.brand?.toLowerCase().includes("fold");

            // Determine iPhone generation
            let iphoneGeneration = "";
            if (isIPhone) {
                const modelNum = this.extractIPhoneModelNumber(this.model);
                if (modelNum <= 8) {
                    iphoneGeneration = "iphone_8_below";
                } else {
                    iphoneGeneration = "iphone_x_plus";
                }
            }

            // Filter issues based on device type
            const deviceSpecificIssues = this.issuesList.filter(issue => {
                if (issue.category === "all") return true; // Always show "No Issues"

                if (isIPhone) {
                    return issue.category === iphoneGeneration;
                } else if (isAndroid) {
                    if (isFoldable) {
                        return issue.category === "android_fold";
                    } else {
                        return issue.category === "android_regular";
                    }
                }
                return false;
            });

            return deviceSpecificIssues;
        },

        // NEW: Handle "No Issues" selection
        handleNoIssuesClick() {
            this.noIssues = !this.noIssues;

            if (this.noIssues) {
                // Uncheck all other issues when "No Issues" is selected
                this.issuesList.forEach(issue => {
                    if (issue.key !== 'noIssues') {
                        issue.state = false;
                    }
                });
            }
        },

        // NEW: Handle regular issue selection
        handleRegularIssueSelection() {
            // If any regular issue is selected, turn off "No Issues"
            const hasRegularIssues = this.issuesList.some(issue =>
                issue.key !== 'noIssues' && issue.state === true
            );

            if (hasRegularIssues) {
                this.noIssues = false;
            }
        },

        // HELPER: Extract iPhone model number
        extractIPhoneModelNumber(model) {
            if (!model) return 0;

            const matches = model.match(/iPhone\s*(\d+)/);
            if (matches && matches[1]) {
                return parseInt(matches[1]);
            }

            // Handle special cases
            const modelMap = {
                'iPhone X': 10,
                'iPhone XR': 10,
                'iPhone XS': 10,
                'iPhone XS Max': 10,
                'iPhone 11': 11,
                'iPhone 11 Pro': 11,
                'iPhone 11 Pro Max': 11,
                'iPhone 12': 12,
                'iPhone 12 Mini': 12,
                'iPhone 12 Pro': 12,
                'iPhone 12 Pro Max': 12,
                'iPhone 13': 13,
                'iPhone 13 Mini': 13,
                'iPhone 13 Pro': 13,
                'iPhone 13 Pro Max': 13,
                'iPhone 14': 14,
                'iPhone 14 Plus': 14,
                'iPhone 14 Pro': 14,
                'iPhone 14 Pro Max': 14,
                'iPhone 15': 15,
                'iPhone 15 Plus': 15,
                'iPhone 15 Pro': 15,
                'iPhone 15 Pro Max': 15
            };

            return modelMap[model] || 0;
        },

        // Quick getters
        get isAndroid() {
            return this.brand && this.brand !== "iPhone";
        },

        get displayBattery() {
            return this.isAndroid ? 80 : this.battery;
        },

        // UPDATED FINAL PRICE CALCULATION WITH "NO ISSUES" SUPPORT
        get finalPrice() {
            if (!this.baseValue) return { min: 0, max: 0 };

            let finalMin = this.baseValue.min;
            const engine = new DeductionEngine(this.baseValue.min, this.brand, this.model);

            // STEP 1: Apply battery health deduction (iPhones below 80%)
            if (!this.isAndroid && this.displayBattery < 80) {
                const batteryHealthDeduction = DEDUCTION_CONFIG.BATTERY_DEDUCTIONS.LOW_BATTERY_HEALTH;
                finalMin -= batteryHealthDeduction;
            }

            // STEP 2: Apply all other issue deductions ONLY if "No Issues" is not selected
            const noIssuesSelected = this.issuesList.find(issue => issue.key === 'noIssues')?.state;

            if (!noIssuesSelected) {
                this.issuesList.forEach(issue => {
                    if (issue.state && issue.key !== 'noIssues') {
                        const deductionAmount = engine.calculateDeduction(issue.key);
                        finalMin -= deductionAmount;
                    }
                });
            }

            // STEP 3: Ensure value doesn't go below zero
            finalMin = Math.max(0, Math.round(finalMin));

            return {
                min: finalMin,
                max: Math.max(0, finalMin + 30000)
            };
        },

        // UPDATED: Deduction breakdown for valuation summary
        get deductionBreakdown() {
            if (!this.baseValue) return [];

            const engine = new DeductionEngine(this.baseValue.min, this.brand, this.model);
            const breakdown = [];

            // Check if "No Issues" is selected
            const noIssuesSelected = this.issuesList.find(issue => issue.key === 'noIssues')?.state;

            // Battery health deduction (applies regardless of "No Issues")
            if (!this.isAndroid && this.displayBattery < 80) {
                breakdown.push({
                    issue: `Battery Health ${this.displayBattery}%`,
                    amount: DEDUCTION_CONFIG.BATTERY_DEDUCTIONS.LOW_BATTERY_HEALTH,
                    type: 'battery'
                });
            }

            // Only show issue deductions if "No Issues" is NOT selected
            if (!noIssuesSelected) {
                this.issuesList.forEach(issue => {
                    if (issue.state && issue.key !== 'noIssues') {
                        const amount = engine.calculateDeduction(issue.key);
                        breakdown.push({
                            issue: this.getDeductionLabel(issue.key, issue.label),
                            amount: amount,
                            type: this.getDeductionType(issue.key)
                        });
                    }
                });
            }

            return breakdown;
        },

        // NEW: Get user-friendly deduction labels
        getDeductionLabel(issueKey, originalLabel) {
            const labelMap = {
                'noIssues': 'Perfect Condition - No Issues',
                'noFaceId': 'Face ID not working',
                'noTrueTone': 'True Tone disabled',
                'touchIdBad': 'Fingerprint sensor issue',
                'changedIc': 'Changed internal components',
                'changedIc_8': 'Changed internal components',
                'icloudLocked': 'iCloud locked device',
                'icloudLocked_8': 'iCloud locked device',
                'changedCameraFront': 'Non-original front camera',
                'changedCameraBack': 'Non-original back camera',
                'changedCameraFront_8': 'Non-original front camera',
                'changedCameraBack_8': 'Non-original back camera',
                'passcodeLocked': 'Device password locked',
                'passcodeLocked_8': 'Device password locked',
                'esimLocked': 'eSIM locked (WiFi only)',
                'icDamaged': 'Damaged internal components',
                'icDamaged_8': 'Damaged internal components',
                'icDamaged_android': 'Damaged internal components',
                'icDamaged_fold': 'Damaged internal components',
                'speakerTopBad': 'Earpiece speaker issues',
                'speakerBottomBad': 'Bottom speaker issues',
                'speakerTopBad_android': 'Earpiece speaker issues',
                'speakerBottomBad_android': 'Bottom speaker issues',
                'speakerTopBad_fold': 'Earpiece speaker issues',
                'speakerBottomBad_fold': 'Bottom speaker issues',
                'changedScreen': 'Non-original screen',
                'changedScreen_8': 'Non-original screen',
                'changedBattery': 'Non-original battery',
                'changedBattery_8': 'Non-original battery',
                'screenCracked': 'Cracked screen',
                'screenCracked_8': 'Cracked screen',
                'screenCracked_android': 'Cracked screen',
                'screenCracked_fold': 'Cracked screen',
                'backCracked': 'Cracked back glass',
                'backCracked_android': 'Cracked back glass',
                'backCracked_fold': 'Cracked back glass',
                'bodyScratches': 'Body scratches/dents',
                'bodyScratches_android': 'Body scratches/dents',
                'bodyScratches_fold': 'Body scratches/dents',
                'damagedCameraFront': 'Damaged front camera',
                'damagedCameraBack': 'Damaged back camera',
                'damagedCameraFront_8': 'Damaged front camera',
                'damagedCameraBack_8': 'Damaged back camera',
                'damagedCameraFront_android': 'Damaged front camera',
                'damagedCameraBack_android': 'Damaged back camera',
                'damagedCameraFront_fold': 'Damaged front camera',
                'damagedCameraBack_fold': 'Damaged back camera',
                'zDamagedInnerScreen': 'Damaged inner screen (Foldable)',
                'zDamagedOuterScreen': 'Damaged outer screen (Foldable)'
            };

            return labelMap[issueKey] || originalLabel;
        },

        getDeductionType(issueKey) {
            const typeMap = {
                'noIssues': 'perfect',
                'screenCracked': 'screen', 'changedScreen': 'screen', 'screenCracked_8': 'screen', 'changedScreen_8': 'screen',
                'screenCracked_android': 'screen', 'screenCracked_fold': 'screen', 'zDamagedInnerScreen': 'screen', 'zDamagedOuterScreen': 'screen',
                'changedBattery': 'battery', 'changedBattery_8': 'battery',
                'damagedCameraFront': 'camera', 'damagedCameraBack': 'camera', 'changedCameraFront': 'camera', 'changedCameraBack': 'camera',
                'damagedCameraFront_8': 'camera', 'damagedCameraBack_8': 'camera', 'changedCameraFront_8': 'camera', 'changedCameraBack_8': 'camera',
                'damagedCameraFront_android': 'camera', 'damagedCameraBack_android': 'camera',
                'damagedCameraFront_fold': 'camera', 'damagedCameraBack_fold': 'camera',
                'backCracked': 'body', 'bodyScratches': 'body', 'backCracked_android': 'body', 'bodyScratches_android': 'body',
                'backCracked_fold': 'body', 'bodyScratches_fold': 'body',
                'noFaceId': 'security', 'noTrueTone': 'display', 'touchIdBad': 'security',
                'icloudLocked': 'security', 'icloudLocked_8': 'security', 'passcodeLocked': 'security', 'passcodeLocked_8': 'security',
                'esimLocked': 'connectivity', 'icDamaged': 'internal', 'changedIc': 'internal',
                'icDamaged_8': 'internal', 'changedIc_8': 'internal', 'icDamaged_android': 'internal', 'icDamaged_fold': 'internal',
                'speakerTopBad': 'audio', 'speakerBottomBad': 'audio', 'speakerTopBad_android': 'audio', 'speakerBottomBad_android': 'audio',
                'speakerTopBad_fold': 'audio', 'speakerBottomBad_fold': 'audio'
            };
            return typeMap[issueKey] || 'other';
        },

        // --- HELPERS ---
        findStoragesForModel(modelName) {
            const db = getPhoneDatabase();
            for (const brandKey of Object.keys(db)) {
                const brandData = db[brandKey];
                if (brandData && brandData[modelName] && Array.isArray(brandData[modelName])) {
                    return brandData[modelName];
                }
                for (const seriesKey of Object.keys(brandData || {})) {
                    const series = brandData[seriesKey];
                    if (series && !Array.isArray(series) && series[modelName] && Array.isArray(series[modelName])) {
                        return series[modelName];
                    }
                }
            }
            return [];
        },

        // APPLY DYNAMIC STORAGE PRICING
        expandStoragePrices(basePrices) {
            const result = {};

            for (const [model, basePriceRaw] of Object.entries(basePrices || {})) {
                const basePrice = Number(basePriceRaw) || 0;
                const storages = this.findStoragesForModel(model);
                if (!storages || storages.length === 0) continue;

                result[model] = {};

                // Sort the storages for this model to determine order
                const sortedStorages = this.sortStoragesByCapacity(storages);

                storages.forEach((storage) => {
                    // Get final price with dynamic increments
                    const finalBasePrice = this.getStoragePrice(basePrice, storage, sortedStorages);

                    result[model][storage] = {
                        min: Math.round(finalBasePrice),
                        max: Math.round(finalBasePrice + 30000)
                    };
                });
            }
            return result;
        },

        // Storage price calculation with dynamic increments
        getStoragePrice(basePrice, storage, allStorages) {
            const sortedStorages = this.sortStoragesByCapacity(allStorages);
            const currentIndex = sortedStorages.findIndex(s =>
                s.trim().toUpperCase() === storage.trim().toUpperCase()
            );

            if (currentIndex === 0) return basePrice;

            // Define increments for each price tier
            const increments = {
                premium: [100000, 200000, 300000],    // >800k
                standard: [25000, 50000, 100000],     // 200k-800k  
                budget: [10000, 20000, 30000]         // <=200k
            };

            // Select the right increment tier
            let tier;
            if (basePrice > 800000) {
                tier = 'premium';
            } else if (basePrice > 200000) {
                tier = 'standard';
            } else {
                tier = 'budget';
            }

            // Use the increment for this position, or the last one if beyond array
            const increment = increments[tier][Math.min(currentIndex - 1, increments[tier].length - 1)];
            return basePrice + increment;
        },

        // Helper method to sort storages by capacity
        sortStoragesByCapacity(storages) {
            return storages.sort((a, b) => {
                const getCapacity = (storage) => {
                    if (storage.includes('1TB')) return 1024;
                    if (storage.includes('2TB')) return 2048;
                    const match = storage.match(/(\d+)GB/);
                    return match ? parseInt(match[1]) : 0;
                };
                return getCapacity(a) - getCapacity(b);
            });
        },

        // --- STATE MANAGEMENT ---
        loadState() {
            const saved = localStorage.getItem("phoneSwapState");
            if (!saved) return;
            try {
                const state = JSON.parse(saved);
                this.step = state.step || 0;
                this.brand = state.brand || "";
                this.series = state.series || "";
                this.model = state.model || "";
                this.storage = state.storage || "";
                this.battery = state.battery || 85;
                this.noIssues = state.noIssues || false;
                if (state.issues) {
                    this.issuesList.forEach(issue => {
                        if (state.issues[issue.key] !== undefined) issue.state = state.issues[issue.key];
                    });
                }
                if (this.step === 3) this.finish();
            } catch (e) {
                console.error("Error loading state:", e);
                this.resetAllState();
            }
        },

        resetAllState() {
            this.step = 1;
            this.brand = ""; this.series = ""; this.model = ""; this.storage = "";
            this.battery = 85;
            this.noIssues = false;
            this.resetResultsState();
            this.resetIssues();
            localStorage.removeItem("phoneSwapState");
        },

        resetResultsState() {
            this.finalValue = { min: 0, max: 0 };
            this.score = 0; this.baseValue = null; this.deduction = { min: 0, max: 0 };
            this.health = { battery: 0, screen: 0, speaker: 0, camera: 0 };
            this.tips = [];
            if (this.chart) { this.chart.destroy(); this.chart = null; }
            Alpine.store("phoneData").finalValue = this.finalValue;
        },

        resetIssues() {
            this.issuesList = this.issuesList.map(i => ({ ...i, state: false }));
        },

        saveState() {
            const state = {
                step: this.step, brand: this.brand, series: this.series, model: this.model,
                storage: this.storage, battery: this.battery, noIssues: this.noIssues,
                issues: this.issuesList.reduce((acc, i) => { acc[i.key] = i.state; return acc; }, {})
            };
            localStorage.setItem("phoneSwapState", JSON.stringify(state));
        },

        // --- WATCHERS ---
        setupWatchers() {
            this.$watch("brand", (newB, oldB) => {
                if (newB !== oldB) {
                    this.series = ""; this.model = ""; this.storage = "";
                    this.resetResultsState(); this.resetIssues(); this.tips = [];
                    this.noIssues = false;
                    this.battery = newB !== "iPhone" ? 80 : 85;
                }
                this.saveState();
            });

            this.$watch("series", (newS, oldS) => {
                if (newS !== oldS) { this.model = ""; this.storage = ""; this.resetIssues(); this.tips = []; this.noIssues = false; }
            });

            this.$watch("model", (newM, oldM) => {
                if (newM !== oldM) { this.storage = ""; this.resetIssues(); this.tips = []; this.noIssues = false; }
                if (this.model && this.storage) this.updateBaseValue();
            });

            this.$watch("storage", (newS, oldS) => {
                if (newS !== oldS && this.model && this.storage) this.updateBaseValue();
                this.saveState();
            });

            this.$watch("battery", () => { if (this.model) this.generateTips(); });

            this.$watch("issuesList", () => {
                if (this.model) this.generateTips();
                this.handleRegularIssueSelection();
            }, { deep: true });

            this.$watch("noIssues", () => {
                this.handleNoIssuesSelection();
                this.saveState();
            });

            this.$watch("step", () => this.saveState());
        },

        // --- DATABASE ACCESSORS ---
        get models() { return getPhoneDatabase(); },
        get seriesLabels() { return typeof getSeriesLabels === "function" ? getSeriesLabels() : {}; },

        availableSeries() {
            if (!this.brand) return [];
            const brandData = getPhoneDatabase()[this.brand];
            if (!brandData) return [];
            const values = Object.values(brandData);
            const hasNestedSeries = values.some(v => typeof v === "object" && !Array.isArray(v));
            return hasNestedSeries ? Object.keys(brandData) : [];
        },

        availableModels() {
            if (!this.brand) return [];
            const brandData = getPhoneDatabase()[this.brand];
            if (!brandData) return [];
            const values = Object.values(brandData);
            const hasNestedSeries = values.some(v => typeof v === "object" && !Array.isArray(v));

            if (hasNestedSeries) {
                if (this.series && brandData[this.series]) return Object.keys(brandData[this.series]);
                return Object.keys(brandData).reduce((acc, s) => {
                    const seriesObj = brandData[s];
                    if (seriesObj && !Array.isArray(seriesObj)) acc.push(...Object.keys(seriesObj));
                    return acc;
                }, []);
            } else return Object.keys(brandData);
        },

        availableStorages() {
            if (!this.brand || !this.model) return [];
            const db = getPhoneDatabase(); const brandData = db[this.brand];
            if (!brandData) return ["64GB", "128GB", "256GB"];

            if (brandData[this.model] && Array.isArray(brandData[this.model])) return brandData[this.model];
            if (this.series && brandData[this.series] && brandData[this.series][this.model]) return brandData[this.series][this.model];

            for (const seriesKey of Object.keys(brandData)) {
                const seriesObj = brandData[seriesKey];
                if (seriesObj && !Array.isArray(seriesObj) && Array.isArray(seriesObj[this.model])) return seriesObj[this.model];
            }
            return ["64GB", "128GB", "256GB"];
        },

        // --- PRICING LOGIC ---
        updateBaseValue() {
            if (!this.model || !this.storage || !this.modelBasePrices) { this.baseValue = null; return; }
            const modelEntry = this.modelBasePrices[this.model];
            if (modelEntry && modelEntry[this.storage]) { this.baseValue = modelEntry[this.storage]; return; }
            if (modelEntry) { const firstKey = Object.keys(modelEntry)[0]; if (firstKey) this.baseValue = modelEntry[firstKey]; return; }
            this.baseValue = null;
        },

        normalizeRange(input) {
            if (!input && input !== 0) return { min: 0, max: 0 };
            if (typeof input === "object" && input.min !== undefined && input.max !== undefined) return input;
            const n = Number(input) || 0; return { min: n, max: n + 30000 };
        },

        // --- MAIN CALCULATION ---
        async finish() {
            this.updateBaseValue();
            this.generateTips();

            try {
                await this.sendToDjango();
            } catch (err) {
                console.warn("API error — using client calculation:", err);
                this.useClientCalculation();
            }
        },

        // Use frontend calculation with all multipliers
        useClientCalculation() {
            this.finalValue = this.finalPrice;
            this.deduction = this.baseValue ? {
                min: this.baseValue.min - this.finalValue.min,
                max: this.baseValue.max - this.finalValue.max
            } : { min: 0, max: 0 };

            this.score = this.baseValue ? Math.max(0, Math.min(100, Math.round((this.finalValue.min / this.baseValue.min) * 100))) : 0;
            this.generateHealthMetrics();
            Alpine.store("phoneData").finalValue = this.finalValue;
            this.step = 3;
            this.saveState();
            this.$nextTick(() => this.createChart());
        },

        // Send pre-calculated values to backend
        async sendToDjango() {
            const activeIssues = this.issuesList.filter(i => i.state).map(i => i.key);
            const formData = new FormData();
            formData.append("brand", this.brand);
            formData.append("model", this.model);
            formData.append("storage", this.storage);
            formData.append("battery", this.displayBattery);
            formData.append("base_value", this.baseValue.min);
            formData.append("final_value", this.finalPrice.min);
            formData.append("no_issues", this.noIssues);
            activeIssues.forEach(issue => formData.append("issues[]", issue));

            const response = await fetch("/api/calculate/", {
                method: "POST",
                body: formData,
                headers: { "X-CSRFToken": typeof CSRF_TOKEN !== "undefined" ? CSRF_TOKEN : "" }
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();

            // Use backend response
            this.finalValue = this.normalizeRange(data.final_value);
            this.baseValue = this.normalizeRange(data.base_value);
            this.deduction = this.normalizeRange(data.deduction);
            this.score = data.score || 0;
            this.health = data.health || this.health;
            this.tips = data.tips || [];

            Alpine.store("phoneData").finalValue = this.finalValue;

            this.step = 3;
            this.saveState();
            this.$nextTick(() => this.createChart());
        },

        generateHealthMetrics() {
            const noIssuesSelected = this.issuesList.find(issue => issue.key === 'noIssues')?.state;

            if (noIssuesSelected) {
                // Perfect health if "No Issues" is selected
                this.health = {
                    battery: Math.max(80, this.displayBattery), // Minimum 80% if no issues
                    screen: 100,
                    speaker: 100,
                    camera: 100
                };
            } else {
                this.health = {
                    battery: Math.max(0, Math.min(100, this.displayBattery - (this.issuesList.find(i => i.key === "changedBattery" || i.key === "changedBattery_8")?.state ? 20 : 0))),
                    screen: this.issuesList.find(i => i.key.includes("screenCracked") || i.key.includes("changedScreen") || i.key.includes("zDamaged"))?.state ? 50 : 100,
                    speaker: this.issuesList.find(i => i.key.includes("speakerTopBad") || i.key.includes("speakerBottomBad"))?.state ? 60 : 100,
                    camera: this.issuesList.find(i => i.key.includes("damagedCamera") || i.key.includes("changedCamera"))?.state ? 70 : 100
                };
            }
        },

        generateTips() {
            const newTips = [];
            const engine = new DeductionEngine(this.baseValue?.min || 0, this.brand, this.model);
            const noIssuesSelected = this.issuesList.find(issue => issue.key === 'noIssues')?.state;

            // Battery health impact (deduction) - ONLY for iPhones below 80%
            if (!this.isAndroid && this.displayBattery < 80) {
                const batteryDeduction = DEDUCTION_CONFIG.BATTERY_DEDUCTIONS.LOW_BATTERY_HEALTH;
                newTips.push({
                    label: "Low battery health",
                    price: -batteryDeduction, // Negative for deduction
                    issue: "battery"
                });
            }

            // If "No Issues" is selected, show perfect condition message
            if (noIssuesSelected) {
                newTips.push({
                    label: "Perfect condition - no issues",
                    price: 0,
                    issue: "perfect"
                });
            } else {
                // Issue-based deductions (negative impacts)
                this.issuesList.forEach(issue => {
                    if (issue.state && issue.key !== 'noIssues') {
                        const deductionAmount = engine.calculateDeduction(issue.key);
                        newTips.push({
                            label: issue.label,
                            price: -deductionAmount, // Negative for deduction
                            issue: issue.key
                        });
                    }
                });

                // If no issues and good battery, show positive message
                if (newTips.length === 0 || (newTips.length === 1 && newTips[0].issue === "battery")) {
                    newTips.push({
                        label: "Your phone is in good condition",
                        price: 0,
                        issue: "excellent"
                    });
                }
            }

            // Sort by impact (most negative first)
            newTips.sort((a, b) => a.price - b.price);
            this.tips = newTips;
        },

        createChart() {
            const canvas = document.getElementById("valuationChart");
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            if (this.chart) this.chart.destroy();
            const avgFinal = Math.round((this.finalValue.min + this.finalValue.max) / 2);
            const avgDeduction = Math.round((this.deduction.min + this.deduction.max) / 2);
            this.chart = new Chart(ctx, {
                type: "doughnut",
                data: {
                    labels: ["Valuation", "Deduction"],
                    datasets: [{
                        data: [avgFinal, Math.max(0, avgDeduction)],
                        backgroundColor: ["#14B8A6", "#334155"],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: false,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: "white",
                                font: { size: 14 }
                            }
                        }
                    }
                }
            });
        },
        handleValuationButton() {
            console.log('handleValuationButton called');

            if (!this.hasConditionSelection()) {
                console.log('No condition selected');
                alert('Please select at least one condition or choose "No Issues"');
                return;
            }

            // Get authentication status
            const authMeta = document.querySelector('meta[name="user-authenticated"]');
            if (!authMeta) {
                console.error('Auth meta tag not found');
                alert('Authentication error. Please refresh the page.');
                return;
            }

            const isAuthenticated = authMeta.content === 'true';
            console.log('User authenticated:', isAuthenticated);

            if (!isAuthenticated) {
                // Save data for later restoration
                console.log('User not logged in, saving valuation...');
                this.saveValuationForLater();

                // Redirect to login
                const currentPath = window.location.pathname + window.location.search;
                window.location.href = `/auth/?next=${encodeURIComponent(currentPath)}`;
            } else {
                // User is logged in - proceed with valuation
                console.log('User logged in, calling finish()');
                this.finish();
            }
        },

        // NEW: Save valuation data
        saveValuationForLater() {
            console.log('Saving valuation data...');

            const valuationData = {
                brand: this.brand,
                model: this.model,
                storage: this.storage,
                battery: this.battery,
                noIssues: this.noIssues,
                issues: this.issuesList
                    .filter(issue => issue.state)
                    .map(issue => issue.key),
                step: 2,
                timestamp: Date.now()
            };

            console.log('Data to save:', valuationData);

            // Save to localStorage
            localStorage.setItem('pendingValuation', JSON.stringify(valuationData));

            console.log('Valuation saved to localStorage');
        },

        // NEW: Check for and restore valuation after login
        checkAndRestoreValuation() {
            console.log('Checking for pending valuation...');

            const authMeta = document.querySelector('meta[name="user-authenticated"]');
            if (!authMeta || authMeta.content !== 'true') {
                console.log('User not authenticated, skipping restoration');
                return;
            }

            // Check for pending valuation
            const pendingValuation = localStorage.getItem('pendingValuation');

            if (pendingValuation) {
                console.log('Found pending valuation');

                try {
                    const data = JSON.parse(pendingValuation);

                    // Check if data is not too old (2 hours)
                    const twoHoursAgo = Date.now() - (2 * 60 * 60 * 1000);
                    if (data.timestamp && data.timestamp < twoHoursAgo) {
                        console.log('Valuation data is too old, clearing');
                        this.clearPendingValuation();
                        return;
                    }

                    // Restore the phone selection
                    this.brand = data.brand || '';
                    this.model = data.model || '';
                    this.storage = data.storage || '';
                    this.battery = data.battery || 85;
                    this.noIssues = data.noIssues || false;

                    // Restore issues
                    if (data.issues && Array.isArray(data.issues)) {
                        this.issuesList.forEach(issue => {
                            issue.state = data.issues.includes(issue.key);
                        });
                    }

                    // Set step to 2 (conditions step)
                    this.step = 2;

                    console.log('Valuation restored successfully');

                    // Show message to user
                    setTimeout(() => {
                        if (this.brand && this.model && this.storage) {
                            const confirmRestore = confirm('We found your previous valuation! Would you like to see the results now?');
                            if (confirmRestore) {
                                this.finish(); // Calculate and show results
                            }
                        }
                    }, 1000);

                    // Clear the saved data
                    this.clearPendingValuation();

                } catch (e) {
                    console.error('Error restoring valuation:', e);
                    this.clearPendingValuation();
                }
            } else {
                console.log('No pending valuation found');
            }
        },

        // NEW: Clear pending valuation data
        clearPendingValuation() {
            localStorage.removeItem('pendingValuation');
            console.log('Cleared pending valuation data');
        },

        saveValuationForLater() {
            const valuationData = {
                brand: this.brand,
                model: this.model,
                storage: this.storage,
                battery: this.battery,
                noIssues: this.noIssues,
                issues: this.issuesList
                    .filter(issue => issue.state)
                    .map(issue => issue.key),
                // Save the raw values needed for calculation
                baseValue: this.baseValue,
                timestamp: Date.now(),
                step: 2  // Save current step
            };

            // Save in multiple places for reliability
            localStorage.setItem('pendingValuation', JSON.stringify(valuationData));
            sessionStorage.setItem('pendingValuation', JSON.stringify(valuationData));

            // Also save in a cookie that Django can read
            document.cookie = `pending_valuation=${encodeURIComponent(JSON.stringify(valuationData))}; path=/; max-age=3600`; // 1 hour
        },

        async init() {

            // Load history
            this.loadSwapHistory();
            try {
                const cacheBuster = Date.now() + Math.random();
                const res = await fetch("/static/baseprices.json?t=" + cacheBuster);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const rawPrices = await res.json();
                this.modelBasePrices = this.expandStoragePrices(rawPrices);
            } catch (err) {
                console.error("Failed to load base prices:", err);
                this.modelBasePrices = {};
            }

            this.loadState();
            this.setupWatchers();
            this.checkAndRestoreValuation();
        },

        // Add validation method
        validateTargetPrice() {
            if (this.targetPrice < 0) {
                this.targetPrice = 0;
            }
            if (this.targetPrice > 100000000) { // 100 million max
                this.targetPrice = 100000000;
            }
        },

        // Restore swap from history 
        restoreSwap(swap) {
            this.targetPrice = swap.targetPrice;
            this.$nextTick(() => {
                this.calculateSwap();
            });
        },

        // ADD THIS NEW METHOD
        checkAndRestoreValuation() {
            const isAuthenticated = document.querySelector('meta[name="user-authenticated"]').content === 'true';

            if (!isAuthenticated) return;

            // Check for pending valuation
            const pendingValuation = localStorage.getItem('pendingValuation') ||
                sessionStorage.getItem('pendingValuation');

            if (pendingValuation) {
                try {
                    const data = JSON.parse(pendingValuation);

                    // Check if data is not too old (2 hours)
                    const twoHoursAgo = Date.now() - (2 * 60 * 60 * 1000);
                    if (data.timestamp && data.timestamp < twoHoursAgo) {
                        this.clearPendingValuation();
                        return;
                    }

                    // Restore the phone selection
                    this.brand = data.brand || '';
                    this.model = data.model || '';
                    this.storage = data.storage || '';
                    this.battery = data.battery || 85;
                    this.noIssues = data.noIssues || false;

                    // Restore issues
                    if (data.issues && Array.isArray(data.issues)) {
                        this.issuesList.forEach(issue => {
                            issue.state = data.issues.includes(issue.key);
                        });
                    }

                    // If baseValue was saved, restore it
                    if (data.baseValue) {
                        this.baseValue = data.baseValue;
                    } else {
                        // Otherwise calculate it fresh
                        this.updateBaseValue();
                    }

                    // Calculate and show results AUTOMATICALLY
                    this.$nextTick(() => {
                        setTimeout(() => {
                            if (this.brand && this.model && this.storage) {
                                this.calculateAndShowResults();
                            }
                        }, 500); // Small delay to ensure DOM is ready
                    });

                    // Clear the saved data
                    this.clearPendingValuation();

                } catch (e) {
                    console.error('Error restoring valuation:', e);
                    this.clearPendingValuation();
                }
            }
        },

        // HELPER METHOD
        calculateAndShowResults() {
            // Force calculation
            this.updateBaseValue();
            this.generateTips();
            this.useClientCalculation(); // Use client-side calculation immediately
            this.step = 3; // Jump to results

            // Show notification
            this.$dispatch('notify', {
                type: 'success',
                message: 'Your valuation has been restored!'
            });

            // Track the restoration
            if (typeof gtag !== 'undefined') {
                gtag('event', 'valuation_restored', {
                    'event_category': 'valuation',
                    'phone_brand': this.brand,
                    'phone_model': this.model
                });
            }
        },

        //CLEANUP METHOD
        clearPendingValuation() {
            localStorage.removeItem('pendingValuation');
            sessionStorage.removeItem('pendingValuation');
            document.cookie = 'pending_valuation=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
        },

        formatCurrency(amount) {
            const value = Number(amount || 0);
            if (value < 0) return "-₦" + Math.abs(value).toLocaleString();
            return "₦" + value.toLocaleString();
        },

        formatCurrencyRange(range) {
            if (!range) return "₦0";
            return `₦${range.min.toLocaleString()} – ₦${range.max.toLocaleString()}`;
        },

        exploreVendors() {
            this.$nextTick(() => {
                const vendorsSection = document.getElementById('vendors-section');
                if (vendorsSection) {
                    vendorsSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        },
        // Add these methods to your existing phoneSwap object:

        // NEW: Check if any condition is selected
        hasConditionSelection() {
            // Check if "No Issues" is selected
            if (this.noIssues) {
                return true;
            }

            // Check if any regular issues are selected
            const hasSelectedIssues = this.issuesList.some(issue =>
                issue.state && issue.key !== 'noIssues'
            );

            return hasSelectedIssues;
        },

        // NEW: Handle "No Issues" selection
        handleNoIssuesClick() {
            this.noIssues = !this.noIssues;

            if (this.noIssues) {
                // Uncheck all other issues when "No Issues" is selected
                this.issuesList.forEach(issue => {
                    if (issue.key !== 'noIssues') {
                        issue.state = false;
                    }
                });
            }
        },

        // NEW: Handle regular issue selection
        handleRegularIssueSelection() {
            // If any regular issue is selected, turn off "No Issues"
            const hasRegularIssues = this.issuesList.some(issue =>
                issue.key !== 'noIssues' && issue.state === true
            );

            if (hasRegularIssues) {
                this.noIssues = false;
            }
        },

        // NEW: Handle when "No Issues" is selected via watcher
        handleNoIssuesSelection() {
            if (this.noIssues) {
                // Uncheck all other issues when "No Issues" is selected
                this.issuesList.forEach(issue => {
                    if (issue.key !== 'noIssues') {
                        issue.state = false;
                    }
                });
            }
        },
        // Quick price selection
        setQuickPrice(price) {
            console.log('Quick price selected:', price);

            // Set the price
            this.targetPrice = price;

            // If user has completed a valuation, auto-calculate AND save
            if (this.finalValue && this.finalValue.min > 0) {
                console.log('Auto-calculating swap...');

                // Simple calculation
                const swapAmount = price - this.finalValue.min;

                // Create swap result
                this.swapResult = {
                    currentValue: this.finalValue.min,
                    targetPrice: price,
                    swapAmount: swapAmount,
                    message: this.getSwapMessage(swapAmount),
                    icon: this.getSwapIcon(swapAmount),
                    percentageDifference: Math.round((swapAmount / this.finalValue.min) * 100 * 10) / 10,
                    isPositiveSwap: swapAmount > 0
                };

                // ✅ AUTO-SAVE TO DATABASE
                this.saveSwapToDatabaseDirect();

                // Show success
                this.showNotification('Swap calculated and saved!', 'success');
            } else {
                this.showNotification('Price set! Complete valuation then click Calculate Swap', 'info');
            }
        },



        async calculateSwap() {
            // Validation
            if (!this.targetPrice || this.targetPrice <= 0) {
                this.showNotification('Please enter a valid target phone price', 'error');
                return;
            }

            if (!this.finalValue || this.finalValue.min <= 0) {
                this.showNotification('Please complete a phone valuation first', 'error');
                return;
            }

            // Show loading state
            const calculateBtn = document.getElementById('calculateSwapBtn');
            const originalText = calculateBtn.innerHTML;
            calculateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Calculating...';
            calculateBtn.disabled = true;

            try {
                // ✅ FIRST: Always save to database (simple calculation)
                const saveSuccess = await this.saveSwapToDatabaseDirect();

                if (saveSuccess) {
                    // ✅ THEN: Try backend calculation (optional)
                    try {
                        const response = await this.calculateSwapBackend();
                        if (response.success) {
                            this.swapResult = response.data;
                            this.showNotification('Swap calculation completed!', 'success');
                        } else {
                            // Fallback to client calculation
                            this.useClientSwapCalculation();
                            this.showNotification('Swap saved with client calculation', 'info');
                        }
                    } catch (backendError) {
                        // Fallback to client calculation
                        this.useClientSwapCalculation();
                        this.showNotification('Swap saved with client calculation', 'info');
                    }

                    // Save to local history
                    this.saveSwapToHistory();
                } else {
                    throw new Error('Failed to save swap to database');
                }
            } catch (error) {
                console.error('Swap calculation error:', error);
                this.showNotification('Error saving swap', 'error');
            } finally {
                // Restore button state
                calculateBtn.innerHTML = originalText;
                calculateBtn.disabled = false;
            }
        },


        async saveSwapToDatabaseDirect() {
            try {
                const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;

                // Simple calculation
                const currentValue = this.finalValue.min;
                const targetPrice = this.targetPrice;
                const swapAmount = targetPrice - currentValue;

                const saveData = {
                    current_value: currentValue,
                    target_price: targetPrice,
                    swap_amount: swapAmount,
                    brand: this.brand || '',
                    model: this.model || '',
                    storage: this.storage || '',
                };

                console.log('Saving swap to database:', saveData);

                const response = await fetch('/api/swap/save/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': csrfToken,
                    },
                    body: JSON.stringify(saveData)
                });

                const result = await response.json();
                console.log('Save response:', result);

                return result.success === true;

            } catch (error) {
                console.error('Direct save failed:', error);
                return false;
            }
        },

        // Backend calculation
        async calculateSwapBackend() {
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;

            const formData = new FormData();
            formData.append('current_value', this.finalValue.min);
            formData.append('target_price', this.targetPrice);
            formData.append('brand', this.brand);
            formData.append('model', this.model);
            formData.append('storage', this.storage);

            // Add authentication token if user is logged in
            const userAuthenticated = document.querySelector('meta[name="user-authenticated"]')?.content === 'true';
            if (userAuthenticated) {
                formData.append('user_id', '{{ user.id }}'); // You'll need to pass this from Django
            }

            try {
                const response = await fetch('/api/swap/calculate/', {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'X-CSRFToken': csrfToken,
                        'X-Requested-With': 'XMLHttpRequest'
                    }
                });

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                return await response.json();
            } catch (error) {
                throw error;
            }
        },

        // Client-side fallback calculation
        useClientSwapCalculation() {
            const currentValue = this.finalValue.min;
            const targetPrice = parseFloat(this.targetPrice);
            const swapAmount = targetPrice - currentValue;

            // Apply any business logic rules
            const adjustedAmount = this.applySwapRules(swapAmount, currentValue, targetPrice);

            this.swapResult = {
                currentValue: currentValue,
                targetPrice: targetPrice,
                swapAmount: adjustedAmount,
                message: this.getSwapMessage(adjustedAmount),
                icon: this.getSwapIcon(adjustedAmount),
                isPositiveSwap: adjustedAmount <= 0, // True if user gets money back
                percentageDifference: Math.round((adjustedAmount / currentValue) * 100)
            };
        },

        // Apply business rules for swaps
        applySwapRules(swapAmount, currentValue, targetPrice) {
            let finalAmount = swapAmount;

            // Example rules:
            // 1. Minimum swap amount
            if (finalAmount > 0 && finalAmount < 10000) {
                finalAmount = 10000; // Minimum add-on
            }

            // 2. Maximum credit back (limit to 50% of current value)
            if (finalAmount < 0) {
                const maxCredit = currentValue * 0.5;
                finalAmount = Math.max(finalAmount, -maxCredit);
            }

            // 3. Round to nearest 5000
            finalAmount = Math.round(finalAmount / 5000) * 5000;

            return finalAmount;
        },

        // Get user-friendly message
        getSwapMessage(swapAmount) {
            if (swapAmount > 0) {
                return `You need to add ₦${swapAmount.toLocaleString()} to swap`;
            } else if (swapAmount < 0) {
                return `You'll get ₦${Math.abs(swapAmount).toLocaleString()} back`;
            } else {
                return "Perfect swap! No extra payment needed";
            }
        },

        // Get appropriate icon
        getSwapIcon(swapAmount) {
            if (swapAmount > 100000) return '💸'; // Large payment
            if (swapAmount > 0) return '💰'; // Small payment
            if (swapAmount < -100000) return '🎉'; // Large credit
            if (swapAmount < 0) return '💎'; // Small credit
            return '🤝'; // Exact match
        },

        // Save swap to history
        saveSwapToHistory() {
            const swapHistory = JSON.parse(localStorage.getItem('swapHistory') || '[]');

            const swapRecord = {
                id: Date.now(),
                timestamp: new Date().toISOString(),
                currentPhone: {
                    brand: this.brand,
                    model: this.model,
                    storage: this.storage,
                    value: this.finalValue.min
                },
                targetPrice: this.targetPrice,
                result: this.swapResult,
                userAuthenticated: document.querySelector('meta[name="user-authenticated"]')?.content === 'true'
            };

            // Keep only last 10 swaps
            swapHistory.unshift(swapRecord);
            if (swapHistory.length > 10) {
                swapHistory.pop();
            }

            localStorage.setItem('swapHistory', JSON.stringify(swapHistory));
            this.swapHistory = swapHistory;
        },

        // Load swap history
        loadSwapHistory() {
            try {
                const history = JSON.parse(localStorage.getItem('swapHistory') || '[]');
                this.swapHistory = history;
            } catch (error) {
                console.error('Error loading swap history:', error);
                this.swapHistory = [];
            }
        },

        // Share swap result
        shareSwapResult() {
            if (!this.swapResult) return;

            const shareText = `📱 Phone Swap Calculation on PhoneSwap!\n\nMy ${this.brand} ${this.model} ${this.storage}\nCurrent Value: ₦${this.finalValue.min.toLocaleString()}\nTarget Price: ₦${this.swapResult.targetPrice.toLocaleString()}\n\n${this.swapResult.message}\n\nCheck out PhoneSwap for your phone valuation!`;

            // Use Web Share API if available
            if (navigator.share) {
                navigator.share({
                    title: 'My Phone Swap Calculation',
                    text: shareText,
                    url: window.location.href
                }).catch(error => {
                    // Fallback to copying to clipboard
                    this.copyToClipboard(shareText);
                });
            } else {
                // Fallback to copying to clipboard
                this.copyToClipboard(shareText);
            }
        },

        // Copy to clipboard
        copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                this.showNotification('Swap details copied to clipboard!', 'success');
            }).catch(() => {
                this.showNotification('Failed to copy to clipboard', 'error');
            });
        },

        // Show notification
        showNotification(message, type = 'info') {
            this.$dispatch('show-notification', {
                message: message,
                type: type
            });
        },

        shareResults() {
            console.log('Share results function called');

            // Create a beautiful share card
            const shareCard = document.createElement('div');
            shareCard.className = 'share-card bg-gradient-to-br from-slate-900 to-slate-800 border border-cyan-500/20 rounded-2xl p-6 max-w-md mx-auto';

            // USE this.staticLogoUrl HERE instead of the template tag
            shareCard.innerHTML = `
        <div class="text-center mb-6">
            <div class="flex items-center justify-center gap-3 mb-4">
                <img src="${this.staticLogoUrl}" 
                     alt="PhoneSwap" 
                     class="h-12 w-12 rounded-full">
            </div>
            <p class="text-slate-300 text-sm">Phone Valuation Report</p>
        </div>
        
        <!-- Phone Details -->
        <div class="bg-slate-800/30 rounded-xl p-4 border border-slate-600 text-center mb-6">
            <h3 class="text-slate-300 font-semibold mb-2">Phone Details</h3>
            <p class="text-white text-sm">${this.model} ${this.storage}</p>
        </div>
        
        <!-- Score and Chart Section -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6 p-6 bg-slate-800/30 rounded-2xl mb-6">
            <div class="w-40 h-40 rounded-full flex items-center justify-center">
                <canvas id="shareValuationChart" width="120" height="120"></canvas>
            </div>
            <div class="flex-1 text-center sm:text-left">
                <p class="text-sm text-slate-300">Score</p>
                <p class="text-2xl font-bold text-white">${this.score} / 100</p>
                <p class="text-sm text-slate-300 mt-3">Valued at</p>
                <p class="text-2xl font-bold text-emerald-300">${this.formatCurrencyRange(this.finalValue)}</p>
            </div>
        </div>
        
        <!-- Health Metrics -->
        <div class="space-y-4 mb-6">
            <h3 class="text-lg font-semibold text-white mb-3">Health Metrics</h3>
            ${Object.entries(this.health).map(([key, value]) => `
                <div class="flex items-center gap-4">
                    <div class="w-24 text-sm capitalize text-slate-300">${key}</div>
                    <div class="flex-1 max-w-98">
                        <div class="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                            <div class="h-3 rounded-full transition-all ${key === 'battery' ? 'bg-emerald-400' :
                    key === 'screen' ? 'bg-sky-400' :
                        key === 'speaker' ? 'bg-rose-400' : 'bg-yellow-300'
                }" style="width: ${value}%"></div>
                        </div>
                    </div>
                    <div class="w-12 text-right font-semibold text-slate-300">${value}%</div>
                </div>
            `).join('')}
        </div>

        <!-- Valuation Summary with Deductions -->
        <div class="bg-slate-800/50 rounded-xl p-4 border border-slate-700 mb-6">
            <h3 class="text-lg font-semibold text-white mb-4 text-center">Valuation Summary</h3>
            <!-- Individual Deductions -->
            <div class="space-y-3 mt-4">
                ${this.tips.filter(tip => tip.price < 0).map(tip => `
                    <div class="flex justify-between items-center py-2 border-b border-slate-600/50 last:border-b-0">
                        <div class="text-slate-300 text-sm">${tip.label}</div>
                        <span class="text-rose-400 font-semibold text-sm">
                            -${this.formatCurrency(Math.abs(tip.price))}
                        </span>
                    </div>
                `).join('')}
            </div>

            <!-- Total Deductions -->
            <div class="flex justify-between items-center py-3 border-t border-slate-600 mt-4 pt-4">
                <div class="text-rose-300">
                    <div class="font-medium">Total Deductions</div>
                    <div class="text-xs text-rose-400">Based on condition issues</div>
                </div>
                <span class="text-rose-300 font-semibold text-lg">
                    -${this.formatCurrency(this.deduction.min)}
                </span>
            </div>

            <!-- Final Value -->
            <div class="flex justify-between items-center py-3 border-t border-emerald-500/30 mt-3 pt-4 bg-emerald-500/5 rounded-lg px-3">
                <div class="text-emerald-300">
                    <div class="font-medium text-lg">Final Value</div>
                    <div class="text-xs text-emerald-400">After all deductions</div>
                </div>
                <span class="text-emerald-300 font-bold text-xl">
                    ${this.formatCurrencyRange(this.finalValue)}
                </span>
            </div>
        </div>

        

        <!-- Footer -->
        <div class="text-center mt-6 pt-4 border-t border-slate-700">
            <p class="text-slate-400 text-xs">Generated by PhoneSwap • ${new Date().toLocaleDateString()}</p>
        </div>
    `;

            // Create share modal
            const shareModal = document.createElement('div');
            shareModal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4';
            shareModal.innerHTML = `
        <div class="bg-slate-900 border border-cyan-500/30 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl share-modal-content">
            <!-- Header with close button -->
            <div class="flex justify-between items-center p-6 pb-4 border-b border-slate-700 sticky top-0 bg-slate-900 rounded-t-2xl z-10">
                <h3 class="text-xl font-bold text-white">Share Your Results</h3>
                <button id="closeModalTop" class="text-slate-400 hover:text-white transition p-2 hover:bg-slate-800 rounded-lg">
                    <i class="fa-solid fa-xmark text-xl"></i>
                </button>
            </div>

            <!-- Scrollable Content -->
            <div class="flex-1 overflow-y-auto p-6">
                <!-- Share Card Preview -->
                <div class="mb-6 transform origin-center" id="shareCardPreview">
                    ${shareCard.innerHTML}
                </div>

                <!-- Share Platforms -->
                <div class="grid grid-cols-4 gap-4 mb-6">
                    <button data-platform="whatsapp" class="flex flex-col items-center p-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl transition group platform-btn">
                        <i class="fab fa-whatsapp text-white text-xl mb-2"></i>
                        <span class="text-white text-xs font-medium">WhatsApp</span>
                    </button>

                    <button data-platform="twitter" class="flex flex-col items-center p-3 bg-sky-600 hover:bg-sky-500 rounded-xl transition group platform-btn">
                        <i class="fab fa-twitter text-white text-xl mb-2"></i>
                        <span class="text-white text-xs font-medium">Twitter</span>
                    </button>

                    <button data-platform="facebook" class="flex flex-col items-center p-3 bg-blue-600 hover:bg-blue-500 rounded-xl transition group platform-btn">
                        <i class="fab fa-facebook text-white text-xl mb-2"></i>
                        <span class="text-white text-xs font-medium">Facebook</span>
                    </button>

                    <button data-platform="copy" class="flex flex-col items-center p-3 bg-cyan-600 hover:bg-cyan-500 rounded-xl transition group platform-btn">
                        <i class="fa-solid fa-link text-white text-xl mb-2"></i>
                        <span class="text-white text-xs font-medium">Copy</span>
                    </button>
                </div>

                <!-- Download Options -->
                <div class="grid grid-cols-2 gap-3 mb-6">
                    <button id="downloadImage" class="flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition">
                        <i class="fa-solid fa-download text-cyan-400"></i>
                        <span class="text-white text-sm font-medium">Download Image</span>
                    </button>
                    
                    <button id="downloadPDF" class="flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition">
                        <i class="fa-solid fa-file-pdf text-rose-400"></i>
                        <span class="text-white text-sm font-medium">Save as PDF</span>
                    </button>
                </div>
            </div>

            <!-- Footer with Cancel Button -->
            <div class="p-6 pt-4 border-t border-slate-700 sticky bottom-0 bg-slate-900 rounded-b-2xl">
                <div class="flex justify-center">
                    <button id="closeModalBottom" class="px-8 py-3 text-slate-300 hover:text-white border border-slate-600 hover:border-slate-400 rounded-full transition font-medium cancel-btn w-full max-w-xs">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    `;

            // Add to DOM
            document.body.appendChild(shareModal);

            // Create chart for share card
            setTimeout(() => {
                const shareChartCanvas = document.getElementById('shareValuationChart');
                if (shareChartCanvas) {
                    const ctx = shareChartCanvas.getContext('2d');
                    const avgFinal = Math.round((this.finalValue.min + this.finalValue.max) / 2);
                    const avgDeduction = Math.round((this.deduction.min + this.deduction.max) / 2);

                    new Chart(ctx, {
                        type: "doughnut",
                        data: {
                            labels: ["Valuation", "Deduction"],
                            datasets: [{
                                data: [avgFinal, Math.max(0, avgDeduction)],
                                backgroundColor: ["#14B8A6", "#334155"],
                                borderWidth: 0
                            }]
                        },
                        options: {
                            responsive: false,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    display: false
                                }
                            },
                            cutout: '65%'
                        }
                    });
                }
            }, 100);

            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';

            // Close modal function
            const closeModal = () => {
                document.body.style.overflow = '';
                shareModal.remove();
            };

            // Add event listeners directly
            const closeModalTop = shareModal.querySelector('#closeModalTop');
            const closeModalBottom = shareModal.querySelector('#closeModalBottom');

            if (closeModalTop) {
                closeModalTop.addEventListener('click', closeModal);
            }

            if (closeModalBottom) {
                closeModalBottom.addEventListener('click', closeModal);
            }

            // Close when clicking outside modal
            shareModal.addEventListener('click', (event) => {
                if (event.target === shareModal) {
                    closeModal();
                }
            });

            // Close with Escape key
            const handleEscapeKey = (event) => {
                if (event.key === 'Escape') {
                    closeModal();
                }
            };
            document.addEventListener('keydown', handleEscapeKey);

            // Helper functions
            const captureShareCard = async () => {
                const preview = document.getElementById('shareCardPreview');
                return await html2canvas(preview, {
                    backgroundColor: '#0f172a',
                    scale: 2,
                    logging: false,
                    useCORS: true,
                    allowTaint: true
                });
            };

            const downloadCanvas = (canvas, filename) => {
                const link = document.createElement('a');
                link.download = filename;
                link.href = canvas.toDataURL('image/png');
                link.click();
            };

            const downloadAsImage = async () => {
                const canvas = await captureShareCard();
                downloadCanvas(canvas, `phoneswap-valuation-${Date.now()}.png`);
                showToast('Image downloaded!', 'success');
            };

            const downloadAsPDF = async () => {
                try {
                    const canvas = await captureShareCard();
                    const { jsPDF } = window.jspdf;
                    const pdf = new jsPDF();
                    const imgData = canvas.toDataURL('image/png');

                    const pdfWidth = pdf.internal.pageSize.getWidth();
                    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

                    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                    pdf.save(`phoneswap-valuation-${Date.now()}.pdf`);
                    showToast('PDF downloaded!', 'success');
                } catch (error) {
                    showToast('Failed to generate PDF', 'error');
                    console.error('PDF generation error:', error);
                }
            };

            const showToast = (message, type = 'info') => {
                const toast = document.createElement('div');
                toast.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg border ${type === 'success' ? 'bg-emerald-900/90 border-emerald-500 text-emerald-100' :
                    type === 'error' ? 'bg-rose-900/90 border-rose-500 text-rose-100' :
                        'bg-cyan-900/90 border-cyan-500 text-cyan-100'
                    } transform translate-x-full transition-transform duration-300`;
                toast.textContent = message;
                document.body.appendChild(toast);

                setTimeout(() => toast.classList.remove('translate-x-full'), 100);
                setTimeout(() => {
                    toast.classList.add('translate-x-full');
                    setTimeout(() => toast.remove(), 300);
                }, 3000);
            };

            // Platform sharing functions
            const shareToPlatform = async (platform) => {
                try {
                    const canvas = await captureShareCard();

                    switch (platform) {
                        case 'whatsapp':
                            // Convert canvas to blob and create share data
                            canvas.toBlob(async (blob) => {
                                try {
                                    const file = new File([blob], 'phoneswap-valuation.png', { type: 'image/png' });
                                    const shareText = `📱 My Phone Valuation on PhoneSwap!\n\nScore: ${this.score}/100\nValue: ${this.formatCurrencyRange(this.finalValue)}\n\nPhone: ${this.brand} ${this.model} ${this.storage}\nBattery: ${this.displayBattery}%\n\nCheck out PhoneSwap for your phone valuation!`;

                                    // Use Web Share API if available
                                    if (navigator.share && navigator.canShare) {
                                        const shareData = {
                                            files: [file],
                                            text: shareText
                                        };

                                        if (navigator.canShare(shareData)) {
                                            await navigator.share(shareData);
                                            showToast('Shared via WhatsApp!', 'success');
                                        } else {
                                            // Fallback to WhatsApp URL scheme
                                            const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
                                            window.open(whatsappUrl, '_blank');
                                            showToast('Opening WhatsApp...', 'info');
                                        }
                                    } else {
                                        // Fallback for browsers without Web Share API
                                        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
                                        window.open(whatsappUrl, '_blank');
                                        showToast('Opening WhatsApp...', 'info');
                                    }
                                } catch (error) {
                                    console.error('WhatsApp share error:', error);
                                    showToast('Failed to share on WhatsApp', 'error');
                                }
                            });
                            break;

                        case 'twitter':
                            const tweetText = `My ${this.brand} ${this.model} is valued at ${this.formatCurrencyRange(this.finalValue)} with a score of ${this.score}/100 on @PhoneSwap! 📱\n\n#PhoneValuation #PhoneSwap`;
                            const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
                            window.open(twitterUrl, '_blank', 'width=600,height=400');
                            showToast('Opening Twitter...', 'info');
                            break;

                        case 'facebook':
                            const fbText = `My phone valuation on PhoneSwap: ${this.formatCurrencyRange(this.finalValue)} - Score: ${this.score}/100`;
                            const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(fbText)}`;
                            window.open(fbUrl, '_blank', 'width=600,height=400');
                            showToast('Opening Facebook...', 'info');
                            break;

                        case 'copy':
                            canvas.toBlob(async (blob) => {
                                try {
                                    await navigator.clipboard.write([
                                        new ClipboardItem({ 'image/png': blob })
                                    ]);
                                    showToast('Screenshot copied to clipboard!', 'success');
                                    closeModal();
                                } catch (error) {
                                    console.error('Copy to clipboard error:', error);
                                    // Fallback: download image
                                    downloadCanvas(canvas, 'phoneswap-valuation.png');
                                    showToast('Image downloaded instead!', 'info');
                                }
                            });
                            break;
                    }
                } catch (error) {
                    console.error('Platform share error:', error);
                    showToast('Failed to share. Please try again.', 'error');
                }
            };

            // Add event listeners for platform buttons
            const platformButtons = shareModal.querySelectorAll('[data-platform]');
            platformButtons.forEach(button => {
                button.addEventListener('click', () => {
                    const platform = button.getAttribute('data-platform');
                    shareToPlatform(platform);
                });
            });

            // Add event listeners for download buttons
            const downloadImageBtn = shareModal.querySelector('#downloadImage');
            const downloadPDFBtn = shareModal.querySelector('#downloadPDF');

            if (downloadImageBtn) {
                downloadImageBtn.addEventListener('click', downloadAsImage);
            }

            if (downloadPDFBtn) {
                downloadPDFBtn.addEventListener('click', downloadAsPDF);
            }

            // Cleanup event listener when modal closes
            const cleanup = () => {
                document.removeEventListener('keydown', handleEscapeKey);
            };

            // Override closeModal to include cleanup
            const originalCloseModal = closeModal;
            closeModal = () => {
                cleanup();
                originalCloseModal();
            };
        }
    }));
});

// Event listeners for WhatsApp
document.addEventListener("click", (e) => {
    const btn = e.target.closest(".whatsapp-btn");
    if (!btn) return;
    if (!IS_AUTH) return;
    e.preventDefault();
    const sellerName = btn.dataset.sellerName;
    const whatsappNumber = btn.dataset.whatsappNumber;
    if (sellerName && whatsappNumber) {
        window.openWhatsAppPopup(sellerName, whatsappNumber);
    }
});

document.addEventListener("click", function (e) {
    const popup = document.getElementById("whatsappPopup");
    if (!popup || popup.classList.contains("hidden")) return;
    const content = popup.querySelector("div");
    if (
        content &&
        !content.contains(e.target) &&
        !e.target.closest(".whatsapp-btn")
    ) {
        window.togglePopup();
    }
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") window.togglePopup();
});


