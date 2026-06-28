import { motion } from "framer-motion";

const stats = [
  {
    number: "6+",
    label: "Months Learning",
  },
  {
    number: "8+",
    label: "Projects",
  },
  {
    number: "10+",
    label: "Technologies",
  },
  {
    number: "100%",
    label: "Passion to Learn",
  },
];

function Stats() {
  return (
    <section className="bg-[#F8F5F0] py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{
            opacity: 0,
            scale: 0.95,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
            transition={{
              delay: index * 0.2,
              duration: 0.5,
            }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white p-8 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-xl"
          >
            <h2 className="text-5xl font-bold text-cyan-500">
              {item.number}
            </h2>

            <p className="mt-3 text-lg font-medium text-slate-700">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Stats;