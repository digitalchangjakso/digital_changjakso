'use client'

import { motion } from 'framer-motion'
import { Clock, Calendar, MapPin, Users } from 'lucide-react'

export default function FestivalSchedule() {
    const schedule = [
        {
            day: '10월 28일 (화)',
            events: [
                {
                    time: '10:00 - 10:30',
                    title: '축제 개막식',
                    location: '메인 무대',
                    description: '강동오플제 2025 개막식 및 인사말'
                },
                {
                    time: '10:30 - 12:00',
                    title: '3D 프린팅 체험 (1차)',
                    location: '디지털 창작소 부스',
                    description: '나만의 디자인을 3D 프린터로 출력해보세요'
                },
                {
                    time: '12:00 - 13:00',
                    title: '점심시간',
                    location: '전체 부스',
                    description: '점심 식사 및 휴식 시간'
                },
                {
                    time: '13:00 - 14:30',
                    title: 'VR 체험관 운영',
                    location: '디지털 창작소 부스',
                    description: '가상현실로 3D 공간을 탐험해보세요'
                },
                {
                    time: '14:30 - 16:00',
                    title: '로봇 코딩 체험',
                    location: '디지털 창작소 부스',
                    description: '간단한 코딩으로 로봇을 움직여보세요'
                },
                {
                    time: '16:00 - 17:30',
                    title: '스마트폰 앱 만들기',
                    location: '디지털 창작소 부스',
                    description: '나만의 간단한 앱을 만들어보세요'
                },
                {
                    time: '17:30 - 18:00',
                    title: '1일차 마무리',
                    location: '전체 부스',
                    description: '부스 정리 및 다음날 준비'
                }
            ]
        },
        {
            day: '10월 29일 (일)',
            events: [
                {
                    time: '10:00 - 10:30',
                    title: '2일차 시작',
                    location: '전체 부스',
                    description: '2일차 체험 프로그램 시작'
                },
                {
                    time: '10:30 - 12:00',
                    title: '3D 프린팅 체험 (2차)',
                    location: '디지털 창작소 부스',
                    description: '나만의 디자인을 3D 프린터로 출력해보세요'
                },
                {
                    time: '12:00 - 13:00',
                    title: '점심시간',
                    location: '전체 부스',
                    description: '점심 식사 및 휴식 시간'
                },
                {
                    time: '13:00 - 14:30',
                    title: 'VR 체험관 운영',
                    location: '디지털 창작소 부스',
                    description: '가상현실로 3D 공간을 탐험해보세요'
                },
                {
                    time: '14:30 - 16:00',
                    title: '로봇 코딩 체험',
                    location: '디지털 창작소 부스',
                    description: '간단한 코딩으로 로봇을 움직여보세요'
                },
                {
                    time: '16:00 - 17:00',
                    title: '2일차차 마무리',
                    location: '메인 무대',
                    description: '부스 정리 및 다음날 준비'
                }
            ]
        },
        {
            day: '10월 30일 (목목)',
            events: [
                {
                    time: '10:00 - 10:30',
                    title: '3일차 시작',
                    location: '전체 부스',
                    description: '3일차 체험 프로그램 시작'
                },
                {
                    time: '10:30 - 12:00',
                    title: '3D 프린팅 체험 (3차)',
                    location: '디지털 창작소 부스',
                    description: '나만의 디자인을 3D 프린터로 출력해보세요'
                },
                {
                    time: '12:00 - 13:00',
                    title: '점심시간',
                    location: '전체 부스',
                    description: '점심 식사 및 휴식 시간'
                },
                {
                    time: '13:00 - 14:30',
                    title: 'VR 체험관 운영',
                    location: '디지털 창작소 부스',
                    description: '가상현실로 3D 공간을 탐험해보세요'
                },
                {
                    time: '14:30 - 16:00',
                    title: '로봇 코딩 체험',
                    location: '디지털 창작소 부스',
                    description: '간단한 코딩으로 로봇을 움직여보세요'
                },
                {
                    time: '16:00 - 17:00',
                    title: '축제 마무리',
                    location: '메인 무대',
                    description: '강동오플제 2025 폐막식'
                }
            ]
        }        

    ]

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        축제 일정표
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        강동오플제 2025의 상세한 일정을 확인하세요
                    </p>
                </motion.div>

                <div className="space-y-8">
                    {schedule.map((day, dayIndex) => (
                        <motion.div
                            key={dayIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: dayIndex * 0.2 }}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden"
                        >
                            {/* 날짜 헤더 */}
                            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6">
                                <div className="flex items-center">
                                    <Calendar className="w-6 h-6 text-white mr-3" />
                                    <h3 className="text-2xl font-bold text-white">
                                        {day.day}
                                    </h3>
                                </div>
                            </div>

                            {/* 이벤트 목록 */}
                            <div className="p-6">
                                <div className="space-y-4">
                                    {day.events.map((event, eventIndex) => (
                                        <motion.div
                                            key={eventIndex}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.4, delay: (dayIndex * 0.2) + (eventIndex * 0.1) }}
                                            className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                        >
                                            {/* 시간 */}
                                            <div className="flex-shrink-0">
                                                <div className="flex items-center text-orange-600 font-semibold">
                                                    <Clock className="w-4 h-4 mr-2" />
                                                    {event.time}
                                                </div>
                                            </div>

                                            {/* 이벤트 정보 */}
                                            <div className="flex-1">
                                                <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                                    {event.title}
                                                </h4>
                                                <div className="flex items-center text-gray-600 mb-2">
                                                    <MapPin className="w-4 h-4 mr-2" />
                                                    <span className="text-sm">{event.location}</span>
                                                </div>
                                                <p className="text-gray-600 text-sm">
                                                    {event.description}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* 추가 정보 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="mt-16 bg-white rounded-2xl shadow-lg p-8"
                >
                    <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
                        축제 정보
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Calendar className="w-8 h-8 text-white" />
                            </div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">축제 기간</h4>
                            <p className="text-gray-600">
                                2025년 10월 28일(수) ~ 30일(목)<br />
                                3일간 진행
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MapPin className="w-8 h-8 text-white" />
                            </div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">장소</h4>
                            <p className="text-gray-600">
                                강동50플러스 센터<br />
                                지하철 8호선 암사역 2번 출구
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users className="w-8 h-8 text-white" />
                            </div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">참여 대상</h4>
                            <p className="text-gray-600">
                                50+ 세대 및 가족 단위<br />
                                누구나 참여 가능
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
