import { motion } from 'framer-motion';

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
  imageUrl: string;
}

interface FeatureSectionProps {
  features: Feature[];
}

export default function FeatureSection({ features }: FeatureSectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {features.map((feature, index) => (
        <motion.div
          key={feature.id}
          initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row gap-6 items-center"
        >
          {index % 2 === 0 ? (
            <>
              <div className="md:w-1/3">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl mb-4">
                  <i className={`fa-${feature.icon}`}></i>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </>
          ) : (
            <>
              <div className="md:w-2/3 md:order-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
              <div className="md:w-1/3 md:order-0">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl mb-4">
                  <i className={`fa-${feature.icon}`}></i>
                </div>
              </div>
            </>
          )}
        </motion.div>
      ))}
    </div>
  );
}