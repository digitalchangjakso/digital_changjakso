'use client'

import { motion } from 'framer-motion'
import { Lightbulb, Target, Users, Award } from 'lucide-react'

export default function ProjectsIntro() {
    return (
        <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                        프로젝트
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        디지털 창작소 회원들이 함께 진행하는 다양한 프로젝트들을 소개합니다.
                        지역사회에 기여하는 의미있는 프로젝트부터 혁신적인 기술 실험까지.
                    </p>
                </motion.div>

                {/* 프로젝트 특징 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Lightbulb className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">혁신적 아이디어</h3>
                        <p className="text-gray-600">
                            창의적이고 혁신적인 프로젝트 아이디어
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Target className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">사회적 가치</h3>
                        <p className="text-gray-600">
                            지역사회에 기여하는 의미있는 프로젝트
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">협업 중심</h3>
                        <p className="text-gray-600">
                            다양한 분야 전문가들의 협업
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Award className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">실전 경험</h3>
                        <p className="text-gray-600">
                            실제 문제 해결을 통한 실전 경험
                        </p>
                    </motion.div>
                </div>

                {/* 프로젝트 카테고리 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="bg-white rounded-2xl shadow-xl p-8"
                >
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                        프로젝트 카테고리
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">🎨</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">3D 모델링</h3>
                            <p className="text-gray-600">
                                3D 프린팅, VR/AR 콘텐츠, 애니메이션 프로젝트
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">💻</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">웹/앱 개발</h3>
                            <p className="text-gray-600">
                                웹사이트, 모바일 앱, 웹 애플리케이션 개발
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">🤖</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">AI/데이터</h3>
                            <p className="text-gray-600">
                                인공지능, 데이터 분석, 머신러닝 프로젝트
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">🎮</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">게임 개발</h3>
                            <p className="text-gray-600">
                                게임 기획, 개발, 아트워크 제작
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">🏫</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">교육 콘텐츠</h3>
                            <p className="text-gray-600">
                                교육용 콘텐츠, 학습 도구, 플랫폼 개발
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">🌱</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">사회적 프로젝트</h3>
                            <p className="text-gray-600">
                                지역사회 기여, 사회적 가치 창출 프로젝트
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
