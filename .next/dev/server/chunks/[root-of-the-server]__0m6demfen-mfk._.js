module.exports=[(()=>{"use strict";return["[project]/src/app/manifest--route-entry.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["GET"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/app/manifest--route-entry.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/manifest.ts [app-route] (ecmascript)");
}),"[project]/src/app/manifest--route-entry.js [app-route] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/manifest.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$metadata$2f$resolve$2d$route$2d$data$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/metadata/resolve-route-data.js [app-route] (ecmascript)");
;
;
;
const contentType = "application/manifest+json";
const cacheControl = "public, max-age=0, must-revalidate";
const fileType = "manifest";
if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"] !== 'function') {
    throw new Error('Default export is missing in "./manifest.ts"');
}
async function GET() {
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$manifest$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
    const content = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$metadata$2f$resolve$2d$route$2d$data$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveRouteData"])(data, fileType);
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](content, {
        headers: {
            'Content-Type': contentType,
            'Cache-Control': cacheControl
        }
    });
}
;
}),"[project]/src/app/manifest.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>manifest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/site.ts [app-route] (ecmascript)");
;
function manifest() {
    return {
        name: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["siteConfig"].name,
        short_name: "Crystal Touch",
        description: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["siteConfig"].description,
        start_url: "/",
        display: "standalone",
        background_color: "#fbfefd",
        theme_color: "#0f8a5f",
        icons: [
            {
                src: "/icon",
                sizes: "64x64",
                type: "image/png"
            }
        ]
    };
}
}),"[project]/src/config/site.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "navLinks",
    ()=>navLinks,
    "primaryServices",
    ()=>primaryServices,
    "services",
    ()=>services,
    "siteConfig",
    ()=>siteConfig
]);
const siteConfig = {
    name: "Crystal Touch Cleaning Services",
    shortName: "Crystal Touch",
    legalName: "Crystal Touch Cleaning Services",
    ssmNo: "202603315476 (AS0525596-M)",
    tagline: "Sparkling Spaces, Effortlessly Fresh.",
    description: "Professional home and commercial cleaning services in Kuala Lumpur, Shah Alam & Selangor, Malaysia. Crystal Touch Cleaning Services delivers reliable home, office and deep cleaning, air-conditioning servicing, sofa, mattress and curtain cleaning, carpet cleaning, and paint repair & decorating for homes, offices, and post-renovation spaces.",
    url: "https://mkbloomcleaning.com",
    phone: "+60 11-2883 3834",
    phoneHref: "tel:+601128833834",
    whatsapp: "https://wa.me/601128833834",
    email: "kingsulaiman2@gmail.com",
    emailHref: "mailto:kingsulaiman2@gmail.com",
    address: {
        street: "A25-03A, Vista Sentul Residences, Jalan Sinar Sentul",
        postcode: "51100",
        locality: "Kuala Lumpur",
        region: "Wilayah Persekutuan Kuala Lumpur",
        country: "Malaysia",
        full: "A25-03A, Vista Sentul Residences, Jalan Sinar Sentul, 51100 Kuala Lumpur, Malaysia",
        mapQuery: "Vista Sentul Residences, Jalan Sinar Sentul, 51100 Kuala Lumpur"
    },
    hours: "Monday–Sunday, 9 AM–6 PM",
    hoursStructured: "Mo-Su 09:00-18:00",
    socials: {
        facebook: "https://www.facebook.com/",
        instagram: "https://www.instagram.com/"
    },
    highlights: [
        "SSM Registered",
        "5+ Years Experience",
        "Professional Cleaning Staff",
        "Eco-Friendly Cleaning Products",
        "No Upfront Payment",
        "Customer Satisfaction Guarantee"
    ]
};
const services = [
    {
        slug: "home-cleaning",
        name: "Home Cleaning",
        short: "Regular and one-off home cleaning that keeps your space fresh, healthy, and welcoming.",
        description: "Our home cleaning service is designed for busy households that want a consistently clean and comfortable living space. From dusting and mopping to kitchen and bathroom sanitization, our trained team handles the details so you can enjoy more time at home.",
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1600&auto=format&fit=crop",
        icon: "home",
        features: [
            "Thorough dusting and surface wipe-downs",
            "Kitchen and bathroom sanitization",
            "Vacuuming and mopping of floors",
            "Eco-friendly products safe for families",
            "Flexible scheduling to suit your routine"
        ],
        idealFor: [
            "Apartments & condos",
            "Landed homes",
            "Busy families",
            "Regular upkeep"
        ]
    },
    {
        slug: "office-cleaning",
        name: "Office Cleaning",
        short: "A spotless workplace that supports productivity and leaves a lasting impression.",
        description: "Create a clean, professional environment for your team and clients. Our office cleaning service covers workstations, meeting rooms, common areas, and restrooms with minimal disruption to your operations.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
        icon: "building",
        features: [
            "Workstation and desk sanitization",
            "Meeting room and pantry cleaning",
            "Restroom deep hygiene care",
            "Trash removal and floor care",
            "After-hours scheduling available"
        ],
        idealFor: [
            "Corporate offices",
            "Retail spaces",
            "Clinics",
            "Co-working spaces"
        ]
    },
    {
        slug: "deep-cleaning",
        name: "Deep Cleaning",
        short: "An intensive top-to-bottom clean that reaches the grime everyday cleaning misses.",
        description: "When your space needs more than a routine clean, our deep cleaning service tackles built-up dirt, grease, and hidden dust. Perfect for seasonal refreshes or before special occasions.",
        image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=1600&auto=format&fit=crop",
        icon: "sparkles",
        features: [
            "Detailed scrubbing of kitchens and bathrooms",
            "Behind and under furniture cleaning",
            "Grout, tile, and fixture detailing",
            "High-touch point disinfection",
            "Customized checklist for your property"
        ],
        idealFor: [
            "Seasonal refresh",
            "Pre-event cleaning",
            "Homes needing extra care",
            "First-time clients"
        ]
    },
    {
        slug: "carpet-cleaning",
        name: "Carpet Cleaning",
        short: "Revive carpets with deep extraction that removes stains, odors, and allergens.",
        description: "Our carpet cleaning service lifts embedded dirt and allergens to restore freshness and extend the life of your carpets. We use professional equipment and fabric-safe solutions for a deep, lasting clean.",
        image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1600&auto=format&fit=crop",
        icon: "layers",
        features: [
            "Deep extraction and stain treatment",
            "Odor and allergen reduction",
            "Fabric-safe cleaning solutions",
            "Quick-dry methods where possible",
            "Suitable for homes and offices"
        ],
        idealFor: [
            "Homes with kids or pets",
            "Offices",
            "High-traffic areas",
            "Stain removal"
        ]
    },
    {
        slug: "sofa-cleaning",
        name: "Sofa Cleaning",
        short: "Gentle yet effective upholstery care that brings your furniture back to life.",
        description: "Sofas collect dust, spills, and everyday wear. Our upholstery cleaning refreshes your furniture with careful fabric treatment, removing dirt and odors while protecting the material.",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1600&auto=format&fit=crop",
        icon: "armchair",
        features: [
            "Fabric assessment and spot treatment",
            "Deep vacuuming and extraction",
            "Odor neutralization",
            "Safe for common upholstery materials",
            "Restores comfort and appearance"
        ],
        idealFor: [
            "Fabric sofas",
            "Sectionals",
            "Dining chairs",
            "Office seating"
        ]
    },
    {
        slug: "mattress-cleaning",
        name: "Mattress Cleaning",
        short: "Sleep healthier with a hygienic mattress free from dust mites and allergens.",
        description: "A clean mattress supports better sleep and a healthier home. We deep clean and sanitize mattresses to remove dust mites, allergens, and stains using safe, effective methods.",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1600&auto=format&fit=crop",
        icon: "bed",
        features: [
            "Dust mite and allergen reduction",
            "Stain and odor treatment",
            "Sanitizing for a healthier sleep",
            "Safe, non-harsh solutions",
            "Suitable for all mattress sizes"
        ],
        idealFor: [
            "Bedrooms",
            "Children's rooms",
            "Rental properties",
            "Allergy-sensitive homes"
        ]
    },
    {
        slug: "curtain-cleaning",
        name: "Curtain Cleaning",
        short: "Fresh, dust-free curtains that brighten your rooms and improve air quality.",
        description: "Curtains trap dust and odors over time. Our curtain cleaning service refreshes your drapes to restore their look and help keep your indoor air cleaner.",
        image: "https://images.unsplash.com/photo-1615471618985-97108e2ba478?q=80&w=1600&h=1200&auto=format&fit=crop&crop=focalpoint&fp-x=0.47&fp-y=0.38&fp-z=1.6",
        icon: "blinds",
        features: [
            "Dust and allergen removal",
            "Fabric-safe handling",
            "Odor freshening",
            "On-site options available",
            "Suitable for most curtain types"
        ],
        idealFor: [
            "Living rooms",
            "Bedrooms",
            "Offices",
            "Rental turnovers"
        ]
    },
    {
        slug: "floor-scrubbing",
        name: "Floor Scrubbing",
        short: "Restore shine and cleanliness to hard floors with professional scrubbing.",
        description: "Our floor scrubbing service removes stubborn grime and restores the natural look of your hard floors. Ideal for tile, vinyl, and other hard surfaces in homes and commercial spaces.",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1600&auto=format&fit=crop",
        icon: "brush",
        features: [
            "Machine scrubbing for deep results",
            "Grime and scuff removal",
            "Suitable for various hard floors",
            "Improves appearance and hygiene",
            "Commercial-grade equipment"
        ],
        idealFor: [
            "Kitchens",
            "Commercial floors",
            "Common areas",
            "Post-renovation floors"
        ]
    },
    {
        slug: "post-renovation-cleaning",
        name: "Post-Renovation Cleaning",
        short: "Remove dust and debris so your newly renovated space is ready to enjoy.",
        description: "Renovation leaves behind fine dust and debris in every corner. Our post-renovation cleaning makes your property move-in ready with a detailed, top-to-bottom clean.",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop",
        icon: "hardhat",
        features: [
            "Fine dust removal from all surfaces",
            "Paint and debris spot cleaning",
            "Window, frame, and sill detailing",
            "Floor vacuuming and mopping",
            "Ready-for-handover finish"
        ],
        idealFor: [
            "New renovations",
            "Contractor handovers",
            "New builds",
            "Shop fit-outs"
        ]
    },
    {
        slug: "move-in-move-out-cleaning",
        name: "Move-In / Move-Out Cleaning",
        short: "A fresh start for your next chapter with a thorough move-in or move-out clean.",
        description: "Moving is stressful enough. Let us handle the cleaning. We prepare your new home for move-in or leave your old place spotless for handover, helping you secure deposits and peace of mind.",
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
        icon: "truck",
        features: [
            "Complete empty-property cleaning",
            "Cabinets, wardrobes, and fixtures",
            "Kitchen and bathroom deep clean",
            "Floor-to-ceiling attention to detail",
            "Handover-ready results"
        ],
        idealFor: [
            "Tenants",
            "Landlords",
            "Home buyers",
            "Property managers"
        ]
    },
    {
        slug: "air-conditioning-cleaning",
        name: "Air-Conditioning Cleaning",
        short: "Aircon servicing and cleaning for cooler air, lower bills, and a healthier home.",
        description: "Dirty aircon units blow dust and bacteria into your room and work harder than they should. Our team cleans filters, coils, and drain trays so your air-conditioner runs cool, quiet, and efficiently.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
        icon: "wind",
        features: [
            "Filter washing and dust removal",
            "Coil and fan blower cleaning",
            "Drain tray and pipe flushing",
            "Check for leaks and water dripping",
            "Wall-mounted and cassette units"
        ],
        idealFor: [
            "Homes & condos",
            "Offices",
            "Shops",
            "Rental units"
        ]
    },
    {
        slug: "paint-repair-decorating",
        name: "Paint Repair & Decorating",
        short: "Touch-up painting, wall repairs, and decorating to make your space look brand new.",
        description: "Scuffed walls, stains, and small cracks make a clean home look tired. We repair and repaint walls and give your space a fresh, decorated finish, ideal before moving in or handing over a property.",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop",
        icon: "paintroller",
        features: [
            "Wall patching and crack repair",
            "Touch-up and full-wall painting",
            "Stain and mark cover-up",
            "Simple decorating and finishing",
            "Clean-up after the job"
        ],
        idealFor: [
            "Move-in / move-out",
            "Rental handovers",
            "Offices",
            "Home refresh"
        ]
    }
];
const primaryServices = services.filter((s)=>[
        "home-cleaning",
        "office-cleaning",
        "deep-cleaning",
        "carpet-cleaning",
        "sofa-cleaning",
        "mattress-cleaning",
        "curtain-cleaning",
        "air-conditioning-cleaning",
        "post-renovation-cleaning",
        "move-in-move-out-cleaning"
    ].includes(s.slug));
const navLinks = [
    {
        href: "/",
        label: "Home"
    },
    {
        href: "/about",
        label: "About"
    },
    {
        href: "/services",
        label: "Services"
    },
    {
        href: "/contact",
        label: "Contact"
    }
];
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0m6demfen-mfk._.js.map