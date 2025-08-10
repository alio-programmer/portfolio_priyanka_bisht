import React from 'react'
import { motion } from 'framer-motion'

const experiences = [
    {
        role: 'Data Science Analyst - C11',
        period: 'Citi – Pune, India, 2021 – Present',
        details: [
            "Led data ingestion, standardization, and validation efforts for the Deposits Consent Order program, ensuring regulatory compliance and reducing operational risks.",
            "Designed and deployed Spark-based ETL pipelines to support compliance reporting and audits, achieving 100% traceability and improved data integrity.",
            "Implemented data management frameworks aligned with Citi’s data strategy and regulatory requirements, enhancing governance and audit readiness.",
            "Architected end-to-end data processing pipelines integrating multiple banking platforms, ensuring accuracy and consistency using Cobrix and Collibra frameworks.",
            "Optimized ETL workflows, reducing execution time by 30% through Spark performance tuning, Python code modularization, and shell script refactoring.",
            "Automated data quality validation checks, minimizing manual verification efforts and increasing reporting reliability.",
            "Collaborated cross-functionally with risk, compliance, and technology teams to align technical solutions with regulatory standards.",
            "Contributed to Agile Scrum teams, participating in sprint planning, backlog grooming, and delivering stakeholder-approved solutions within deadlines."
        ],
        logo: 'https://res.cloudinary.com/dnkhpkpy4/image/upload/v1754849171/Icon_i4c74d.png'
    },
]

export default function Experience() {
    return (
        <section id="experience" className="py-12">
            <motion.div
                className="max-w-6xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                viewport={{ once: false }}
            >
                <h2 className="text-3xl font-semibold text-white">Experience</h2>
                <div className="mt-8 space-y-6">
                    {experiences.map((item, i) => (
                        <motion.div
                            key={i}
                            className="p-6 rounded-lg bg-slate-800/40 min-h-[180px] border border-slate-700/50"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            whileHover={{
                                x: 6,
                                scale: 1.02,
                                boxShadow: "0 8px 24px rgba(0,0,0,0.3)"
                            }}
                            whileTap={{ scale: 0.98 }}
                            transition={{
                                duration: 0.1,
                                ease: "easeOut",
                                type: "spring",
                                stiffness: 250,
                                damping: 50
                            }}
                        >
                            <div className="flex items-center">
                                <img src={item.logo} className="h-10 w-10 object-contain" />
                                <div className='ml-4'>
                                    <h4 className="font-semibold text-lg text-white">{item.role}</h4>
                                    <p className="text-sm text-slate-400">{item.period}</p>
                                </div>
                            </div>

                            <ul className="mt-3 list-disc list-inside space-y-2 marker:text-violet-400">
                                {item.details.map((point, idx) => (
                                    <li key={idx} className="text-slate-300 text-sm leading-relaxed">
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}
