'use client'

import { motion } from 'framer-motion'
import { Calendar, Users, ExternalLink, Github, Eye } from 'lucide-react'

// 임시 프로젝트 데이터
const projects = [
    {
        id: 1,
        title: '강동구 디지털 지도 프로젝트',
        description: '강동구 지역의 디지털 지도를 3D로 구현하여 시민들에게 제공하는 프로젝트입니다.',
        category: '3D 모델링',
        status: '진행중',
        startDate: '2025-09-01',
        endDate: '2025-09-01',
        team: ['김디지털', '박코딩', '이창작'],
        technologies: ['Blender', 'Three.js', 'React', 'Node.js'],
        image: '/api/placeholder/400/300',
        githubUrl: 'https://github.com/digital-changjakso/gangdong-map',
        demoUrl: 'https://gangdong-map.vercel.app',
        progress: 65
    },
    {
        id: 2,
        title: '시니어를 위한 스마트폰 교육 앱',
        description: '50+ 세대를 위한 직관적이고 쉬운 스마트폰 사용법 교육 앱을 개발합니다.',
        category: '웹/앱 개발',
        status: '완료',
        startDate: '2023-09-02',
        endDate: '2025-09-02',
        team: ['박코딩', '이창작', '정혁신'],
        technologies: ['Flutter', 'Firebase', 'Figma'],
        image: '/api/placeholder/400/300',
        githubUrl: 'https://github.com/digital-changjakso/senior-smartphone-app',
        demoUrl: 'https://senior-app.vercel.app',
        progress: 100
    },
    {
        id: 3,
        title: '지역 상권 분석 AI 시스템',
        description: '강동구 지역 상권 데이터를 분석하여 창업자들에게 인사이트를 제공하는 AI 시스템입니다.',
        category: 'AI/데이터',
        status: '진행중',
        startDate: '2025-09-03',
        endDate: '2025-09-03',
        team: ['정혁신', '최기술', '한창작'],
        technologies: ['Python', 'TensorFlow', 'PostgreSQL', 'Docker'],
        image: '/api/placeholder/400/300',
        githubUrl: 'https://github.com/digital-changjakso/commercial-analysis-ai',
        demoUrl: 'https://commercial-ai.vercel.app',
        progress: 40
    },
    {
        id: 4,
        title: 'VR 강동구 역사 투어',
        description: 'VR 기술을 활용하여 강동구의 역사적 장소들을 가상으로 체험할 수 있는 콘텐츠입니다.',
        category: '3D 모델링',
        status: '기획중',
        startDate: '2025-09-04',
        endDate: '2025-09-04',
        team: ['김디지털', '이창작', '박코딩'],
        technologies: ['Unity', 'Blender', 'Oculus SDK'],
        image: '/api/placeholder/400/300',
        githubUrl: null,
        demoUrl: null,
        progress: 10
    },
    {
        id: 5,
        title: '커뮤니티 가드너 게임',
        description: '지역사회 참여를 유도하는 시뮬레이션 게임으로, 가상의 정원을 가꾸며 커뮤니티 활동에 참여합니다.',
        category: '게임 개발',
        status: '진행중',
        startDate: '2025-09-05',
        endDate: '2025-09-05',
        team: ['박코딩', '김디지털', '한창작'],
        technologies: ['Unity', 'C#', 'Firebase'],
        image: '/api/placeholder/400/300',
        githubUrl: 'https://github.com/digital-changjakso/community-gardener',
        demoUrl: 'https://gardener-game.vercel.app',
        progress: 55
    },
    {
        id: 6,
        title: '디지털 리터러시 교육 플랫폼',
        description: '시니어들을 위한 디지털 기기 사용법과 온라인 안전 교육을 제공하는 플랫폼입니다.',
        category: '교육 콘텐츠',
        status: '완료',
        startDate: '2025-09-06',
        endDate: '2025-09-06',
        team: ['이창작', '정혁신', '최기술'],
        technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
        image: '/api/placeholder/400/300',
        githubUrl: 'https://github.com/digital-changjakso/digital-literacy-platform',
        demoUrl: 'https://digital-literacy.vercel.app',
        progress: 100
    }
]

export default function ProjectList() {
    const getStatusColor = (status: string) => {
        switch (status) {
            case '완료':
                return 'bg-green-100 text-green-800'
            case '진행중':
                return 'bg-blue-100 text-blue-800'
            case '기획중':
                return 'bg-yellow-100 text-yellow-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    const getCategoryColor = (category: string) => {
        switch (category) {
            case '3D 모델링':
                return 'bg-purple-100 text-purple-800'
            case '웹/앱 개발':
                return 'bg-blue-100 text-blue-800'
            case 'AI/데이터':
                return 'bg-green-100 text-green-800'
            case '게임 개발':
                return 'bg-pink-100 text-pink-800'
            case '교육 콘텐츠':
                return 'bg-orange-100 text-orange-800'
            case '사회적 프로젝트':
                return 'bg-indigo-100 text-indigo-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        진행 중인 프로젝트
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        다양한 분야의 전문가들이 함께 만들어가는 혁신적인 프로젝트들입니다
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
                        >
                            {/* 프로젝트 이미지 */}
                            <div className="relative h-48 bg-gradient-to-br from-purple-100 to-pink-100">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                                        <span className="text-2xl font-bold text-white">
                                            {project.title.charAt(0)}
                                        </span>
                                    </div>
                                </div>
                                <div className="absolute top-4 left-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                                        {project.status}
                                    </span>
                                </div>
                                <div className="absolute top-4 right-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(project.category)}`}>
                                        {project.category}
                                    </span>
                                </div>
                            </div>

                            {/* 프로젝트 정보 */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                    {project.description}
                                </p>

                                {/* 팀원 정보 */}
                                <div className="flex items-center mb-4">
                                    <Users className="w-4 h-4 text-gray-400 mr-2" />
                                    <div className="flex -space-x-2">
                                        {project.team.slice(0, 3).map((member, memberIndex) => (
                                            <div
                                                key={memberIndex}
                                                className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center border-2 border-white"
                                            >
                                                <span className="text-xs font-medium text-gray-600">
                                                    {member.charAt(0)}
                                                </span>
                                            </div>
                                        ))}
                                        {project.team.length > 3 && (
                                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center border-2 border-white">
                                                <span className="text-xs font-medium text-gray-600">
                                                    +{project.team.length - 3}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* 기술 스택 */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                    {project.technologies.length > 3 && (
                                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                                            +{project.technologies.length - 3}
                                        </span>
                                    )}
                                </div>

                                {/* 진행률 */}
                                <div className="mb-4">
                                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                                        <span>진행률</span>
                                        <span>{project.progress}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${project.progress}%` }}
                                        ></div>
                                    </div>
                                </div>

                                {/* 기간 정보 */}
                                <div className="flex items-center text-sm text-gray-600 mb-4">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    {project.startDate} ~ {project.endDate}
                                </div>

                                {/* 링크 버튼들 */}
                                <div className="flex space-x-2">
                                    {project.githubUrl && (
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 flex items-center justify-center p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                        >
                                            <Github className="w-4 h-4 text-gray-600 mr-1" />
                                            <span className="text-sm">코드</span>
                                        </a>
                                    )}
                                    {project.demoUrl && (
                                        <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 flex items-center justify-center p-2 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors"
                                        >
                                            <Eye className="w-4 h-4 text-blue-600 mr-1" />
                                            <span className="text-sm">데모</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* 프로젝트 참여 안내 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-center mt-16"
                >
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            프로젝트에 참여하고 싶으신가요?
                        </h3>
                        <p className="text-gray-600 mb-6">
                            새로운 아이디어나 기존 프로젝트에 참여하고 싶으시다면 언제든 연락주세요
                        </p>
                        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-300">
                            프로젝트 참여하기
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
