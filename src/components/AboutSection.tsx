'use client'

import { motion } from 'framer-motion'
import { Users, Target, Heart, Lightbulb } from 'lucide-react'

export default function AboutSection() {
    const features = [
        {
            icon: Users,
            title: "협업 중심",
            description: "다양한 배경의 멤버들이 함께 학습하고 프로젝트를 진행합니다."
        },
        {
            icon: Target,
            title: "실무 중심",
            description: "이론보다는 실제 프로젝트를 통한 실무 경험을 중시합니다."
        },
        {
            icon: Heart,
            title: "지역사회 기여",
            description: "배운 기술을 활용해 지역사회에 도움이 되는 프로젝트를 진행합니다."
        },
        {
            icon: Lightbulb,
            title: "창의적 사고",
            description: "디지털 기술을 활용한 창의적이고 혁신적인 아이디어를 실현합니다."
        }
    ]

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        디지털 창작소란?
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        우리는 단순한 학습 그룹이 아닙니다. 함께 성장하고, 함께 만들어가며,
                        함께 지역사회에 기여하는 진정한 커뮤니티입니다.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
                            >
                                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600">
                                    {feature.description}
                                </p>
                            </motion.div>
                        )
                    })}
                </div>

                {/* 통계 섹션 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mt-20 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">16+</div>
                            <div className="text-gray-600">활성 멤버</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">1+</div>
                            <div className="text-gray-600">완료된 프로젝트</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">30+</div>
                            <div className="text-gray-600">교육 시간</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
