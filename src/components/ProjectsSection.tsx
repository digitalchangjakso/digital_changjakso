'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Users, Calendar } from 'lucide-react'

export default function ProjectsSection() {
    const projects = [
        {
            title: "강동구 디지털 지도",
            description: "강동구의 문화시설과 관광지를 3D로 구현한 인터랙티브 지도",
            image: "/api/placeholder/400/250",
            technologies: ["Three.js", "React", "Node.js"],
            status: "완료",
            participants: 8,
            duration: "3개월",
            category: "웹 개발"
        },
        {
            title: "시니어를 위한 스마트폰 앱",
            description: "50+ 세대를 위한 사용하기 쉬운 일상 관리 앱",
            image: "/api/placeholder/400/250",
            technologies: ["React Native", "Firebase", "Figma"],
            status: "진행중",
            participants: 6,
            duration: "4개월",
            category: "모바일 앱"
        },
        {
            title: "지역사회 데이터 분석",
            description: "강동구 인구 데이터를 활용한 시각화 대시보드",
            image: "/api/placeholder/400/250",
            technologies: ["Python", "D3.js", "PostgreSQL"],
            status: "완료",
            participants: 5,
            duration: "2개월",
            category: "데이터 분석"
        },
        {
            title: "VR 체험관",
            description: "강동구 역사를 VR로 체험할 수 있는 교육 콘텐츠",
            image: "/api/placeholder/400/250",
            technologies: ["Unity", "Blender", "Oculus"],
            status: "기획중",
            participants: 10,
            duration: "6개월",
            category: "VR/AR"
        }
    ]

    const getStatusColor = (status: string) => {
        switch (status) {
            case "완료":
                return "bg-green-100 text-green-800"
            case "진행중":
                return "bg-blue-100 text-blue-800"
            case "기획중":
                return "bg-yellow-100 text-yellow-800"
            default:
                return "bg-gray-100 text-gray-800"
        }
    }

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
                        프로젝트
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        우리가 함께 만들어가는 프로젝트들을 소개합니다.
                        실무 경험과 지역사회 기여를 동시에 실현하는 의미있는 작업들입니다.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200"
                        >
                            <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-white rounded-lg shadow-md flex items-center justify-center mx-auto mb-2">
                                        <ExternalLink className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <p className="text-sm text-gray-600">프로젝트 이미지</p>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                                        {project.category}
                                    </span>
                                    <span className={`text-sm font-medium px-3 py-1 rounded-full ${getStatusColor(project.status)}`}>
                                        {project.status}
                                    </span>
                                </div>

                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {project.title}
                                </h3>

                                <p className="text-gray-600 mb-4">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between text-sm text-gray-500">
                                    <div className="flex items-center space-x-4">
                                        <div className="flex items-center">
                                            <Users className="w-4 h-4 mr-1" />
                                            <span>{project.participants}명</span>
                                        </div>
                                        <div className="flex items-center">
                                            <Calendar className="w-4 h-4 mr-1" />
                                            <span>{project.duration}</span>
                                        </div>
                                    </div>
                                    <button className="flex items-center text-blue-600 hover:text-blue-700">
                                        <Github className="w-4 h-4 mr-1" />
                                        <span>자세히</span>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8">
                        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                            프로젝트에 참여하고 싶으신가요?
                        </h3>
                        <p className="text-gray-600 mb-6">
                            새로운 아이디어나 기술을 배우고 싶다면 언제든지 연락주세요.
                            함께 멋진 프로젝트를 만들어보아요!
                        </p>
                        <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                            프로젝트 참여하기
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
