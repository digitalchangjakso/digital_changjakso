'use client'

import { motion } from 'framer-motion'
import { Users, Target, Heart, Lightbulb } from 'lucide-react'

export default function CommunityIntro() {
    return (
        <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
                        커뮤니티 소개
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        3D 모델링과 코딩교육을 수강한 사람들이 모여, 디지털 기술을 함께 배우고 실습하며,
                        지역사회에 기여하는 다양한 프로젝트를 추진하는 커뮤니티입니다.
                    </p>
                </motion.div>

                {/* 핵심 가치 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">협력</h3>
                        <p className="text-gray-600">
                            함께 배우고 성장하는 협력적인 커뮤니티
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Target className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">목표</h3>
                        <p className="text-gray-600">
                            지역사회에 기여하는 의미있는 프로젝트 추진
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Heart className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">열정</h3>
                        <p className="text-gray-600">
                            디지털 기술에 대한 열정과 지속적인 학습
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Lightbulb className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">혁신</h3>
                        <p className="text-gray-600">
                            창의적이고 혁신적인 아이디어 실현
                        </p>
                    </motion.div>
                </div>

                {/* 활동 영역 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="bg-white rounded-2xl shadow-xl p-8"
                >
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                        주요 활동 영역
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">🎨 3D 모델링</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• 3D 디자인 및 모델링 기술 공유</li>
                                <li>• 3D 프린팅 프로젝트 진행</li>
                                <li>• VR/AR 콘텐츠 제작</li>
                                <li>• 3D 애니메이션 및 렌더링</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">💻 코딩교육</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• 웹 개발 및 앱 개발</li>
                                <li>• 프로그래밍 언어 학습</li>
                                <li>• 오픈소스 프로젝트 참여</li>
                                <li>• 코딩 교육 및 멘토링</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
