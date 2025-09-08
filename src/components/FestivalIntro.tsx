'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Users, Star } from 'lucide-react'

export default function FestivalIntro() {
    return (
        <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-6">
                        강동오플제 2025
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        디지털 창작소가 강동50플러스에서 주최하는 `강동오플제`에 체험 부스로 참여합니다.
                        3D 모델링과 코딩의 매력을 직접 체험해보세요!
                    </p>
                </motion.div>

                {/* 축제 정보 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Calendar className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">축제 일정</h3>
                        <p className="text-gray-600">
                            2025년 10월 28일(화화) ~ 30일(목)
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <MapPin className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">장소</h3>
                        <p className="text-gray-600">
                            강동50플러스 센터
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">참여 대상</h3>
                        <p className="text-gray-600">
                            50+ 세대 및 가족 단위
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-center"
                    >
                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Star className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">체험 부스</h3>
                        <p className="text-gray-600">
                            디지털 창작소 체험관
                        </p>
                    </motion.div>
                </div>

                {/* 체험 프로그램 소개 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="bg-white rounded-2xl shadow-xl p-8"
                >
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                        체험 프로그램
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">🎨 3D 모델링 체험</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• 3D 모델링과 블록코딩으로 자유로운 창작 활동-댄싱봇 제작</li>                                 
                                <li>• 3D 스캐너로 실물을 디지털로 변환</li>                                
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">💻 블록코딩 체험</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• 로봇 코딩으로 미션 수행하기-댄싱봇 조작</li>                                
                                <li>• 스카티GO 언플러드그 보드 게임 체험</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">💻 앱 개발 체험</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• 스크래치로 간단한 게임 만들기</li>                                
                                <li>• 앱인벤터로 스마트폰 앱 개발 체험</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
