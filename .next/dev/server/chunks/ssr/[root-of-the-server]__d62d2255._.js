module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/lib/data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Portfolio Data - All content extracted from resume and portfolio files
__turbopack_context__.s([
    "certifications",
    ()=>certifications,
    "foundationalKnowledge",
    ()=>foundationalKnowledge,
    "journey",
    ()=>journey,
    "personalInfo",
    ()=>personalInfo,
    "projects",
    ()=>projects,
    "skills",
    ()=>skills
]);
const personalInfo = {
    name: "Syed Rasith A M",
    title: "Aspiring Full Stack Developer",
    phone: "+91 8072175237",
    email: "syedrasith1991@gmail.com",
    linkedin: "https://www.linkedin.com/in/syed-rasith-a-m-7b179b1b7/",
    github: "https://github.com/Syedrasith30?tab=repositories",
    about: `I am a motivated and hardworking individual transitioning from a background in Civil Engineering to a career in Full Stack Development. My journey has equipped me with a unique blend of structured, analytical thinking from engineering and a passion for creating dynamic, user-centric web applications.

I thrive in creative and challenging environments where I can apply my skills in Java, Python, and modern web technologies to solve complex problems. My goal is to contribute to an organization's success while continuously expanding my knowledge and growing both personally and professionally.`
};
const skills = [
    {
        id: "java",
        name: "Java",
        icon: "☕",
        description: "Proficient in Java for building robust and scalable applications.",
        details: "My expertise in Java extends to developing both desktop and web-based applications. I have a strong understanding of object-oriented programming (OOP) principles, data structures, and algorithms as applied in Java."
    },
    {
        id: "python",
        name: "Python",
        icon: "🐍",
        description: "Skilled in Python for scripting, data manipulation, and web development.",
        details: "I leverage Python for various tasks, including scripting, data processing, and web development."
    },
    {
        id: "html-css",
        name: "HTML & CSS",
        icon: "🌐",
        description: "Expert in crafting semantic HTML and styling with modern CSS.",
        details: "I have a strong command of HTML5 for structuring web content and CSS3 for styling and layout."
    },
    {
        id: "javascript",
        name: "JavaScript",
        icon: "✨",
        description: "Proficient in JavaScript for interactive and dynamic web experiences.",
        details: "My JavaScript skills are fundamental to building interactive and dynamic web applications."
    },
    {
        id: "mysql",
        name: "MySQL",
        icon: "🗃️",
        description: "Experienced with MySQL for relational database management.",
        details: "I am proficient in designing, implementing, and managing relational databases using MySQL."
    },
    {
        id: "mongodb",
        name: "MongoDB",
        icon: "🍃",
        description: "Knowledgeable in MongoDB for NoSQL database solutions.",
        details: "I have foundational knowledge in MongoDB, a popular NoSQL database."
    },
    {
        id: "aws",
        name: "AWS",
        icon: "☁️",
        description: "Basic understanding of Amazon Web Services (AWS) for cloud computing.",
        details: "I possess beginner-level certification and understanding of AWS cloud services."
    },
    {
        id: "ux-ui",
        name: "UX/UI Design",
        icon: "🎨",
        description: "Certified in User Experience (UX) and User Interface (UI) design principles.",
        details: "My certification in UX/UI Design equips me with the knowledge to create user-centered and aesthetically pleasing interfaces."
    }
];
const foundationalKnowledge = [
    {
        id: "oop",
        name: "Object-Oriented Programming",
        description: "A fundamental programming paradigm focusing on objects and classes."
    },
    {
        id: "dbms",
        name: "Database Management Systems",
        description: "Understanding the principles and applications of managing structured data."
    },
    {
        id: "agile",
        name: "Agile & Scrum",
        description: "Proficiency in agile software development and Scrum framework."
    },
    {
        id: "cybersec",
        name: "Cyber Security Fundamentals",
        description: "Basic understanding of cyber security principles and best practices."
    }
];
const projects = [
    {
        id: "patient-care",
        title: "Patient Care Network",
        shortDescription: "A web-based Hospital Management System to streamline patient registration, appointments, and medical records.",
        longDescription: "This comprehensive web application was developed to modernize hospital operations. It provides a robust system for patient registration, efficient appointment scheduling, and secure management of medical records. Key features include distinct user roles for administrators, doctors, and patients, ensuring data integrity and secure access.",
        tech: [
            "Java",
            "MySQL",
            "Web App",
            "Authentication"
        ],
        github: "https://github.com/Syedrasith30"
    },
    {
        id: "bus-reservation",
        title: "Bus Reservation System",
        shortDescription: "A Java-based application for managing bus reservations with booking and canceling features.",
        longDescription: "This desktop application was built using Java to provide a reliable and user-friendly bus reservation experience. It allows users to easily book and cancel tickets, view available routes, and manage bus details.",
        tech: [
            "Java",
            "Database",
            "Desktop App"
        ],
        github: "https://github.com/Syedrasith30"
    },
    {
        id: "samsung-ui",
        title: "Mobile UI/UX Design (Samsung)",
        shortDescription: "Developed comprehensive UI/UX designs for Samsung phone's home screen and lock screen using Figma.",
        longDescription: "This project involved a deep dive into mobile user interface and experience design specifically for Samsung's Android ecosystem. I meticulously crafted designs for the home screen, lock screen, and various system UI elements.",
        tech: [
            "Figma",
            "UI/UX Design",
            "Mobile Design"
        ],
        github: "https://github.com/Syedrasith30"
    },
    {
        id: "futures-furniture",
        title: "Future's Furniture Website",
        shortDescription: "Developed a responsive and visually appealing e-commerce website for furniture.",
        longDescription: "This project involved creating a modern and responsive e-commerce platform for a furniture brand. The website features a clean, intuitive design that adapts seamlessly to various screen sizes.",
        tech: [
            "HTML",
            "CSS",
            "JavaScript",
            "Responsive Design"
        ],
        github: "https://github.com/Syedrasith30"
    }
];
const journey = [
    {
        id: "bachelor-cs",
        title: "B.E. Computer Science & Engineering",
        organization: "Velammal Engineering College",
        period: "2022 - 2025",
        type: "education",
        description: "Pursued a Bachelor of Engineering in Computer Science and Engineering. Achieved a CGPA of 8.16.",
        proofLink: "https://drive.google.com/file/d/1YourDegreeCertificateLinkHere/view"
    },
    {
        id: "fullstack-intern",
        title: "Full Stack Development Intern",
        organization: "Eagle-Tech IT Solutions",
        period: "Nov 2023 - Dec 2023",
        type: "experience",
        description: "Completed an intensive internship training program in Full Stack Development. Gained hands-on experience in developing end-to-end web applications.",
        proofLink: "https://drive.google.com/file/d/1JjoKDAJdfe91ZqlXOmqKaSmsgC5ZVWmL/view?usp=drivesdk"
    },
    {
        id: "scrum-workshop",
        title: "Scrum Master Workshop",
        organization: "Ozmenta 2022 - Velammal Engineering College",
        period: "2022",
        type: "workshop",
        description: "Participated in the SCRUM MASTER Workshop to learn agile methodologies and team collaboration.",
        proofLink: "https://drive.google.com/file/d/1YourScrumCertificateLinkHere/view"
    },
    {
        id: "site-engineer",
        title: "Site Engineer",
        organization: "Civil Engineering Projects",
        period: "2020 - 2022",
        type: "experience",
        description: "Engaged in creating architectural plans, estimations, and overseeing construction operations. Honed skills in project management and attention to detail.",
        proofLink: "https://drive.google.com/file/d/1JjyPSDrdOasDLNCswg8R3n7bYq-0Z9Ey/view?usp=drivesdk"
    },
    {
        id: "diploma-civil",
        title: "Diploma in Civil Engineering",
        organization: "Murugappa Polytechnic College",
        period: "2017 - 2020",
        type: "education",
        description: "Completed Diploma with 77.73% from DoTE Board.",
        proofLink: "https://drive.google.com/file/d/1YourDiplomaCertificateLinkHere/view"
    },
    {
        id: "sslc",
        title: "SSLC",
        organization: "Nazareth Matriculation Higher Sec School",
        period: "2016 - 2017",
        type: "education",
        description: "Completed SSLC with 90.4% from State Board.",
        proofLink: "https://drive.google.com/file/d/1YourSSLCCertificateLinkHere/view"
    }
];
const certifications = [
    {
        id: "ux-ui-cert",
        title: "Foundation of User Experience (UX/UI) Design",
        provider: "Coursera",
        icon: "🎨",
        description: "Comprehensive introduction to the core principles of UX/UI design including user research, wireframing, and prototyping.",
        certificateLink: "https://drive.google.com/file/d/1YourCertificateLinkHere/view"
    },
    {
        id: "cybersec-cert",
        title: "Foundation of Cyber Security",
        provider: "Coursera",
        icon: "🔒",
        description: "Fundamental concepts in cybersecurity, including common threats, vulnerabilities, and defense mechanisms.",
        certificateLink: "https://drive.google.com/file/d/1YourCertificateLinkHere/view"
    },
    {
        id: "aws-cert",
        title: "AWS Beginners Certification",
        provider: "Edureka",
        icon: "☁️",
        description: "Introductory overview of Amazon Web Services (AWS) including EC2, S3, and basic networking concepts.",
        certificateLink: "https://drive.google.com/file/d/1YourCertificateLinkHere/view"
    },
    {
        id: "mongodb-cert",
        title: "Introduction to MongoDB for Students",
        provider: "MongoDB University",
        icon: "🍃",
        description: "Fundamentals of MongoDB including document-based data modeling and CRUD operations.",
        certificateLink: "https://drive.google.com/file/d/1YourCertificateLinkHere/view"
    }
];
}),
"[project]/components/navbar.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
const navLinks = [
    {
        href: "/",
        label: "About"
    },
    {
        href: "/skills",
        label: "Skills"
    },
    {
        href: "/journey",
        label: "Journey"
    },
    {
        href: "/certifications",
        label: "Certifications"
    },
    {
        href: "/projects",
        label: "Projects"
    },
    {
        href: "/contact",
        label: "Contact"
    }
];
function Navbar() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "fixed top-0 left-0 right-0 z-50 glass border-b border-border",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            className: "container mx-auto px-6 py-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "text-xl font-bold text-primary text-glow transition-all duration-300 hover:scale-105",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["personalInfo"].name
                        }, void 0, false, {
                            fileName: "[project]/components/navbar.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden md:flex items-center gap-8",
                            children: navLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: link.href,
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("relative font-medium transition-colors duration-300 hover:text-primary", pathname === link.href ? "text-primary" : "text-muted-foreground", "after:absolute after:bottom-[-4px] after:left-1/2 after:-translate-x-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300", pathname === link.href ? "after:w-full" : "after:w-0 hover:after:w-full"),
                                    children: link.label
                                }, link.href, false, {
                                    fileName: "[project]/components/navbar.tsx",
                                    lineNumber: 37,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/navbar.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setIsOpen(!isOpen),
                            className: "md:hidden text-foreground p-2",
                            "aria-label": "Toggle menu",
                            children: isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-6 h-6"
                            }, void 0, false, {
                                fileName: "[project]/components/navbar.tsx",
                                lineNumber: 54,
                                columnNumber: 23
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                className: "w-6 h-6"
                            }, void 0, false, {
                                fileName: "[project]/components/navbar.tsx",
                                lineNumber: 54,
                                columnNumber: 51
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/navbar.tsx",
                            lineNumber: 53,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/navbar.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("md:hidden overflow-hidden transition-all duration-300", isOpen ? "max-h-96 mt-4" : "max-h-0"),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-2 pb-4",
                        children: navLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: link.href,
                                onClick: ()=>setIsOpen(false),
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("py-2 px-4 rounded-lg transition-all duration-300", pathname === link.href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground"),
                                children: link.label
                            }, link.href, false, {
                                fileName: "[project]/components/navbar.tsx",
                                lineNumber: 64,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/navbar.tsx",
                        lineNumber: 62,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/navbar.tsx",
                    lineNumber: 59,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/navbar.tsx",
            lineNumber: 25,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/navbar.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/page-transition.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PageTransition",
    ()=>PageTransition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
"use client";
;
;
;
function PageTransition({ children }) {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        mode: "wait",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            exit: {
                opacity: 0,
                y: -20
            },
            transition: {
                duration: 0.3,
                ease: "easeInOut"
            },
            children: children
        }, pathname, false, {
            fileName: "[project]/components/page-transition.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/page-transition.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__d62d2255._.js.map