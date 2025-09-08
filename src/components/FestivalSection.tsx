'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Clock, Users, Palette, Code, Smartphone } from 'lucide-react'

export default function FestivalSection() {
    const activities = [
        {
            icon: Palette,
            title: "3D 모델링 체험",
            description: "Blender를 활용한 간단한 3D 모델링 체험",
            duration: "30분",
            level: "초급자 환영"
        },
        {
            icon: Code,
            title: "코딩 체험",
            description: "Scratch를 활용한 게임 만들기 체험",
            duration: "30분",
            level: "초급자 환영"
        },
        {
            icon: Smartphone,
            title: "앱 개발 체험",
            description: "MIT App Inventor로 간단한 앱 만들기",
            duration: "45분",
            level: "초급자 환영"
        }
    ]

    return (
        <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        강동오플제 체험 부스
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        디지털 창작소가 강동오플제에 참여합니다!
                        누구나 쉽게 체험할 수 있는 디지털 기술 체험 부스를 운영합니다.
                    </p>
                </motion.div>

                {/* 축제 정보 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl shadow-lg p-8 mb-12"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Calendar className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">일정</h3>
                            <p className="text-gray-600">2025년 10월 28일 (화)</p>
                            <p className="text-gray-600">오전 10시 - 오후 6시</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MapPin className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">장소</h3>
                            <p className="text-gray-600">강동50플러스 센터</p>
                            <p className="text-gray-600">디지털 창작소 부스</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">대상</h3>
                            <p className="text-gray-600">모든 연령대</p>
                            <p className="text-gray-600">(특히 50+ 세대 환영)</p>
                        </div>
                    </div>
                </motion.div>

                {/* 체험 활동 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {activities.map((activity, index) => {
                        const Icon = activity.icon
                        return (
                            <motion.div
                                key={activity.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6"
                            >
                                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mb-4">
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {activity.title}
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    {activity.description}
                                </p>
                                <div className="flex justify-between items-center text-sm">
                                    <div className="flex items-center text-gray-500">
                                        <Clock className="w-4 h-4 mr-1" />
                                        <span>{activity.duration}</span>
                                    </div>
                                    <span className="text-blue-600 font-medium">
                                        {activity.level}
                                    </span>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

                {/* 특별 이벤트 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center"
                >
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">
                        특별 이벤트
                    </h3>
                    <p className="text-xl mb-6 opacity-90">
                        체험 완료 시 디지털 창작소에서 제작한 3D 프린팅 키링을 선물로 드립니다!
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                        <div className="bg-white bg-opacity-20 rounded-lg p-4">
                            <h4 className="font-semibold mb-2">체험 완료 혜택</h4>
                            <p className="text-sm opacity-90">3D 프린팅 키링 + 커뮤니티 가입 혜택</p>
                        </div>
                        <div className="bg-white bg-opacity-20 rounded-lg p-4">
                            <h4 className="font-semibold mb-2">추가 혜택</h4>
                            <p className="text-sm opacity-90"></p>
                        </div>
                    </div>
                </motion.div>

                {/* 참여 신청 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
                        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                            체험 사전 신청
                        </h3>
                        <p className="text-gray-600 mb-6">
                            사전 신청하시면 대기시간 없이 바로 체험하실 수 있습니다.
                            (당일 현장 접수도 가능합니다)
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                                사전 신청하기
                            </button>
                            <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200">
                                자세한 정보 보기
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
