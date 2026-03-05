import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Leaf, Heart, Brain, Scale, Stethoscope } from 'lucide-react';
import Button from '../components/common/Button';
import { basicsOfAyurveda, modeOfOperation, packages, otherInformation } from '../data/treatments';
import treatmentBanner from '../assets/images/treatment-banner.jpg';

const Treatments = () => {
  const [activeSection, setActiveSection] = useState('basics');
  const [activeModeTab, setActiveModeTab] = useState('medical-consultation');
  const [activePackageTab, setActivePackageTab] = useState('complete-panchakarma');

  const sections = [
    { id: 'basics', label: 'Basics of Ayurveda' },
    { id: 'mode', label: 'Mode of Operation' },
    { id: 'packages', label: 'Packages' },
    { id: 'info', label: 'Other Information' }
  ];

  const packageIcons = {
    "complete-panchakarma": Stethoscope,
    "general-wellness": Heart,
    "stress-management": Brain,
    "weight-management": Scale,
    "ailment-specific": Leaf
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-[60vh]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${treatmentBanner})` }}
        >
          <div className="absolute inset-0 bg-black/50 overlay-gradient-dark" />
        </div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold mb-4"
            >
              Treatments
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl opacity-90"
            >
              Authentic Ayurvedic treatments for complete healing
            </motion.p>
          </div>
        </div>
      </section>

      {/* Section Navigation */}
      <section className="py-6 bg-[#f5f0e8] sticky top-16 z-40">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeSection === section.id
                    ? 'bg-[#4a2c14] text-white'
                    : 'bg-white text-[#4a2c14] hover:bg-[#4a2c14] hover:text-white'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Basics of Ayurveda */}
      {activeSection === 'basics' && (
        <section className="py-16 bg-white">
          <div className="max-w-[1200px] mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-3xl font-bold text-[#4a2c14] text-center mb-12">Basics of Ayurveda</h2>

              {/* Sanskrit Quote */}
              <div className="bg-[#f5f0e8] p-6 rounded-lg border-l-4 border-[#4a2c14] mb-8">
                <p className="text-xl font-display text-[#4a2c14] mb-2">{basicsOfAyurveda.intro.sanskrit}</p>
                <p className="text-gray-600 italic">{basicsOfAyurveda.intro.translation}</p>
                <p className="text-sm text-gray-500 mt-2">- {basicsOfAyurveda.intro.source}</p>
              </div>

              {/* Main Aims */}
              <h3 className="text-2xl font-bold text-[#4a2c14] mb-6">Ayurveda has two main aims:</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {basicsOfAyurveda.mainAims.map((aim, index) => (
                  <motion.div
                    key={aim.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#f5f0e8] p-6 rounded-lg"
                  >
                    <h4 className="text-lg font-bold text-[#4a2c14] mb-2">{index + 1}. {aim.title}</h4>
                    <p className="text-gray-600">{aim.description}</p>
                  </motion.div>
                ))}
              </div>

              {/* Health Markers */}
              <h3 className="text-2xl font-bold text-[#4a2c14] mb-6">Health Markers</h3>
              <div className="bg-[#f5f0e8] p-6 rounded-lg border-l-4 border-[#4a2c14] mb-8">
                <p className="font-display text-[#4a2c14] mb-4">{basicsOfAyurveda.healthMarkers.sanskrit}</p>
                <p className="text-sm text-gray-500 mb-4">- {basicsOfAyurveda.healthMarkers.source}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mb-12">
                {basicsOfAyurveda.healthMarkers.markers.map((marker, index) => (
                  <motion.div
                    key={marker}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <span className="w-2 h-2 bg-[#4a2c14] rounded-full" />
                    <span className="text-gray-700">{marker}</span>
                  </motion.div>
                ))}
              </div>

              {/* Treatment Types */}
              <h3 className="text-2xl font-bold text-[#4a2c14] mb-6">Types of Treatments in Ayurveda</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {basicsOfAyurveda.treatmentTypes.map((type, index) => (
                  <motion.div
                    key={type.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#f5f0e8] p-6 rounded-lg"
                  >
                    <h4 className="text-lg font-bold text-[#4a2c14] mb-2">{type.name}</h4>
                    <p className="font-display text-[#4a2c14] text-sm mb-2">{type.sanskrit}</p>
                    <p className="text-gray-600">{type.description}</p>
                    <p className="text-xs text-gray-500 mt-2">- {type.source}</p>
                  </motion.div>
                ))}
              </div>

              {/* Five Purifications */}
              <h3 className="text-2xl font-bold text-[#4a2c14] mb-6">The Five Actions (Shodhanam)</h3>
              <div className="space-y-4 mb-12">
                {basicsOfAyurveda.fivePurifications.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 bg-white p-4 rounded-lg shadow"
                  >
                    <span className="w-10 h-10 bg-[#4a2c14] text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      {index + 1}
                    </span>
                    <div>
                      <h4 className="font-bold text-[#4a2c14]">{item.name}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Three Doshas */}
              <div className="bg-[#2d5a3d] text-white p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4">The Three Doshas</h3>
                <p className="font-display text-lg mb-4">{basicsOfAyurveda.threeDoshas.sanskrit}</p>
                <p className="opacity-90">{basicsOfAyurveda.threeDoshas.description}</p>
                <p className="text-sm opacity-70 mt-2">- {basicsOfAyurveda.threeDoshas.source}</p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Mode of Operation */}
      {activeSection === 'mode' && (
        <section className="py-16 bg-white">
          <div className="max-w-[1200px] mx-auto px-6">
            <h2 className="text-3xl font-bold text-[#4a2c14] text-center mb-12">Mode of Operation</h2>


            {/* Tab Navigation */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {modeOfOperation.stages.map((stage) => (
                <button
                  key={stage.id}
                  onClick={() => setActiveModeTab(stage.id)}
                  className={`px-4 py-2 rounded-md font-medium transition-all ${
                    activeModeTab === stage.id
                      ? 'bg-[#4a2c14] text-white'
                      : 'bg-[#f5f0e8] text-[#4a2c14] hover:bg-[#4a2c14] hover:text-white'
                  }`}
                >
                  {stage.title}
                </button>
              ))}
            </div>

            {/* Content */}
            {modeOfOperation.stages.map((stage) => (
              activeModeTab === stage.id && (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-4xl mx-auto"
                >
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="w-full h-64 object-cover rounded-lg mb-8"
                  />
                  <h3 className="text-2xl font-bold text-[#4a2c14] mb-4">{stage.title}</h3>
                  <p className="text-gray-600 mb-6">{stage.description}</p>

                  {stage.steps && (
                    <div className="mb-6">
                      <h4 className="font-bold text-[#4a2c14] mb-3">Steps:</h4>
                      <ul className="space-y-2">
                        {stage.steps.map((step, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <ChevronRight className="w-4 h-4 text-[#4a2c14]" />
                            <span className="text-gray-700">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {stage.details && (
                    <p className="text-gray-600 mb-6">{stage.details}</p>
                  )}

                  {stage.stages && (
                    <div className="space-y-6 mb-6">
                      {stage.stages.map((subStage, index) => (
                        <div key={index} className="bg-[#f5f0e8] p-6 rounded-lg">
                          <h4 className="font-bold text-[#4a2c14] mb-2">{subStage.name}</h4>
                          <p className="text-gray-600 mb-3">{subStage.description}</p>
                          {subStage.subTreatments && (
                            <ul className="space-y-2">
                              {subStage.subTreatments.map((sub, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="w-2 h-2 bg-[#4a2c14] rounded-full mt-1.5" />
                                  <div>
                                    <span className="font-medium text-[#4a2c14]">{sub.name}: </span>
                                    <span className="text-gray-600">{sub.description}</span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {stage.supportingTreatments && (
                    <div className="mb-6">
                      <h4 className="font-bold text-[#4a2c14] mb-3">Supporting Treatments:</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {stage.supportingTreatments.map((category, index) => (
                          <div key={index} className="bg-[#f5f0e8] p-4 rounded-lg">
                            <h5 className="font-bold text-[#4a2c14] mb-2">{category.category}</h5>
                            <ul className="space-y-1">
                              {category.items.map((item, idx) => (
                                <li key={idx} className="text-sm text-gray-600">• {item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {stage.medicines && (
                    <div className="space-y-4 mb-6">
                      {stage.medicines.map((medicine, index) => (
                        <div key={index} className="bg-[#f5f0e8] p-4 rounded-lg">
                          <h4 className="font-bold text-[#4a2c14]">{medicine.name}</h4>
                          <p className="text-gray-600">{medicine.description}</p>
                        </div>
                      ))}
                      <p className="text-gray-600"><strong>External:</strong> {stage.external}</p>
                    </div>
                  )}

                  {stage.notes && (
                    <div className="space-y-3">
                      {stage.notes.map((note, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <span className="w-2 h-2 bg-[#4a2c14] rounded-full mt-2" />
                          <p className="text-gray-700">{note}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )
            ))}
          </div>
        </section>
      )}

      {/* Packages */}
      {activeSection === 'packages' && (
        <section className="py-16 bg-white">
          <div className="max-w-[1200px] mx-auto px-6">
            <h2 className="text-3xl font-bold text-[#4a2c14] text-center mb-12">Treatment Packages</h2>


            {/* Tab Navigation */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {packages.map((pkg) => {
                const Icon = packageIcons[pkg.id] || Stethoscope;
                return (
                  <button
                    key={pkg.id}
                    onClick={() => setActivePackageTab(pkg.id)}
                    className={`px-4 py-2 rounded-md font-medium transition-all flex items-center gap-2 ${
                      activePackageTab === pkg.id
                        ? 'bg-[#4a2c14] text-white'
                        : 'bg-[#f5f0e8] text-[#4a2c14] hover:bg-[#4a2c14] hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {pkg.name}
                  </button>
                );
              })}
            </div>

            {/* Package Content */}
            {packages.map((pkg) => (
              activePackageTab === pkg.id && (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-4xl mx-auto"
                >
                  <div className="bg-[#f5f0e8] p-8 rounded-lg mb-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-[#4a2c14]">{pkg.name}</h3>
                      <span className="px-4 py-2 bg-[#4a2c14] text-white rounded-full">
                        {pkg.duration}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-6">{pkg.description}</p>

                    {pkg.suitableFor && (
                      <div>
                        <h4 className="font-bold text-[#4a2c14] mb-3">Suitable For:</h4>
                        <ul className="grid md:grid-cols-2 gap-2">
                          {pkg.suitableFor.map((item, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <ChevronRight className="w-4 h-4 text-[#4a2c14]" />
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {pkg.specialTreatments && (
                      <div className="mt-6">
                        <h4 className="font-bold text-[#4a2c14] mb-2">Special Treatments:</h4>
                        <div className="flex flex-wrap gap-2">
                          {pkg.specialTreatments.map((treatment, index) => (
                            <span key={index} className="px-3 py-1 bg-white text-[#4a2c14] rounded-full text-sm">
                              {treatment}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {pkg.ailments && (
                      <div className="mt-6">
                        <h4 className="font-bold text-[#4a2c14] mb-2">Commonly Treated Ailments:</h4>
                        <p className="text-gray-700">{pkg.ailments.join(', ')}</p>
                        {pkg.note && (
                          <p className="text-sm text-gray-500 mt-2">{pkg.note}</p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="text-center">
                    <Button href="/reservation" variant="primary" size="lg">
                      Book This Package
                    </Button>
                  </div>
                </motion.div>
              )
            ))}
          </div>
        </section>
      )}

      {/* Other Information */}
      {activeSection === 'info' && (
        <section className="py-16 bg-white">
          <div className="max-w-[1200px] mx-auto px-6">
            <h2 className="text-3xl font-bold text-[#4a2c14] text-center mb-12">Other Information</h2>
            <div className="max-w-3xl mx-auto">
              <ul className="space-y-4">
                {otherInformation.map((info, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-4 bg-[#f5f0e8] p-4 rounded-lg"
                  >
                    <span className="w-8 h-8 bg-[#4a2c14] text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      {index + 1}
                    </span>
                    <p className="text-gray-700">{info}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Treatments;
