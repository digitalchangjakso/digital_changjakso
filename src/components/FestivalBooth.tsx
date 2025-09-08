'use client'

import { motion } from 'framer-motion'
import { Palette, Code, Smartphone, Gamepad2 } from 'lucide-react'

export default function FestivalBooth() {
    const boothActivities = [
        {
            id: 1,
            title: '3D 프린팅 체험',
            description: '나만의 디자인을 3D 프린터로 출력해보세요',
            icon: Palette,
            duration: '30분',
            capacity: '5명',
            difficulty: '초급',
            materials: ['3D 프린터', 'PLA 필라멘트', '디자인 소프트웨어']
        },
        {
            id: 2,
            title: 'VR 체험관',
            description: '가상현실로 3D 공간을 탐험해보세요',
            icon: Gamepad2,
            duration: '15분',
            capacity: '3명',
            difficulty: '초급',
            materials: ['VR 헤드셋', '컨트롤러', 'VR 콘텐츠']
        },
        {
            id: 3,
            title: '로봇 코딩 체험',
            description: '간단한 코딩으로 로봇을 움직여보세요',
            icon: Code,
            duration: '20분',
            capacity: '4명',
            difficulty: '초급',
            materials: ['교육용 로봇', '태블릿', '코딩 앱']
        },
        {
            id: 4,
            title: '스마트폰 앱 만들기',
            description: '나만의 간단한 앱을 만들어보세요',
            icon: Smartphone,
            duration: '45분',
            capacity: '6명',
            difficulty: '중급',
            materials: ['노트북', '개발 도구', '앱 템플릿']
        }
    ]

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
                        디지털 창작소 체험관
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        다양한 디지털 기술을 직접 체험하고 배울 수 있는 공간입니다
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {boothActivities.map((activity, index) => (
                        <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
                        >
                            {/* 활동 헤더 */}
                            <div className="bg-gradient-to-r from-orange-100 to-red-100 p-6">
                                <div className="flex items-center mb-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mr-4">
                                        <activity.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">
                                            {activity.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm">
                                            {activity.description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* 활동 세부 정보 */}
                            <div className="p-6">
                                {/* 기본 정보 */}
                                <div className="grid grid-cols-3 gap-4 mb-6">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-orange-600">
                                            {activity.duration}
                                        </div>
                                        <div className="text-sm text-gray-600">소요시간</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-red-600">
                                            {activity.capacity}
                                        </div>
                                        <div className="text-sm text-gray-600">정원</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-purple-600">
                                            {activity.difficulty}
                                        </div>
                                        <div className="text-sm text-gray-600">난이도</div>
                                    </div>
                                </div>

                                {/* 준비물 */}
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                                        준비물
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {activity.materials.map((material, materialIndex) => (
                                            <span
                                                key={materialIndex}
                                                className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                                            >
                                                {material}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* 체험 신청 버튼 */}
                                <button className="w-full mt-6 bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-lg font-medium hover:from-orange-700 hover:to-red-700 transition-all duration-300">
                                    체험 신청하기
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* 체험 안내 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-16 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8"
                >
                    <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">
                        체험 안내사항
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-3">
                                📋 체험 신청 방법
                            </h4>
                            <ul className="space-y-2 text-gray-600">
                                <li>• 현장에서 직접 신청 가능</li>
                                <li>• 사전 예약 시 우선 체험</li>
                                <li>• 체험료: 무료</li>
                                <li>• 연령 제한: 없음</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-3">
                                ⚠️ 주의사항
                            </h4>
                            <ul className="space-y-2 text-gray-600">
                                <li>• 체험 중 안전수칙을 지켜주세요</li>
                                <li>• 기기 사용 시 주의깊게 다뤄주세요</li>
                                <li>• 체험 완료 후 설문조사 참여</li>
                                <li>• 문의사항은 부스 운영진에게</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
