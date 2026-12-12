// import { motion } from "framer-motion";
// import TreatmentCard from "./TreatmentCard";

// const treatments = [
//     {
//         id: 1,
//         title: "Orthodontics & Braces",
//         slug: "orthodontics",
//         description:
//             "Explore orthodontic treatment options in Muzaffarpur designed to improve teeth alignment, bite function and smile appearance.",
//         image: "/images/treatment-orthodontics.jpg",
//     },
//     {
//         id: 2,
//         title: "Children's Dentistry",
//         slug: "pedodontics",
//         description:
//             "Gentle pediatric dental care in Muzaffarpur, with attention to children's oral health, developing teeth and healthy smiles.",
//         image: "/images/treatment-pedodontics.png",
//     },
//     {
//         id: 3,
//         title: "Gum Treatment",
//         slug: "periodontics",
//         description:
//             "Periodontal and gum care in Muzaffarpur focused on gum health, oral hygiene and supporting your natural teeth.",
//         image: "/images/treatment-periodontics.png",
//     },
//     {
//         id: 4,
//         title: "Root Canal Treatment",
//         slug: "root-canal-treatment",
//         description:
//             "Root canal treatment in Muzaffarpur to help treat infected or damaged teeth and preserve natural tooth structure.",
//         image: "/images/treatment-root-canal.png",
//     },
//     {
//         id: 5,
//         title: "Dental Implants",
//         slug: "dental-implants",
//         description:
//             "Explore dental implant solutions in Muzaffarpur for replacing missing teeth and restoring chewing function and smile confidence.",
//         image: "/images/treatment-implants.png",
//     },
//     {
//         id: 6,
//         title: "Professional Teeth Whitening",
//         slug: "teeth-whitening",
//         description:
//             "Teeth whitening in Muzaffarpur to help improve tooth appearance and achieve a brighter-looking smile.",
//         image: "/images/treatment-whitening.png",
//     },
// ];

// const Treatments = () => {
//     return (
//         <section
//             id="services"
//             aria-labelledby="treatments-heading"
//             className="
//                 relative overflow-hidden
//                 bg-[var(--section-bg)]
//                 py-20
//                 transition-colors duration-500
//                 sm:py-24
//                 lg:py-28
//             "
//         >
//             {/* Decorative Background */}

//             <div
//                 className="
//                     absolute -left-40 top-20
//                     h-80 w-80
//                     rounded-full
//                     bg-[var(--primary-light)]
//                     opacity-10
//                     transition-all duration-700
//                 "
//             />

//             <div
//                 className="
//                     absolute -right-32 bottom-0
//                     h-72 w-72
//                     rounded-full
//                     border-[55px]
//                     border-[var(--accent)]
//                     opacity-10
//                     transition-all duration-700
//                 "
//             />

//             <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

//                 {/* HEADING */}

//                 <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true, amount: 0.2 }}
//                     transition={{ duration: 0.7 }}
//                     className="mx-auto max-w-2xl text-center"
//                 >
//                     <div className="mb-4 flex items-center justify-center gap-3">
//                         <span className="h-[2px] w-8 bg-[var(--accent)]" />

//                         <span className="
//                             text-xs font-bold uppercase
//                             tracking-[0.25em]
//                             text-[var(--accent)]
//                         ">
//                             Dental Services in Muzaffarpur
//                         </span>

//                         <span className="h-[2px] w-8 bg-[var(--accent)]" />
//                     </div>

//                     <h2
//                         id="treatments-heading"
//                         className="
//                             text-3xl font-bold leading-tight
//                             text-[var(--text)]
//                             transition-colors duration-500
//                             sm:text-4xl lg:text-5xl
//                         "
//                     >
//                         Dental Treatments at{" "}
//                         <span className="text-[var(--accent)]">
//                             The SmileMax
//                         </span>
//                     </h2>

//                     <p className="
//                         mt-5 text-sm leading-7
//                         text-[var(--muted)]
//                         transition-colors duration-500
//                         sm:text-base
//                     ">
//                         Explore dental care services at The SmileMax Dental
//                         Clinic in Juran Chhapra, Muzaffarpur, Bihar.
//                         Our treatment options include orthodontics,
//                         children's dentistry, gum care, root canal
//                         treatment, dental implants and teeth whitening.
//                     </p>
//                 </motion.div>

//                 {/* TREATMENT GRID */}

//                 <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//                     {treatments.map((treatment, index) => (
//                         <motion.div
//                             key={treatment.id}
//                             initial={{ opacity: 0, y: 40 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true, amount: 0.1 }}
//                             transition={{
//                                 duration: 0.6,
//                                 delay: index * 0.08,
//                                 ease: "easeOut",
//                             }}
//                         >
//                             <TreatmentCard treatment={treatment} />
//                         </motion.div>
//                     ))}
//                 </div>

//             </div>
//         </section>
//     );
// };

// export default Treatments;



import { motion } from "framer-motion";
import TreatmentCard from "./TreatmentCard";

const treatments = [
    {
        id: 1,
        title: "Orthodontics & Braces",
        slug: "orthodontics",
        description:
            "Explore orthodontic and dental braces treatment in Muzaffarpur to improve teeth alignment, bite function and smile appearance.",
        image: "/images/treatment-orthodontics.jpg",
    },
    {
        id: 2,
        title: "Children's Dentistry",
        slug: "pedodontics",
        description:
            "Children's dental care in Muzaffarpur, with a focus on developing teeth, oral hygiene and healthy smiles.",
        image: "/images/treatment-pedodontics.png",
    },
    {
        id: 3,
        title: "Gum Treatment",
        slug: "periodontics",
        description:
            "Dental and periodontal care in Muzaffarpur focused on gum health, oral hygiene and supporting natural teeth.",
        image: "/images/treatment-periodontics.png",
    },
    {
        id: 4,
        title: "Root Canal Treatment",
        slug: "root-canal-treatment",
        description:
            "Root canal treatment in Muzaffarpur to manage infected or damaged teeth and help preserve natural tooth structure.",
        image: "/images/treatment-root-canal.png",
    },
    {
        id: 5,
        title: "Dental Implants",
        slug: "dental-implants",
        description:
            "Explore dental implant options in Muzaffarpur for replacing missing teeth and restoring chewing function.",
        image: "/images/treatment-implants.png",
    },
    {
        id: 6,
        title: "Professional Teeth Whitening",
        slug: "teeth-whitening",
        description:
            "Professional teeth whitening options in Muzaffarpur to improve tooth appearance and brighten your smile.",
        image: "/images/treatment-whitening.png",
    },
];

const Treatments = () => {
    return (
        <section
            id="services"
            aria-labelledby="treatments-heading"
            className="
                relative overflow-hidden
                bg-[var(--section-bg)]
                py-20
                transition-colors duration-500
                sm:py-24
                lg:py-28
            "
        >
            <div className="
                absolute -left-40 top-20
                h-80 w-80 rounded-full
                bg-[var(--primary-light)]
                opacity-10
            " />

            <div className="
                absolute -right-32 bottom-0
                h-72 w-72 rounded-full
                border-[55px] border-[var(--accent)]
                opacity-10
            " />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto max-w-2xl text-center"
                >
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <span className="h-[2px] w-8 bg-[var(--accent)]" />

                        <span className="
                            text-xs font-bold uppercase
                            tracking-[0.25em]
                            text-[var(--accent)]
                        ">
                            Dental Services in Muzaffarpur
                        </span>

                        <span className="h-[2px] w-8 bg-[var(--accent)]" />
                    </div>

                    <h2
                        id="treatments-heading"
                        className="
                            text-3xl font-bold leading-tight
                            text-[var(--text)]
                            transition-colors duration-500
                            sm:text-4xl lg:text-5xl
                        "
                    >
                        Dental Treatments at{" "}
                        <span className="text-[var(--accent)]">
                            The SmileMax Dental Clinic
                        </span>
                    </h2>

                    <p className="
                        mt-5 text-sm leading-7
                        text-[var(--muted)]
                        transition-colors duration-500
                        sm:text-base
                    ">
                        Looking for dental care in Muzaffarpur?
                        The SmileMax Dental Clinic, located in
                        Juran Chhapra, offers a range of dental
                        treatment options, including orthodontics,
                        children's dentistry, gum care, root canal
                        treatment, dental implants and teeth whitening.
                    </p>
                </motion.div>

                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {treatments.map((treatment, index) => (
                        <motion.div
                            key={treatment.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.08,
                                ease: "easeOut",
                            }}
                        >
                            <TreatmentCard treatment={treatment} />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Treatments;
