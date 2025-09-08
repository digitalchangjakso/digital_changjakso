'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Palette, Code, Users } from 'lucide-react'

export default function Hero() {
    return (
        <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* 텍스트 콘텐츠 */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left"
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                디지털 창작소
                            </span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                            3D 모델링과 블록코딩교육을 수강한 사람들이 모여, 디지털 기술을 함께 배우고 실습하며,
                            지역사회에 기여하는 다양한 프로젝트를 추진하는 커뮤니티입니다.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                            <Link
                                href="/community"
                                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                            >
                                커뮤니티 알아보기
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                            <Link
                                href="/gangdong-festival"
                                className="inline-flex items-center justify-center px-8 py-3 border-2 border-blue-600 text-base font-medium rounded-lg text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-200"
                            >
                                강동오플제 체험
                            </Link>
                        </div>

                        {/* 특징 아이콘들 */}
                        <div className="grid grid-cols-3 gap-6 text-center">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                                    <Palette className="w-6 h-6 text-blue-600" />
                                </div>
                                <span className="text-sm font-medium text-gray-700">3D 모델링</span>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                                    <Code className="w-6 h-6 text-purple-600" />
                                </div>
                                <span className="text-sm font-medium text-gray-700">코딩교육</span>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                                    <Users className="w-6 h-6 text-green-600" />
                                </div>
                                <span className="text-sm font-medium text-gray-700">커뮤니티</span>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* 이미지/일러스트레이션 영역 */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative w-full h-96 lg:h-[500px] bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl overflow-hidden">
                            {/* 3D 모델링과 코딩을 나타내는 일러스트레이션 */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="grid grid-cols-2 gap-8">
                                    {/* 3D 큐브 */}
                                    <motion.div
                                        animate={{ rotateY: 360 }}
                                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                        className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg shadow-lg"
                                        style={{ transformStyle: "preserve-3d" }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-blue-500 rounded-lg transform rotate-y-90"></div>
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg transform rotate-y-180"></div>
                                    </motion.div>

                                    {/* 코드 블록 */}
                                    <div className="bg-white rounded-lg p-4 shadow-lg">
                                        <div className="space-y-2">
                                            <div className="h-2 bg-blue-200 rounded w-16"></div>
                                            <div className="h-2 bg-purple-200 rounded w-20"></div>
                                            <div className="h-2 bg-green-200 rounded w-12"></div>
                                            <div className="h-2 bg-yellow-200 rounded w-14"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 떠다니는 요소들 */}
                            <motion.div
                                animate={{ y: [-10, 10, -10] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-10 left-10 w-8 h-8 bg-blue-400 rounded-full opacity-60"
                            />
                            <motion.div
                                animate={{ y: [10, -10, 10] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute bottom-10 right-10 w-6 h-6 bg-purple-400 rounded-full opacity-60"
                            />
                            <motion.div
                                animate={{ y: [-5, 15, -5] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-1/2 right-20 w-4 h-4 bg-green-400 rounded-full opacity-60"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
