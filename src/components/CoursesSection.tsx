'use client'

import { motion } from 'framer-motion'
import { Palette, Code, Database, Smartphone, Globe, Cpu } from 'lucide-react'

export default function CoursesSection() {
    const courses = [
        {
            icon: Palette,
            title: "3D 모델링",
            description: "한캐드를 활용한 3D 모델링과 3D 프린터 실습 체험",
            level: "초급",
            duration: "2주",
            color: "from-blue-500 to-blue-600"
        },
        {
            icon: Code,
            title: "블록코딩",
            description: "한캐드를 활용한 블록코딩과 댄싱 로봇 프로젝트",
            level: "초급",
            duration: "2주",
            color: "from-green-500 to-green-600"
        },
        {
            icon: Smartphone,
            title: "모바일 앱 개발",
            description: "앱인벤터, 스크래치를 활용한 모바일 앱 제작",
            level: "초급",
            duration: "2주",
            color: "from-orange-500 to-orange-600"
        },
        {
            icon: Globe,
            title: "웹 디자인",
            description: "Figma, Adobe XD를 활용한 UI/UX 디자인",
            level: "초급~중급",
            duration: "6주",
            color: "from-pink-500 to-pink-600"
        },
        {
            icon: Database,
            title: "데이터 분석",
            description: "Python, SQL을 활용한 데이터 분석과 시각화",
            level: "중급~고급",
            duration: "10주",
            color: "from-purple-500 to-purple-600"
        },        
        {
            icon: Cpu,
            title: "AI/ML 기초",
            description: "머신러닝과 인공지능의 기초 개념과 실습",
            level: "중급~고급",
            duration: "8주",
            color: "from-indigo-500 to-indigo-600"
        }
    ]

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        교육과정
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        활동 중심의 교육과정으로 디지털 기술을 쉽고 체계적으로 학습할 수 있습니다.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course, index) => {
                        const Icon = course.icon
                        return (
                            <motion.div
                                key={course.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
                            >
                                <div className={`h-2 bg-gradient-to-r ${course.color}`}></div>
                                <div className="p-6">
                                    <div className={`w-12 h-12 bg-gradient-to-r ${course.color} rounded-lg flex items-center justify-center mb-4`}>
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        {course.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4">
                                        {course.description}
                                    </p>
                                    <div className="flex justify-between items-center text-sm text-gray-500">
                                        <span>난이도: {course.level}</span>
                                        <span>기간: {course.duration}</span>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
                        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                            맞춤형 교육 프로그램
                        </h3>
                        <p className="text-gray-600 mb-6">
                            학생의 수준과 관심사에 맞는 맞춤형 교육 프로그램을 제공합니다.                            
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                                교육과정 상세보기
                            </button>
                            <button className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200">
                                상담 신청
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
