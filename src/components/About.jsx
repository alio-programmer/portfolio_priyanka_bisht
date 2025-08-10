import React from 'react'
import { motion } from 'framer-motion'
import resume from '../assets/resume.pdf'

export default function About() {
    const items = [
        { "name": "Python", "image": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
        { "name": "SQL", "image": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqldeveloper/sqldeveloper-original.svg" },
        { "name": "Apache Spark", "image": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachespark/apachespark-original.svg" },
        { "name": "Hadoop", "image": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hadoop/hadoop-original.svg" },
        { "name": "Collibra", "image": "https://res.cloudinary.com/dnkhpkpy4/image/upload/v1754848594/idim5LPDWJ_logos_qykdkr.png" },
        { "name": "Oracle", "image": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg" },
        { "name": "PostgreSQL", "image": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
        { "name": "MySQL", "image": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
        { "name": "Hive", "image": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apache/apache-original.svg" },
        { "name": "Shell Scripting", "image": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg" },
        { "name": "Git", "image": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
        { "name": "Power BI", "image": "https://res.cloudinary.com/dnkhpkpy4/image/upload/v1754848690/New_Power_BI_Logo.svg_kavyog.png" },
        { "name": "Tableau", "image": "https://res.cloudinary.com/dnkhpkpy4/image/upload/v1754848447/idW4GZaB-5_logos_wgb7qt.png" },
        { "name": "Agile Scrum", "image": "https://res.cloudinary.com/dnkhpkpy4/image/upload/v1754848751/agile-icon-methodology-vector-development-scrum-agile-flexible-software-logo-concept-2F7B547_vcwgv4.jpg" }
    ]

    return (
        <section id="about" className="py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay:0.6, ease: "easeOut" }}
                className="max-w-6xl mx-auto"
            >
                <h2 className="text-3xl font-semibold text-white">About</h2>

                {/* Main Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className=" rounded-xl py-6 shadow-lg backdrop-blur-md"
                >
                    <p className="text-slate-300">
                        I am a Data Scientist and Data Engineer with 4 years of experience in building large-scale ETL pipelines, optimizing Spark-based workflows, and ensuring regulatory compliance in the banking sector in Citi Corp. Skilled in Apache Spark, Python, SQL, and data governance tools like Collibra and Cobrix, I specialize in transforming complex, multi-source datasets into analytics-ready formats.
                    </p>

                    <div className="mt-6 grid grid-cols-1 grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                        {items.map((item, i) => (
                            <motion.div
                                initial={{opacity: 0, y:25}}
                                whileInView={{opacity: 1, y:0, transition:{ duration: 1, ease: "easeOut", delay: 0.125*i }}}
                                viewport={{ once: false }}
                                whileHover={{
                                    scale: 1.03,
                                    borderColor: "rgba(100, 116, 139, 0.4)",
                                    transition: { type: "spring", stiffness: 250, damping: 15 }
                                }}
                                className="rounded-lg bg-slate-800/40 border border-slate-700/50 block"
                            >
                                <InfoCard  item={item.name} imgurl={item.image} id={i} />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </section>
    )
}

function InfoCard({ id, item, imgurl }) {
    return (
        <ul id={id} className="text-lg text-slate-300 space-y-1 p-2 flex flex-col items-center justify-center">
            <img src={imgurl} className="h-10 w-10 object-contain"/>{item}
        </ul>
    )
}
